import assert from "node:assert/strict";
import test from "node:test";
import { answerIsCorrect } from "../js/answers.mjs";
import { paths } from "../courses/index.mjs";

const newLessons = paths.grammar.lessons.slice(30, 35);

test("第 31 課接受兩種領取地點的介系詞，並檢查驗票與被動語態", () => {
  const { final } = newLessons[0];
  assert.equal(answerIsCorrect(final, "Tickets are checked at the entrance. Audio guides are picked up at the front desk."), true);
  assert.equal(answerIsCorrect(final, "Tickets are checked at the entrance. Audio guides are picked up from the front desk."), true);
  assert.equal(answerIsCorrect(final, "Audio guides are picked up from the front desk."), false);
  assert.equal(answerIsCorrect(final, "Tickets are checked at the entrance. You pick up audio guides from the front desk."), false);
});

test("第 32 課接受 the 和 this，兩個分句的行李箱都需要限定詞", () => {
  const { final } = newLessons[1];
  assert.equal(answerIsCorrect(final, "This blue suitcase is too heavy to lift. This gray suitcase is light enough to carry."), true);
  assert.equal(answerIsCorrect(final, "The blue one is too heavy for me to lift, but this grey one is light enough for me to carry."), true);
  assert.equal(answerIsCorrect(final, "Blue suitcase is too heavy to lift. The gray suitcase is light enough to carry."), false);
  assert.equal(answerIsCorrect(final, "This blue suitcase is too heavy to lift. Gray suitcase is light enough to carry."), false);
});

test("第 31–35 課的參考答案均可通過判分", () => {
  for (const lesson of newLessons) {
    for (const question of [...lesson.practice, lesson.final]) {
      const answer = question.options?.find(([, label]) => label === question.model)?.[0] ?? question.model;
      assert.equal(answerIsCorrect(question, answer), true, question.id);
    }
  }
});
