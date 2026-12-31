#!/bin/bash
# 받은 시그널을 server.log에 기록한다. 10분이 지나면 스스로 종료한다.
log=$(dirname "$0")/server.log
trap 'echo "SIGTERM: 종료" >> "$log"; exit 0' TERM
trap 'echo "SIGHUP: 설정을 다시 읽음" >> "$log"' HUP
while [ $SECONDS -lt 600 ]; do
	sleep 1 &
	wait $!
done
