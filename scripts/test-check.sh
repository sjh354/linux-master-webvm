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
	chmod 644 "$LM_HOME/projects/hello.sh"
	mkdir -p "$LM_ROOT/etc/app" "$LM_ROOT/var/log"
	echo 'root:x:0:0:root:/root:/bin/bash' > "$LM_ROOT/etc/passwd"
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
	umask 027
}

bash -n "$check" || exit 1

setup
for i in {1..10}; do expect "초기 상태에서는 미완료 ($i)" "$i" FAIL; done
solve
for i in {1..10}; do expect "풀이 후 통과 ($i)" "$i" PASS; done
out=$("$check" all); status=$?
assert '전체 통과 시 점수 100과 종료 코드 0' '[ $status -eq 0 ] && grep -q "점수: 100점 (10/10)" <<< "$out"'
assert '마지막 줄에 마커 10개' '[ "$(tail -n 1 <<< "$out" | grep -o "\[\[LM_CHECK:m[0-9]*:PASS\]\]" | wc -l)" -eq 10 ]'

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

setup; echo 'cd ~; ls -ai' > "$LM_HOME/.bash_history"; "$check" reset 1 > /dev/null; expect '여러 명령을 이은 기록도 초기화' 1 FAIL

setup; solve; umask 022
for i in 1 2 3 4 5 6 7 8 10; do
	assert "초기화 마커 ($i)" "[ \"\$(\"\$check\" reset $i | tail -n 1)\" = '[[LM_CHECK:m$i:RESET]]' ]"
	expect "초기화 후 미완료 ($i)" "$i" FAIL
done
assert '초기화가 기본 파일을 지우지 않음' '[ -f "$LM_HOME/readme.txt" ] && [ -f "$LM_HOME/access.log" ] && [ -f "$LM_HOME/projects/hello.sh" ]'
mkdir -p "$LM_HOME/lab/step1/data"; touch "$LM_HOME/lab/step1/data/keep"
assert '사용자 파일이 있으면 디렉터리를 지우지 않음' '! "$check" reset 2 > /dev/null && [ -f "$LM_HOME/lab/step1/data/keep" ]'
for arg in 0 11 abc '1;id'; do
	assert "잘못된 번호 거부 ($arg)" '"$check" "$arg" > /dev/null 2>&1; [ $? -eq 2 ]'
done
assert '목록에 미션 10개' '[ "$("$check" | grep -cE "^ *[0-9]+\. ")" -eq 10 ]'
assert '목록에는 마커가 없음' '! "$check" list | grep -q LM_CHECK'
for i in {1..10}; do assert "힌트 ($i)" "\"\$check\" hint $i | grep -q '\\\$ '"; done
assert '웹 화면의 미션 제목이 채점 스크립트와 일치' 'diff <("$check" list | sed -nE "s/^ *[0-9]+\. //p") <(sed -nE "s/^\s*title: .(.*).,$/\1/p" src/lib/lab/missions.js)'

echo
[ "$failures" -eq 0 ] && echo '모든 테스트 통과' || { echo "실패 $failures건"; exit 1; }
