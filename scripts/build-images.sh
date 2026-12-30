#!/bin/bash
# 리눅스마스터 학습용 ext2 이미지를 빌드한다. root 권한과 loop 마운트가 필요하지 않다.
# 사용법: scripts/build-images.sh [debian|ubuntu|rocky ...]   (기본값: 전체)
# 환경 변수: OUT_DIR(기본 custom-disk-images), IMAGE_TAG(기본 local), FREE_MB(이미지 여유 공간, 기본 30)
set -euo pipefail
cd "$(dirname "$0")/.."

OUT_DIR=${OUT_DIR:-custom-disk-images}
IMAGE_TAG=${IMAGE_TAG:-local}
FREE_MB=${FREE_MB:-30}
PACKER=docker.io/i386/debian:bookworm

command -v docker > /dev/null || { echo 'Docker가 필요합니다. docs/BUILD.md의 다른 방법을 확인하세요.' >&2; exit 1; }
[ $# -gt 0 ] || set -- debian ubuntu rocky
mkdir -p "$OUT_DIR"
out_abs=$(cd "$OUT_DIR" && pwd)

for os in "$@"; do
	dockerfile=dockerfiles/linuxmaster_$os
	[ -f "$dockerfile" ] || { echo "지원하지 않는 OS입니다: $os" >&2; exit 1; }
	tag=linuxmaster-$os
	image=lm_${os}_$IMAGE_TAG.ext2
	echo "== $os: Docker 이미지 빌드"
	docker build . --tag "$tag" --file "$dockerfile" --platform linux/386

	echo "== $os: $image 생성"
	container=$(docker create --platform linux/386 "$tag")
	trap 'docker rm -f "$container" > /dev/null' EXIT
	# 소유자와 setuid 비트를 보존하기 위해 컨테이너 안의 root로 압축을 풀고 ext2를 만든다.
	docker export "$container" | docker run --rm -i --platform linux/386 -v "$out_abs:/out" \
		-e IMAGE="$image" -e FREE_MB="$FREE_MB" -e OWNER="$(id -u):$(id -g)" "$PACKER" bash -euc '
			mkdir /rootfs
			tar -xp --numeric-owner -C /rootfs
			rm -f /rootfs/.dockerenv
			cp /rootfs/etc/linuxmaster-host /rootfs/etc/hostname
			# WebVM은 127.0.0.0/8만 로컬로 처리한다. ::1을 넣으면 sudo가 실행될 때마다 인터넷 연결 창이 뜬다.
			printf "127.0.0.1 localhost %s\n" "$(cat /rootfs/etc/hostname)" > /rootfs/etc/hosts
			rm -f /rootfs/etc/resolv.conf
			printf "nameserver 8.8.8.8\nnameserver 8.8.4.4\n" > /rootfs/etc/resolv.conf
			test -u /rootfs/usr/bin/sudo
			test "$(stat -c %u:%g /rootfs/home/student/readme.txt)" = 1000:1000
			size=$(( $(du -sm /rootfs | cut -f1) * 108 / 100 + FREE_MB ))
			mkfs.ext2 -q -m 0 -b 4096 -d /rootfs "/out/$IMAGE.tmp" "${size}M"
			e2fsck -fn "/out/$IMAGE.tmp"
			chown "$OWNER" "/out/$IMAGE.tmp"
			mv "/out/$IMAGE.tmp" "/out/$IMAGE"
		'
	docker rm -f "$container" > /dev/null
	trap - EXIT
	ls -lh "$out_abs/$image"
done
