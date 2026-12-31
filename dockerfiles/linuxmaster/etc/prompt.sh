# 프롬프트를 표시할 때마다 lab.bashrc의 PROMPT_COMMAND가 불러온다.
# CheerpX에서는 한 셸이 자식 프로세스를 130개쯤 만들면 멈춘다(docs/LIMITATIONS.md).
# 그 전에 변수, 함수, 별칭, 옵션을 파일에 저장하고 같은 상태의 새 셸로 바꾼다.
_lab_status=$?
history -a
# 이 확인도 자식 프로세스를 만들므로 기준을 넘은 뒤에는 다시 확인하지 않는다.
((_lab_pid - _lab_start >= 40)) || _lab_pid=$(echo $BASHPID)
: "${_lab_start:=$_lab_pid}" "$((_lab_prompts += 1))"
# 작업 목록은 새 셸로 옮길 수 없으므로 되도록 비어 있을 때 바꾼다.
if ((_lab_prompts >= 30 || _lab_pid - _lab_start >= 40)); then
	_lab_file=/tmp/.lab-shell-$UID-$$
	jobs -p >| "$_lab_file"
	if [ ! -s "$_lab_file" ] || ((_lab_prompts >= 30)); then
		unset _lab_start _lab_prompts _lab_pid
		{
			echo 'unalias -a'
			shopt -p
			# 나머지 복원이 실패해도 웹 화면이 프롬프트를 인식하도록 먼저 복원한다.
			declare -p PROMPT_COMMAND PS0 PS1 PS2
			echo '{'
			# bash가 관리하는 변수를 복원하면 읽기 전용 오류로 나머지 복원이 중단된다.
			declare -p | /bin/grep -avE '^declare -[-A-Za-z]+ (BASH[A-Z0-9_]*|DIRSTACK|EUID|FUNCNAME|GROUPS|PIPESTATUS|PPID|SHELLOPTS|UID)(=|$)'
			declare -f
			echo '} 2> /dev/null'
			alias -p
			complete -p
			# 작업 제어를 위해 bash가 스스로 무시하는 시그널은 제외한다. DEBUG 트랩은 이 파일 안에서 조회되지 않는다.
			trap -p | /bin/grep -avE "^trap -- '' SIG(TSTP|TTIN|TTOU)$"
			((BASH_VERSINFO[0] * 100 + BASH_VERSINFO[1] >= 404)) || echo 'trap '\''printf "\e]7777;busy\a"'\'' DEBUG'
			! shopt -q login_shell || echo 'logout() { exit "$@"; }'
			echo "/bin/rm -f $_lab_file; unset _lab_file _lab_status"
			set +o
			echo "(exit $_lab_status)"
		} >| "$_lab_file" 2> /dev/null && export _lab_file && exec /bin/bash --rcfile "$_lab_file"
	fi
fi
