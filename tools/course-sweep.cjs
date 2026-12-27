const assert = require("node:assert/strict");

// 在同一個隔離來源內走完整套教材，最後以首頁驗證持久化的總進度。
module.exports = async function sweep(p, open) {
  await open();
  const { routes, total } = await p.evaluate(async () => {
    const { lessons } = await import("./courses/index.mjs");
    const { readings } = await import("./courses/reading.mjs");
    return {
      total: lessons.length,
      routes: ["", "?guide", "?practice", "?reading",
        ...["phonics", "conversation", "grammar"].flatMap(key => ["?guide=" + key, "?path=" + key]),
        ...readings.map(item => "?reading=" + item.id),
        ...lessons.map(item => "?course=" + item.id)],
    };
  });
  const widths = [320, 375, 390, 655, 656, 844, 1024, 1119, 1120, 1440];
  const audio = new Set();
  let answers = 0;
  let readingCount = 0;
  for (const url of routes) {
    await open(url);
    const result = await p.evaluate(async () => {
      const { lessons } = await import("./courses/index.mjs");
      const { readings } = await import("./courses/reading.mjs");
      const params = new URLSearchParams(location.search);
      const lesson = lessons.find(l => l.id === params.get("course"));
      const reading = readings.find(r => r.id === params.get("reading"));
      const items = lesson ? [...lesson.practice, lesson.final] : reading ? [reading.question] : [];
      if (items.length && items.length !== document.forms.length) throw Error("題目數量不符");
      for (const [i, question] of items.entries()) {
        const form = document.forms[i];
        function submit(expected) {
          form.requestSubmit();
          if (form.querySelector(".feedback").dataset.result !== expected) throw Error(question.id + " " + expected);
        }
        submit("retry");
        if (question.options) {
          const wrong = [...form.elements.answer].find(el => !question.accept.includes(el.value));
          if (wrong) {
            wrong.click();
            submit("retry");
          }
          [...form.elements.answer].find(el => el.value === question.accept[0]).click();
        } else {
          form.elements.answer.value = "___";
          submit("retry");
          form.elements.answer.value = question.model;
        }
        submit("pass");
      }
      if (lesson && document.querySelector(".lesson-header .status-chip").textContent !== "已完成") {
        throw Error("尚未完成 " + lesson.id);
      }
      for (const d of document.querySelectorAll("details")) d.open = true;
      return {
        answers: lesson ? items.length : 0,
        readings: reading ? 1 : 0,
        audio: [...document.querySelectorAll("audio,[data-clip]")].map(el =>
          (el.getAttribute("src") || el.dataset.clip).split("#")[0]),
      };
    });
    answers += result.answers;
    readingCount += result.readings;
    result.audio.forEach(src => audio.add(src));
    for (const width of widths) {
      await p.setViewportSize({ width, height: width === 844 ? 390 : 812 });
      const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(overflow <= 0, url + " 在 " + width + " px 溢出 " + overflow + " px");
    }
  }
  await open();
  assert.equal(await p.innerText("#site-progress"), "已完成 " + total + "／" + total + " 課");
  assert.match(await p.innerText("#home-primary"), /複習/);
  assert.equal(await p.evaluate(() => Object.keys(localStorage).filter(k =>
    k.startsWith("english-learning:progress:v2:")).length), answers);
  await p.evaluate(async sources => {
    const context = new OfflineAudioContext(1, 1, 44100);
    for (const src of sources) {
      const response = await fetch(src);
      if (!response.ok || !(await context.decodeAudioData(await response.arrayBuffer())).duration) throw Error(src);
    }
  }, [...audio]);
  console.log({ 頁面: routes.length, 尺寸組合: routes.length * widths.length, 正式課: total,
    正式題: answers, 閱讀: readingCount, 解碼音訊: audio.size });
};
