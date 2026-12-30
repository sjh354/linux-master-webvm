const PREFIX = "linux-master-lab:";

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + key));
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.warn("진행 상황을 저장하지 못했습니다.", e);
  }
}

export const loadOs = () => read("os");
export const saveOs = (id) => write("os", id);

export const loadPanelWidth = () => read("panel-width");
export const savePanelWidth = (width) => write("panel-width", width);

/** 진행률은 디스크 이미지가 바뀌면 의미가 없으므로 이미지 식별자와 함께 저장한다. */
export function loadProgress(osId, diskId) {
  const saved = read(`missions:${osId}`);
  return saved?.diskId === diskId && Array.isArray(saved.done)
    ? saved.done
    : [];
}
export const saveProgress = (osId, diskId, done) =>
  write(`missions:${osId}`, { diskId, done });

/** 모의고사 답안은 OS나 디스크 이미지와 관계없이 하나만 저장한다. */
export const loadQuiz = () => read("quiz") ?? {};
export const saveQuiz = (attempts) => write("quiz", attempts);
