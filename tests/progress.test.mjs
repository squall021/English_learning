import assert from "node:assert/strict";
import test from "node:test";
import { legacyProgressKey, questionsFor, readProgress, savePass } from "../js/progress.mjs";
import { paths } from "../courses/index.mjs";

const [oldLesson, ...newLessons] = paths.grammar.lessons.slice(29);

function createStorage() {
  const entries = new Map();
  return {
    getItem: (key) => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, value),
    removeItem: (key) => entries.delete(key),
  };
}

test("舊分頁寫回整份進度後，新課的 20 筆通過紀錄仍在，舊分頁得分也會匯入", () => {
  const storage = createStorage();
  const [first, second] = questionsFor(oldLesson);
  const original = JSON.stringify({ [oldLesson.id]: [first.id, "不存在的題目"] });
  storage.setItem(legacyProgressKey, original);
  assert.deepEqual(readProgress(storage, [oldLesson, ...newLessons])[oldLesson.id], [first.id]);

  for (const lesson of newLessons) {
    for (const question of questionsFor(lesson)) savePass(storage, lesson.id, question.id);
  }
  assert.equal(storage.getItem(legacyProgressKey), original);
  storage.setItem(legacyProgressKey, JSON.stringify({ [oldLesson.id]: [first.id, second.id] }));
  const combined = readProgress(storage, [oldLesson, ...newLessons]);
  assert.deepEqual(combined[oldLesson.id], [first.id, second.id]);
  for (const lesson of newLessons) {
    assert.deepEqual(combined[lesson.id], questionsFor(lesson).map(({ id }) => id));
  }
  storage.removeItem(legacyProgressKey);
  assert.deepEqual(readProgress(storage, [oldLesson, ...newLessons]), combined);
});

test("兩個分頁各自儲存同一堂課的不同題目，進度會合併", () => {
  const storage = createStorage();
  const lesson = newLessons[0];
  const [first, second] = questionsFor(lesson);
  assert.deepEqual(readProgress(storage, [lesson])[lesson.id], []);
  savePass(storage, lesson.id, first.id);
  savePass(storage, lesson.id, second.id);
  savePass(storage, lesson.id, first.id);
  assert.deepEqual(readProgress(storage, [lesson])[lesson.id], [first.id, second.id]);
});

test("舊紀錄格式損壞時仍可讀取新紀錄", () => {
  const storage = createStorage();
  const lesson = newLessons[0];
  const [question] = questionsFor(lesson);
  storage.setItem(legacyProgressKey, "{");
  savePass(storage, lesson.id, question.id);
  assert.deepEqual(readProgress(storage, [lesson])[lesson.id], [question.id]);
});

test("舊紀錄匯入寫入失敗時仍可顯示，之後可再次匯入", () => {
  const storage = createStorage();
  const [question] = questionsFor(oldLesson);
  storage.setItem(legacyProgressKey, JSON.stringify({ [oldLesson.id]: [question.id] }));
  const readOnly = { ...storage, setItem() { throw new Error("儲存空間不足"); } };
  assert.deepEqual(readProgress(readOnly, [oldLesson])[oldLesson.id], [question.id]);
  assert.deepEqual(readProgress(storage, [oldLesson])[oldLesson.id], [question.id]);
  storage.removeItem(legacyProgressKey);
  assert.deepEqual(readProgress(storage, [oldLesson])[oldLesson.id], [question.id]);
});
