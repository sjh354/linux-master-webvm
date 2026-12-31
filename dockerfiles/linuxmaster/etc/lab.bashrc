
# linux-master-lab: 웹 화면이 셸 상태(대기/실행 중)를 알 수 있도록 OSC 7777 제어 문자열을 출력
HISTCONTROL=
PROMPT_COMMAND='. /usr/local/share/linuxmaster/prompt.sh'
PS0='\e]7777;busy\a'
PS1='\[\e]7777;prompt;\u;\w\a\]\[\e[1;32m\]\u@@HOST@\[\e[0m\]:\[\e[1;34m\]\w\[\e[0m\]\$ '
PS2='\[\e]7777;busy\a\]> '
# PS0를 지원하지 않는 bash 4.4 미만에서는 DEBUG 트랩으로 같은 상태를 출력
if ((BASH_VERSINFO[0] * 100 + BASH_VERSINFO[1] < 404)); then
	trap 'printf "\e]7777;busy\a"' DEBUG
fi
