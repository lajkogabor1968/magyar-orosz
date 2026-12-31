#!/usr/bin/env bash
# Builds one immutable review candidate outside the repository. No branch or
# deployment writes. Requires the seven pinned source commits and the A2 test
# follow-up commit, all already published in their separate PRs.
set -euo pipefail
export LC_ALL=C.UTF-8
repo=$(git rev-parse --show-toplevel)
script_dir=$(cd "$(dirname "$0")" && pwd)
cd "$repo"
dest=$(realpath -m "${1:?Usage: bash a2-january-combined-candidate-20261231.sh /absolute/new/scratch}")
case "$dest/" in "$repo/"*) echo "Scratch must be outside repository" >&2; exit 1;; esac
test ! -e "$dest"
base=49513e9be2317cde55e56be59c376cbe87a83a96
a2=bcc19e131d5ea504c25aed20a29441d884565cae
audio1=1af77420cfc5047d7a1ac75329af9f18034a127a
audio2=75685e1f931810b4cd5aeaa805df41834ccbd915
claude=c802f3ac2803cdf18a0c61e7a465a686961f338c
main=789e5702134b204c412c5a2773ff0fb3e0a77762
review=f8272dce5428f0e3d1a42ca8a7d81aa5ddfb03db
integrated_tests=9f18491795c6818e667e78a3c03d2be604b0346e
for ref in "$base" "$a2" "$audio1" "$audio2" "$claude" "$main" "$review" "$integrated_tests"; do
 test "$(git rev-parse "$ref")" = "$ref"
done
test "$(git merge-tree --write-tree "$base" "$a2")" = c906cc9349cbf55ac3f12193f0739b0d712c9c97
mkdir "$dest"
git archive c906cc9349cbf55ac3f12193f0739b0d712c9c97 | tar -xf - -C "$dest"
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
node "$dest/a2-integration-conflict-review.mjs" "$temp/overlays"
cp -a "$temp/overlays/." "$dest/"
git show "$claude:verify-a2-unambiguous-gaps.mjs" > "$dest/verify-a2-unambiguous-gaps.mjs"
# #57's stronger, independently verified A2 five-minute and trainer checks remain.
for p in verify-b1-five-minute.mjs verify-b2-five-minute.mjs verify-mission-spacing.mjs; do
 git show "$review:$p" > "$dest/$p"
done
for p in a2-integrated-test-source.mjs verify-a2-independent-reading.mjs verify-a2-spaced-context-forms.mjs verify-a2-writing-models-review.mjs; do
 git show "$integrated_tests:$p" > "$dest/$p"
done
hotfix=57857ad9f05cb63ab9efbf17d6c43e8a916beae0
# Apply only Gábor's explicit headword and teacher-credit hotfix's exact paths.
# Three shared conflicts were handled by the SHA-guarded overlay.
while IFS= read -r p; do
 case "$p" in data.js|index.html|a1plus.html|audio/*) continue;; esac
 if git cat-file -e "$hotfix^:$p" 2>/dev/null; then
  test "$(git rev-parse "$hotfix^:$p")" = "$(git rev-parse "$base:$p")"
 fi
 git show "$main:$p" > "$dest/$p"
done < <(git diff --name-only "$hotfix^" "$main")
for ref in "$audio1" "$audio2" "$main"; do
 mapfile -t files < <(git diff --diff-filter=A --name-only "$base" "$ref" -- audio/elevenlabs)
 test "${#files[@]}" -gt 0
 git archive "$ref" -- "${files[@]}" | tar -xf - -C "$dest"
done
(
 cd "$dest"
 node a2-writing-models-januari-review.mjs lesson-book.js "$temp/writing.js" 086676a370ebf19d8f33ca80678e007c5d078848
 node a2-core-reading-januari-review.mjs "$temp/writing.js" "$temp/core.js" 13c0cc1bea019457af6b000d41350b35aff0d1ed
 node a2-listening-navigation-januari-review.mjs "$temp/core.js" "$temp/listening.js" 93b9aa530b3c3c40ceed3be8aba0289874cadfb4
 node a2-writing-instructions-januari-review.mjs "$temp/listening.js" "$temp/instructions.js" c307fa251e527dbbbb842a0b555c1a75692c5201
 node a2-grammar-examples-januari-review.mjs "$temp/instructions.js" "$temp/grammar.js" 5fa442250ab64218e10c497102b2d9c82b609469
 node a2-spaced-context-januari-review.mjs course-review.js "$temp/review.js" ff9839d6725a4c4b3d29123a7634ebeb9cbfdc38
 cp "$temp/grammar.js" lesson-book.js
 cp "$temp/review.js" course-review.js
)
node "$script_dir/a2-january-ci-scratch-repair.mjs" "$dest"
printf 'Candidate assembled in %s. Run the release workflow test list here; do not merge on this evidence alone.\n' "$dest"
