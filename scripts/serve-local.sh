#!/bin/bash
# build/와 custom-disk-images/를 http://127.0.0.1:8081 에서 제공한다. nginx가 없으면 Docker의 nginx를 사용한다.
set -euo pipefail
cd "$(dirname "$0")/.."

[ -f build/lab.html ] || { echo 'build/가 없습니다. 먼저 npm run build를 실행하세요.' >&2; exit 1; }
ls custom-disk-images/*.ext2 > /dev/null 2>&1 || echo '경고: custom-disk-images/에 이미지가 없습니다. npm run build:images를 실행하세요.' >&2
echo '학습 페이지: http://127.0.0.1:8081/lab.html'

if command -v nginx > /dev/null; then
	exec nginx -p . -c nginx.conf
fi
exec docker run --rm --init --user "$(id -u):$(id -g)" --tmpfs /var/cache/nginx:mode=1777 \
	-p 127.0.0.1:8081:8081 -v "$PWD:/site" docker.io/library/nginx:alpine nginx -p /site -c /site/nginx.conf
