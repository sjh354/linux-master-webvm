<script context="module">
// 터미널을 쓰려고 다른 탭에 다녀와도 풀던 문제로 돌아오게 한다.
let place = null;
</script>

<script>
import { onMount } from "svelte";
import Modal from "../Modal.svelte";
import { loadQuiz, saveQuiz } from "../storage.js";
import { gradeExam } from "./grade.js";
import { PRACTICES } from "./practices.js";
import { EXAMS, UNITS } from "./questions.js";

const PRACTICE_SETS = PRACTICES.map((set) => ({
  ...set,
  title: UNITS[set.unit],
  practice: true,
}));

// 세트별 상태: { answers, endsAt?, submitted?, retry?: { order, answers } }. endsAt과 submitted는 모의고사에만 있다.
let attempts = loadQuiz();
let exam = null;
let index = 0;
let retrying = false;
let wrongOnly = true;
let confirming = false;
let restarting = false;
let now = Date.now();
let view;

onMount(() => {
  tick();
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
});

const open = EXAMS.find(({ id }) => attempts[id]?.submitted === false);
if (place && (!open || place.exam === open))
  ({ exam, index, retrying } = place);
else if (open) {
  exam = open;
  index = Math.max(0, attempts[open.id].answers.indexOf(null));
}
$: place = exam && { exam, index, retrying };

$: attempt = exam && attempts[exam.id];
$: remaining = attempt ? Math.max(0, attempt.endsAt - now) : 0;
$: result = attempt?.submitted ? gradeExam(exam, attempt.answers) : null;
$: order = retrying ? attempt.retry.order : exam?.questions.map((_, i) => i);
$: answers = retrying ? attempt.retry.answers : attempt?.answers;
$: instant = retrying || exam?.practice;
$: revealed = instant && answers[index] !== null;
$: wrongIndexes = attempt ? findWrong(exam, attempt) : [];
$: question = exam?.questions[order[index]];
$: unanswered = attempt
  ? attempt.answers.filter((answer) => answer === null).length
  : 0;

function tick() {
  now = Date.now();
  if (attempt?.submitted === false && now >= attempt.endsAt) submit();
}

function update(changes) {
  attempts = { ...attempts, [exam.id]: { ...attempt, ...changes } };
  saveQuiz(attempts);
}

function findWrong({ practice, questions }, { answers }) {
  return questions.flatMap(({ answer }, i) =>
    answers[i] === answer || (practice && answers[i] === null) ? [] : [i],
  );
}

function countAnswers(set, saved) {
  const answered = saved.answers.filter((answer) => answer !== null).length;
  return { answered, correct: answered - findWrong(set, saved).length };
}

function practice(set) {
  exam = set;
  retrying = false;
  if (!attempts[set.id]) {
    attempts = {
      ...attempts,
      [set.id]: { answers: set.questions.map(() => null) },
    };
    saveQuiz(attempts);
  }
  index = Math.max(0, attempts[set.id].answers.indexOf(null));
  scrollToTop();
}

function restartPractice() {
  restarting = false;
  const { [exam.id]: _, ...rest } = attempts;
  attempts = rest;
  practice(exam);
}

function start(target) {
  exam = target;
  index = 0;
  retrying = false;
  now = Date.now();
  attempts = {
    ...attempts,
    [target.id]: {
      endsAt: now + target.minutes * 60000,
      answers: target.questions.map(() => null),
      submitted: false,
    },
  };
  saveQuiz(attempts);
}

function submit() {
  confirming = false;
  wrongOnly = true;
  update({ submitted: true });
  scrollToTop();
}

function choose(choice) {
  const next = answers.map((answer, i) => (i === index ? choice : answer));
  if (retrying) update({ retry: { ...attempt.retry, answers: next } });
  else update({ answers: next });
}

function retryWrong() {
  update({
    retry: { order: wrongIndexes, answers: wrongIndexes.map(() => null) },
  });
  index = 0;
  retrying = true;
  scrollToTop();
}

function leaveRetry() {
  retrying = false;
  index = 0;
}

function move(target) {
  index = target;
  scrollToTop();
}

function scrollToTop() {
  view?.parentElement.scrollTo(0, 0);
}

function formatTime(ms) {
  const seconds = Math.ceil(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
</script>

<div bind:this={view}>
	{#if !exam}
		<h3 class="quiz-heading">모의고사</h3>
		{#each EXAMS as item}
			{@const saved = attempts[item.id]?.submitted ? gradeExam(item, attempts[item.id].answers) : null}
			<div class="mission-card">
				<div class="mission-head">
					<span class="mission-title">{item.title}</span>
					{#if saved}<span class="mission-status">{saved.score}점</span>{/if}
				</div>
				<div class="mission-desc">{item.questions.length}문항, {item.minutes}분, {item.passScore}점 이상{gradeExam(item, []).subjects.length > 1 ? '이고 과목마다 40% 이상이면' : ''} 합격</div>
				<div class="mission-actions">
					<button class="chip primary" on:click={() => start(item)}>{saved ? '다시 응시' : '시작'}</button>
					{#if saved}<button class="chip" on:click={() => (exam = item)}>결과 보기</button>{/if}
				</div>
			</div>
		{/each}
		<h3 class="quiz-heading">단원별 연습문제</h3>
		{#each PRACTICE_SETS as set}
			{@const progress = attempts[set.id] && countAnswers(set, attempts[set.id])}
			<button class="ref-item quiz-unit" on:click={() => practice(set)}>
				<span>{set.title}</span>
				<span class="ref-desc">{progress?.answered ? `정답 ${progress.correct} · ` : ''}{progress?.answered ?? 0} / {set.questions.length}</span>
			</button>
		{/each}
		<p class="mission-desc">
			모든 문제는 출제기준에 맞춰 새로 만들었습니다. 실제 기출문제는
			<a href="https://www.ihd.or.kr/guidequestion.do" target="_blank" rel="noreferrer">KAIT 문제공개</a>에서 확인하세요.
		</p>
	{:else if result && !retrying}
		<div class="progress-box">
			<div class="progress-top">
				<strong>{exam.title}</strong>
				<button class="chip" on:click={() => (exam = null)}>목록</button>
			</div>
			<p class="quiz-score" class:passed={result.passed}>{result.score}점 <span>{result.passed ? '합격' : '불합격'}</span></p>
			{#if result.subjects.length > 1}
				<table class="quiz-units">
					{#each result.subjects as subject}
						<tr class:failed={subject.failed}><th>{subject.title}</th><td>{subject.correct} / {subject.total}{subject.failed ? ' 과락' : ''}</td></tr>
					{/each}
				</table>
			{/if}
			<table class="quiz-units">
				{#each result.units as unit}
					<tr><th>{unit.title}</th><td>{unit.correct} / {unit.total}</td></tr>
				{/each}
			</table>
			<div class="mission-actions">
				{#if result.correct < exam.questions.length}
					<button class="chip primary" on:click={retryWrong}>틀린 문제 다시 풀기</button>
				{/if}
				<button class="chip" on:click={() => start(exam)}>다시 응시</button>
			</div>
		</div>
		<label class="quiz-filter"><input type="checkbox" bind:checked={wrongOnly} /> 틀린 문제만 보기</label>
		{#each exam.questions as item, i}
			{@const correct = attempt.answers[i] === item.answer}
			{#if !wrongOnly || !correct}
				<div class="mission-card" class:done={correct}>
					<div class="mission-head">
						<span class="mission-title">{i + 1}. {item.text}</span>
						<span class="mission-status">{correct ? '정답' : attempt.answers[i] === null ? '미응답' : '오답'}</span>
					</div>
					{#if item.code}<pre class="quiz-code">{item.code}</pre>{/if}
					<ol class="quiz-review">
						{#each item.choices as choice, c}
							<li class:correct={c === item.answer} class:wrong={c === attempt.answers[i] && !correct}>{choice}</li>
						{/each}
					</ol>
					<div class="hint-text">{item.explanation}</div>
				</div>
			{/if}
		{/each}
	{:else}
		<div class="progress-box">
			<div class="progress-top">
				<strong>{retrying ? '틀린 문제 다시 풀기' : exam.title}</strong>
				{#if retrying}
					<button class="chip" on:click={leaveRetry}>돌아가기</button>
				{:else if exam.practice}
					<button class="chip" on:click={() => (exam = null)}>목록</button>
				{:else}
					<span class="quiz-time" class:urgent={remaining < 300000}>{formatTime(remaining)}</span>
					<button class="chip" on:click={() => (confirming = true)}>제출</button>
				{/if}
			</div>
			<div class="bar"><div class="bar-fill" style="width:{(answers.filter((answer) => answer !== null).length / order.length) * 100}%"></div></div>
		</div>

		<div class="quiz-question">
			{#if !exam.practice}<div class="mission-desc">{UNITS[question.unit]}</div>{/if}
			<p>{order[index] + 1}. {question.text}</p>
			{#if question.code}<pre class="quiz-code">{question.code}</pre>{/if}
			{#each question.choices as choice, c}
				<button
					class="quiz-choice"
					class:selected={answers[index] === c}
					class:correct={revealed && c === question.answer}
					class:wrong={revealed && c === answers[index] && c !== question.answer}
					aria-pressed={answers[index] === c}
					disabled={revealed}
					on:click={() => choose(c)}
				><span>{c + 1}</span>{choice}</button>
			{/each}
			{#if revealed}<div class="hint-text">{question.explanation}</div>{/if}
		</div>

		<div class="quiz-nav">
			<button class="chip" disabled={index === 0} on:click={() => move(index - 1)}>이전</button>
			<button class="chip" disabled={index === order.length - 1} on:click={() => move(index + 1)}>다음</button>
		</div>
		<div class="quiz-grid">
			{#each order as number, i}
				<button class:answered={answers[i] !== null} class:correct={instant && answers[i] === exam.questions[number].answer} class:wrong={instant && answers[i] !== null && answers[i] !== exam.questions[number].answer} class:current={i === index} aria-label="{number + 1}번 문제" aria-current={i === index} on:click={() => move(i)}>{number + 1}</button>
			{/each}
		</div>
		{#if exam.practice && !retrying}
			<div class="mission-actions">
				<button class="chip primary" disabled={!wrongIndexes.length} on:click={retryWrong}>틀린 문제 다시 풀기</button>
				<button class="chip" disabled={answers.every((answer) => answer === null)} on:click={() => (restarting = true)}>처음부터 풀기</button>
			</div>
		{/if}
	{/if}
</div>

{#if confirming}
	<Modal title="{exam.title} 제출" confirmText="제출" onConfirm={submit} onCancel={() => (confirming = false)}>
		{unanswered ? `답하지 않은 문제가 ${unanswered}개 있습니다. ` : ''}제출하면 답을 바꿀 수 없습니다.
	</Modal>
{:else if restarting}
	<Modal title="{exam.title} 처음부터 풀기" confirmText="처음부터 풀기" onConfirm={restartPractice} onCancel={() => (restarting = false)}>
		이 단원에서 고른 답이 모두 지워집니다.
	</Modal>
{/if}
