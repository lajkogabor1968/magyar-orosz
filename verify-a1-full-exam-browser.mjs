import assert from 'node:assert/strict';
import { join } from 'node:path';

const {chromium} = process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES
  ? await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'playwright/index.mjs'))
  : await import('playwright');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE || '/usr/bin/chromium'
});
const url = 'http://127.0.0.1:8765/a1-exams-full.html';
try {
  for (const [mode, viewport] of [
    ['practice', {width:1280, height:800}],
    ['final', {width:390, height:844}]
  ]) {
    const page = await browser.newPage({viewport});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      window.speechSynthesis.getVoices = () => [];
      // Decode and play real MP3s in CI without waiting for classroom playback speed.
      const nativePlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        this.playbackRate = 3;
        return nativePlay.call(this);
      };
    });
    await page.goto(url);
    const exam = await page.evaluate(key => {
      const bank = window.TanmuhelyA1ExamBanks[key];
      return {
        title:bank.title,
        answers:[...bank.reading.flatMap(([, questions]) => questions), ...bank.grammar,
          ...bank.audio.flatMap(([, questions]) => questions)].map(([, correct]) => correct),
        sources:bank.audio.map(([text]) => window.TanuloTTS.sourceFor({text,lang:'hu-HU'}))
      };
    }, mode);
    assert.deepEqual(exam.sources, ['elevenlabs', 'elevenlabs']);
    const button = name => page.getByRole('button', {name, exact:true});
    await button(exam.title).click();
    for (const [index, answer] of exam.answers.entries()) {
      if (index === 20 || index === 25) {
        assert.equal(await page.locator('button.option:enabled').count(), 0);
        await button('Прослушать текст · осталось 2').click();
        await page.getByText('Запись прослушана.', {exact:true}).waitFor({timeout:30000});
      }
      await button(answer).click();
      await button(index === 29 ? 'Перейти к письму и устной речи' : 'Далее →').click();
    }
    await page.getByRole('textbox', {name:'Письменная работа'}).fill('Budapesten lakom.');
    await button('Завершить и посмотреть результат').click();
    await page.getByRole('spinbutton').nth(0).fill('20');
    await page.getByRole('spinbutton').nth(1).fill('20');
    // The shared audio notice is intentionally a separate live region outside the exam.
    assert.match(await page.locator('#root').getByRole('status').innerText(), /100\/100/);
    await button('Сохранить результат').click();
    await page.reload();
    await page.getByText(/100\/100 \(предварительно\)/).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert.deepEqual(errors, []);
    console.log('PASS', mode, viewport.width, 'recorded audio, scoring and saved result');
    await page.close();
  }
} finally {
  await browser.close();
}
