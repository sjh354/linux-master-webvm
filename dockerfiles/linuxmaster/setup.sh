#!/bin/bash
# 세 OS 이미지 공통 설정. 사용법: setup.sh <호스트 이름> <로그 파일 경로> <관리자 그룹>
set -euo pipefail
host=$1 log=$2 admin_group=$3
src=$(cd "$(dirname "$0")" && pwd)

for tool in bash ls grep find sed gawk tar gzip vim tree man ps passwd useradd sudo su lsblk less; do
	command -v "$tool" > /dev/null || { echo "필수 명령이 없습니다: $tool" >&2; exit 1; }
done
man -w ls > /dev/null

sed "s/@HOST@/$host/g" "$src/etc/lab.bashrc" | tee -a /etc/skel/.bashrc >> /root/.bashrc
groupadd -g 2000 dev
useradd -m -u 1000 -U -s /bin/bash -c 'Linux Master Student' -G "$admin_group" student
useradd -m -u 1001 -U -s /bin/bash -c Alice -G dev alice
useradd -m -u 1002 -U -s /bin/bash -c Bob bob
useradd -m -u 1003 -U -s /bin/bash -c Intern intern
printf '%s\n' root:linux student:linux alice:linux bob:linux | chpasswd
echo 'student ALL=(ALL) NOPASSWD: ALL' > /etc/sudoers.d/student
chmod 440 /etc/sudoers.d/student
# CheerpX에서는 sudo의 네트워크 인터페이스 조회가 끝나지 않으므로 조회를 끈다.
echo 'Set probe_interfaces false' >> /etc/sudo.conf

cp -r "$src/home/." /home/student/
tar -czf /home/student/archive/backup.tar.gz -C "$src/backup" etc log
gzip -nc "$src/backup/notes.txt" > /home/student/archive/notes.txt.gz
chown -R student:student /home/student
find /home/student -type d -exec chmod 755 {} +
find /home/student -type f -exec chmod 644 {} +
mkdir -p /usr/local/share/linuxmaster
cp -a /home/student/{practice,perm,text,archive,shell} /usr/local/share/linuxmaster/
install -m 644 "$src/etc/prompt.sh" /usr/local/share/linuxmaster/prompt.sh
install -D -m 644 "$src/etc/grub" /etc/default/grub
install -m 644 "$src/etc/lilo.conf" /etc/lilo.conf
sed "s/@HOST@/$host/g" "$src/etc/system.log" > "$log"
chmod 644 "$log"
# CentOS의 sudo는 /usr/local/bin을 찾지 않으므로 /usr/bin에 설치한다.
install -m 755 "$src/check" /usr/bin/check
echo "$host" > /etc/linuxmaster-host
mkdir -p /workspace
chmod 1777 /workspace
