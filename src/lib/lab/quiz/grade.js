import { UNITS } from "./questions.js";

/** answers는 문제마다 고른 보기의 위치이며 답하지 않은 문제는 null이다. */
export function gradeExam(exam, answers) {
  const units = {};
  let correct = 0;
  exam.questions.forEach((question, i) => {
    units[question.unit] ??= {
      title: UNITS[question.unit],
      correct: 0,
      total: 0,
    };
    units[question.unit].total++;
    if (answers[i] === question.answer) {
      units[question.unit].correct++;
      correct++;
    }
  });
  const score = Math.floor((correct * 100) / exam.questions.length);
  return {
    correct,
    score,
    passed: score >= exam.passScore,
    units: Object.values(units),
  };
}
