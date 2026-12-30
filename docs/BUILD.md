# OS 이미지 빌드와 배치

## 자동 빌드

```sh
npm run build:images                  # 전체
npm run build:images -- debian rocky  # 일부
FREE_MB=300 npm run build:images      # 여유 공간을 늘려 패키지 설치 실습에 사용
```

`scripts/build-images.sh`는 Docker 이미지를 `linux/386`으로 빌드하고, 컨테이너 안에서 ext2 파일로 변환합니다. `sudo`나 loop 마운트는 필요하지 않습니다. Ubuntu는 `debootstrap`으로 처음부터 구성하므로 첫 빌드에 몇 분이 걸립니다.

| 환경 변수 | 기본값 | 의미 |
| --- | --- | --- |
| `OUT_DIR` | `custom-disk-images` | 이미지를 저장할 디렉터리 |
| `IMAGE_TAG` | `local` | 파일 이름에 붙는 태그 |
| `FREE_MB` | `30` | 이미지에 남겨 둘 여유 공간 |

빌드 중에 `Could not resolve host` 오류가 나면 Docker의 기본 빌더가 32비트 프로그램의 네트워크 호출을 막은 것일 수 있습니다. 배포 워크플로처럼 별도 빌더를 사용합니다.

```sh
docker buildx create --name linuxmaster --driver docker-container --driver-opt default-load=true
BUILDX_BUILDER=linuxmaster npm run build:images
```

## 이미지 배치

파일 이름은 `lm_<OS>_<태그>.ext2`입니다. 로컬 기본값은 다음과 같습니다.

```
custom-disk-images/lm_debian_local.ext2
custom-disk-images/lm_ubuntu_local.ext2
custom-disk-images/lm_rocky_local.ext2
```

없는 이미지는 OS 선택 목록에 `미배포`로 표시되고 선택할 수 없습니다. 웹 서버는 Range 요청을 지원하고 `ETag` 또는 `Last-Modified` 헤더를 보내야 합니다. nginx는 기본으로 지원합니다.

## 로컬에 Docker가 없을 때

1. 포크한 저장소에서 `Deploy Linux Master Lab` 워크플로를 `GITHUB_RELEASE`를 선택해 실행합니다.
2. Release `linuxmaster_images`에서 이미지를 받아 이름을 맞춥니다.

   ```sh
   gh release download linuxmaster_images --repo <YOUR_GITHUB_USER>/linux-master-webvm --dir custom-disk-images
   for os in debian ubuntu rocky; do mv custom-disk-images/lm_${os}_image.ext2 custom-disk-images/lm_${os}_local.ext2; done
   ```

## 환경 변수

프론트엔드 빌드에서 이미지 위치를 바꿀 때 사용합니다. 기본값은 `.env.example`에 있습니다.

- `VITE_LM_IMAGE_TYPE`: `bytes`(파일 하나) 또는 `github`(128KB 조각과 `.meta`)
- `VITE_LM_IMAGE_BASE`: 이미지 주소의 앞부분
- `VITE_LM_IMAGE_TAG`: 파일 이름의 태그
