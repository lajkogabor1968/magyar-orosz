"""Recreate missing A1 MP3 files with local Piper models and ffmpeg."""
import argparse
import hashlib
import json
import re
import subprocess
import tempfile
from pathlib import Path



ROOT = Path(__file__).resolve().parents[1]
BERTA_READINGS = {
    "nyelvek", "jegyek", "testver", "munkahely", "leiras", "birtoklas",
    "tanterem", "cselekves", "etterem", "piac",
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model_dir", type=Path, help="Directory with the Imre and Berta medium ONNX models and their .onnx.json files")
    parser.add_argument("--queue", type=Path, help="Optional pending-text JSON inventory; paths are assigned only after audio is generated")
    parser.add_argument("--limit", type=int, default=None, help="Maximum number of queued texts to generate per run")
    parser.add_argument("--dry-run", action="store_true", help="Report missing files without importing Piper or writing anything")
    args = parser.parse_args()
    if args.limit is not None and args.limit < 1:
        parser.error("--limit must be positive")
    manifest = ROOT / "audio/a1-piper.js"
    source = manifest.read_text(encoding="utf-8")
    phrases = json.loads(source.split("window.TanuloA1Audio = ", 1)[1].strip().removesuffix(";"))
    existing = dict(phrases)
    if args.queue:
        queue = json.loads(args.queue.read_text(encoding="utf-8"))["entries"]
        work = []
        for entry in sorted(queue, key=lambda x: (x["priority"], x["lessons"][0])):
            phrase = entry["text"].strip()
            if not phrase or phrase in existing:
                continue
            digest = hashlib.sha256(phrase.encode("utf-8")).hexdigest()[:24]
            work.append((phrase, f"audio/a1-piper/{digest}.mp3"))
        work = list(dict(work).items())
    else:
        work = [(phrase, relative_path) for phrase, relative_path in phrases.items() if not (ROOT / relative_path).is_file()]
    if args.limit is not None:
        work = work[:args.limit]
    print(f"Selected {len(work)} texts. Dry run: {args.dry_run}")
    if args.dry_run:
        return
    from piper import PiperVoice, SynthesisConfig
    voices = {}
    for phrase, relative_path in work:
        target = ROOT / relative_path
        if target.exists() and target.stat().st_size > 0:
            if args.queue:
                existing[phrase] = relative_path
            continue
        target.parent.mkdir(exist_ok=True, parents=True)
        name = "berta" if target.parent.name == "a1-listening" and target.stem in BERTA_READINGS else "imre"
        if name not in voices:
            voices[name] = PiperVoice.load(args.model_dir / f"hu_HU-{name}-medium.onnx")
        voice = voices[name]
        spoken = re.sub(r"\b18\b", "tizennyolc", re.sub(r"\b20\b", "húsz", phrase))
        chunks = voice.synthesize(spoken, syn_config=SynthesisConfig(length_scale=1.06))
        pcm = bytes(7000).join(chunk.audio_int16_bytes for chunk in chunks)
        if not pcm:
            raise ValueError(f"Empty audio for {phrase}")
        with tempfile.NamedTemporaryFile(dir=target.parent, suffix=".mp3", delete=False) as temp:
            pending = Path(temp.name)
        try:
            subprocess.run([
                "ffmpeg", "-v", "error", "-f", "s16le", "-ar", str(voice.config.sample_rate),
                "-ac", "1", "-i", "pipe:0", "-codec:a", "libmp3lame", "-b:a", "48k",
                "-y", str(pending)
            ], input=pcm, check=True)
            if pending.stat().st_size == 0:
                raise ValueError(f"Empty MP3 for {phrase}")
            pending.replace(target)
            if args.queue:
                existing[phrase] = relative_path
        finally:
            pending.unlink(missing_ok=True)

    # Publish only completed or already existing audio, never speculative paths.
    # If synthesis fails halfway through, existing files are preserved and a rerun resumes.
    if args.queue and existing != phrases:
        header = source.split("window.TanuloA1Audio = ", 1)[0]
        pending_manifest = manifest.with_suffix(".js.tmp")
        pending_manifest.write_text(header + "window.TanuloA1Audio = " + json.dumps(existing, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
        pending_manifest.replace(manifest)
        print(f"Published {len(existing) - len(phrases)} new audio mappings.")


if __name__ == "__main__":
    main()
