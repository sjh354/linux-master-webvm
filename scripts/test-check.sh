#!/bin/bash
# 채점 스크립트 단위 테스트. 임시 디렉터리를 가짜 홈과 루트로 사용하므로 실제 시스템은 바뀌지 않는다.
set -u
cd "$(dirname "$0")/.."
check=$PWD/dockerfiles/linuxmaster/check
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
export LM_HOME=$tmp/home LM_ROOT=$tmp/root
failures=0

setup() {
	umask 022
	rm -rf "$LM_HOME" "$LM_ROOT"
	cp -r dockerfiles/linuxmaster/home "$LM_HOME"
	mkdir -p "$LM_ROOT/etc/app" "$LM_ROOT/var/log"
	mkdir -p "$LM_ROOT/usr/local/share/linuxmaster" "$LM_ROOT/home/intern"
	cp -r dockerfiles/linuxmaster/home/{practice,perm} "$LM_ROOT/usr/local/share/linuxmaster/"
	local dir
	for dir in "$LM_HOME" "$LM_ROOT/usr/local/share/linuxmaster"; do
		find "$dir" -type d -exec chmod 755 {} +
		find "$dir" -type f -exec chmod 644 {} +
	done
	cat > "$LM_ROOT/etc/passwd" <<- 'EOF'
		root:x:0:0:root:/root:/bin/bash
		bob:x:1002:1002:Bob:/home/bob:/bin/bash
		intern:x:1003:1003:Intern:/home/intern:/bin/bash
	EOF
	printf 'users:x:100:\ndev:x:2000:alice\n' > "$LM_ROOT/etc/group"
	printf 'NAME="CentOS Linux"\nVERSION_ID="7"\nID="centos"\nID_LIKE="rhel fedora"\n' > "$LM_ROOT/etc/os-release"
	cp dockerfiles/linuxmaster/etc/system.log "$LM_ROOT/var/log/syslog"
	touch "$LM_ROOT/etc/a.conf" "$LM_ROOT/etc/app/b.conf"
}

# expect <설명> <번호> <PASS|FAIL>: 마지막 줄의 마커와 종료 코드를 함께 확인
expect() {
	local out status want=1
	out=$("$check" "$2" 2>&1); status=$?
	[ "$3" = PASS ] && want=0
	if [ "$(tail -n 1 <<< "$out")" = "[[LM_CHECK:m$2:$3]]" ] && [ "$status" -eq "$want" ]; then
		echo "ok   - $1"
	else
		echo "실패 - $1 (기대: m$2 $3)"; echo "$out"; failures=$((failures + 1))
	fi
}
assert() {
	if eval "$2"; then echo "ok   - $1"; else echo "실패 - $1"; failures=$((failures + 1)); fi
}
solve() {
	echo 'ls -ai ~' > "$LM_HOME/.bash_history"
	mkdir -p "$LM_HOME/lab/step1/data"
	echo 'hello linux' > "$LM_HOME/memo.txt"
	grep -i error "$LM_HOME/access.log" > "$LM_HOME/errors.txt"
	chmod 755 "$LM_HOME/projects/hello.sh"
	ln -s readme.txt "$LM_HOME/readme_link"
	find "$LM_ROOT/etc" -name '*.conf' > "$LM_HOME/conf_list.txt"
	echo 'devuser:x:1003:1003::/home/devuser:/bin/sh' >> "$LM_ROOT/etc/passwd"
	echo centos > "$LM_HOME/my_os.txt"
	cp -r "$LM_HOME/practice/site" "$LM_HOME/practice/site_copy"
	mv "$LM_HOME/practice/draft.txt" "$LM_HOME/practice/final.txt"
	rm -r "$LM_HOME/practice/old"
	ln "$LM_HOME/practice/report.txt" "$LM_HOME/practice/report_hard"
	ln -s site "$LM_HOME/practice/current"
	mkdir "$LM_HOME/practice/images"; mv "$LM_HOME/practice/mixed/"*.jpg "$LM_HOME/practice/images/"
	touch "$LM_HOME/practice/day"{1..5}.txt
	stat -c %i "$LM_HOME/practice/report.txt" > "$LM_HOME/practice/inode.txt"
	find "$LM_HOME/practice/cleanup" -type f -empty -delete
	diff "$LM_HOME/practice/v1.conf" "$LM_HOME/practice/v2.conf" > "$LM_HOME/practice/changes.txt"
	chmod u+x "$LM_HOME/perm/run.sh"
	chmod -R go= "$LM_HOME/perm/private"
	chmod 711 "$LM_HOME/perm/public"
	echo 'qa:x:2100:' >> "$LM_ROOT/etc/group"
	echo 'tester:x:1500:1500::/home/tester:/bin/sh' >> "$LM_ROOT/etc/passwd"
	sed -i 's/^users:.*/&alice/' "$LM_ROOT/etc/group"
	sed -i -e '/^bob:/s/bash$/false/' -e '/^intern:/d' "$LM_ROOT/etc/passwd"
	rmdir "$LM_ROOT/home/intern"
	umask 027
}
# 파일의 소유자와 그룹을 바꾸는 미션은 root 권한과 실제 계정이 필요해 여기서 풀 수 없다.
SOLVABLE=({1..22} {25..30})

bash -n "$check" || exit 1

setup
for i in {1..30}; do expect "초기 상태에서는 미완료 ($i)" "$i" FAIL; done
solve
for i in "${SOLVABLE[@]}"; do expect "풀이 후 통과 ($i)" "$i" PASS; done
out=$("$check" all); status=$?
assert '일부만 통과하면 점수 93과 종료 코드 1' '[ $status -eq 1 ] && grep -q "점수: 93점 (28/30)" <<< "$out"'
assert '마지막 줄에 마커 30개' '[ "$(tail -n 1 <<< "$out" | grep -oE "\[\[LM_CHECK:m[0-9]+:(PASS|FAIL)\]\]" | wc -l)" -eq 30 ]'

setup
echo 'ls -a' > "$LM_HOME/.bash_history"; expect '-i 없이 조회' 1 FAIL
echo 'ls -l; ls -a; stat x -i' > "$LM_HOME/.bash_history"; expect '옵션이 다른 명령에 있음' 1 FAIL
echo 'cd ~; ls -l -i -a' > "$LM_HOME/.bash_history"; expect '옵션 분리' 1 PASS
echo 'ls -i .hidden' > "$LM_HOME/.bash_history"; expect '숨김 파일 직접 지정' 1 PASS
echo windows > "$LM_HOME/memo.txt"; expect 'linux가 없는 메모' 3 FAIL
cat "$LM_HOME/access.log" > "$LM_HOME/errors.txt"; expect '필터링하지 않은 로그' 4 FAIL
grep error "$LM_HOME/access.log" > "$LM_HOME/errors.txt"; expect '-i 없이 필터링' 4 FAIL
grep -i error "$LM_ROOT/var/log/syslog" > "$LM_HOME/errors.txt"; expect 'syslog 필터링' 4 PASS
chmod 777 "$LM_HOME/projects/hello.sh"; expect '권한 777' 5 FAIL
cp "$LM_HOME/readme.txt" "$LM_HOME/readme_link"; expect '링크가 아닌 복사본' 6 FAIL
ln -sf sample.txt "$LM_HOME/readme_link"; expect '다른 파일을 가리키는 링크' 6 FAIL
touch "$LM_HOME/umask_file"; mkdir "$LM_HOME/umask_dir"; expect 'umask 022로 만든 테스트 파일' 7 FAIL
chmod 640 "$LM_HOME/umask_file"; chmod 750 "$LM_HOME/umask_dir"; expect 'umask 027과 같은 테스트 파일' 7 PASS
echo "$LM_ROOT/etc/a.conf" > "$LM_HOME/conf_list.txt"; expect '일부가 빠진 목록' 8 FAIL
{ find "$LM_ROOT/etc" -name '*.conf'; echo "find: '/etc/x': Permission denied"; } > "$LM_HOME/conf_list.txt"; expect '오류 메시지가 섞인 목록' 8 FAIL
echo 'mydevuser:x:1::/:/bin/sh' >> "$LM_ROOT/etc/passwd"; expect '이름이 비슷한 사용자' 9 FAIL
echo '"centos"' > "$LM_HOME/my_os.txt"; expect '따옴표가 포함된 ID' 10 PASS
echo debian > "$LM_HOME/my_os.txt"; expect '다른 ID' 10 FAIL

mkdir "$LM_HOME/practice/site_copy"; expect '빈 디렉터리만 만든 복사' 11 FAIL
cp "$LM_HOME/practice/draft.txt" "$LM_HOME/practice/final.txt"; expect '이름을 바꾸지 않고 복사' 12 FAIL
ln -s report.txt "$LM_HOME/practice/report_hard"; expect '하드 링크 대신 심볼릭 링크' 14 FAIL
ln -s "$LM_HOME/practice/site" "$LM_HOME/practice/current"; expect '절대 경로 링크' 15 FAIL
ln -sfn practice/site "$LM_HOME/practice/current"; expect '깨진 상대 경로 링크' 15 FAIL
mkdir "$LM_HOME/practice/images"; mv "$LM_HOME/practice/mixed/"* "$LM_HOME/practice/images/"; expect '모든 파일을 이동' 16 FAIL
ls -i "$LM_HOME/practice/report.txt" > "$LM_HOME/practice/inode.txt"; expect 'ls -i로 저장한 inode' 18 PASS
rm "$LM_HOME/practice/cleanup/"*; expect '비어 있지 않은 파일까지 삭제' 19 FAIL
diff -u "$LM_HOME/practice/v1.conf" "$LM_HOME/practice/v2.conf" > "$LM_HOME/practice/changes.txt"; expect 'diff -u 형식' 20 PASS
diff "$LM_HOME/practice/v2.conf" "$LM_HOME/practice/v1.conf" > "$LM_HOME/practice/changes.txt"; expect '비교 순서가 반대' 20 FAIL
chmod 755 "$LM_HOME/perm/run.sh"; expect '모두에게 실행 권한 추가' 21 FAIL
chmod -R 700 "$LM_HOME/perm/private"; expect '파일에도 실행 권한 부여' 22 FAIL
chmod 744 "$LM_HOME/perm/public"; expect '진입 권한 대신 읽기 권한만 허용' 25 FAIL
echo 'qa:x:2101:' >> "$LM_ROOT/etc/group"; expect '다른 GID' 26 FAIL
printf 'users:x:100:alice\ndev:x:2000:\n' > "$LM_ROOT/etc/group"; expect '기존 보조 그룹에서 빠짐' 28 FAIL
printf 'users:x:100:malice\ndev:x:2000:alice\n' > "$LM_ROOT/etc/group"; expect '이름이 비슷한 그룹 구성원' 28 FAIL
sed -i '/^intern:/d' "$LM_ROOT/etc/passwd"; expect '홈 디렉터리를 남긴 삭제' 30 FAIL

setup; echo 'cd ~; ls -ai' > "$LM_HOME/.bash_history"; "$check" reset 1 > /dev/null; expect '여러 명령을 이은 기록도 초기화' 1 FAIL

setup; solve; umask 022
for i in {1..8} {10..22} 25; do
	assert "초기화 마커 ($i)" "[ \"\$(\"\$check\" reset $i | tail -n 1)\" = '[[LM_CHECK:m$i:RESET]]' ]"
	expect "초기화 후 미완료 ($i)" "$i" FAIL
done
assert '초기화가 기본 파일을 지우지 않음' '[ -f "$LM_HOME/readme.txt" ] && [ -f "$LM_HOME/access.log" ] && [ -f "$LM_HOME/projects/hello.sh" ]'
mkdir -p "$LM_HOME/lab/step1/data"; touch "$LM_HOME/lab/step1/data/keep"
assert '사용자 파일이 있으면 디렉터리를 지우지 않음' '! "$check" reset 2 > /dev/null && [ -f "$LM_HOME/lab/step1/data/keep" ]'
for arg in 0 31 abc '1;id'; do
	assert "잘못된 번호 거부 ($arg)" '"$check" "$arg" > /dev/null 2>&1; [ $? -eq 2 ]'
done
assert '목록에 미션 30개' '[ "$("$check" | grep -cE "^ *[0-9]+\. ")" -eq 30 ]'
assert '세트 하나만 목록 출력' '[ "$("$check" list 2 | sed -nE "s/^ *([0-9]+)\. .*/\1/p" | xargs)" = "11 12 13 14 15 16 17 18 19 20" ]'
assert '잘못된 세트 번호 거부' '! "$check" list 4 > /dev/null 2>&1'
assert '목록에는 마커가 없음' '! "$check" list | grep -q LM_CHECK'
web_missions() {
	node --input-type=module -e '
		const { MISSION_SETS, MISSIONS } = await import(process.argv[1]);
		MISSION_SETS.forEach(({ title }, i) => console.log(`[${i + 1}세트] ${title}`));
		for (const m of MISSIONS) console.log([m.title, m.desc, m.hint, `$ ${m.answer}`].join("\n"));
	' "$PWD/src/lib/lab/missions.js"
}
script_missions() {
	local i
	"$check" list | grep "^\[[0-9]세트\]"
	for i in {1..30}; do
		"$check" list | grep -A 1 -E "^ *$i\. " | sed -E 's/^ *([0-9]+\. )?//'
		"$check" hint "$i" | sed -n '2s/^  //p'
		"$check" answer "$i" | sed -n '2s/^  //p'
	done
}
assert '웹 화면의 미션 내용이 채점 스크립트와 일치' 'diff <(script_missions) <(web_missions)'
for i in {1..30}; do assert "힌트에 정답이 없음 ($i)" '! "$check" hint $i | grep -qF -- "$("$check" answer $i | sed -n "2s/^  . //p")"'; done
assert '명령어 사전에 미션 정답과 같은 명령이 없음' "node --input-type=module -e '
	const [{ MISSIONS }, { CHEATSHEET }] = await Promise.all(process.argv.slice(1).map((path) => import(path)));
	const commands = CHEATSHEET.flatMap(({ items }) => items.map(({ cmd }) => cmd));
	process.exit(MISSIONS.some(({ answer }) => commands.includes(answer)) ? 1 : 0);
' '$PWD/src/lib/lab/missions.js' '$PWD/src/lib/lab/cheatsheet.js'"

echo
[ "$failures" -eq 0 ] && echo '모든 테스트 통과' || { echo "실패 $failures건"; exit 1; }
