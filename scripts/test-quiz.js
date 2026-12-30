import assert from "node:assert/strict";
import { test } from "node:test";
import { EXAMS, UNITS } from "../src/lib/lab/quiz/questions.js";

const questions = EXAMS.flatMap((exam) => exam.questions);

test("문제 번호와 문제 내용이 중복되지 않는다", () => {
  for (const key of ["id", "text"]) {
    const values = questions.map(
      (q) => q[key] + (key === "text" ? q.code : ""),
    );
    assert.equal(new Set(values).size, values.length);
  }
});

test("모든 문제에 단원, 서로 다른 보기 4개, 정답, 해설, 근거가 있다", () => {
  for (const q of questions) {
    assert.ok(UNITS[q.unit], q.id);
    assert.equal(new Set(q.choices).size, 4, q.id);
    assert.ok(Number.isInteger(q.answer) && q.choices[q.answer], q.id);
    assert.ok(q.explanation && q.source, q.id);
  }
});

test("모의고사마다 정답 번호가 고르게 나뉜다", () => {
  for (const exam of EXAMS) {
    const counts = [0, 0, 0, 0];
    for (const q of exam.questions) counts[q.answer]++;
    assert.ok(Math.max(...counts) - Math.min(...counts) <= 2, exam.id);
  }
});

test("1차 모의고사는 50문항이다", () => {
  for (const exam of EXAMS.filter(({ id }) => id.startsWith("exam1-")))
    assert.equal(exam.questions.length, 50);
});
