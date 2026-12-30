<script>
import { onMount, tick } from "svelte";
import WebVM from "$lib/WebVM.svelte";
import {
  networkData,
  connectBrowserPod,
  connectTailscale,
  declineNetwork,
  updateButtonData,
  TAILSCALE,
  BROWSERPOD,
} from "$lib/network.js";
import {
  DEFAULT_OS,
  OS_PROFILES,
  findProfile,
  toWebVMConfig,
} from "../../config/osProfiles.js";
import { MISSIONS } from "./missions.js";
import { CHEATSHEET } from "./cheatsheet.js";
import { createMarkerScanner } from "./checkMarkers.js";
import { probeDiskImage } from "./diskImage.js";
import { readFileTree } from "./fileTree.js";
import { loadOs, loadProgress, saveOs, saveProgress } from "./storage.js";
import Modal from "./Modal.svelte";
import "./lab.css";

const SLOW_BOOT_MS = 45000;
const ISOLATION_WAIT_MS = 5000;
const QUICK_COMMANDS = [
  ["check", "check"],
  ["ls -la", "ls -la"],
  ["cat /etc/os-release", "os-release"],
  ["cat /etc/passwd", "passwd"],
  ["uname -a", "uname -a"],
  ["df -h", "df -h"],
  ["umask", "umask"],
  ["id", "id"],
  ["grep -i error access.log", "grep log"],
];
const TABS = [
  ["missions", "실습 미션"],
  ["ref", "명령어 사전"],
  ["fs", "파일 트리"],
  ["env", "OS · 환경"],
];
const terminalOptions = {
  fontSize: 13,
  lineHeight: 1.3,
  fontFamily:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  theme: {
    background: "#070a0e",
    foreground: "#e2e8f0",
    cursor: "#4ade80",
    selectionBackground: "#233040",
    red: "#f87171",
    green: "#4ade80",
    yellow: "#fbbf24",
    blue: "#60a5fa",
    magenta: "#c084fc",
    cyan: "#38bdf8",
    brightRed: "#f87171",
    brightGreen: "#4ade80",
    brightYellow: "#fbbf24",
    brightBlue: "#60a5fa",
    brightMagenta: "#c084fc",
    brightCyan: "#22d3ee",
  },
};

const requestedOs = new URLSearchParams(location.search).get("os");
const os =
  findProfile(requestedOs) ?? findProfile(loadOs()) ?? findProfile(DEFAULT_OS);
const { networkNeeded, activeBackend, browserPodState, connectionState } =
  networkData;

let selectedOs = os.id;
let availability = {};
let diskId = null;
// checking: 이미지 확인, booting: VM 부팅, ready: 프롬프트 표시됨, error: 부팅 불가
let phase = "checking";
let failure = null;
let slowBoot = false;

let webvm;
let term;
let shell = { atPrompt: false, user: "student", cwd: "~" };

let activeTab = "missions";
let panelOpen = true;
let done = [];
let openHints = {};
let search = "";
let command = "";
let commandInput;
let history = [];
let historyIndex = 0;
let dialog = null;
let tree = null;
let treeError = null;
let treeLoading = false;
let toast = "";
let toastVisible = false;
let toastTimer;

$: query = search.trim().toLowerCase();
$: filteredCheatsheet = CHEATSHEET.map(({ group, items }) => ({
  group,
  items: items.filter(
    ({ cmd, desc }) =>
      cmd.toLowerCase().includes(query) || desc.toLowerCase().includes(query),
  ),
})).filter(({ items }) => items.length);
$: absoluteCwd = shell.cwd.replace(
  /^~/,
  shell.user === "root" ? "/root" : `/home/${shell.user}`,
);
$: if ($networkNeeded && $activeBackend === null) dialog = "network";
$: tailscale = updateButtonData($connectionState, connectTailscale);

const scanMarkers = createMarkerScanner((id, result) => {
  const mission = MISSIONS.find((m) => m.id === id);
  if (!mission) return;
  const wasDone = done.includes(id);
  if (result === "PASS" && !wasDone) {
    done = [...done, id];
    showToast(`✅ 미션 완료: ${mission.title}`);
  } else if (result !== "PASS") {
    done = done.filter((d) => d !== id);
    if (result === "RESET") showToast(`미션 초기화: ${mission.title}`);
    else if (grading === id)
      showToast(`아직 완료되지 않았습니다: ${mission.title}`);
  }
  if (grading === id) grading = null;
  saveProgress(os.id, diskId, done);
});
let grading = null;

const hooks = {
  onTerminal(terminal) {
    term = terminal;
    term.write(
      `\x1b[36m[${os.name} · ${os.family} 계열 셸]\x1b[0m\r\n\x1b[32mcheck 로 미션 목록을 보고, 우측 [실습 미션]으로 1차 핵심 문제를 풀어보세요.\x1b[0m\r\n\r\n`,
    );
    // 이미지의 bashrc가 프롬프트를 표시할 때와 명령을 시작할 때 보내는 상태
    term.parser.registerOscHandler(7777, (data) => {
      const [state, user, ...cwd] = data.split(";");
      if (state === "prompt") {
        shell = { atPrompt: true, user, cwd: cwd.join(";") };
        phase = "ready";
      } else {
        shell = { ...shell, atPrompt: false };
      }
      return true;
    });
  },
  onOutput: scanMarkers,
  onError: (e) => fail("boot", e),
  onExit(status) {
    if (phase === "ready") return true;
    fail("boot", `셸이 시작되지 않았습니다. (종료 코드 ${status})`);
    return false;
  },
};

function fail(kind, detail = null) {
  console.error(kind, detail);
  failure = {
    kind: navigator.onLine ? kind : "offline",
    detail: detail ? String(detail) : null,
  };
  phase = "error";
}

function waitForIsolation() {
  // 서버가 COOP/COEP 헤더를 보내지 않으면 serviceWorker.js가 헤더를 추가하고 페이지를 새로 고친다.
  if (window.crossOriginIsolated) return true;
  return new Promise((resolve) =>
    setTimeout(() => resolve(window.crossOriginIsolated), ISOLATION_WAIT_MS),
  );
}

onMount(() => {
  start();
  const slowTimer = setTimeout(() => (slowBoot = true), SLOW_BOOT_MS);
  return () => clearTimeout(slowTimer);
});

async function start() {
  const [isolated, ...probes] = await Promise.all([
    waitForIsolation(),
    ...OS_PROFILES.map(probeDiskImage),
  ]);
  availability = Object.fromEntries(
    OS_PROFILES.map((p, i) => [p.id, p.enabled && probes[i].available]),
  );
  const probe = probes[OS_PROFILES.indexOf(os)];
  if (!isolated) return fail("isolation");
  if (!availability[os.id])
    return fail(
      os.enabled && probe.status === 0 ? "server" : "missing",
      probe.status
        ? `HTTP ${probe.status}: ${os.diskImageUrl}`
        : os.diskImageUrl,
    );
  diskId = probe.diskId;
  done = loadProgress(os.id, diskId);
  saveOs(os.id);
  phase = "booting";
}

function showToast(message) {
  toast = message;
  toastVisible = true;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastVisible = false), 2200);
}

/** 셸이 입력을 기다릴 때만 명령을 보낸다. vim 같은 프로그램에 명령이 입력되는 것을 막는다. */
function runCommand(text) {
  if (phase !== "ready") {
    showToast("터미널이 아직 준비되지 않았습니다");
    return false;
  }
  if (!shell.atPrompt) {
    showToast("실행 중인 프로그램을 종료한 뒤 다시 시도하세요");
    return false;
  }
  // Ctrl-E, Ctrl-U: 프롬프트에 입력하던 내용을 지운다.
  webvm.sendInput(`\x05\x15${text}\n`);
  shell = { ...shell, atPrompt: false };
  term.scrollToBottom();
  return true;
}

function grade(mission) {
  if (runCommand(`check ${mission.id.slice(1)}`)) grading = mission.id;
}

function fillInput(text) {
  command = text;
  commandInput.focus();
}

function handleCommandKey(e) {
  if (e.isComposing) return;
  if (e.key === "Enter") {
    if (!command.trim() || !runCommand(command)) return;
    history = [...history, command];
    historyIndex = history.length;
    command = "";
  } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    historyIndex = Math.min(
      history.length,
      Math.max(0, historyIndex + (e.key === "ArrowUp" ? -1 : 1)),
    );
    command = history[historyIndex] ?? "";
  } else if (
    e.key === "Tab" &&
    !e.shiftKey &&
    command &&
    phase === "ready" &&
    shell.atPrompt
  ) {
    // 자동완성은 실제 셸이 처리하도록 입력하던 내용을 터미널로 옮긴다.
    e.preventDefault();
    webvm.sendInput(`\x05\x15${command}\t`);
    command = "";
    term.focus();
  }
}

function handleOsChange() {
  const target = selectedOs;
  selectedOs = os.id;
  if (target !== os.id) dialog = { switchTo: findProfile(target) };
}

function switchOs(profile) {
  saveOs(profile.id);
  const url = new URL(location.href);
  url.searchParams.set("os", profile.id);
  location.assign(url);
}

async function resetLab() {
  dialog = null;
  done = [];
  saveProgress(os.id, diskId, done);
  try {
    await webvm?.handleReset();
  } catch (e) {
    fail("boot", e);
  }
}

async function togglePanel() {
  panelOpen = !panelOpen;
  await tick();
  webvm?.triggerResize();
}

function selectTab(id) {
  activeTab = id;
  if (id === "fs") loadTree();
}

async function loadTree() {
  if (phase !== "ready" || treeLoading) return;
  treeLoading = true;
  treeError = null;
  try {
    tree = await readFileTree(absoluteCwd);
  } catch (e) {
    treeError = String(e.message ?? e);
  }
  treeLoading = false;
}

function closeNetworkDialog() {
  dialog = null;
  declineNetwork();
}
</script>

<div class="app">
	<header>
		<div class="brand">
			<span class="brand-dot"></span>
			<h1>리눅스마스터 셸 랩</h1>
			<span class="badge">{os.name}</span>
		</div>
		<div class="controls">
			<select bind:value={selectedOs} on:change={handleOsChange} aria-label="OS 선택">
				{#each OS_PROFILES as profile}
					<option value={profile.id} disabled={profile.id !== os.id && availability[profile.id] !== true}>
						{profile.label}{availability[profile.id] === false ? ' · 미배포' : ''}
					</option>
				{/each}
			</select>
			<button class="ctrl-btn" title="root/student 전환" on:click={() => runCommand(shell.user === 'student' ? 'sudo -i' : 'exit')}>
				{shell.user === 'root' ? '🛡 root' : `👤 ${shell.user}`}
			</button>
			<button class="ctrl-btn" title="화면 지우기" on:click={() => runCommand('clear')}>clear</button>
			<button class="ctrl-btn" class:active={panelOpen} aria-expanded={panelOpen} aria-controls="side-panel" on:click={togglePanel}>학습 패널</button>
			<button class="ctrl-btn primary" title="파일 시스템 및 미션 초기화" on:click={() => (dialog = 'reset')}>초기화</button>
		</div>
	</header>

	<div class="main" class:collapsed={!panelOpen}>
		<section class="term-pane">
			<div class="term-bar">
				<div class="term-dots">
					<span class="dot r"></span>
					<span class="dot y"></span>
					<span class="dot g"></span>
					<span style="margin-left:6px;">bash: {os.name}</span>
				</div>
				<span>Tab 자동완성 · ↑↓ 기록</span>
			</div>

			<div class="term-output">
				{#if phase !== 'checking' && !(phase === 'error' && !diskId)}
					<WebVM bind:this={webvm} configObj={toWebVMConfig(os)} cacheId={diskId} embedded {terminalOptions} {hooks} />
				{/if}
				{#if phase !== 'ready'}
					<div class="boot-overlay" role="status">
						{#if phase === 'error'}
							<div class="boot-box error">
								{#if failure.kind === 'offline'}
									<h2>인터넷에 연결되어 있지 않습니다</h2>
									<p>가상 머신 엔진과 OS 이미지를 내려받으려면 인터넷 연결이 필요합니다. 연결을 확인한 뒤 다시 시도하세요.</p>
								{:else if failure.kind === 'missing'}
									<h2>{os.name} 이미지가 배포되지 않았습니다</h2>
									<p>상단에서 다른 OS를 선택하세요. 직접 운영하는 사이트라면 <code>npm run build:images -- {os.id}</code>로 이미지를 만든 뒤 배포하세요.</p>
								{:else if failure.kind === 'server'}
									<h2>OS 이미지 서버에 연결하지 못했습니다</h2>
									<p>웹 서버가 실행 중인지, 광고 차단기나 방화벽이 요청을 막지 않는지 확인하세요.</p>
								{:else if failure.kind === 'isolation'}
									<h2>브라우저 격리 설정이 적용되지 않았습니다</h2>
									<ul>
										<li>주소가 https 또는 localhost인지 확인하세요.</li>
										<li>시크릿 모드라면 일반 창에서 여세요. 서비스 워커가 차단될 수 있습니다.</li>
									</ul>
								{:else}
									<h2>{os.name} 부팅에 실패했습니다</h2>
									<ul>
										<li>최신 버전의 데스크톱 Chrome, Edge, Firefox, Safari를 사용하세요.</li>
										<li>같은 OS를 연 다른 탭이 있으면 닫고 다시 시도하세요.</li>
										<li>계속 실패하면 상단의 초기화로 저장된 디스크를 지우세요.</li>
									</ul>
								{/if}
								{#if failure.detail}<pre>{failure.detail}</pre>{/if}
								<button class="ctrl-btn primary" on:click={() => location.reload()}>다시 시도</button>
							</div>
						{:else}
							<div class="boot-box">
								<h2>{phase === 'checking' ? 'OS 이미지를 확인하고 있습니다' : `${os.name}을(를) 부팅하고 있습니다`}</h2>
								{#if slowBoot}
									<p>부팅이 평소보다 오래 걸립니다. 네트워크 상태를 확인하세요.</p>
									<button class="ctrl-btn primary" on:click={() => location.reload()}>다시 시도</button>
								{/if}
							</div>
						{/if}
					</div>
				{/if}
			</div>

			<div class="term-input-row">
				<span class="prompt"><span class={shell.user === 'root' ? 'c-root' : 'c-user'}>{shell.user}@{os.host}</span>:<span class="c-path">{shell.cwd}</span>{shell.user === 'root' ? '#' : '$'}</span>
				<input
					id="cmd-input"
					type="text"
					autocomplete="off"
					autocapitalize="off"
					spellcheck="false"
					aria-label="명령어 입력"
					placeholder="명령어 입력... (check 로 미션 목록 보기)"
					bind:this={commandInput}
					bind:value={command}
					on:keydown={handleCommandKey}
				/>
			</div>

			<div class="quick-bar">
				{#each QUICK_COMMANDS as [cmd, label]}
					<button class="chip" on:click={() => runCommand(cmd)}>{label}</button>
				{/each}
			</div>
		</section>

		{#if panelOpen}
			<aside class="side-pane" id="side-panel">
				<div class="tabs" role="tablist">
					{#each TABS as [id, label]}
						<button class="tab" class:active={activeTab === id} role="tab" aria-selected={activeTab === id} on:click={() => selectTab(id)}>{label}</button>
					{/each}
				</div>

				<div class="tab-body" role="tabpanel">
					{#if activeTab === 'missions'}
						<div class="progress-box">
							<div class="progress-top">
								<strong>1차 핵심 미션 진행률</strong>
								<span style="font-family:var(--mono);color:var(--green);">{done.length} / {MISSIONS.length}</span>
							</div>
							<div class="bar"><div class="bar-fill" style="width:{(done.length / MISSIONS.length) * 100}%"></div></div>
						</div>
						{#each MISSIONS as mission, i (mission.id)}
							{@const complete = done.includes(mission.id)}
							<div class="mission-card" class:done={complete}>
								<div class="mission-head">
									<span class="mission-title">{i + 1}. {mission.title}</span>
									<span class="mission-status">{complete ? '완료 ✓' : '대기'}</span>
								</div>
								<div class="mission-desc">{mission.desc}</div>
								<div class="mission-actions">
									<button class="chip primary" on:click={() => grade(mission)}>채점 실행</button>
									<button class="chip" aria-expanded={!!openHints[mission.id]} on:click={() => (openHints[mission.id] = !openHints[mission.id])}>힌트</button>
									<button class="chip" on:click={() => fillInput(mission.hint)}>입력창에 채우기</button>
								</div>
								{#if openHints[mission.id]}<div class="hint-text">$ {mission.hint}</div>{/if}
							</div>
						{/each}
					{:else if activeTab === 'ref'}
						<input class="search-input" type="text" aria-label="명령어 검색" placeholder="명령어 또는 설명 검색 (예: chmod, 링크, 로그)..." bind:value={search} />
						{#each filteredCheatsheet as { group, items }}
							<div class="ref-group">
								<h3>{group}</h3>
								{#each items as { cmd, desc }}
									<button class="ref-item" on:click={() => fillInput(cmd)}>
										<span class="ref-cmd">{cmd}</span><span class="ref-desc">{desc}</span>
									</button>
								{/each}
							</div>
						{:else}
							<p class="mission-desc">검색 결과가 없습니다.</p>
						{/each}
					{:else if activeTab === 'fs'}
						<div class="fs-meta">
							<span>현재 경로: {absoluteCwd}</span>
							<button class="chip fs-refresh" disabled={phase !== 'ready' || treeLoading} on:click={loadTree}>{treeLoading ? '읽는 중' : '새로 고침'}</button>
						</div>
						{#if treeError}
							<p class="mission-desc">{treeError}</p>
						{:else if tree}
							<div class="fs-tree">{tree.text}</div>
						{:else}
							<p class="mission-desc">{phase === 'ready' ? '파일 목록을 읽고 있습니다.' : '터미널이 준비되면 새로 고침을 누르세요.'}</p>
						{/if}
					{:else}
						<div class="env-box">
							<h3>현재 OS</h3>
							<table class="env-table">
								<tr><th>배포판</th><td>{os.name}</td></tr>
								<tr><th>계열</th><td>{os.family}</td></tr>
								<tr><th>패키지 관리자</th><td>{os.packageManager} / {os.packageTool}</td></tr>
								<tr><th>os-release ID</th><td>{os.osReleaseHint}</td></tr>
								<tr><th>시스템 로그</th><td>{os.logFile}</td></tr>
								<tr><th>계정</th><td>student, alice, bob, root (비밀번호 linux)</td></tr>
							</table>
							{#if os.note}<p style="margin:8px 0 0;">{os.note}</p>{/if}
						</div>
						<div class="env-box">
							<h3>채점 방식</h3>
							<p>터미널에서 <code>check 번호</code>를 실행하거나 미션 카드의 채점 실행을 누르세요. 두 방법 모두 같은 채점 스크립트로 실제 시스템 상태를 확인합니다.</p>
							<button class="chip primary" on:click={() => runCommand('check all')}>전체 채점</button>
						</div>
						<div class="env-box">
							<h3>인터넷 연결</h3>
							{#if $activeBackend === BROWSERPOD}
								<p>BrowserPod으로 연결되었습니다.</p>
							{:else if $activeBackend === TAILSCALE}
								<p>Tailscale로 연결되었습니다. (IP {networkData.currentIp})</p>
							{:else}
								<p>{os.packageManager}으로 패키지를 내려받을 때만 필요합니다. 외부 서비스 계정으로 로그인합니다.</p>
								{#if $browserPodState === 'CONNECTFAILED'}<p>BrowserPod에 연결하지 못했습니다. {networkData.errorMessage ?? ''}</p>{/if}
								{#if $connectionState === 'LOGINFAILED'}<p>Tailscale 로그인 주소를 받지 못했습니다.</p>{/if}
								<div class="mission-actions">
									<button class="chip" disabled={phase !== 'ready' || $browserPodState === 'CONNECTING'} on:click={connectBrowserPod}>BrowserPod 연결</button>
									{#if tailscale.clickUrl}
										<a class="chip" href={tailscale.clickUrl} target="_blank" rel="noreferrer">Tailscale 로그인</a>
									{:else}
										<button class="chip" disabled={phase !== 'ready' || !tailscale.clickHandler} on:click={tailscale.clickHandler}>Tailscale 연결</button>
									{/if}
								</div>
							{/if}
						</div>
						<div class="env-box">
							<h3>초기화</h3>
							<p>이 OS에서 바꾼 파일과 미션 진행률을 모두 지우고 처음 상태로 되돌립니다.</p>
							<button class="chip" on:click={() => (dialog = 'reset')}>OS와 미션 초기화</button>
						</div>
					{/if}
				</div>
			</aside>
		{/if}
	</div>

	{#if dialog === 'reset'}
		<Modal title="{os.name} 초기화" confirmText="초기화" onConfirm={resetLab} onCancel={() => (dialog = null)}>
			이 OS에서 만든 파일, 사용자, 미션 진행률이 모두 삭제되고 페이지를 다시 불러옵니다. 되돌릴 수 없습니다.
		</Modal>
	{:else if dialog === 'network'}
		<Modal
			title="인터넷 연결이 필요합니다"
			confirmText="BrowserPod으로 연결"
			cancelText="연결하지 않음"
			onConfirm={() => {
				dialog = null;
				connectBrowserPod();
			}}
			onCancel={closeNetworkDialog}
		>
			실행한 프로그램이 인터넷에 연결하려고 합니다. BrowserPod 무료 계정으로 연결할 수 있으며 GitHub 로그인이 필요합니다.
		</Modal>
	{:else if dialog?.switchTo}
		<Modal title="{dialog.switchTo.name}(으)로 전환" confirmText="전환" onConfirm={() => switchOs(dialog.switchTo)} onCancel={() => (dialog = null)}>
			현재 셸 세션과 실행 중인 프로그램이 종료되고, 저장하지 않은 변경 사항은 사라집니다. 파일과 미션 진행률은 OS마다 따로 보관됩니다.
		</Modal>
	{/if}

	<div class="toast" class:show={toastVisible} role="status">{toast}</div>
</div>
