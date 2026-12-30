import { get } from "svelte/store";
import { EXPORT_DIR, workspace } from "$lib/workspace.js";

const LISTING = ".lab-tree";
const SCRIPT = `umask 022
{ find / -mindepth 1 -maxdepth 1; find /home -mindepth 1 -maxdepth 6
case $1 in /|/home|/home/*|/proc*|/sys*|/dev*) ;; *) find "$1" -maxdepth 1 ;; esac; } |
sort -u | xargs -d '\\n' stat -c '%f %a %i %n' 2> /dev/null > ${EXPORT_DIR}/${LISTING}`;

const isDirectory = (mode) => (Number.parseInt(mode, 16) & 0xf000) === 0x4000;

/** 터미널 세션과 별도로 VM에서 목록을 만들어 시안과 같은 트리 문자열로 바꾼다. */
export async function readFileTree(cwd) {
  const { ready, vm, exportDevice } = get(workspace);
  if (!ready) return null;
  const { status } = await vm.run("/bin/bash", ["-c", SCRIPT, "tree", cwd], {
    uid: 0,
    gid: 0,
    env: ["PATH=/usr/sbin:/usr/bin:/sbin:/bin", "LC_ALL=C"],
  });
  const blob = await exportDevice.readFileAsBlob(`/${LISTING}`);
  if (status !== 0 || !blob)
    throw new Error(`목록 생성 실패 (종료 코드 ${status})`);
  return renderTree(await blob.text(), cwd);
}

export function renderTree(listing, cwd) {
  const children = new Map();
  let count = 0;
  for (const line of listing.split("\n")) {
    const match = line.match(/^(\w+) (\d+) (\d+) (\/.+)$/);
    if (!match) continue;
    const [, mode, permission, inode, path] = match;
    const parent = path.slice(0, path.lastIndexOf("/")) || "/";
    if (!children.has(parent)) children.set(parent, []);
    children
      .get(parent)
      .push({ path, permission, inode, directory: isDirectory(mode) });
    count++;
  }
  const lines = [`/${cwd === "/" ? "  ◀ cwd" : ""}`];
  const draw = (parent, prefix) => {
    const entries = children.get(parent) ?? [];
    entries.forEach((entry, index) => {
      const last = index === entries.length - 1;
      const name = entry.path.slice(entry.path.lastIndexOf("/") + 1);
      const collapsed =
        entry.directory &&
        !children.has(entry.path) &&
        !entry.path.startsWith("/home/");
      const info = collapsed
        ? "/  [...]"
        : `  [${entry.permission} i:${entry.inode}]`;
      lines.push(
        `${prefix}${last ? "└── " : "├── "}${name}${info}${entry.path === cwd ? "  ◀ cwd" : ""}`,
      );
      draw(entry.path, prefix + (last ? "    " : "│   "));
    });
  };
  draw("/", "");
  return { text: lines.join("\n"), count };
}
