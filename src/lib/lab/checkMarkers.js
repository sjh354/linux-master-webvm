const MARKER = /\[\[LM_CHECK:(m\d+):(PASS|FAIL|RESET)\]\]/g;
const MAX_MARKER_LENGTH = 32;

/**
 * 터미널 출력에서 채점 마커를 찾는다. 마커가 여러 출력 조각에 나뉘어 도착해도 한 번만 알린다.
 * @param {(id: string, result: 'PASS' | 'FAIL' | 'RESET') => void} onMarker
 * @returns {(bytes: Uint8Array) => void}
 */
export function createMarkerScanner(onMarker) {
  const decoder = new TextDecoder();
  let pending = "";
  return (bytes) => {
    pending += decoder.decode(bytes, { stream: true });
    let end = 0;
    for (const match of pending.matchAll(MARKER)) {
      end = match.index + match[0].length;
      onMarker(match[1], match[2]);
    }
    pending = pending.slice(Math.max(end, pending.length - MAX_MARKER_LENGTH));
  };
}
