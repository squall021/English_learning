import { conversationTopics, lessons, paths } from "../courses/index.mjs";
import { readings } from "../courses/reading.mjs";
import { answerIsCorrect } from "./answers.mjs";
import { learningRoutes } from "./learning-guide.mjs";
import { firstPending, guideSteps, resumeTarget } from "./learning-flow.mjs";
import { buildCatalog, searchCatalog } from "./catalog.mjs";
import { legacyProgressKey, progressKeyPrefix, questionsFor, readProgress, savePass } from "./progress.mjs";
import { dialogueCues } from "../assets/audio/cues.mjs";

const main = document.querySelector("main");
const announcement = document.querySelector("#announcement");
const recentCourseKey = "english-learning:recent-course:v1";
const recentGuideKey = "english-learning:recent-guide:v1";
const courseLink = (id, route) => `?course=${encodeURIComponent(id)}${route ? `&route=${encodeURIComponent(route)}` : ""}`;
const pathLink = (path) => `?path=${encodeURIComponent(path)}`;
const guideLink = (path) => `?guide=${encodeURIComponent(path)}`;
const readingLink = (id) => id ? `?reading=${encodeURIComponent(id)}` : "?reading";
const practiceLink = "?practice";
const findCourse = (id) => lessons.find((lesson) => lesson.id === id);
const audioSource = (lesson, track) => `assets/audio/${lesson.id}/${track}.mp3`;
const pad = (number) => String(number).padStart(2, "0");
const arrow = '<span aria-hidden="true">→</span>';
const escapeChars = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const html = (value) => String(value).replace(/[&<>"']/gu, (character) => escapeChars[character]);
const english = (value) => `<span lang="en">${html(value)}</span>`;
const prose = (value) => value.split("`").map((part, index) => index % 2 ? english(part) : html(part)).join("");

let progress = {};
let storageAvailable = true;
const unsavedPasses = new Map();

function addPass(lessonId, questionId) {
  const passed = progress[lessonId] ??= [];
  if (!passed.includes(questionId)) passed.push(questionId);
}

function loadProgress() {
  try {
    progress = readProgress(localStorage, lessons);
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  for (const [questionId, lessonId] of unsavedPasses) addPass(lessonId, questionId);
}
loadProgress();

const passedCount = (lesson) => progress[lesson.id]?.length ?? 0;
const isComplete = (lesson) => passedCount(lesson) === questionsFor(lesson).length;
const statusText = (lesson) => isComplete(lesson) ? "已完成" : passedCount(lesson) ? "練習中" : "尚未開始";

function announce(content, extra) {
  announcement.replaceChildren(...Array.from(content.childNodes, (node) => node.cloneNode(true)));
  if (extra) announcement.append(" ", extra);
}

function syncProgress() {
  const total = lessons.filter(isComplete).length;
  const siteProgress = document.querySelector("#site-progress");
  siteProgress.textContent = `已完成 ${total}／${lessons.length} 課`;
  siteProgress.hidden = false;
  document.querySelector("#storage-note").textContent = storageAvailable && !unsavedPasses.size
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
  syncHomeResume();
  if (course) {
    const jump = main.querySelector(".practice-jump");
    const index = firstPending(course, progress);
    jump.textContent = index < 0 ? "複習練習題 ↓" : passedCount(course) ? `繼續第 ${index + 1} 題 ↓` : "前往練習 ↓";
  }
}

function rememberCourse(lesson) {
  try {
    localStorage.setItem(recentCourseKey, lesson.id);
    const route = params.get("route");
    if (guideSteps(route, lesson).length) localStorage.setItem(recentGuideKey, route);
    else localStorage.removeItem(recentGuideKey);
  } catch {
    // 無法儲存時，仍可從首頁選課。
  }
}

function syncHomeResume() {
  const link = document.querySelector("#home-primary");
  if (!link) return;
  let recentCourse;
  let route;
  try {
    recentCourse = findCourse(localStorage.getItem(recentCourseKey));
    route = localStorage.getItem(recentGuideKey);
  } catch {
    // 無法讀取時，使用當頁已有的進度。
  }
  const { lesson, route: targetRoute, allDone } = resumeTarget(progress, recentCourse, route);
  const completed = recentCourse && isComplete(recentCourse);
  const partial = lesson && !allDone && passedCount(lesson) > 0;
  let label = "找到我的第一課";
  if (allDone) label = "開始複習";
  else if (partial) label = `繼續第 ${firstPending(lesson, progress) + 1} 題`;
  else if (completed) label = lesson ? "開始下一課" : "探索其他課程";
  else if (lesson) label = "繼續上次的課";
  link.href = lesson ? courseLink(lesson.id, targetRoute) + (partial ? "#resume" : "") : "#choose-first-lesson";
  link.firstElementChild.textContent = label;
  link.lastElementChild.textContent = lesson ? "→" : "↓";
  const note = document.querySelector("#home-resume");
  const details = [];
  if (allDone) details.push(`全部 ${lessons.length} 課已完成`);
  if (lesson) details.push(`${paths[lesson.path].title} ${pad(lesson.number)}　${lesson.title}`);
  if (partial) details.push(`已通過 ${passedCount(lesson)}／${questionsFor(lesson).length} 題`);
  note.textContent = details.join("\n");
  note.hidden = !details.length;
  const review = document.querySelector("#home-review");
  review.hidden = !completed || allDone;
  if (!review.hidden) {
    review.href = courseLink(recentCourse.id, guideSteps(route, recentCourse).length ? route : undefined);
    review.textContent = `複習上次的課：${recentCourse.title}`;
  }
}

function recordPass(lesson, question) {
  loadProgress();
  const wasComplete = isComplete(lesson);
  if (!progress[lesson.id]?.includes(question.id)) {
    addPass(lesson.id, question.id);
    unsavedPasses.set(question.id, lesson.id);
  }
  for (const [questionId, lessonId] of unsavedPasses) {
    try {
      savePass(localStorage, lessonId, questionId);
      unsavedPasses.delete(questionId);
    } catch {
      // 當頁繼續顯示通過紀錄，下次答對時重試儲存。
    }
  }
  syncProgress();
  return { justCompleted: !wasComplete && isComplete(lesson), unsaved: unsavedPasses.has(question.id) };
}

function refreshProgress() {
  loadProgress();
  syncProgress();
}

window.addEventListener("storage", (event) => {
  if (event.key === recentCourseKey || event.key === recentGuideKey) {
    syncHomeResume();
    return;
  }
  if (event.key === null) {
    progress = {};
    unsavedPasses.clear();
  }
  if (event.key === null || event.key === legacyProgressKey || event.key.startsWith(progressKeyPrefix)) {
    refreshProgress();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refreshProgress();
});
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  if (course) rememberCourse(course);
  refreshProgress();
});

function lessonCards(items) {
  return `<ol class="lesson-grid" role="list">${items.map((lesson) => `
    <li data-catalog-lesson="${lesson.id}">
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
    <div class="home-route-links">
      <a class="guide-inline-link" href="${pathLink("conversation")}">我想直接找生活情境 ${arrow}</a>
      <a class="guide-inline-link" href="${courseLink("cafe-order")}">試學咖啡店點餐 ${arrow}</a>
    </div>
  </section>`;
}

function renderHome() {
  main.insertAdjacentHTML("beforeend", `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="hero-kicker">給入門與重新起步的你</p>
        <h1 id="hero-title">把英語，<br>用在日常<span>。</span></h1>
        <p>從一杯咖啡、一段問路開始。每堂課練一個生活情境。</p>
        <p class="home-resume" id="home-resume" hidden></p>
        <div class="hero-actions">
          <a class="button button-accent" id="home-primary" href="#choose-first-lesson" aria-describedby="home-resume"><span>找到我的第一課</span><span aria-hidden="true">↓</span></a>
          <a class="button button-outline" href="${practiceLink}">今天練 3 題 ${arrow}</a>
        </div>
        <a class="home-review" id="home-review" hidden></a>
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
                <h3${first ? ' id="guide-first-course"' : ""}>${first ? title : `<a href="${courseLink(id, key)}">${title} ${arrow}</a>`}</h3>
                <p>${prose(task)}</p>
                ${first ? `<a class="button button-primary" href="${courseLink(id, key)}" aria-describedby="guide-first-course">開始第一課 ${arrow}</a>` : ""}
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
        <div><dt>查看逐句原文</dt><dd>點「展開原文與繁中對照」後，可以重播任一句，或先隱藏中文練習。</dd></div>
        <div><dt>確認完成狀態</dt><dd>本課題目全部通過後，課程頁和課程列表會顯示「已完成」。</dd></div>
        <div><dt>接續上次進度</dt><dd>用同一個瀏覽器回到首頁，可從第一個尚未通過的題目繼續。完成後可接著上課或複習。</dd></div>
      </dl>
    </section>`);
}

function renderPath(key) {
  const path = paths[key];
  const topics = key === "conversation" ? Object.keys(conversationTopics) : [];
  document.title = `${path.title}｜日常英語`;
  document.querySelector(`[data-nav="${key}"]`).setAttribute("aria-current", "page");
  main.insertAdjacentHTML("beforeend", `${breadcrumbs([[path.title]])}
    <header class="catalog-header path-${key}">
      <h1>${html(path.title)}</h1><p>${html(path.description)}</p>
    </header>
    <section class="catalog-list" aria-labelledby="catalog-title">
      <div class="section-heading"><h2 id="catalog-title">課程列表</h2><span class="meta" id="catalog-count" role="status">${path.lessons.length} 堂課</span></div>
      ${key === "phonics" ? "" : `<search class="catalog-controls" aria-label="查找${path.title}課程">
        <div><label for="catalog-query">搜尋${key === "grammar" ? "文法" : "會話"}課程</label>
          <input id="catalog-query" type="search" maxlength="80" placeholder="${key === "grammar" ? "例如：for since、持續多久" : "例如：外帶、訂位"}" spellcheck="false">
        </div>
        ${topics.length ? `<div><label for="catalog-topic">生活情境</label>
          <select id="catalog-topic"><option value="">全部情境</option>${topics.map((topic) => `<option>${html(topic)}</option>`).join("")}</select></div>` : ""}
      </search>
      <div id="catalog-empty" class="catalog-empty" hidden>
        <p>找不到符合的課程。可以試試${topics.length ? "「外帶」或「訂位」" : "「be 動詞」或「現在完成式」"}，也可以輸入課號，例如「01」。</p>
        <button type="button" class="button button-primary">清除篩選，顯示全部課程</button>
      </div>`}
      ${lessonCards(path.lessons)}
    </section>`);
  if (key !== "phonics") bindCatalog(path.lessons);
}

function bindCatalog(items) {
  const query = main.querySelector("#catalog-query");
  const topic = main.querySelector("#catalog-topic");
  const countLabel = main.querySelector("#catalog-count");
  const empty = main.querySelector("#catalog-empty");
  const catalog = buildCatalog(items);
  const grid = main.querySelector(".lesson-grid");
  const cards = new Map([...grid.children].map(card => [card.dataset.catalogLesson, card]));

  function filter() {
    const members = topic?.value ? conversationTopics[topic.value] : null;
    const results = searchCatalog(catalog, query.value, members);
    const count = results.length;
    const visible = new Set(results.map(item => item.id));
    for (const [id, card] of cards) card.hidden = !visible.has(id);
    // DOM 與畫面使用同一順序，Tab 也會先經過標題符合的課程。
    results.forEach(({ id }, i) => {
      const card = cards.get(id);
      if (grid.children[i] !== card) grid.insertBefore(card, grid.children[i]);
    });
    const label = `${count} 堂課`;
    if (countLabel.textContent !== label) countLabel.textContent = label;
    empty.hidden = count !== 0;
  }

  query.addEventListener("input", (event) => { if (!event.isComposing) filter(); });
  query.addEventListener("compositionend", filter);
  empty.querySelector("button").addEventListener("click", () => {
    query.value = "";
    if (topic) topic.value = "";
    filter();
    query.focus();
  });
  topic?.addEventListener("change", filter);
  window.addEventListener("pageshow", filter);
  filter();
}

function renderDirectory(lesson) {
  const group = paths[lesson.path];
  return `<aside class="directory">
    <details>
      <summary>課程目錄</summary>
      <nav aria-label="${group.title}課程目錄"><ol role="list">${group.lessons.map((item) => `<li>
        <a href="${courseLink(item.id)}" ${item.id === lesson.id ? 'aria-current="page"' : ""}>
          <span class="directory-number" aria-hidden="true">${pad(item.number)}</span>
          <span>${html(item.title)}<small data-lesson-status="${item.id}"></small></span>
        </a></li>`).join("")}</ol></nav>
    </details>
  </aside>`;
}

function bindDirectory() {
  const wide = matchMedia("(min-width: 70rem)");
  const directory = main.querySelector(".directory details");
  const summary = directory.querySelector("summary");
  function adapt() {
    if (!wide.matches && directory.contains(document.activeElement)) summary.focus();
    directory.open = wide.matches;
  }
  adapt();
  wide.addEventListener("change", adapt);
  // 手動展開或收合後，這一頁以學習者的選擇為準。
  summary.addEventListener("click", () => wide.removeEventListener("change", adapt), { once: true });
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

function clipButton(source, label, descriptionId) {
  return `<button class="clip-button" type="button" data-clip="${html(source)}" data-play-label="${html(label)}"
    aria-describedby="${descriptionId}"><span class="play-icon" aria-hidden="true"></span><span data-clip-label>${html(label)}</span></button>`;
}

function renderDialogue(lesson) {
  const { dialogue } = lesson;
  const isConversation = lesson.path === "conversation";
  const audioLabel = isConversation ? "情境對話音訊" : "發音示範音訊";
  const cues = dialogueCues[lesson.id] ?? [];
  const source = audioSource(lesson, "dialogue");
  return `<section class="lesson-section" aria-labelledby="dialogue-title">
    <div class="step-heading"><span class="step-number" aria-hidden="true">02</span><h2 id="dialogue-title">${isConversation ? "聽短對話" : "聽示範"}</h2></div>
    <figure class="player">
      <figcaption><strong id="audio-title">${audioLabel}</strong><span>${prose(dialogue.tip)}</span></figcaption>
      <audio controls preload="metadata" src="${source}" aria-labelledby="audio-title" aria-details="transcript"></audio>
      <p class="audio-message" data-audio-message hidden></p>
    </figure>
    <details class="transcript" id="transcript">
      <summary><span class="step-number" aria-hidden="true">03</span>展開原文與繁中對照</summary>
      <div class="transcript-controls"><label><input type="checkbox" id="hide-translation" aria-controls="transcript-lines"> 隱藏中文翻譯</label></div>
      <ol class="transcript-lines" id="transcript-lines" role="list">${dialogue.lines.map(([speaker, en, zh], index) => {
        const cue = cues[index];
        const lineId = `transcript-line-${index + 1}`;
        return `<li class="dialogue-line" data-transcript-line="${index}" data-audio-container>
          <span class="speaker"${dialogue.speakersLang ? ' lang="en"' : ""}>${html(dialogue.speakers[speaker])}</span>
          <div><p lang="en" id="${lineId}">${html(en)}</p><p data-translation>${prose(zh)}</p></div>
          ${cue ? `${clipButton(`${source}#t=${cue.join(",")}`, `播放第 ${index + 1} 句`, lineId)}
            <p class="audio-message" data-audio-message hidden></p>` : ""}
        </li>`;
      }).join("")}</ol>
    </details>
  </section>`;
}

function renderDrills(lesson) {
  return `<section class="lesson-section" aria-labelledby="drills-title">
    <div class="step-heading"><span class="step-number" aria-hidden="true">04</span><h2 id="drills-title">${lesson.path === "conversation" ? "換詞跟讀" : "聽音跟讀"}</h2></div>
    <p class="section-intro">${prose(lesson.drillPrompt)}</p>
    <ol class="drill-list" role="list">${lesson.drills.map(({ en, zh, note }, index) => `<li class="practice-row" data-audio-container>
      <div><p lang="en" id="drill-${index + 1}">${html(en)}</p><p>${prose(zh)}</p>${note ? `<small>${prose(note)}</small>` : ""}</div>
      ${clipButton(audioSource(lesson, `drill-${index + 1}`), "播放例句", `drill-${index + 1}`)}<p class="audio-message" data-audio-message hidden></p>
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

function renderQuestion(question, { lesson, action = courseLink(lesson.id), tracked = true }) {
  const { id, title, en, prompt, artifact, options, multiline, listen } = question;
  const control = options ? `<fieldset aria-describedby="${id}-prompt"><legend>選擇答案（必填）</legend>
    ${options.map(([key, optionEn, zh]) => `<label class="option" for="${id}-${key}">
      <input type="radio" name="answer" value="${key}" id="${id}-${key}" aria-invalid="false" required>
      <span>${optionEn ? english(optionEn) : ""}${optionEn && zh ? "　" : ""}${zh ? prose(zh) : ""}</span>
    </label>`).join("")}</fieldset>` : `<label class="answer-label" for="${id}-answer">用英文作答（必填）</label>
    ${multiline ? `<textarea rows="3"` : `<input type="text"`} id="${id}-answer" name="answer" lang="en"
      maxlength="${multiline ? 500 : 220}" aria-describedby="${id}-prompt" aria-invalid="false" required${multiline ? `></textarea>` : ` enterkeyhint="done">`}`;
  return `<form class="question" aria-labelledby="${id}-title" action="${action}" method="post" novalidate>
    <div class="question-heading"><h3 id="${id}-title">${html(title)}</h3>
      ${tracked ? `<span class="status-chip is-complete" data-question-status="${id}" data-question-lesson="${lesson.id}" hidden>已通過</span>` : ""}</div>
    ${renderArtifact(artifact)}
    ${en || listen ? `<div class="role-cue" data-audio-container>
      ${en ? `<p lang="en" id="${id}-cue">${html(en)}</p>` : `<p id="${id}-cue">${html(listen.label)}</p>`}
      ${clipButton(audioSource(lesson, id), en ? "播放對方的話" : "播放題目音訊", `${id}-cue`)}
      <p class="audio-message" data-audio-message hidden></p>
    </div>` : ""}
    <p class="question-prompt" id="${id}-prompt">${prose(prompt)}</p>
    ${listen ? `<details class="listen-fallback"><summary>查看題目原文</summary><p>${english(listen.text)}</p></details>` : ""}
    ${control}
    <button class="button button-primary check-button" type="submit">檢查答案</button>
    <div class="feedback" id="${id}-feedback" data-feedback hidden></div>
  </form>`;
}

function renderLesson(lesson, route) {
  const group = paths[lesson.path];
  const next = group.lessons[group.lessons.findIndex(({ id }) => id === lesson.id) + 1];
  const [, guided] = guideSteps(route, lesson);
  const related = findCourse(lesson.relatedLesson);
  const grammar = lesson.grammar;
  document.title = `${lesson.title}｜日常英語`;
  document.querySelector(`[data-nav="${lesson.path}"]`).setAttribute("aria-current", "location");
  main.insertAdjacentHTML("beforeend", `${breadcrumbs([[group.title, pathLink(lesson.path)], [lesson.title]])}
    <div class="lesson-layout">
      ${renderDirectory(lesson)}
      <article class="lesson-content">
        <header class="lesson-header path-${lesson.path}">
          <p class="lesson-kicker">${group.title}・第 ${pad(lesson.number)} 課</p>
          <h1 id="lesson-title" tabindex="-1">${html(lesson.title)}</h1><p class="lesson-goal">${prose(lesson.goal)}</p>
          <div class="lesson-header-bottom"><span class="meta">約 ${lesson.minutes ?? 8} 分鐘</span>
            <span class="status-chip" data-lesson-status="${lesson.id}"></span>
            <a class="practice-jump" href="#practice-title">前往練習 ↓</a></div>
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
          ${lesson.practice.map((question) => renderQuestion(question, { lesson })).join("")}
        </section>
        <section class="lesson-section final-section" aria-labelledby="final-title">
          <div class="step-heading"><span class="step-number" aria-hidden="true">${grammar ? "05" : "06"}</span><h2 id="final-title">${grammar ? "新情境任務" : "完成任務"}</h2></div>
          ${renderQuestion(lesson.final, { lesson })}
        </section>
        <div class="lesson-end">
          <p id="lesson-progress-text" data-lesson-progress="${lesson.id}"></p>
          <progress aria-labelledby="lesson-progress-text" max="${questionsFor(lesson).length}" data-lesson-progress="${lesson.id}"></progress>
          <p>本課題目全部通過後，課程會標記為已完成。</p>
          <div class="end-links"><a href="${pathLink(lesson.path)}">回課程列表</a>
            ${guided ? `<a class="button button-primary" href="${courseLink(guided.id, route)}">依指南繼續：${html(guided.title)} ${arrow}</a>` : ""}
            ${next && next.id !== guided?.id ? `<a${guided ? "" : ' class="button button-primary"'} href="${courseLink(next.id)}">${guided ? "下一堂發音課" : "下一課"}：${html(next.title)} ${arrow}</a>` : ""}
            ${related ? `<a href="${courseLink(related.id)}">續練會話・${html(related.title)} ${arrow}</a>` : ""}</div>
        </div>
      </article>
    </div>`);
  bindDirectory();
  document.querySelector(".skip-link").href = "#lesson-title";
  main.querySelector(".practice-jump").addEventListener("click", (event) => {
    event.preventDefault();
    jumpToPractice(lesson);
  });
  for (const question of questionsFor(lesson)) {
    bindQuestion(question, () => recordPass(lesson, question));
  }
  if (lesson.dialogue) {
    bindAudio(lesson);
    const toggle = main.querySelector("#hide-translation");
    function syncTranslation() {
      main.querySelectorAll("[data-translation]").forEach((line) => { line.hidden = toggle.checked; });
    }
    toggle.addEventListener("change", syncTranslation);
    window.addEventListener("pageshow", syncTranslation);
    syncTranslation();
  }
}

function jumpToPractice(lesson) {
  const index = Math.max(0, firstPending(lesson, progress));
  const form = main.querySelectorAll(".question")[index];
  const control = form.querySelector("[data-clip], [name=answer]");
  control.focus({ preventScroll: true });
  form.scrollIntoView({ block: "start" });
}

function revealFeedback(feedback, summary) {
  const rect = feedback.getBoundingClientRect();
  const viewport = window.visualViewport;
  const top = viewport?.offsetTop ?? 0;
  const nav = document.querySelector(".site-nav");
  const bottom = Math.min(top + (viewport?.height ?? innerHeight),
    getComputedStyle(nav).position === "fixed" ? nav.getBoundingClientRect().top : innerHeight);
  const end = summary ? summary.getBoundingClientRect().bottom : rect.bottom;
  if (rect.top < top) window.scrollBy(0, rect.top - top - 12);
  else if (end > bottom) window.scrollBy(0, Math.min(rect.top - top - 12, end - bottom + 12));
}

function bindQuestion(question, onPass) {
  const form = document.getElementById(`${question.id}-title`).closest("form");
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
      revealFeedback(feedback);
      return;
    }

    const correct = answerIsCorrect(question, value);
    feedback.dataset.result = correct ? "pass" : "retry";
    const { justCompleted, unsaved, summary, message } = (correct ? onPass?.(form) : undefined) ?? {};
    feedback.innerHTML = `<p><strong>${correct ? "答對了。" : "再試一次。"}</strong> ${prose(correct ? question.explanation : question.retry)}</p>
      <p>${correct ? "參考答案" : "參考說法"}：${english(question.model)}</p>
      ${justCompleted ? "<p><strong>本課已完成。</strong></p>" : ""}
      ${unsaved ? "<p>瀏覽器無法儲存本次進度。</p>" : ""}`;
    announce(feedback, message);
    revealFeedback(feedback, summary);
  });
  form.addEventListener("input", () => {
    updateInputState(false);
    feedback.hidden = true;
    announcement.replaceChildren();
  });
}

function bindAudio(lesson) {
  const player = main.querySelector(".player audio");
  const transcript = [...main.querySelectorAll("[data-transcript-line]")];
  const cues = dialogueCues[lesson?.id] ?? [];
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
    updateTranscript();
  }

  function updateTranscript() {
    let line = -1;
    if (currentClip) line = currentClip.line;
    else if (player && !player.paused && !player.ended && !player.error) {
      line = cues.findIndex(([start, end]) => player.currentTime >= start && player.currentTime < end);
    }
    if (line === currentLine) return;
    transcript[currentLine]?.removeAttribute("aria-current");
    transcript[line]?.setAttribute("aria-current", "true");
    currentLine = line;
  }

  player?.addEventListener("play", () => {
    stopClip();
    player.parentElement.querySelector("[data-audio-message]").hidden = true;
    updateTranscript();
  });
  player?.addEventListener("error", () => showAudioError(player.parentElement));
  for (const event of ["timeupdate", "seeked", "pause", "ended"]) player?.addEventListener(event, updateTranscript);
  window.addEventListener("pagehide", stopClip);
  for (const button of main.querySelectorAll("[data-clip]")) {
    button.addEventListener("click", async () => {
      const alreadyPlaying = currentClip?.button === button;
      stopClip();
      if (alreadyPlaying) return;
      player?.pause();
      const container = button.closest("[data-audio-container]");
      container.querySelector("[data-audio-message]").hidden = true;
      const audio = new Audio(button.dataset.clip);
      const line = Number(button.closest("[data-transcript-line]")?.dataset.transcriptLine ?? -1);
      currentClip = { audio, button, line };
      button.dataset.playing = "";
      button.querySelector("[data-clip-label]").textContent = "停止播放";
      updateTranscript();
      const onFinish = () => { if (currentClip?.audio === audio) stopClip(); };
      audio.addEventListener("ended", onFinish, { once: true });
      audio.addEventListener("pause", onFinish, { once: true });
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

function renderQuickPractice() {
  const selection = [
    ["numbers-hours", "hours-fifteen"],
    ["cafe-order", "cafe-service"],
    ["numbers-hours", "hours-saturday"],
  ].map(([lessonId, questionId]) => {
    const lesson = findCourse(lessonId);
    return { lesson, question: questionsFor(lesson).find(({ id }) => id === questionId) };
  });
  document.title = "今天練 3 題｜日常英語";
  main.insertAdjacentHTML("beforeend", `${breadcrumbs([["今天練 3 題"]])}
    <article class="supplement-content">
      <header class="catalog-header">
        <h1>今天練 3 題</h1><p>約 3 分鐘，練數字聽辨、點餐接話和讀營業告示。</p>
      </header>
      <section class="lesson-section" aria-labelledby="quick-title">
        <h2 id="quick-title">練習題</h2>
        <p class="section-intro" id="quick-count">本次通過 0／3 題</p>
        ${selection.map(({ lesson, question }) => renderQuestion(question, { lesson, action: practiceLink, tracked: false })).join("")}
      </section>
      <div class="lesson-end"><div class="end-links">
        <a href="./">回首頁</a><a href="${readingLink()}">接著練生活閱讀 ${arrow}</a>
      </div></div>
    </article>`);
  const passed = new Set();
  const count = main.querySelector("#quick-count");
  for (const { question } of selection) {
    bindQuestion(question, (form) => {
      if (passed.has(question.id)) return;
      passed.add(question.id);
      count.textContent = `本次通過 ${passed.size}／3 題${passed.size === selection.length ? "，練習完成" : ""}`;
      if (passed.size < selection.length) return { message: count.textContent };
      form.insertAdjacentHTML("afterend", `<section id="quick-summary" aria-labelledby="quick-complete">
        <h2 id="quick-complete">今天的練習完成了！</h2>
        <p><strong>通過 3／3 題</strong> · 數字聽辨、點餐接話、營業時間閱讀</p>
        <div class="end-links"><a class="button button-primary" href="${practiceLink}">再練一次</a>
          <a href="${readingLink()}">接著練生活閱讀 ${arrow}</a></div>
      </section>`);
      main.querySelector(".lesson-end").hidden = true;
      return { summary: main.querySelector("#quick-summary"), message: count.textContent };
    });
  }
  bindAudio();
}

function renderReading(reading) {
  const title = "生活閱讀";
  document.querySelector('[data-nav="reading"]').setAttribute("aria-current", reading ? "location" : "page");
  document.title = `${reading?.title ?? title}｜日常英語`;
  if (!reading) {
    main.insertAdjacentHTML("beforeend", `${breadcrumbs([[title]])}
      <header class="catalog-header path-reading">
        <h1>${title}</h1><p>每篇約 2 分鐘，從菜單、車站公告和簡訊找出你需要的資訊。</p>
      </header>
      <section class="catalog-list" aria-labelledby="reading-list-title">
        <div class="section-heading"><h2 id="reading-list-title">閱讀練習</h2><span class="meta">${readings.length} 篇</span></div>
        <ul class="lesson-grid" role="list">${readings.map(({ id, title, goal }) => `<li>
          <a class="lesson-card" href="${readingLink(id)}"><h3>${html(title)}</h3><p>${prose(goal)}</p>
          <span class="card-arrow" aria-hidden="true">↗</span></a>
        </li>`).join("")}</ul>
      </section>`);
    return;
  }
  const related = findCourse(reading.relatedLesson);
  const action = readingLink(reading.id);
  main.insertAdjacentHTML("beforeend", `${breadcrumbs([[title, readingLink()], [reading.title]])}
    <article class="supplement-content">
      <header class="lesson-header path-reading"><p class="lesson-kicker">${title}・約 2 分鐘</p>
        <h1>${html(reading.title)}</h1><p class="lesson-goal">${prose(reading.goal)}</p>
      </header>
      <section class="lesson-section" aria-labelledby="reading-task-title">
        <h2 id="reading-task-title">讀資訊</h2><p class="section-intro">${prose(reading.task)}</p>
        ${renderArtifact(reading.artifact)}
        ${reading.note ? `<p class="section-intro" lang="en">${html(reading.note)}</p>` : ""}
        <details class="listen-fallback"><summary>查看繁中提示</summary><p>${prose(reading.translation)}</p></details>
      </section>
      <section class="lesson-section" aria-labelledby="reading-question-title">
        <h2 id="reading-question-title">回答問題</h2>
        ${renderQuestion(reading.question, { action, tracked: false })}
      </section>
      <div class="lesson-end"><div class="end-links">
        <a href="${readingLink()}">回閱讀列表</a><a class="button button-primary" href="${courseLink(related.id)}">續練會話・${html(related.title)} ${arrow}</a>
      </div></div>
    </article>`);
  bindQuestion(reading.question);
}

const params = new URLSearchParams(location.search);
const course = findCourse(params.get("course"));
const path = params.get("path");
const guide = params.get("guide");
if (course) {
  renderLesson(course, params.get("route"));
  rememberCourse(course);
} else if (Object.hasOwn(paths, path)) renderPath(path);
else if (params.has("guide")) renderGuide(Object.hasOwn(learningRoutes, guide) ? guide : "phonics");
else if (params.has("practice")) {
  document.querySelector('[data-nav="home"]').setAttribute("aria-current", "location");
  renderQuickPractice();
}
else if (params.has("reading")) renderReading(readings.find(({ id }) => id === params.get("reading")));
else {
  document.querySelector('[data-nav="home"]').setAttribute("aria-current", "page");
  renderHome();
}
syncProgress();
if (course && location.hash === "#resume") jumpToPractice(course);
