// 在獨立瀏覽器與隨機本機連接埠測試，避免讀寫學習者的紀錄。
const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { resolve } = require("node:path");

const channel = process.argv[2] || "chrome";
const grammar = "?course=grammar-be-verb";
const phone = { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true };
const desktop = { viewport: { width: 1440, height: 900 } };

async function run(browser, origin) {
  const errors = [];
  async function check(name, settings, test) {
    const context = await browser.newContext({ ...settings, baseURL: origin, locale: "zh-TW" });
    const p = await context.newPage();
    p.setDefaultTimeout(5000);
    p.on("pageerror", (error) => errors.push(error));
    p.on("response", (r) => { if (r.status() >= 400) errors.push(r.url()); });
    const open = async (path = "") => {
      await p.goto("/" + path);
      await p.waitForSelector("main h1");
    };
    try {
      await test(p, open);
      console.log("通過", name);
    } catch (error) {
      console.error("失敗", name, error.message);
      errors.push(error);
    } finally {
      await context.close();
    }
  }

  await check("跳過桌機長目錄並前往練習", desktop, async (p, open) => {
    await open(grammar);
    await p.keyboard.press("Tab");
    await p.keyboard.press("Enter");
    assert.equal(await p.evaluate(() => document.activeElement.tagName), "H1");
    await p.keyboard.press("Tab");
    await p.keyboard.press("Enter");
    assert.equal(await p.evaluate(() => document.activeElement.id), "grammar-be-am-answer");
  });

  await check("目錄跨欄收合時保留焦點和手動選擇", desktop, async (p, open) => {
    await open(grammar);
    const directory = p.locator(".directory details");
    const wide = () => p.setViewportSize(desktop.viewport);
    const narrow = () => p.setViewportSize({ width: 1024, height: 768 });
    await p.locator(".directory a").first().focus();
    await narrow();
    await p.waitForFunction(() => !document.querySelector(".directory details").open);
    assert.equal(await p.evaluate(() => document.activeElement.tagName), "SUMMARY");
    assert.ok((await p.locator("h1").boundingBox()).y < 500);
    await wide();
    await directory.locator("a").first().waitFor();
    await directory.locator("summary").click();
    await narrow();
    await wide();
    assert.equal(await directory.evaluate(el => el.open), false);
  });

  await check("由指南進入短母音可接到會話，一般目錄保持原序", phone, async (p, open) => {
    await open("?guide=phonics");
    await p.tap(".guide-steps .button");
    const next = p.locator(".end-links .button-primary");
    assert.match(await next.innerText(), /短母音/);
    await next.tap();
    assert.match(await next.innerText(), /打招呼與自我介紹/);
    assert.equal(await p.locator('.end-links [href="?course=letter-groups"]').count(), 1);
    await next.tap();
    assert.equal(await p.innerText("h1"), "打招呼與自我介紹");
    for (const suffix of ["", "&route=grammar", "&route=constructor"]) {
      await open("?course=short-vowels" + suffix);
      assert.match(await next.innerText(), /常見字母組合/);
    }
  });

  for (const [answer, result] of [["is", "再試一次"], ["am", "答對了"], ["", "請先輸入"]]) {
    await check("選單上方看得見回饋 " + result, phone, async (p, open) => {
      await open(grammar);
      const form = p.locator("form").first();
      await form.locator("input").fill(answer);
      const submit = form.locator(".check-button");
      await submit.evaluate(el => scrollBy(0, el.getBoundingClientRect().bottom -
        document.querySelector(".site-nav").getBoundingClientRect().top + 15));
      await submit.tap();
      const feedback = form.locator(".feedback");
      assert.ok((await feedback.innerText()).includes(result));
      const box = await feedback.boundingBox();
      assert.ok(box.y >= 0 && box.y + box.height <= (await p.locator(".site-nav").boundingBox()).y);
      if (!answer) assert.equal(await p.evaluate(() => document.activeElement.id), "grammar-be-am-answer");
    });
  }
  await check("手機短名稱和完整輔助名稱，桌機維持全名", phone, async (p, open) => {
    await open();
    const nav = p.getByRole("navigation", { name: "主要導覽" });
    assert.deepEqual((await nav.locator("a").allInnerTexts()).map(t => t.trim()),
      ["首頁", "會話", "發音", "文法", "閱讀", "指南"]);
    const link = nav.getByRole("link", { name: "發音與拼讀" });
    assert.ok(await link.evaluate(a => parseFloat(getComputedStyle(a).fontSize) >= 12));
    await p.setViewportSize(desktop.viewport);
    assert.equal((await link.innerText()).trim(), "發音與拼讀");
  });

  await check("首頁接續亂序進度，完成可前往下一課或複習", phone, async (p, open) => {
    await open();
    assert.match(await p.innerText("#home-primary"), /找到我的第一課/);
    await open(grammar);
    await open();
    assert.match(await p.innerText("#home-primary"), /繼續上次的課/);
    await p.tap("#home-primary");
    for (const [index, answer] of [[2, "Are you a new member?"], [0, "am"]]) {
      const form = p.locator("form").nth(index);
      await form.locator("input").fill(answer);
      await form.locator(".check-button").tap();
    }
    await open();
    assert.match(await p.innerText("#home-primary"), /第 2 題/);
    assert.match(await p.innerText("#home-resume"), /2／4/);
    assert.ok(await p.locator("#home-resume").evaluate(el => {
      const node = el.lastChild;
      const start = node.textContent.indexOf("已通過");
      const range = document.createRange();
      range.setStart(node, start);
      range.setEnd(node, node.textContent.length);
      return range.getBoundingClientRect().height <= parseFloat(getComputedStyle(el).lineHeight);
    }), "通過題數應在同一行");
    await p.tap("#home-primary");
    const second = p.locator("form").nth(1);
    await second.waitFor();
    assert.ok(Math.abs((await second.boundingBox()).y) < 100);
    await p.tap('[for="grammar-be-is-are-is-are"]');
    await second.locator(".check-button").tap();
    await p.fill("textarea", "I'm from Taichung. Are you a new member?");
    await p.locator(".check-button").last().tap();
    await open();
    assert.equal(await p.getAttribute("#home-primary", "href"), "?course=grammar-present-simple");
    assert.ok((await p.locator("#home-resume").boundingBox()).y < (await p.locator("#home-primary").boundingBox()).y,
      "下一課名稱應在主按鈕前，與快練按鈕分開");
    await p.getByRole("link", { name: /複習/ }).first().tap();
    assert.equal(await p.innerText("h1"), "主詞與 be 動詞");
  });

  await check("課號、中英混寫、別名、空結果復原及情境篩選", desktop, async (p, open) => {
    await open("?path=grammar");
    for (const [query, title] of [["BE動詞", "主詞與 be 動詞"], ["第 １ 課", "主詞與 be 動詞"],
      ["01", "主詞與 be 動詞"], ["簡單現在式", "現在簡單式"], ["for since", "現在完成式 for／since"]]) {
      await p.fill("#catalog-query", query);
      const visible = await p.locator(".lesson-card:visible h3").allTextContents();
      assert.ok(visible[0]?.startsWith(title), query);
    }
    await p.fill("#catalog-query", "第999課");
    await p.locator("#catalog-empty button").first().click();
    assert.equal(await p.locator(".lesson-card:visible").count(), 35);
    await open("?path=conversation");
    await p.selectOption("select", "交通");
    await p.fill("#catalog-query", "03");
    assert.equal(await p.locator(".lesson-card:visible").count(), 0);
    await p.selectOption("select", "餐飲");
    assert.equal(await p.locator(".lesson-card:visible").count(), 1);
  });

  await check("網站分頁圖示可解碼", desktop, async (p, open) => {
    await open();
    assert.ok(await p.evaluate(async () => {
      const icon = document.querySelector('link[rel="icon"]');
      if (!icon) return false;
      const img = new Image();
      img.src = icon.href;
      await img.decode();
      return img.naturalWidth > 0;
    }));
  });

  for (const order of [[0, 1, 2], [2, 1, 0]]) {
    await check("快練完成提示、去重與再練 " + order.join("→"), phone, async (p, open) => {
      await open("?practice");
      for (const i of order) {
        const form = p.locator("form").nth(i);
        if (i === 1) await form.locator("input").fill("To go, please.");
        else await form.locator('input[value="' + (i === 0 ? "fifteen" : "saturday") + '"]').check();
        await form.locator(".check-button").tap();
        if (i === order[0]) {
          await form.locator(".check-button").tap();
          assert.match(await p.innerText("#quick-count"), /1／3/);
        }
      }
      const summary = p.locator("#quick-summary");
      assert.equal(await summary.count(), 1);
      assert.match(await summary.innerText(), /3／3/);
      const rect = await summary.boundingBox();
      assert.ok(rect.y >= 0 && rect.y + rect.height <= (await p.locator(".site-nav").boundingBox()).y);
      assert.match(await p.innerText("#announcement"), /3／3/);
      await summary.getByText("再練一次").tap();
      await p.getByText(/本次通過 0／3/).waitFor();
      assert.equal(await p.locator("input:checked, .feedback:visible, #quick-summary:visible").count(), 0);
      assert.equal(await p.inputValue('input[type="text"]'), "");
      assert.equal(await p.evaluate(() => localStorage.length), 0);
    });
  }
  await check("輸入法選字完成後才篩選", desktop, async (p, open) => {
    await open("?path=grammar");
    await p.locator("#catalog-query").evaluate(el => {
      el.dispatchEvent(new CompositionEvent("compositionstart"));
      el.value = "被動";
      el.dispatchEvent(new InputEvent("input", { isComposing: true, bubbles: true }));
    });
    assert.equal(await p.locator(".lesson-card:visible").count(), 35);
    await p.dispatchEvent("#catalog-query", "compositionend");
    assert.equal(await p.locator(".lesson-card:visible").count(), 2);
  });

  await check("匯入舊版紀錄並同步另一分頁的進度", desktop, async (p, open) => {
    await open();
    const other = await p.context().newPage();
    await other.goto("/" + grammar);
    await other.evaluate(() => localStorage.setItem("english-learning:progress:v1",
      JSON.stringify({ "grammar-be-verb": ["grammar-be-am"] })));
    await p.locator("#home-primary").filter({ hasText: "第 2 題" }).waitFor();
    await other.click('[for="grammar-be-is-are-is-are"]');
    await other.locator(".check-button").nth(1).click();
    await p.locator("#home-primary").filter({ hasText: "第 3 題" }).waitFor();
    await other.close();
    await p.reload();
    assert.match(await p.innerText("#home-resume"), /2／4/);
  });

  await check("儲存失敗時提示並在下次答對重試", phone, async (p, open) => {
    await open(grammar);
    await p.evaluate(() => {
      window.originalSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = () => { throw new DOMException("儲存空間不足", "QuotaExceededError"); };
    });
    await p.fill("#grammar-be-am-answer", "am");
    await p.locator(".check-button").first().tap();
    assert.match(await p.innerText(".feedback:visible"), /無法儲存/);
    await p.evaluate(() => { Storage.prototype.setItem = window.originalSetItem; });
    await p.tap('[for="grammar-be-is-are-is-are"]');
    await p.locator(".check-button").nth(1).tap();
    await p.reload();
    assert.match(await p.innerText("#lesson-progress-text"), /2／4/);
  });
  await check("指南完成短母音後，首頁接到會話，改從一般目錄則接字母組合", phone, async (p, open) => {
    await open("?guide=phonics");
    await p.locator('.guide-steps a[href*="short-vowels"]').tap();
    await p.waitForSelector(".lesson-header");
    await p.evaluate(async () => {
      const { lessons } = await import("./courses/index.mjs");
      const lesson = lessons.find(l => l.id === "short-vowels");
      for (const [index, q] of [...lesson.practice, lesson.final].entries()) {
        const form = document.forms[index];
        form.querySelector('input[value="' + q.accept[0] + '"]').click();
        form.requestSubmit();
      }
    });
    await open();
    assert.match(await p.getAttribute("#home-primary", "href"), /course=introductions&route=phonics/);
    await open("?course=short-vowels");
    await open();
    assert.equal(await p.getAttribute("#home-primary", "href"), "?course=letter-groups");
  });

  await check("播放整段、切換單句、隱藏翻譯，音訊損壞仍能展開原文", phone, async (p, open) => {
    await open("?course=cafe-order");
    await p.tap("#transcript summary");
    await p.tap("#hide-translation");
    assert.equal(await p.locator("[data-translation]:visible").count(), 0);
    await p.locator("audio").evaluate(a => a.play());
    await p.waitForFunction(() => document.querySelector("audio").currentTime > 0.1 &&
      document.querySelector("[data-transcript-line][aria-current]"));
    await p.locator("[data-transcript-line] button").nth(1).tap();
    await p.locator('[data-transcript-line="1"][aria-current] [data-playing]').waitFor();
    assert.ok(await p.locator("audio").evaluate(a => a.paused));
    await p.locator("[data-playing]").waitFor({ state: "detached" });
    await p.route("**/*.mp3*", r => r.fulfill({ status: 200, contentType: "audio/mpeg", body: "" }));
    await open("?practice");
    await p.locator("[data-clip]").first().tap();
    await p.waitForSelector("[data-audio-message]:visible");
    await p.tap(".listen-fallback summary");
    assert.match(await p.innerText(".listen-fallback p"), /fifteen/i);
  });

  if (process.argv.includes("--full")) {
    await check("全站教材、版面與音訊", phone, require("./course-sweep.cjs"));
  }
  if (errors.length) throw new Error(errors.length + " 項錯誤");
}

async function main() {
  const server = spawn("python", ["-u", "-m", "http.server", "0", "--bind", "127.0.0.1"], {
    cwd: resolve(__dirname, ".."), stdio: ["ignore", "pipe", "ignore"], windowsHide: true,
  });
  let browser;
  try {
    const [line] = await Promise.race([
      once(server.stdout, "data"),
      once(server, "exit").then(() => { throw new Error("無法啟動本機伺服器"); }),
    ]);
    const port = String(line).match(/port (\d+)/)[1];
    browser = await chromium.launch({ channel });
    console.log(channel, browser.version());
    await run(browser, "http://127.0.0.1:" + port);
  } finally {
    await browser?.close();
    server.kill();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
