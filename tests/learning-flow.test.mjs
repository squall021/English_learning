import test from "node:test";
import assert from "node:assert/strict";
import { lessons } from "../courses/index.mjs";
import { questionsFor } from "../js/progress.mjs";
import { resumeTarget, firstPending } from "../js/learning-flow.mjs";
import { buildCatalog, searchCatalog } from "../js/catalog.mjs";

const get = id => lessons.find(item => item.id === id);
const done = item => questionsFor(item).map(q => q.id);
const be = get("grammar-be-verb");
const short = get("short-vowels");

test("未完成題依課程序尋找，保留非連續通過紀錄", () => {
  const ids = done(be);
  const progress = { [be.id]: [ids[0], ids[2]] };
  assert.equal(firstPending(be, progress), 1);
  assert.equal(resumeTarget(progress).lesson.id, be.id);
  assert.equal(firstPending(be, { [be.id]: ids }), -1);
  assert.equal(resumeTarget({}).lesson, undefined);
});

test("完成短母音後依來源接續，無效路線不影響一般目錄", () => {
  const progress = { [short.id]: done(short) };
  assert.equal(resumeTarget(progress, short, "phonics").lesson.id, "introductions");
  for (const route of [undefined, "constructor", "grammar"]) {
    assert.equal(resumeTarget(progress, short, route).lesson.id, "letter-groups");
  }
});

test("跳過已完成的下一課，同系列結尾可補課，全站完成可複習", () => {
  const second = get("grammar-present-simple");
  const progress = { [be.id]: done(be), [second.id]: done(second) };
  assert.equal(resumeTarget(progress, be).lesson.id, "grammar-do-does");
  const last = lessons.at(-1);
  progress[last.id] = done(last);
  assert.equal(resumeTarget(progress, last).lesson.id, "grammar-do-does");
  const all = Object.fromEntries(lessons.map(l => [l.id, done(l)]));
  assert.equal(resumeTarget(all).allDone, true);
  assert.equal(resumeTarget(all, short).lesson.id, short.id);
});

const grammar = buildCatalog(lessons.filter(l => l.path === "grammar"));
const matches = query => searchCatalog(grammar, query).map(item => item.id);
test("中英無空格、全形和常見別名可找課，優先列出標題", () => {
  assert.equal(matches("BE動詞")[0], be.id);
  assert.deepEqual(matches("ｂｅ動詞"), matches("be 動詞"));
  assert.equal(matches("簡單現在式")[0], "grammar-present-simple");
  assert.equal(matches("present perfect")[0], "grammar-present-perfect-experience");
  assert.deepEqual(matches("for since"), ["grammar-present-perfect-for-since"]);
  assert.deepEqual(matches("持續多久"), ["grammar-present-perfect-for-since"]);
});
test("只把獨立課號或帶課字的號碼當作課號，保留詞組和空查詢", () => {
  for (const text of ["01", "第１課", "第 1 課", "1", "第1課 be"]) assert.deepEqual(matches(text), [be.id]);
  assert.deepEqual(matches("第36課"), []);
  assert.deepEqual(matches("0"), []);
  assert.equal(matches("   ").length, 35);
  assert.deepEqual(matches("🧪"), matches(""));
});
