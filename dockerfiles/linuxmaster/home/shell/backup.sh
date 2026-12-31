#!/bin/bash
# SIGHUP을 무시하는 상태로 실행되었는지 backup.log에 기록한다.
trap -p HUP > "$(dirname "$0")/backup.log"
echo "백업 완료"
