import { lessons, paths } from "../courses/index.mjs";
import { answerIsCorrect } from "./answers.mjs";
import { learningRoutes } from "./learning-guide.mjs";
import { dialogueCues } from "../assets/audio/cues.mjs";

const main = document.querySelector("main");
const announcement = document.querySelector("#announcement");
const storageKey = "english-learning:progress:v1";
const courseLink = (id) => `?course=${encodeURIComponent(id)}`;
const pathLink = (path) => `?path=${encodeURIComponent(path)}`;
const guideLink = (path) => `?guide=${encodeURIComponent(path)}`;
const findCourse = (id) => lessons.find((lesson) => lesson.id === id);
const audioSource = (lesson, track) => `assets/audio/${lesson.id}/${track}.mp3`;
const pad = (number) => String(number).padStart(2, "0");
const arrow = '<span aria-hidden="true">→</span>';
const escapeChars = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const html = (value) => String(value).replace(/[&<>"']/gu, (character) => escapeChars[character]);
const english = (value) => `<span lang="en">${html(value)}</span>`;
const prose = (value) => value.split("`").map((part, index) => index % 2 ? english(part) : html(part)).join("");

const questionsFor = (lesson) => [...lesson.practice, lesson.final];
const answersFor = (lesson, data) => questionsFor(lesson).filter(({ id }) => data[lesson.id]?.includes(id)).map(({ id }) => id);

function readProgress() {
  const stored = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
  const data = Object.fromEntries(lessons.map(({ id }) => [id, Array.isArray(stored?.[id]) ? stored[id] : []]));
  return Object.fromEntries(lessons.map((lesson) => [lesson.id, answersFor(lesson, data)]));
}

let progress = {};
let storageAvailable = true;
try {
  progress = readProgress();
} catch (error) {
  // 格式損壞時仍可在下一次通過題目時寫入新進度。
  storageAvailable = error instanceof SyntaxError;
}

const passedCount = (lesson) => progress[lesson.id]?.length ?? 0;
const isComplete = (lesson) => passedCount(lesson) === questionsFor(lesson).length;
const statusText = (lesson) => isComplete(lesson) ? "已完成" : passedCount(lesson) ? "練習中" : "尚未開始";

function announce(content) {
  announcement.replaceChildren(...Array.from(content.childNodes, (node) => node.cloneNode(true)));
}

function syncProgress() {
  const total = lessons.filter(isComplete).length;
  const siteProgress = document.querySelector("#site-progress");
  siteProgress.textContent = `已完成 ${total}／${lessons.length} 課`;
  siteProgress.hidden = false;
  document.querySelector("#storage-note").textContent = storageAvailable
    ? "學習進度保存在這個瀏覽器。"
    : "瀏覽器無法儲存進度，關閉或重新整理頁面後會清除本次紀錄。";

  for (const element of document.querySelectorAll("[data-lesson-status], [data-lesson-progress], [data-question-status]")) {
    const lesson = lessons.find(({ id }) => id === (element.dataset.lessonStatus ?? element.dataset.lessonProgress ?? element.dataset.questionLesson));
    if (element.dataset.questionStatus) {
      element.hidden = !progress[lesson.id]?.includes(element.dataset.questionStatus);
    } else if (element instanceof HTMLProgressElement) {
      element.value = passedCount(lesson);
    } else {
      element.textContent = element.dataset.lessonStatus
        ? statusText(lesson)
        : `已通過 ${passedCount(lesson)}／${questionsFor(lesson).length} 題`;
      element.classList.toggle("is-complete", isComplete(lesson));
    }
  }
}

function recordPass(lesson, question) {
  try {
    const stored = readProgress();
    for (const { id } of lessons) {
      progress[id] = [...new Set([...(progress[id] ?? []), ...stored[id]])];
    }
  } catch {
    // 即使無法讀取本機儲存，當頁仍會保留已通過的題目。
  }
  const wasComplete = isComplete(lesson);
  const hadPassed = progress[lesson.id]?.includes(question.id);
  if (!hadPassed) progress[lesson.id] = [...(progress[lesson.id] ?? []), question.id];
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  syncProgress();
  return { justCompleted: !wasComplete && isComplete(lesson), unsaved: !storageAvailable && !hadPassed };
}

function refreshProgress() {
  try {
    progress = readProgress();
    syncProgress();
  } catch {
    // 保留當頁仍可使用的進度。
  }
}

window.addEventListener("storage", (event) => {
  if (event.key === storageKey || event.key === null) refreshProgress();
});
window.addEventListener("pageshow", (event) => { if (event.persisted) refreshProgress(); });

function lessonCards(items) {
  return `<ol class="lesson-grid" role="list">${items.map((lesson) => `
    <li>
      <a class="lesson-card" href="${courseLink(lesson.id)}">
        <div class="card-top"><span class="card-number" aria-hidden="true">${pad(lesson.number)}</span>
          <span class="card-scene">${html(lesson.scene)}</span></div>
        <h3>${html(lesson.title)}</h3>
        <p>${prose(lesson.goal)}</p>
        <div class="card-bottom"><span class="status-chip" data-lesson-status="${lesson.id}"></span>
          <span class="card-arrow" aria-hidden="true">↗</span></div>
      </a>
    </li>`).join("")}</ol>`;
}

function guideCourseTitle(lesson) {
  return prose(lesson.title.replace(/\b(?:be|do|does)\b/gu, "`$&`"));
}

function renderGuideChoices() {
  const icons = {
    phonics: "Aa",
    grammar: '<span class="grammar-icon"></span>',
    conversation: '<span class="bubble-icon"></span>',
  };
  return `<section class="home-section guide-choices" id="choose-first-lesson" tabindex="-1" aria-labelledby="paths-title">
    <h2 id="paths-title">第一次來？找到適合你的第一課</h2>
    <p class="guide-prompt">選一句最接近現在的你</p>
    <ul class="guide-choice-grid" role="list">
      ${Object.entries(learningRoutes).map(([key, { choice, steps, hint }]) => `<li>
        <a class="guide-choice path-${key}" href="${guideLink(key)}">
          <span class="guide-choice-category"><span class="path-icon" aria-hidden="true">${icons[key]}</span>${paths[key].title}</span>
          <h3>${prose(choice)}</h3>
          <p class="guide-recommendation"><span>推薦第一課</span><strong>${guideCourseTitle(findCourse(steps[0][0]))}</strong></p>
          ${hint ? `<p class="guide-choice-hint">${html(hint)}</p>` : ""}
          <span class="guide-choice-action">查看學習路線 ${arrow}</span>
        </a>
      </li>`).join("")}
    </ul>
    <a class="guide-inline-link" href="${pathLink("conversation")}">我想直接找生活情境 ${arrow}</a>
  </section>`;
}

function renderHome() {
  main.insertAdjacentHTML("beforeend", `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="hero-kicker">給入門與重新起步的你</p>
        <h1 id="hero-title">把英語，<br>用在日常<span>。</span></h1>
        <p>從一杯咖啡、一段問路開始。<br class="desktop-break">每堂課練一個情境，完成一件生活小事。</p>
        <div class="hero-actions">
          <a class="button button-accent" href="#choose-first-lesson">找到我的第一課 <span aria-hidden="true">↓</span></a>
          <a class="button button-outline" href="${courseLink("cafe-order")}">試學咖啡店點餐 ${arrow}</a>
        </div>
      </div>
      <img class="hero-image" src="assets/cafe-hero.webp" alt="" width="1160" height="773" fetchpriority="high">
    </section>
    ${renderGuideChoices()}
    <section class="home-section" aria-labelledby="lessons-title">
      <div class="section-heading"><h2 id="lessons-title">生活會話課程</h2>
        <span class="meta">${paths.conversation.lessons.length} 堂課</span></div>
      ${lessonCards(paths.conversation.lessons)}
    </section>`);
}

function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="所在位置"><ol role="list">
    <li><a href="./">首頁</a></li>
    ${items.map(([label, href]) => `<li>${href ? `<a href="${href}">${html(label)}</a>` : `<span aria-current="page">${html(label)}</span>`}</li>`).join("")}
  </ol></nav>`;
}

function renderGuide(key) {
  const route = learningRoutes[key];
  const preparation = findCourse(route.preparation);
  document.title = "找到適合你的第一課｜日常英語";
  document.querySelector('[data-nav="guide"]').setAttribute("aria-current", "page");
  main.insertAdjacentHTML("beforeend", `${breadcrumbs([["使用指南"]])}
    <header class="guide-header">
      <h1>找到適合你的第一課</h1>
      <p>選一條最接近你的路線。你可以隨時換路線，也可以自行選課。</p>
    </header>
    <nav class="guide-route-nav" aria-label="切換學習路線">
      ${Object.keys(learningRoutes).map((path) => `<a class="button" href="${guideLink(path)}"${path === key ? ' aria-current="page"' : ""}>${paths[path].title}</a>`).join("")}
    </nav>
    <section class="guide-audience" aria-labelledby="guide-audience-title">
      <h2 id="guide-audience-title">適合誰</h2>
      <p>${prose(route.audience)}</p>
      ${preparation ? `<p class="guide-preparation">${html(route.hint)} 可以先試聽<a href="${courseLink(preparation.id)}">${guideCourseTitle(preparation)}</a>的字母示範，再從字母音開始。</p>` : ""}
    </section>
    <div class="guide-columns">
      <section aria-labelledby="guide-order-title">
        <h2 id="guide-order-title">學習順序</h2>
        <ol class="guide-steps" role="list">
          ${route.steps.map(([id, task], index) => {
            const lesson = findCourse(id);
            const first = index === 0;
            const title = guideCourseTitle(lesson);
            return `<li${first ? ' class="guide-first-step"' : ""}>
              <span class="step-number" aria-hidden="true">${index + 1}</span>
              <div>
                <h3${first ? ' id="guide-first-course"' : ""}>${first ? title : `<a href="${courseLink(id)}">${title} ${arrow}</a>`}</h3>
                <p>${prose(task)}</p>
                ${first ? `<a class="button button-primary" href="${courseLink(id)}" aria-describedby="guide-first-course">開始第一課 ${arrow}</a>` : ""}
              </div>
            </li>`;
          }).join("")}
        </ol>
        <a class="guide-inline-link" href="${pathLink(key)}">${html(route.catalogLabel)} ${arrow}</a>
      </section>
      <section class="guide-practice" aria-labelledby="guide-practice-title">
        <h2 id="guide-practice-title">今天先練 10 分鐘</h2>
        <ol role="list">
          ${route.practice.map(([time, task]) => `<li><strong>${html(time)}</strong><p>${prose(task)}</p></li>`).join("")}
        </ol>
      </section>
    </div>
    <section class="guide-instructions" aria-labelledby="guide-instructions-title">
      <h2 id="guide-instructions-title">怎麼操作</h2>
      <dl>
        <div><dt>播放示範</dt><dd>有音訊的課程可用播放器播放。跟讀時，也可以用「播放例句」單獨聽一句。</dd></div>
        <div><dt>查看逐句原文</dt><dd>點「展開原文與繁中對照」，即可逐句查看英文和翻譯。</dd></div>
        <div><dt>確認完成狀態</dt><dd>本課題目全部通過後，課程頁和課程列表會顯示「已完成」。</dd></div>
        <div><dt>接續上次進度</dt><dd>學習紀錄保存在目前的瀏覽器。下次用同一個瀏覽器回到網站，就能接著學。</dd></div>
      </dl>
    </section>`);
}

function renderPath(key) {
  const path = paths[key];
  document.title = `${path.title}｜日常英語`;
  document.querySelector(`[data-nav="${key}"]`).setAttribute("aria-current", "page");
  main.insertAdjacentHTML("beforeend", `${breadcrumbs([[path.title]])}
    <header class="catalog-header ${key}">
      <h1>${html(path.title)}</h1><p>${html(path.description)}</p>
    </header>
    <section class="catalog-list" aria-labelledby="catalog-title">
      <div class="section-heading"><h2 id="catalog-title">課程列表</h2><span class="meta">${path.lessons.length} 堂課</span></div>
      ${lessonCards(path.lessons)}
    </section>`);
}

function renderDirectory(lesson) {
  const group = paths[lesson.path];
  return `<aside class="directory">
    <details ${matchMedia("(min-width: 58rem)").matches ? "open" : ""}>
      <summary>課程目錄</summary>
      <nav aria-label="${group.title}課程目錄"><ol role="list">${group.lessons.map((item) => `<li>
        <a href="${courseLink(item.id)}" ${item.id === lesson.id ? 'aria-current="page"' : ""}>
          <span class="directory-number" aria-hidden="true">${pad(item.number)}</span>
          <span>${html(item.title)}<small data-lesson-status="${item.id}"></small></span>
        </a></li>`).join("")}</ol></nav>
    </details>
  </aside>`;
}

function renderArtifact(artifact) {
  if (!artifact) return "";
  const title = html(artifact.title);
  if (artifact.type === "menu") {
    return `<div class="artifact artifact-menu" lang="en"><table>
      <caption>${title}<small lang="zh-Hant">價格以新台幣計</small></caption>
      <thead><tr><th scope="col">${html(artifact.itemHeading ?? "Drink")}</th>${artifact.sizes.map((size) => `<th scope="col">${html(size)}</th>`).join("")}</tr></thead>
      <tbody>${artifact.rows.map(([item, ...prices]) => `<tr><th scope="row">${html(item)}</th>${prices.map((price) => `<td>${html(price)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
  }
  return `<figure class="artifact artifact-${artifact.type}" lang="en">
    <figcaption>${title}</figcaption>
    ${artifact.lines.map((line) => `<p>${html(line)}</p>`).join("")}
  </figure>`;
}

function clipButton(track, label, descriptionId) {
  return `<button class="clip-button" type="button" data-clip="${track}" data-play-label="${html(label)}"
    aria-describedby="${descriptionId}"><span class="play-icon" aria-hidden="true"></span><span data-clip-label>${html(label)}</span></button>`;
}

function renderDialogue(lesson) {
  const { dialogue } = lesson;
  const isConversation = lesson.path === "conversation";
  const audioLabel = isConversation ? "情境對話音訊" : "發音示範音訊";
  return `<section class="lesson-section" aria-labelledby="dialogue-title">
    <div class="step-heading"><span class="step-number" aria-hidden="true">02</span><h2 id="dialogue-title">${isConversation ? "聽短對話" : "聽示範"}</h2></div>
    <figure class="player">
      <figcaption><strong id="audio-title">${audioLabel}</strong><span>${prose(dialogue.tip)}</span></figcaption>
      <audio controls preload="metadata" src="${audioSource(lesson, "dialogue")}" aria-labelledby="audio-title" aria-details="transcript"></audio>
      <p class="audio-message" data-audio-message hidden></p>
    </figure>
    <details class="transcript" id="transcript">
      <summary><span class="step-number" aria-hidden="true">03</span>展開原文與繁中對照</summary>
      <ol class="transcript-lines" role="list">${dialogue.lines.map(([speaker, en, zh]) => `<li>
        <span class="speaker"${dialogue.speakersLang ? ' lang="en"' : ""}>${html(dialogue.speakers[speaker])}</span>
        <div><p lang="en">${html(en)}</p><p>${prose(zh)}</p></div>
      </li>`).join("")}</ol>
    </details>
  </section>`;
}

function renderDrills(lesson) {
  return `<section class="lesson-section" aria-labelledby="drills-title">
    <div class="step-heading"><span class="step-number" aria-hidden="true">04</span><h2 id="drills-title">${lesson.path === "conversation" ? "換詞跟讀" : "聽音跟讀"}</h2></div>
    <p class="section-intro">${prose(lesson.drillPrompt)}</p>
    <ol class="drill-list" role="list">${lesson.drills.map(({ en, zh, note }, index) => `<li class="practice-row" data-audio-container>
      <div><p lang="en" id="drill-${index + 1}">${html(en)}</p><p>${prose(zh)}</p>${note ? `<small>${prose(note)}</small>` : ""}</div>
      ${clipButton(`drill-${index + 1}`, "播放例句", `drill-${index + 1}`)}<p class="audio-message" data-audio-message hidden></p>
    </li>`).join("")}</ol>
  </section>`;
}

function renderGrammar({ context, examples, rule, caption, headings = ["用法", "句型", "例句"], patterns, note, comparisons }) {
  return `<section class="lesson-section" aria-labelledby="grammar-examples-title">
    <div class="step-heading"><span class="step-number" aria-hidden="true">01</span><h2 id="grammar-examples-title">生活例句</h2></div>
    <p class="section-intro">${prose(context)}</p>
    <ol class="grammar-examples transcript-lines" role="list">${examples.map(({ speaker, en, zh }) => `<li>
      <span class="speaker">${html(speaker)}</span><div><p lang="en">${html(en)}</p><p>${prose(zh)}</p></div>
    </li>`).join("")}</ol>
  </section>
  <section class="lesson-section" aria-labelledby="grammar-rule-title">
    <div class="step-heading"><span class="step-number" aria-hidden="true">02</span><h2 id="grammar-rule-title">繁中拆解</h2></div>
    <p class="section-intro">${prose(rule)}</p>
    <table class="grammar-patterns">
      <caption>${prose(caption)}</caption>
      <thead><tr>${headings.map((heading) => `<th scope="col">${prose(heading)}</th>`).join("")}</tr></thead>
      <tbody>${patterns.map(({ label, form, example, zh }) => `<tr>
        <th scope="row">${prose(label)}</th><td class="grammar-form">${prose(form)}</td>
        <td>${english(example)}<small>${prose(zh)}</small></td>
      </tr>`).join("")}</tbody>
    </table>
    <p class="grammar-note">${prose(note)}</p>
  </section>
  <section class="lesson-section" aria-labelledby="grammar-comparison-title">
    <div class="step-heading"><span class="step-number" aria-hidden="true">03</span><h2 id="grammar-comparison-title">易混句比較</h2></div>
    <ul class="grammar-comparisons" role="list">${comparisons.map(({ title, lines, explanation }) => `<li>
      <h3>${prose(title)}</h3>
      <dl>${lines.map(([label, en]) => `<div><dt>${prose(label)}</dt><dd lang="en">${html(en)}</dd></div>`).join("")}</dl>
      <p>${prose(explanation)}</p>
    </li>`).join("")}</ul>
  </section>`;
}

function renderQuestion(lesson, question) {
  const { id, title, en, prompt, artifact, options, multiline, listen } = question;
  const control = options ? `<fieldset aria-describedby="${id}-prompt"><legend>選擇答案（必填）</legend>
    ${options.map(([key, optionEn, zh]) => `<label class="option" for="${id}-${key}">
      <input type="radio" name="answer" value="${key}" id="${id}-${key}" aria-invalid="false" required>
      <span>${optionEn ? english(optionEn) : ""}${optionEn && zh ? "　" : ""}${zh ? prose(zh) : ""}</span>
    </label>`).join("")}</fieldset>` : `<label class="answer-label" for="${id}-answer">用英文作答（必填）</label>
    ${multiline ? `<textarea rows="3"` : `<input type="text"`} id="${id}-answer" name="answer" lang="en"
      maxlength="${multiline ? 500 : 220}" aria-describedby="${id}-prompt" aria-invalid="false" required${multiline ? `></textarea>` : ` enterkeyhint="done">`}`;
  return `<form class="question" aria-labelledby="${id}-title" action="${courseLink(lesson.id)}" method="post" novalidate>
    <div class="question-heading"><h3 id="${id}-title">${html(title)}</h3>
      <span class="status-chip is-complete" data-question-status="${id}" data-question-lesson="${lesson.id}" hidden>已通過</span></div>
    ${renderArtifact(artifact)}
    ${en || listen ? `<div class="role-cue" data-audio-container>
      ${en ? `<p lang="en" id="${id}-cue">${html(en)}</p>` : `<p id="${id}-cue">${html(listen.label)}</p>`}
      ${clipButton(id, en ? "播放對方的話" : "播放題目音訊", `${id}-cue`)}
      <p class="audio-message" data-audio-message hidden></p>
    </div>` : ""}
    <p class="question-prompt" id="${id}-prompt">${prose(prompt)}</p>
    ${listen ? `<details class="listen-fallback"><summary>查看題目原文</summary><p>${english(listen.text)}</p></details>` : ""}
    ${control}
    <button class="button button-primary check-button" type="submit">檢查答案</button>
    <div class="feedback" id="${id}-feedback" data-feedback hidden></div>
  </form>`;
}

function renderLesson(lesson) {
  const group = paths[lesson.path];
  const next = group.lessons[group.lessons.findIndex(({ id }) => id === lesson.id) + 1];
  const related = findCourse(lesson.relatedLesson);
  const grammar = lesson.grammar;
  document.title = `${lesson.title}｜日常英語`;
  main.insertAdjacentHTML("beforeend", `${breadcrumbs([[group.title, pathLink(lesson.path)], [lesson.title]])}
    <div class="lesson-layout">
      ${renderDirectory(lesson)}
      <article class="lesson-content">
        <header class="lesson-header">
          <p class="lesson-kicker">${group.title}・第 ${pad(lesson.number)} 課</p>
          <h1>${html(lesson.title)}</h1><p class="lesson-goal">${prose(lesson.goal)}</p>
          <div class="lesson-header-bottom"><span class="meta">約 ${lesson.minutes ?? 8} 分鐘</span>
            <span class="status-chip" data-lesson-status="${lesson.id}"></span></div>
        </header>
        ${grammar ? renderGrammar(grammar) : `
        <section class="lesson-section task-section" aria-labelledby="task-title">
          <div class="step-heading"><span class="step-number" aria-hidden="true">01</span><h2 id="task-title">看任務</h2></div>
          <p class="section-intro">${prose(lesson.task)}</p>
          ${renderArtifact(lesson.artifact)}
        </section>
        ${renderDialogue(lesson)}
        ${renderDrills(lesson)}`}
        <section class="lesson-section" aria-labelledby="practice-title">
          <div class="step-heading"><span class="step-number" aria-hidden="true">${grammar ? "04" : "05"}</span><h2 id="practice-title">${group.practiceTitle}</h2></div>
          ${lesson.practice.map((question) => renderQuestion(lesson, question)).join("")}
        </section>
        <section class="lesson-section final-section" aria-labelledby="final-title">
          <div class="step-heading"><span class="step-number" aria-hidden="true">${grammar ? "05" : "06"}</span><h2 id="final-title">${grammar ? "新情境任務" : "完成任務"}</h2></div>
          ${renderQuestion(lesson, lesson.final)}
        </section>
        <div class="lesson-end">
          <p id="lesson-progress-text" data-lesson-progress="${lesson.id}"></p>
          <progress aria-labelledby="lesson-progress-text" max="${questionsFor(lesson).length}" data-lesson-progress="${lesson.id}"></progress>
          <p>本課題目全部通過後，課程會標記為已完成。</p>
          <div class="end-links"><a href="${pathLink(lesson.path)}">回課程列表</a>
            ${next ? `<a class="button button-primary" href="${courseLink(next.id)}">下一課：${html(next.title)} ${arrow}</a>` : ""}
            ${related ? `<a href="${courseLink(related.id)}">續練會話・${html(related.title)} ${arrow}</a>` : ""}</div>
        </div>
      </article>
    </div>`);
  const questions = questionsFor(lesson);
  for (const question of questions) {
    const form = document.getElementById(`${question.id}-title`).closest("form");
    bindQuestion(form, lesson, question);
  }
  if (lesson.dialogue) bindAudio(lesson);
}

function bindQuestion(form, lesson, question) {
  const feedback = form.querySelector("[data-feedback]");
  const controls = [...form.querySelectorAll("[name=answer]")];

  function updateInputState(invalid) {
    for (const control of controls) {
      control.setAttribute("aria-invalid", String(invalid));
      const describedBy = control.type === "radio" ? [] : [`${question.id}-prompt`];
      if (invalid) describedBy.push(feedback.id);
      if (describedBy.length) control.setAttribute("aria-describedby", describedBy.join(" "));
      else control.removeAttribute("aria-describedby");
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = new FormData(form).get("answer")?.trim();
    feedback.hidden = false;
    updateInputState(!value);
    if (!value) {
      feedback.dataset.result = "retry";
      feedback.textContent = question.options ? "請先選擇一個答案。" : "請先輸入英文答案。";
      if (document.activeElement === controls[0]) announce(feedback);
      else controls[0].focus();
      return;
    }

    const correct = answerIsCorrect(question, value);
    feedback.dataset.result = correct ? "pass" : "retry";
    const { justCompleted, unsaved } = correct ? recordPass(lesson, question) : {};
    feedback.innerHTML = `<p><strong>${correct ? "答對了。" : "再試一次。"}</strong> ${prose(correct ? question.explanation : question.retry)}</p>
      <p>${correct ? "參考答案" : "參考說法"}：${english(question.model)}</p>
      ${justCompleted ? "<p><strong>本課已完成。</strong></p>" : ""}
      ${unsaved ? "<p>瀏覽器無法儲存本次進度。</p>" : ""}`;
    announce(feedback);
  });
  form.addEventListener("input", () => {
    updateInputState(false);
    feedback.hidden = true;
    announcement.replaceChildren();
  });
}

function bindAudio(lesson) {
  const player = main.querySelector("audio");
  const transcript = [...main.querySelectorAll(".transcript-lines li")];
  const cues = dialogueCues[lesson.id] ?? [];
  let currentLine = -1;
  let currentClip;

  function showAudioError(container) {
    const message = container.querySelector("[data-audio-message]");
    message.textContent = "目前無法播放音訊，你仍可以讀原文並完成練習。";
    message.hidden = false;
    announce(message);
  }

  function stopClip() {
    if (!currentClip) return;
    const { audio, button } = currentClip;
    currentClip = undefined;
    audio.pause();
    button.removeAttribute("data-playing");
    button.querySelector("[data-clip-label]").textContent = button.dataset.playLabel;
  }

  function updateTranscript() {
    const line = player.ended || player.error || player.currentTime === 0
      ? -1 : cues.findIndex(([start, end]) => player.currentTime >= start && player.currentTime < end);
    if (line === currentLine) return;
    transcript[currentLine]?.removeAttribute("aria-current");
    transcript[line]?.setAttribute("aria-current", "true");
    currentLine = line;
  }

  player.addEventListener("play", () => {
    stopClip();
    player.parentElement.querySelector("[data-audio-message]").hidden = true;
  });
  player.addEventListener("error", () => showAudioError(player.parentElement));
  for (const event of ["timeupdate", "seeked", "ended"]) player.addEventListener(event, updateTranscript);
  for (const button of main.querySelectorAll("[data-clip]")) {
    button.addEventListener("click", async () => {
      const alreadyPlaying = currentClip?.button === button;
      stopClip();
      if (alreadyPlaying) return;
      player.pause();
      const container = button.closest("[data-audio-container]");
      container.querySelector("[data-audio-message]").hidden = true;
      const audio = new Audio(audioSource(lesson, button.dataset.clip));
      currentClip = { audio, button };
      button.dataset.playing = "";
      button.querySelector("[data-clip-label]").textContent = "停止播放";
      audio.addEventListener("ended", () => { if (currentClip?.audio === audio) stopClip(); });
      const onError = () => {
        if (currentClip?.audio !== audio) return;
        stopClip();
        showAudioError(container);
      };
      audio.addEventListener("error", onError, { once: true });
      try {
        await audio.play();
      } catch {
        onError();
      }
    });
  }
}

const params = new URLSearchParams(location.search);
const course = findCourse(params.get("course"));
const path = params.get("path");
const guide = params.get("guide");
if (course) renderLesson(course);
else if (Object.hasOwn(paths, path)) renderPath(path);
else if (params.has("guide")) renderGuide(Object.hasOwn(learningRoutes, guide) ? guide : "phonics");
else renderHome();
syncProgress();
