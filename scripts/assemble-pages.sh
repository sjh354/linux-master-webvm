#!/bin/bash
# build/를 GitHub Pages 배포용으로 바꾼다. 사용법: assemble-pages.sh <이미지 디렉터리> <이미지 태그>
# Release 자산에는 CORS 헤더가 없어 브라우저가 직접 읽지 못하므로 이미지를 나누어 사이트와 함께 배포한다.
set -euo pipefail
cd "$(dirname "$0")/.."
images=$1 tag=$2
limit_mb=950

for image in "$images"/lm_*_image.ext2; do
	os=$(basename "$image" _image.ext2)
	# 기존 deploy.yml과 같은 형식. .txt 확장자는 Pages의 HTTP 압축을 받기 위한 것이다.
	split "$image" "build/${os}_$tag.ext2.c" -a 6 -b 128k -x --additional-suffix=.txt
	stat -L -c %s "$image" > "build/${os}_$tag.ext2.meta"
done

# 원본 WebVM 페이지는 Leaning Technologies의 디스크 서버를 사용하므로 배포하지 않고 학습 페이지로 이동시킨다.
rm -rf build/alpine.html build/alpine
cat > build/index.html <<'HTML'
<!doctype html>
<html lang="ko">
<meta charset="utf-8">
<title>리눅스마스터 셸 랩</title>
<script>location.replace('lab.html' + location.search + location.hash);</script>
<noscript><a href="lab.html">리눅스마스터 셸 랩 열기</a></noscript>
</html>
HTML

# WebDevice가 디렉터리 목록을 읽을 때 사용하는 파일
find build -type d | while read -r dir; do
	rm -f "$dir/index.list"
	entries=$(ls "$dir")
	echo "$entries" > "$dir/index.list"
done

size_mb=$(du -sm --apparent-size build | cut -f1)
echo "배포 크기: ${size_mb}MB"
[ "$size_mb" -le "$limit_mb" ] || { echo "GitHub Pages 한도를 넘습니다(${limit_mb}MB). FREE_MB를 줄이거나 OS를 줄이세요." >&2; exit 1; }
