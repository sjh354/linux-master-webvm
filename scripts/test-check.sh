#!/bin/bash
# 채점 스크립트 단위 테스트. 임시 디렉터리를 가짜 홈과 루트로 사용하므로 실제 시스템은 바뀌지 않는다.
set -u
cd "$(dirname "$0")/.."
check=$PWD/dockerfiles/linuxmaster/check
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
export LM_HOME=$tmp/home LM_ROOT=$tmp/root
failures=0 path=$PATH

setup() {
	umask 022
	rm -rf "$LM_HOME" "$LM_ROOT"
	cp -r dockerfiles/linuxmaster/home "$LM_HOME"
	mkdir -p "$LM_ROOT/etc/app" "$LM_ROOT/var/log"
	mkdir -p "$LM_ROOT/usr/local/share/linuxmaster" "$LM_ROOT/home/intern"
	tar -czf "$LM_HOME/archive/backup.tar.gz" -C dockerfiles/linuxmaster/backup etc log
	gzip -nc dockerfiles/linuxmaster/backup/notes.txt > "$LM_HOME/archive/notes.txt.gz"
	echo '# .bashrc' > "$LM_HOME/.bashrc"
	unset LAB_MODE
	PATH=$path
	cp -r "$LM_HOME"/{practice,perm,text,archive,shell} "$LM_ROOT/usr/local/share/linuxmaster/"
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
# 정답의 ~와 $HOME이 가짜 홈을 가리키게 한다.
answer_of() { "$check" answer "$1" | sed -n '2s/^  \$ //p' | sed "s|~|$LM_HOME|g; s|\$HOME|$LM_HOME|g"; }
# 백그라운드 스크립트가 결과를 기록할 때까지 기다린다.
wait_for_log() {
	local i
	for i in {1..50}; do
		grep -q SIGTERM "$LM_HOME/shell/server.log" 2> /dev/null && grep -q SIGHUP "$LM_HOME/shell/server.log" && [ -s "$LM_HOME/shell/backup.out" ] && break
		sleep 0.1
	done
	pkill -f "$LM_HOME/shell/server.sh"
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
	local i
	for i in {31..47} {51..60}; do eval "$(answer_of "$i")" > /dev/null 2>&1; done
	wait_for_log
	# 패키지 관리자의 출력은 테스트를 실행하는 컴퓨터에 따라 다르므로 예시를 쓴다.
	echo 'less: /usr/bin/less' > "$LM_HOME/archive/owner.txt"
	printf '%s\n' /. /usr/bin /usr/bin/less /usr/bin/lesskey /usr/share/man/man1/less.1.gz > "$LM_HOME/archive/files.txt"
	printf 'ii  %s  1.0  i386\n' bash coreutils tar > "$LM_HOME/archive/packages.txt"
	umask 027
}
# 파일의 소유자와 그룹을 바꾸는 미션은 root 권한과 실제 계정이 필요해 여기서 풀 수 없다.
SOLVABLE=({1..22} {25..60})

bash -n "$check" || exit 1

setup
for i in {1..60}; do expect "초기 상태에서는 미완료 ($i)" "$i" FAIL; done
solve
for i in "${SOLVABLE[@]}"; do expect "풀이 후 통과 ($i)" "$i" PASS; done
out=$("$check" all); status=$?
assert '일부만 통과하면 점수 96과 종료 코드 1' '[ $status -eq 1 ] && grep -q "점수: 96점 (58/60)" <<< "$out"'
assert '마지막 줄에 마커 60개' '[ "$(tail -n 1 <<< "$out" | grep -oE "\[\[LM_CHECK:m[0-9]+:(PASS|FAIL)\]\]" | wc -l)" -eq 60 ]'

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

grep -i -n error "$LM_HOME/text/server.log" | tail -n 1 > "$LM_HOME/text/error_lines.txt"; expect '일부만 저장한 검색 결과' 31 FAIL
grep ERROR "$LM_HOME/text/server.log" > "$LM_HOME/text/error_lines.txt"; expect '줄 번호가 없는 검색 결과' 31 FAIL
grep -v '^#' "$LM_HOME/text/app.conf" > "$LM_HOME/text/active.conf"; expect '빈 줄이 남은 설정' 32 FAIL
uniq "$LM_HOME/text/fruits.txt" > "$LM_HOME/text/unique.txt"; expect '정렬하지 않은 uniq' 34 FAIL
sort "$LM_HOME/text/ips.txt" | uniq -c > "$LM_HOME/text/ip_count.txt"; expect '횟수로 정렬하지 않은 집계' 35 FAIL
sort -t, -k4 -n "$LM_HOME/text/staff.csv" > "$LM_HOME/text/by_salary.csv"; expect '오름차순 정렬' 36 FAIL
sed -i 's/8080/9090/' "$LM_HOME/text/web.conf"; expect '줄마다 처음 하나만 치환' 37 FAIL
(cd "$LM_HOME/text" && grep -rl TODO src) > "$LM_HOME/text/todo_files.txt"; expect '상대 경로로 저장한 파일 목록' 40 PASS
grep -r TODO "$LM_HOME/text/src" > "$LM_HOME/text/todo_files.txt"; expect '파일 이름 대신 줄 내용' 40 FAIL
tar -czf "$LM_HOME/archive/docs.tar" -C "$LM_HOME/archive" docs; expect '압축한 docs.tar' 41 FAIL
tar -cf "$LM_HOME/archive/docs.tar" "$LM_HOME/archive/docs" 2> /dev/null; expect '전체 경로로 묶은 docs.tar' 41 PASS
tar -cf "$LM_HOME/archive/docs.tar.gz" -C "$LM_HOME/archive" docs; expect '압축하지 않은 docs.tar.gz' 42 FAIL
tar -czf "$LM_HOME/archive/docs.tar.gz" -C "$LM_HOME/archive" docs/guide.txt; expect '일부만 묶은 docs.tar.gz' 42 FAIL
tar -tvzf "$LM_HOME/archive/backup.tar.gz" > "$LM_HOME/archive/list.txt"; expect '자세한 목록' 43 PASS
mkdir "$LM_HOME/archive/single"; tar -xzf "$LM_HOME/archive/backup.tar.gz" -C "$LM_HOME/archive/single"; expect '전체를 푼 single' 45 FAIL
gzip "$LM_HOME/archive/app.log"; expect '원본이 사라진 압축' 46 FAIL
echo 'less-458-10.el7_9.i686' > "$LM_HOME/archive/owner.txt"; expect 'rpm 조회 결과' 48 PASS
echo 'dpkg-query: no path found' > "$LM_HOME/archive/owner.txt"; expect '실패한 패키지 조회' 48 FAIL
printf '%s\n' bash-4.2.46-35.el7_9.i686 coreutils-8.22-24.i686 tar-1.26-35.i686 > "$LM_HOME/archive/packages.txt"; expect 'rpm 전체 목록' 50 PASS
bash "$LM_HOME/shell/server.sh" & sleep 1; kill -KILL $!; wait $! 2> /dev/null; expect 'SIGKILL로 종료' 51 FAIL
bash "$LM_HOME/shell/backup.sh" > "$LM_HOME/shell/backup.out"; expect 'nohup 없이 실행' 54 FAIL
LAB_MODE=exam; expect '내보내지 않은 변수' 55 FAIL
PATH=$LM_HOME/shell/bin:/bin; expect '기존 경로가 빠진 PATH' 56 FAIL; PATH=$path
echo "# alias lt='ls -lt'" >> "$LM_HOME/.bashrc"; expect '주석으로 적은 별칭' 57 FAIL
echo 'alias lt="ls -lt"' >> "$LM_HOME/.bashrc"; expect '큰따옴표를 쓴 별칭' 57 PASS
echo 'echo 7' > "$LM_HOME/shell/sum.sh"; expect '결과를 고정한 스크립트' 58 FAIL
bash "$LM_HOME/shell/report.sh" > "$LM_HOME/shell/report.out" 2>&1; cp "$LM_HOME/shell/report.out" "$LM_HOME/shell/report.err"; expect '출력과 오류를 섞은 파일' 60 FAIL

setup; echo 'cd ~; ls -ai' > "$LM_HOME/.bash_history"; "$check" reset 1 > /dev/null; expect '여러 명령을 이은 기록도 초기화' 1 FAIL

setup; solve; umask 022; unset LAB_MODE; PATH=$path
for i in {1..8} {10..22} 25 {31..60}; do
	assert "초기화 마커 ($i)" "[ \"\$(\"\$check\" reset $i | tail -n 1)\" = '[[LM_CHECK:m$i:RESET]]' ]"
	expect "초기화 후 미완료 ($i)" "$i" FAIL
done
assert '초기화가 기본 파일을 지우지 않음' '[ -f "$LM_HOME/readme.txt" ] && [ -f "$LM_HOME/access.log" ] && [ -f "$LM_HOME/projects/hello.sh" ]'
mkdir -p "$LM_HOME/lab/step1/data"; touch "$LM_HOME/lab/step1/data/keep"
assert '사용자 파일이 있으면 디렉터리를 지우지 않음' '! "$check" reset 2 > /dev/null && [ -f "$LM_HOME/lab/step1/data/keep" ]'
for arg in 0 61 abc '1;id'; do
	assert "잘못된 번호 거부 ($arg)" '"$check" "$arg" > /dev/null 2>&1; [ $? -eq 2 ]'
done
assert '목록에 미션 60개' '[ "$("$check" | grep -cE "^ *[0-9]+\. ")" -eq 60 ]'
assert '세트 하나만 목록 출력' '[ "$("$check" list 2 | sed -nE "s/^ *([0-9]+)\. .*/\1/p" | xargs)" = "11 12 13 14 15 16 17 18 19 20" ]'
assert '잘못된 세트 번호 거부' '! "$check" list 7 > /dev/null 2>&1'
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
	for i in {1..60}; do
		"$check" list | grep -A 1 -E "^ *$i\. " | sed -E 's/^ *([0-9]+\. )?//'
		"$check" hint "$i" | sed -n '2s/^  //p'
		"$check" answer "$i" | sed -n '2s/^  //p'
	done
}
assert '웹 화면의 미션 내용이 채점 스크립트와 일치' 'diff <(script_missions) <(web_missions)'
for i in {1..60}; do assert "힌트에 정답이 없음 ($i)" '! "$check" hint $i | grep -qF -- "$("$check" answer $i | sed -n "2s/^  . //p")"'; done
assert '명령어 사전에 미션 정답과 같은 명령이 없음' "node --input-type=module -e '
	const [{ MISSIONS }, { CHEATSHEET }] = await Promise.all(process.argv.slice(1).map((path) => import(path)));
	const commands = CHEATSHEET.flatMap(({ items }) => items.map(({ cmd }) => cmd));
	process.exit(MISSIONS.some(({ answer }) => commands.includes(answer)) ? 1 : 0);
' '$PWD/src/lib/lab/missions.js' '$PWD/src/lib/lab/cheatsheet.js'"

echo
[ "$failures" -eq 0 ] && echo '모든 테스트 통과' || { echo "실패 $failures건"; exit 1; }
