import assert from "node:assert/strict";
import { test } from "node:test";
import { gradeExam } from "../src/lib/lab/quiz/grade.js";
import { PRACTICES } from "../src/lib/lab/quiz/practices.js";
import { EXAMS, UNITS } from "../src/lib/lab/quiz/questions.js";

const sets = [...EXAMS, ...PRACTICES];
const questions = sets.flatMap((set) => set.questions);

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

test("문제 세트마다 정답 번호가 고르게 나뉜다", () => {
  for (const set of sets) {
    const counts = [0, 0, 0, 0];
    for (const q of set.questions) counts[q.answer]++;
    assert.ok(Math.max(...counts) - Math.min(...counts) <= 2, set.id);
  }
});

test("1차는 리눅스 일반 50문항, 2차는 두 과목 80문항이다", () => {
  for (const exam of EXAMS) {
    const { subjects } = gradeExam(exam, []);
    const first = exam.id.startsWith("exam1-");
    assert.equal(exam.questions.length, first ? 50 : 80);
    assert.deepEqual(
      subjects.map(({ total }) => total),
      first ? [50] : [48, 32],
    );
  }
});

test("총점이 60점 이상이어도 한 과목이 40% 미만이면 불합격이다", () => {
  const exam = EXAMS.find(({ id }) => id === "exam2-1");
  // 리눅스 일반은 모두 맞히고 리눅스 활용은 count개만 맞힌다.
  const grade = (count) => {
    let left = count;
    return gradeExam(
      exam,
      exam.questions.map(({ unit, answer }) =>
        !["x11", "internet", "applied"].includes(unit) || left-- > 0
          ? answer
          : null,
      ),
    );
  };
  assert.deepEqual([grade(12).score, grade(12).passed], [75, false]);
  assert.deepEqual([grade(13).score, grade(13).passed], [76, true]);
});

test("연습문제가 모든 단원에 있고 단원이 일치한다", () => {
  assert.deepEqual(
    PRACTICES.map(({ unit }) => unit),
    Object.keys(UNITS),
  );
  for (const { unit, questions } of PRACTICES)
    assert.ok(questions.every((q) => q.unit === unit));
});
