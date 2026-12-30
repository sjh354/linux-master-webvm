<script>
import { onMount } from "svelte";
import Modal from "../Modal.svelte";
import { loadQuiz, saveQuiz } from "../storage.js";
import { gradeExam } from "./grade.js";
import { EXAMS, UNITS } from "./questions.js";

// 시험별 상태: { endsAt, answers, submitted, retry?: { order, answers } }
let attempts = loadQuiz();
let exam = null;
let index = 0;
let retrying = false;
let wrongOnly = true;
let confirming = false;
let now = Date.now();
let view;

onMount(() => {
  tick();
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
});

const open = EXAMS.find(({ id }) => attempts[id]?.submitted === false);
if (open) {
  exam = open;
  index = Math.max(0, attempts[open.id].answers.indexOf(null));
}

$: attempt = exam && attempts[exam.id];
$: remaining = attempt ? Math.max(0, attempt.endsAt - now) : 0;
$: result = attempt?.submitted ? gradeExam(exam, attempt.answers) : null;
$: order = retrying ? attempt.retry.order : exam?.questions.map((_, i) => i);
$: answers = retrying ? attempt.retry.answers : attempt?.answers;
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
  const wrong = exam.questions.flatMap(({ answer }, i) =>
    attempt.answers[i] === answer ? [] : [i],
  );
  update({ retry: { order: wrong, answers: wrong.map(() => null) } });
  index = 0;
  retrying = true;
  scrollToTop();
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
		{#each EXAMS as item}
			{@const saved = attempts[item.id]?.submitted ? gradeExam(item, attempts[item.id].answers) : null}
			<div class="mission-card">
				<div class="mission-head">
					<span class="mission-title">{item.title}</span>
					{#if saved}<span class="mission-status">{saved.score}점</span>{/if}
				</div>
				<div class="mission-desc">{item.questions.length}문항, {item.minutes}분, {item.passScore}점 이상 합격</div>
				<div class="mission-actions">
					<button class="chip primary" on:click={() => start(item)}>{saved ? '다시 응시' : '시작'}</button>
					{#if saved}<button class="chip" on:click={() => (exam = item)}>결과 보기</button>{/if}
				</div>
			</div>
		{/each}
		<p class="mission-desc">
			모의고사는 출제기준에 맞춰 새로 만든 문제입니다. 실제 기출문제는
			<a href="https://www.ihd.or.kr/guidequestion.do" target="_blank" rel="noreferrer">KAIT 문제공개</a>에서 확인하세요.
		</p>
	{:else if attempt.submitted && !retrying}
		<div class="progress-box">
			<div class="progress-top">
				<strong>{exam.title}</strong>
				<button class="chip" on:click={() => (exam = null)}>목록</button>
			</div>
			<p class="quiz-score" class:passed={result.passed}>{result.score}점 <span>{result.passed ? '합격' : '불합격'}</span></p>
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
					<button class="chip" on:click={() => (retrying = false)}>결과로 돌아가기</button>
				{:else}
					<span class="quiz-time" class:urgent={remaining < 300000}>{formatTime(remaining)}</span>
					<button class="chip" on:click={() => (confirming = true)}>제출</button>
				{/if}
			</div>
			<div class="bar"><div class="bar-fill" style="width:{(answers.filter((answer) => answer !== null).length / order.length) * 100}%"></div></div>
		</div>

		<div class="quiz-question">
			<div class="mission-desc">{UNITS[question.unit]}</div>
			<p>{order[index] + 1}. {question.text}</p>
			{#if question.code}<pre class="quiz-code">{question.code}</pre>{/if}
			{#each question.choices as choice, c}
				{@const revealed = retrying && answers[index] !== null}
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
			{#if retrying && answers[index] !== null}<div class="hint-text">{question.explanation}</div>{/if}
		</div>

		<div class="quiz-nav">
			<button class="chip" disabled={index === 0} on:click={() => move(index - 1)}>이전</button>
			<button class="chip" disabled={index === order.length - 1} on:click={() => move(index + 1)}>다음</button>
		</div>
		<div class="quiz-grid">
			{#each order as number, i}
				<button class:answered={answers[i] !== null} class:current={i === index} aria-label="{number + 1}번 문제" aria-current={i === index} on:click={() => move(i)}>{number + 1}</button>
			{/each}
		</div>
	{/if}
</div>

{#if confirming}
	<Modal title="{exam.title} 제출" confirmText="제출" onConfirm={submit} onCancel={() => (confirming = false)}>
		{unanswered ? `답하지 않은 문제가 ${unanswered}개 있습니다. ` : ''}제출하면 답을 바꿀 수 없습니다.
	</Modal>
{/if}
