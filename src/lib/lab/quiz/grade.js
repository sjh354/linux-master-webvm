import { subjectOf, UNITS } from "./questions.js";

const SUBJECT_MIN_PERCENT = 40;

/** answers는 문제마다 고른 보기의 위치이며 답하지 않은 문제는 null이다. */
export function gradeExam(exam, answers) {
  const units = {};
  const subjects = {};
  let correct = 0;
  exam.questions.forEach((question, i) => {
    const subject = subjectOf(question.unit);
    units[question.unit] ??= {
      title: UNITS[question.unit],
      correct: 0,
      total: 0,
    };
    subjects[subject] ??= { title: subject, correct: 0, total: 0 };
    units[question.unit].total++;
    subjects[subject].total++;
    if (answers[i] === question.answer) {
      units[question.unit].correct++;
      subjects[subject].correct++;
      correct++;
    }
  });
  for (const subject of Object.values(subjects))
    subject.failed =
      subject.correct * 100 < subject.total * SUBJECT_MIN_PERCENT;
  const score = Math.floor((correct * 100) / exam.questions.length);
  return {
    correct,
    score,
    passed:
      score >= exam.passScore &&
      Object.values(subjects).every(({ failed }) => !failed),
    subjects: Object.values(subjects),
    units: Object.values(units),
  };
}
