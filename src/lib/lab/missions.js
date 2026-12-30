/** 제목과 순서는 dockerfiles/linuxmaster/check와 같아야 하며 scripts/test-check.sh가 비교한다. */
export const MISSIONS = [
  {
    id: "m1",
    title: "숨김 파일과 inode 확인",
    desc: "홈 디렉터리의 숨김 파일(.hidden)과 inode 번호를 ls 명령 하나로 함께 조회하세요.",
    hint: "ls -ai ~",
  },
  {
    id: "m2",
    title: "중첩 디렉터리 생성",
    desc: "한 번에 ~/lab/step1/data 경로의 디렉터리를 생성하세요.",
    hint: "mkdir -p ~/lab/step1/data",
  },
  {
    id: "m3",
    title: "리다이렉션으로 파일 생성/추가",
    desc: "echo와 > 또는 >>를 사용해 ~/memo.txt에 linux 문자열을 넣으세요.",
    hint: 'echo "hello linux" > ~/memo.txt',
  },
  {
    id: "m4",
    title: "파이프와 grep 로그 필터링",
    desc: "파이프(|)와 grep -i error로 ~/access.log의 오류 줄만 ~/errors.txt에 저장하세요.",
    hint: "cat ~/access.log | grep -i error > ~/errors.txt",
  },
  {
    id: "m5",
    title: "chmod 8진수 권한 설정",
    desc: "~/projects/hello.sh 파일의 권한을 755(rwxr-xr-x)로 변경하세요.",
    hint: "chmod 755 ~/projects/hello.sh",
  },
  {
    id: "m6",
    title: "심볼릭 링크 생성",
    desc: "~/readme.txt를 가리키는 심볼릭 링크 ~/readme_link를 만드세요.",
    hint: "ln -s ~/readme.txt ~/readme_link",
  },
  {
    id: "m7",
    title: "umask 값 변경",
    desc: "현재 셸의 umask를 027로 변경하세요. (새 파일 640, 새 디렉터리 750)",
    hint: "umask 027",
  },
  {
    id: "m8",
    title: "find와 표준 오류 버리기",
    desc: "/etc에서 *.conf를 찾아 ~/conf_list.txt에 저장하고, 오류는 2> /dev/null로 버리세요.",
    hint: 'find /etc -name "*.conf" 2> /dev/null > ~/conf_list.txt',
  },
  {
    id: "m9",
    title: "사용자 추가",
    desc: "root 권한으로 새 사용자 devuser를 생성하세요.",
    hint: "sudo useradd -m devuser",
  },
  {
    id: "m10",
    title: "배포판 정보 저장",
    desc: "/etc/os-release의 ID 값만 ~/my_os.txt에 저장하세요.",
    hint: '. /etc/os-release; echo "$ID" > ~/my_os.txt',
  },
];
