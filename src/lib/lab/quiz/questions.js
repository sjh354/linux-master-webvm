import exam12 from "./exam1-2.js";
import exam21 from "./exam2-1.js";
import exam22 from "./exam2-2.js";

/** KAIT 출제기준의 검정 항목 */
export const UNITS = {
  intro: "리눅스의 이해",
  install: "리눅스 설치",
  command: "기본 명령어",
  admin: "리눅스 운영 및 관리",
  shell: "Shell",
  process: "프로세스 관리",
  editor: "에디터",
  package: "소프트웨어 설치",
  device: "장치 설정",
  x11: "X 윈도",
  internet: "인터넷 활용",
  applied: "응용분야",
};

const APPLIED_UNITS = ["x11", "internet", "applied"];

/** 검정 항목이 속한 과목 */
export function subjectOf(unit) {
  return APPLIED_UNITS.includes(unit) ? "리눅스 활용" : "리눅스 일반";
}

/** 출제기준과 공식 문서를 바탕으로 새로 만든 문제이며 실제 기출문제가 아니다. answer는 choices의 0부터 시작하는 위치다. */
export const EXAMS = [
  {
    id: "exam1-1",
    title: "1차 모의고사 1회",
    minutes: 60,
    passScore: 60,
    questions: [
      {
        id: "exam1-1-1",
        unit: "intro",
        text: "인물과 업적을 바르게 연결한 것은 무엇입니까?",
        choices: [
          "리처드 스톨먼: GNU 프로젝트 시작",
          "리누스 토르발스: 유닉스 개발",
          "앤드루 타넨바움: 자유 소프트웨어 재단 설립",
          "데니스 리치: MINIX 개발",
        ],
        answer: 0,
        explanation:
          "리처드 스톨먼은 1983년에 GNU 프로젝트를 발표했고 자유 소프트웨어 재단도 설립했습니다. 리누스 토르발스는 리눅스 커널, 데니스 리치는 C 언어와 유닉스, 앤드루 타넨바움은 MINIX를 개발했습니다.",
        source:
          "Wikipedia GNU Project, Free Software Foundation, Minix, Dennis Ritchie",
      },
      {
        id: "exam1-1-2",
        unit: "intro",
        text: "리눅스 커널에 대한 설명으로 틀린 것은 무엇입니까?",
        choices: [
          "실행 중에 모듈을 적재하거나 제거할 수 있다.",
          "대부분 C 언어로 작성되어 여러 하드웨어로 이식하기 쉽다.",
          "여러 사용자와 여러 작업을 동시에 지원한다.",
          "모든 장치 드라이버가 사용자 공간에서 실행되는 마이크로커널 구조이다.",
        ],
        answer: 3,
        explanation:
          "리눅스는 주요 기능과 장치 드라이버가 커널 공간에서 실행되는 모놀리식 커널입니다. 모놀리식이지만 모듈을 지원하므로 실행 중에 드라이버를 적재하거나 제거할 수 있습니다.",
        source: "Wikipedia Linux kernel, modprobe(8)",
      },
      {
        id: "exam1-1-3",
        unit: "intro",
        text: "GPL이 적용된 프로그램에 대한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "수정한 프로그램을 배포할 때는 받는 사람이 소스 코드를 얻을 수 있어야 한다.",
          "돈을 받고 판매할 수 없다.",
          "사용자는 원저작자에게 사용료를 내야 한다.",
          "수정해서 혼자 사용할 때도 소스 코드를 공개해야 한다.",
        ],
        answer: 0,
        explanation:
          "GPL은 프로그램을 배포할 때 소스 코드도 같은 라이선스로 제공하도록 요구합니다. 판매는 허용되고, 배포하지 않고 혼자 사용하면 소스 코드를 공개할 의무가 없습니다.",
        source: "GNU GPL 3.0 제2조, 제4조, 제6조",
      },
      {
        id: "exam1-1-4",
        unit: "intro",
        text: "원본을 수정한 프로그램을 소스 코드 공개 없이 배포할 수 있는 라이선스는 무엇입니까?",
        choices: ["AGPL", "GPL", "BSD", "LGPL"],
        answer: 2,
        explanation:
          "BSD 라이선스는 저작권 표시와 면책 조항을 유지하는 등의 조건을 지키면 수정한 소스 코드를 공개하지 않아도 됩니다. GPL, LGPL, AGPL은 원본을 수정해 배포하면 수정한 소스 코드를 제공해야 합니다.",
        source: "BSD 3-Clause, GPL, LGPL, AGPL 라이선스 전문",
      },
      {
        id: "exam1-1-5",
        unit: "intro",
        text: "데비안 계열 배포판끼리 묶은 것은 무엇입니까?",
        choices: [
          "Rocky Linux, Fedora",
          "Arch Linux, Manjaro",
          "openSUSE, SUSE Linux Enterprise",
          "Ubuntu, Linux Mint",
        ],
        answer: 3,
        explanation:
          "Ubuntu는 데비안을, Linux Mint는 Ubuntu와 데비안을 기반으로 만듭니다. Rocky Linux와 Fedora는 레드햇 계열, openSUSE는 SUSE 계열, Manjaro는 Arch 계열입니다.",
        source: "linuxmint.com/about.php, Wikipedia Manjaro",
      },
      {
        id: "exam1-1-6",
        unit: "intro",
        text: "커널이 담당하는 역할이 아닌 것은 무엇입니까?",
        choices: [
          "사용자가 입력한 명령 줄 해석",
          "프로세스의 CPU 사용 순서 결정",
          "프로세스에 메모리 할당",
          "하드웨어 장치 제어",
        ],
        answer: 0,
        explanation:
          "명령 줄을 해석하고 프로그램 실행을 요청하는 것은 셸의 역할입니다. 커널은 프로세스 스케줄링, 메모리 관리, 장치 제어를 담당합니다.",
        source: "bash(1), docs.kernel.org",
      },
      {
        id: "exam1-1-7",
        unit: "intro",
        text: "다음과 같이 명령을 연결하는 방식에 담긴 유닉스 철학은 무엇입니까?",
        code: "cut -d: -f7 /etc/passwd | sort | uniq -c",
        choices: [
          "한 가지 일을 잘하는 작은 프로그램을 조합한다.",
          "프로그램끼리는 이진 형식으로만 자료를 주고받는다.",
          "사용자는 그래픽 화면으로만 작업한다.",
          "필요한 모든 기능을 프로그램 하나에 넣는다.",
        ],
        answer: 0,
        explanation:
          "유닉스에서는 한 가지 일을 하는 프로그램들을 파이프로 연결해 큰 작업을 처리합니다. 위 명령은 로그인 셸을 잘라내고, 정렬하고, 개수를 세는 일을 서로 다른 프로그램이 맡습니다.",
        source: "Wikipedia Unix philosophy",
      },
      {
        id: "exam1-1-8",
        unit: "intro",
        text: "다음은 uname -r의 출력입니다. 커널의 주 버전과 부 버전을 바르게 나타낸 것은 무엇입니까?",
        code: "5.14.0-427.13.1.el9_4.x86_64",
        choices: [
          "주 버전 427, 부 버전 13",
          "주 버전 14, 부 버전 0",
          "주 버전 5, 부 버전 14",
          "주 버전 5, 부 버전 0",
        ],
        answer: 2,
        explanation:
          "커널 버전은 주 버전, 부 버전, 패치 번호 순서로 씁니다. 5가 주 버전, 14가 부 버전, 0이 패치 번호이고 하이픈 뒤는 배포판이 붙인 정보입니다.",
        source: "uname(1)",
      },
      {
        id: "exam1-1-9",
        unit: "install",
        text: "MBR 방식의 파티션에 대한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "주 파티션과 확장 파티션을 합쳐 최대 4개까지 만들 수 있다.",
          "주 파티션은 확장 파티션 안에 만든다.",
          "확장 파티션은 개수 제한 없이 만들 수 있다.",
          "논리 파티션의 번호는 1번부터 시작한다.",
        ],
        answer: 0,
        explanation:
          "1번부터 4번까지는 주 파티션과 확장 파티션이 사용하고, 확장 파티션은 그중 1개만 만들 수 있습니다. 논리 파티션은 확장 파티션 안에 만들며 번호는 5번부터 시작합니다.",
        source: "fdisk(8)",
      },
      {
        id: "exam1-1-10",
        unit: "install",
        text: "두 번째 SATA 디스크에 만든 첫 번째 논리 파티션의 장치 파일은 무엇입니까? (MBR 방식)",
        choices: ["/dev/sdb5", "/dev/sdb1", "/dev/hdb5", "/dev/sda5"],
        answer: 0,
        explanation:
          "SATA 디스크는 인식된 순서대로 sda, sdb로 표시하고, 논리 파티션의 번호는 5번부터 시작합니다. hdb는 예전 IDE 디스크에 쓰던 이름입니다.",
        source: "fdisk(8)",
      },
      {
        id: "exam1-1-11",
        unit: "install",
        text: "새 파티션을 스왑 영역으로 초기화한 뒤 활성화하는 명령을 순서대로 나열한 것은 무엇입니까?",
        choices: [
          "swapon → mkswap",
          "mkswap → mount",
          "mkswap → swapon",
          "mkfs → mount",
        ],
        answer: 2,
        explanation:
          "mkswap은 파티션에 스왑 영역을 만들고, swapon은 그 영역을 사용하도록 활성화합니다. mount는 파일 시스템을 디렉터리에 연결하는 명령이라 스왑에는 쓰지 않습니다.",
        source: "mkswap(8), swapon(8)",
      },
      {
        id: "exam1-1-12",
        unit: "install",
        text: "LVM에서 물리 볼륨을 1개 이상 묶어 만든 저장 공간을 무엇이라고 합니까?",
        choices: [
          "물리 볼륨(PV)",
          "볼륨 그룹(VG)",
          "물리 익스텐트(PE)",
          "논리 볼륨(LV)",
        ],
        answer: 1,
        explanation:
          "물리 볼륨을 묶으면 볼륨 그룹이 되고, 볼륨 그룹에서 필요한 만큼 나눈 것이 논리 볼륨입니다. 물리 익스텐트는 물리 볼륨을 같은 크기로 나눈 단위입니다.",
        source: "lvm(8), vgcreate(8)",
      },
      {
        id: "exam1-1-13",
        unit: "install",
        text: "디스크 2개에 같은 데이터를 똑같이 기록해, 1개가 고장 나도 데이터를 유지하는 RAID 레벨은 무엇입니까?",
        choices: ["RAID 6", "RAID 5", "RAID 0", "RAID 1"],
        answer: 3,
        explanation:
          "RAID 1은 같은 데이터를 여러 디스크에 기록하는 미러링입니다. RAID 0은 데이터를 나누어 기록할 뿐 중복이 없고, RAID 5와 6은 패리티를 사용하며 각각 디스크가 3개, 4개 이상 필요합니다.",
        source: "md(4), Wikipedia RAID",
      },
      {
        id: "exam1-1-14",
        unit: "install",
        text: "Rocky Linux 9에서 /etc/default/grub을 수정한 뒤 grub.cfg를 다시 만드는 명령은 무엇입니까?",
        choices: [
          "grub2-install /dev/sda",
          "grub2-mkconfig -o /boot/grub2/grub.cfg",
          "systemctl restart grub2",
          "lilo -v",
        ],
        answer: 1,
        explanation:
          "grub2-mkconfig는 /etc/default/grub과 /etc/grub.d를 읽어 설정 파일을 만듭니다. grub2-install은 부트로더를 디스크에 설치하는 명령이고, lilo는 GRUB과 다른 부트로더입니다. 우분투에서는 update-grub을 사용합니다.",
        source: "Rocky Linux Admin Guide, System Startup; grub-mkconfig(8)",
      },
      {
        id: "exam1-1-15",
        unit: "install",
        text: "Rocky Linux 9를 설치할 때 기본으로 선택되는 파일 시스템은 무엇입니까?",
        choices: ["ext4", "Btrfs", "NTFS", "XFS"],
        answer: 3,
        explanation:
          "레드햇 계열은 7 버전부터 XFS를 기본 파일 시스템으로 사용합니다. ext4는 데비안과 우분투의 기본 파일 시스템입니다.",
        source: "RHEL 9 Managing file systems",
      },
      {
        id: "exam1-1-16",
        unit: "install",
        text: "/etc/default/grub의 다음 설정은 무엇을 뜻합니까?",
        code: "GRUB_TIMEOUT=5",
        choices: [
          "부팅 메뉴를 5초 동안 보여 준 뒤 기본 항목으로 부팅한다.",
          "부팅에 5번 실패하면 복구 모드로 들어간다.",
          "부팅이 끝나고 5초 뒤에 로그인 화면을 보여 준다.",
          "부팅 메뉴의 다섯 번째 항목으로 부팅한다.",
        ],
        answer: 0,
        explanation:
          "GRUB_TIMEOUT은 기본 항목으로 부팅하기 전에 기다리는 시간을 초 단위로 정합니다. 기본으로 부팅할 항목은 GRUB_DEFAULT로 정합니다.",
        source: "GNU GRUB Manual, Simple configuration",
      },
      {
        id: "exam1-1-17",
        unit: "command",
        text: "홈 디렉터리를 만들고 로그인 셸을 /bin/bash로 지정해 사용자 kim을 추가하는 명령은 무엇입니까?",
        choices: [
          "useradd -M -s /bin/bash kim",
          "useradd -m -c /bin/bash kim",
          "useradd -m -s /bin/bash kim",
          "useradd -m -g /bin/bash kim",
        ],
        answer: 2,
        explanation:
          "-m은 홈 디렉터리를 만들고 -s는 로그인 셸을 지정합니다. -M은 홈 디렉터리를 만들지 않고, -g는 기본 그룹, -c는 계정 설명을 지정합니다.",
        source: "useradd(8)",
      },
      {
        id: "exam1-1-18",
        unit: "command",
        text: "/etc/passwd의 다음 줄에서 1003이 뜻하는 것은 무엇입니까?",
        code: "kim:x:1002:1003:Kim:/home/kim:/bin/bash",
        choices: [
          "보조 그룹의 개수",
          "기본 그룹의 GID",
          "사용자의 UID",
          "비밀번호의 최대 사용 일수",
        ],
        answer: 1,
        explanation:
          "네 번째 필드는 기본 그룹의 GID입니다. UID는 세 번째 필드인 1002이고, 비밀번호 사용 기간은 /etc/shadow에 기록됩니다.",
        source: "passwd(5)",
      },
      {
        id: "exam1-1-19",
        unit: "command",
        text: "보조 그룹이 dev인 사용자 kim에게 다음 명령을 실행하면 어떻게 됩니까?",
        code: "usermod -G ops kim",
        choices: [
          "kim의 기본 그룹이 ops로 바뀐다.",
          "ops 그룹의 이름이 kim으로 바뀐다.",
          "kim의 보조 그룹이 dev와 ops가 된다.",
          "kim의 보조 그룹이 ops만 남는다.",
        ],
        answer: 3,
        explanation:
          "-G는 보조 그룹 목록을 지정한 값으로 바꾸므로 dev에서 빠집니다. 기존 그룹을 유지하려면 -aG를 쓰고, 기본 그룹은 -g로 바꿉니다.",
        source: "usermod(8)",
      },
      {
        id: "exam1-1-20",
        unit: "command",
        text: "사용자 kim의 비밀번호를 잠그는 명령은 무엇입니까?",
        choices: [
          "passwd -S kim",
          "passwd -u kim",
          "passwd -l kim",
          "passwd -d kim",
        ],
        answer: 2,
        explanation:
          "-l은 비밀번호를 잠그고 -u는 잠금을 풉니다. -d는 비밀번호를 삭제하고, -S는 비밀번호 상태를 보여 줍니다.",
        source: "passwd(1)",
      },
      {
        id: "exam1-1-21",
        unit: "command",
        text: "ls -l의 출력에서 첫 글자가 l인 파일의 종류는 무엇입니까?",
        code: "lrwxrwxrwx 1 root root 7 Mar  1 09:00 /bin -> usr/bin",
        choices: ["블록 장치 파일", "디렉터리", "하드 링크", "심볼릭 링크"],
        answer: 3,
        explanation:
          "l은 심볼릭 링크입니다. 디렉터리는 d, 블록 장치 파일은 b로 표시합니다. 하드 링크는 원본과 같은 종류로 표시되므로 전용 글자가 없습니다.",
        source: "ls(1), GNU Coreutils Manual",
      },
      {
        id: "exam1-1-22",
        unit: "command",
        text: "다음 명령을 차례로 실행하면 마지막에 출력되는 것은 무엇입니까?",
        code: "cd /etc\ncd /var/log\ncd -",
        choices: ["/var/log", "/etc", "/var", "/root"],
        answer: 1,
        explanation:
          "cd -는 바로 전에 있던 디렉터리로 이동하고 그 경로를 출력합니다. 상위 디렉터리로 이동하는 명령은 cd ..입니다.",
        source: "bash(1)",
      },
      {
        id: "exam1-1-23",
        unit: "command",
        text: "디렉터리를 하위 항목까지 복사하면서 소유자, 권한, 시간 정보를 유지하는 cp 옵션은 무엇입니까?",
        choices: ["-u", "-f", "-a", "-i"],
        answer: 2,
        explanation:
          "-a는 하위 항목까지 복사하면서 속성을 유지합니다. -i는 덮어쓰기 전에 묻고, -u는 원본이 더 새로울 때만 복사하며, -f는 대상 파일을 열 수 없으면 지우고 다시 복사합니다.",
        source: "cp(1)",
      },
      {
        id: "exam1-1-24",
        unit: "command",
        text: "다음 명령이 찾는 파일은 무엇입니까?",
        code: "find /home -type f -mtime -7",
        choices: [
          "최근 7일 안에 읽은 파일",
          "최근 7일 안에 내용이 수정된 파일",
          "최근 7분 안에 내용이 수정된 파일",
          "내용이 수정된 지 7일이 넘은 파일",
        ],
        answer: 1,
        explanation:
          "-mtime은 내용을 수정한 시각을 일 단위로 비교하고, -7은 7일보다 적게 지났다는 뜻입니다. 7일이 넘은 파일은 +7, 읽은 시각은 -atime, 분 단위는 -mmin으로 찾습니다.",
        source: "find(1)",
      },
      {
        id: "exam1-1-25",
        unit: "command",
        text: "backup.tar.gz를 /opt 디렉터리에 푸는 명령은 무엇입니까?",
        choices: [
          "tar -xzf backup.tar.gz -C /opt",
          "tar -xjf backup.tar.gz -C /opt",
          "tar -tzf backup.tar.gz -C /opt",
          "tar -czf backup.tar.gz -C /opt",
        ],
        answer: 0,
        explanation:
          "-x는 풀기, -z는 gzip, -C는 작업할 디렉터리를 뜻합니다. -c는 묶기, -t는 목록 보기이고, -j는 bzip2로 압축한 파일에 사용합니다.",
        source: "tar(1)",
      },
      {
        id: "exam1-1-26",
        unit: "command",
        text: "다음 명령의 결과로 알맞은 것은 무엇입니까?",
        code: "grep -v '^#' app.conf | grep -v '^$'",
        choices: [
          "주석 줄과 빈 줄만 출력한다.",
          "#이 들어간 모든 줄을 뺀 나머지 줄을 출력한다.",
          "주석 줄과 빈 줄을 뺀 나머지 줄을 출력한다.",
          "주석 줄의 개수를 출력한다.",
        ],
        answer: 2,
        explanation:
          "-v는 패턴과 일치하지 않는 줄을 출력합니다. ^#은 #으로 시작하는 줄, ^$는 빈 줄이므로, 줄 중간에 #이 있는 줄은 그대로 출력됩니다.",
        source: "grep(1)",
      },
      {
        id: "exam1-1-27",
        unit: "command",
        text: "/etc/passwd를 UID가 작은 순서대로 출력하는 명령은 무엇입니까?",
        choices: [
          "sort -t: -k4 -n /etc/passwd",
          "sort -t: -k3 -n /etc/passwd",
          "sort -d: -f3 -n /etc/passwd",
          "sort -t: -k3 /etc/passwd",
        ],
        answer: 1,
        explanation:
          "-t는 구분자, -k는 기준 필드, -n은 숫자 비교입니다. -n이 없으면 문자로 비교해 1000이 2보다 앞에 옵니다. 네 번째 필드는 GID이고, -f로 필드를 고르는 명령은 cut입니다.",
        source: "sort(1)",
      },
      {
        id: "exam1-1-28",
        unit: "command",
        text: "줄이 10개인 파일에 다음 명령을 실행하면 출력되는 것은 무엇입니까?",
        code: "head -n 5 list.txt | tail -n 1",
        choices: ["다섯 번째 줄", "첫 번째 줄", "여섯 번째 줄", "마지막 줄"],
        answer: 0,
        explanation:
          "head -n 5가 처음 5줄을 출력하고, tail -n 1이 그중 마지막인 다섯 번째 줄만 출력합니다.",
        source: "head(1), tail(1)",
      },
      {
        id: "exam1-1-29",
        unit: "admin",
        text: "umask가 026일 때 새로 만드는 일반 파일과 디렉터리의 권한을 바르게 나타낸 것은 무엇입니까?",
        choices: [
          "파일 644, 디렉터리 755",
          "파일 640, 디렉터리 750",
          "파일 640, 디렉터리 751",
          "파일 751, 디렉터리 640",
        ],
        answer: 2,
        explanation:
          "파일은 666, 디렉터리는 777에서 umask에 해당하는 권한을 뺍니다. 026은 그룹의 쓰기 권한과 기타 사용자의 읽기, 쓰기 권한을 없애므로 파일은 640, 디렉터리는 751이 됩니다.",
        source: "umask(2)",
      },
      {
        id: "exam1-1-30",
        unit: "admin",
        text: "권한이 다음과 같은 실행 파일을 일반 사용자가 실행하면 어떤 권한으로 동작합니까?",
        code: "-rwsr-xr-x 1 root root /usr/bin/passwd",
        choices: [
          "파일 그룹에 속한 모든 사용자의 권한",
          "읽기 전용으로 제한된 권한",
          "실행한 사용자의 권한",
          "파일 소유자인 root의 권한",
        ],
        answer: 3,
        explanation:
          "소유자의 실행 권한 자리에 있는 s는 SetUID입니다. SetUID가 설정된 프로그램은 실행한 사용자가 아니라 파일 소유자의 권한으로 동작합니다.",
        source: "chmod(1), execve(2)",
      },
      {
        id: "exam1-1-31",
        unit: "admin",
        text: "권한이 664인 파일에 다음 명령을 실행하면 권한은 무엇이 됩니까?",
        code: "chmod g-w,o= file.txt",
        choices: ["600", "644", "640", "660"],
        answer: 2,
        explanation:
          "g-w는 그룹의 쓰기 권한을 빼므로 6이 4가 되고, o=는 기타 사용자의 권한을 모두 없애므로 4가 0이 됩니다. 소유자의 권한은 바뀌지 않습니다.",
        source: "chmod(1)",
      },
      {
        id: "exam1-1-32",
        unit: "admin",
        text: "/etc/fstab의 다음 줄에서 마지막 숫자 2가 뜻하는 것은 무엇입니까?",
        code: "/dev/sdb1  /data  ext4  defaults  0  2",
        choices: [
          "dump 명령의 백업 대상 여부",
          "파티션 번호",
          "부팅할 때 파일 시스템을 검사하는 순서",
          "마운트에 실패했을 때 다시 시도하는 횟수",
        ],
        answer: 2,
        explanation:
          "여섯 번째 필드는 부팅할 때 fsck가 검사하는 순서입니다. 루트 파일 시스템은 1, 나머지는 2를 쓰고 0이면 검사하지 않습니다. dump 대상 여부는 다섯 번째 필드입니다.",
        source: "fstab(5)",
      },
      {
        id: "exam1-1-33",
        unit: "admin",
        text: "/var/log 디렉터리가 차지하는 전체 용량만 읽기 쉬운 단위로 출력하는 명령은 무엇입니까?",
        choices: [
          "du -sh /var/log",
          "ls -lh /var/log",
          "df -i /var/log",
          "df -h /var/log",
        ],
        answer: 0,
        explanation:
          "du는 디렉터리가 차지하는 용량을 구하고, -s는 합계만, -h는 읽기 쉬운 단위로 출력합니다. df는 그 디렉터리가 있는 파일 시스템 전체의 사용량을, ls는 항목별 크기를 보여 줍니다.",
        source: "du(1), df(1)",
      },
      {
        id: "exam1-1-34",
        unit: "admin",
        text: "사용자별 디스크 사용 한도를 편집기로 수정하는 명령은 무엇입니까?",
        choices: ["quotaon", "quotacheck", "edquota", "repquota"],
        answer: 2,
        explanation:
          "edquota는 사용자나 그룹의 한도를 편집합니다. repquota는 사용량과 한도를 요약해 보여 주고, quotacheck는 사용량을 조사해 쿼터 파일을 만들며, quotaon은 쿼터를 활성화합니다.",
        source: "edquota(8), repquota(8), quotacheck(8), quotaon(8)",
      },
      {
        id: "exam1-1-35",
        unit: "shell",
        text: "자신의 로그인 셸을 /bin/sh로 바꾸는 명령은 무엇입니까?",
        choices: [
          "export SHELL=/bin/sh",
          "chsh -s /bin/sh",
          "cat /etc/shells",
          "exec /bin/sh",
        ],
        answer: 1,
        explanation:
          "chsh는 /etc/passwd에 기록된 로그인 셸을 바꿉니다. SHELL 변수를 바꾸거나 exec로 셸을 실행해도 다음 로그인에는 영향을 주지 않고, /etc/shells는 사용할 수 있는 셸의 목록입니다.",
        source: "chsh(1), shells(5)",
      },
      {
        id: "exam1-1-36",
        unit: "shell",
        text: "다음 명령의 출력은 무엇입니까? (NAME은 처음 사용하는 변수입니다.)",
        code: "NAME=linux\nbash -c 'echo [$NAME]'",
        choices: ["[NAME]", "[linux]", "[$NAME]", "[]"],
        answer: 3,
        explanation:
          "export하지 않은 셸 변수는 자식 프로세스에 전달되지 않으므로 새 bash에서는 값이 비어 있습니다. export NAME을 먼저 실행하면 [linux]가 출력됩니다.",
        source: "bash(1)",
      },
      {
        id: "exam1-1-37",
        unit: "shell",
        text: "명령의 표준 출력과 표준 오류를 모두 out.txt에 저장하는 것은 무엇입니까?",
        choices: [
          "ls /etc /none > out.txt",
          "ls /etc /none 2> out.txt",
          "ls /etc /none > out.txt 2>&1",
          "ls /etc /none 2>&1 > out.txt",
        ],
        answer: 2,
        explanation:
          "리다이렉션은 왼쪽부터 처리합니다. 표준 출력을 파일로 먼저 바꾼 뒤 2>&1로 표준 오류를 같은 곳에 보내야 합니다. 순서를 바꾸면 표준 오류는 화면으로 나갑니다.",
        source: "bash(1), REDIRECTION",
      },
      {
        id: "exam1-1-38",
        unit: "shell",
        text: "다음 명령의 출력은 무엇입니까?",
        code: "false && echo A || echo B",
        choices: ["A와 B", "B", "A", "아무것도 출력하지 않는다."],
        answer: 1,
        explanation:
          "&&는 앞 명령이 성공했을 때, ||는 실패했을 때 다음 명령을 실행합니다. false가 실패하므로 echo A는 건너뛰고 echo B를 실행합니다.",
        source: "bash(1), Lists",
      },
      {
        id: "exam1-1-39",
        unit: "shell",
        text: "모든 사용자가 bash로 로그인할 때 읽는 시스템 전체 설정 파일은 무엇입니까?",
        choices: [
          "/etc/profile",
          "/etc/shells",
          "~/.bash_history",
          "~/.bash_profile",
        ],
        answer: 0,
        explanation:
          "bash는 로그인 셸로 시작하면 /etc/profile을 먼저 읽습니다. ~/.bash_profile은 그 사용자에게만 적용되고, ~/.bash_history는 명령 기록, /etc/shells는 셸의 목록입니다.",
        source: "bash(1), INVOCATION",
      },
      {
        id: "exam1-1-40",
        unit: "process",
        text: "Ctrl+Z로 멈춘 1번 작업을 백그라운드에서 계속 실행하는 명령은 무엇입니까?",
        choices: ["fg %1", "jobs %1", "kill %1", "bg %1"],
        answer: 3,
        explanation:
          "bg는 멈춘 작업을 백그라운드에서, fg는 포그라운드에서 계속 실행합니다. jobs는 작업 상태를 보여 주고, kill은 기본으로 종료 시그널인 SIGTERM을 보냅니다.",
        source: "bash(1), JOB CONTROL",
      },
      {
        id: "exam1-1-41",
        unit: "process",
        text: "프로세스가 무시하거나 처리 방법을 바꿀 수 없는 시그널은 무엇입니까?",
        choices: ["SIGKILL(9)", "SIGHUP(1)", "SIGINT(2)", "SIGTERM(15)"],
        answer: 0,
        explanation:
          "SIGKILL과 SIGSTOP은 프로세스가 잡거나 막거나 무시할 수 없습니다. SIGTERM, SIGHUP, SIGINT는 프로세스가 처리 방법을 정할 수 있습니다.",
        source: "signal(7)",
      },
      {
        id: "exam1-1-42",
        unit: "process",
        text: "CPU를 가장 우선해서 사용하는 프로세스의 NI 값은 무엇입니까?",
        choices: ["20", "19", "-20", "0"],
        answer: 2,
        explanation:
          "nice 값의 범위는 -20부터 19까지이고, 값이 작을수록 우선순위가 높습니다. 일반 사용자는 값을 0보다 작게 지정할 수 없습니다.",
        source: "nice(1)",
      },
      {
        id: "exam1-1-43",
        unit: "process",
        text: "crontab에 등록한 다음 작업은 언제 실행됩니까?",
        code: "30 2 * * 1 /root/backup.sh",
        choices: [
          "매월 1일 오전 2시 30분",
          "매주 월요일 오전 2시 30분",
          "매주 일요일 오전 2시 30분",
          "매년 1월 매일 오전 2시 30분",
        ],
        answer: 1,
        explanation:
          "필드는 분, 시, 일, 월, 요일 순서입니다. 다섯 번째 필드의 1은 월요일이고, 일요일은 0이나 7로 씁니다.",
        source: "crontab(5)",
      },
      {
        id: "exam1-1-44",
        unit: "editor",
        text: "vi에서 문서 전체의 모든 old를 new로 바꾸는 명령은 무엇입니까?",
        choices: [
          ":/old/new/g",
          ":%s/old/new/g",
          ":%s/old/new/",
          ":s/old/new/g",
        ],
        answer: 1,
        explanation:
          "%는 문서 전체, g는 한 줄에 있는 모든 항목을 뜻합니다. %가 없으면 현재 줄에만 적용되고, g가 없으면 줄마다 첫 번째 항목만 바뀝니다.",
        source: "Vim :help :substitute",
      },
      {
        id: "exam1-1-45",
        unit: "editor",
        text: "vi에서 커서가 있는 줄부터 3줄을 복사해 현재 줄 아래에 붙여 넣는 입력은 무엇입니까?",
        choices: ["3yw 다음 p", "3yy 다음 P", "3dd 다음 p", "3yy 다음 p"],
        answer: 3,
        explanation:
          "3yy는 3줄을 복사하고 p는 현재 줄 아래에 붙여 넣습니다. P는 위에 붙여 넣고, 3dd는 줄을 잘라내며, 3yw는 단어 3개를 복사합니다.",
        source: "Vim :help change.txt",
      },
      {
        id: "exam1-1-46",
        unit: "editor",
        text: "vi에서 수정한 내용을 저장하지 않고 종료하는 명령은 무엇입니까?",
        choices: ["ZZ", ":q!", ":wq", ":x"],
        answer: 1,
        explanation:
          ":q!는 수정한 내용을 버리고 종료합니다. :wq, :x, ZZ는 모두 수정한 내용을 저장하고 종료합니다.",
        source: "Vim :help editing.txt",
      },
      {
        id: "exam1-1-47",
        unit: "package",
        text: "/usr/bin/passwd 파일이 어떤 RPM 패키지에 속하는지 확인하는 명령은 무엇입니까?",
        choices: [
          "rpm -e /usr/bin/passwd",
          "rpm -ql /usr/bin/passwd",
          "rpm -qi /usr/bin/passwd",
          "rpm -qf /usr/bin/passwd",
        ],
        answer: 3,
        explanation:
          "-qf는 파일이 속한 패키지를 찾습니다. -ql은 패키지에 들어 있는 파일 목록, -qi는 패키지 정보를 보여 주며 둘 다 패키지 이름을 받습니다. -e는 패키지를 삭제합니다.",
        source: "rpm(8)",
      },
      {
        id: "exam1-1-48",
        unit: "package",
        text: "우분투에서 nginx 패키지를 시스템 설정 파일까지 함께 삭제하는 명령은 무엇입니까?",
        choices: [
          "apt remove nginx",
          "apt purge nginx",
          "apt clean nginx",
          "apt update nginx",
        ],
        answer: 1,
        explanation:
          "purge는 패키지와 시스템 설정 파일을 함께 삭제합니다. remove는 설정 파일을 남기고, clean은 내려받은 패키지 파일을 지우며, update는 패키지 목록을 갱신합니다.",
        source: "apt(8), apt-get(8)",
      },
      {
        id: "exam1-1-49",
        unit: "device",
        text: "커널 모듈을 의존하는 모듈까지 함께 적재하는 명령은 무엇입니까?",
        choices: ["modprobe", "insmod", "lsmod", "rmmod"],
        answer: 0,
        explanation:
          "modprobe는 modules.dep을 읽어 필요한 모듈까지 적재합니다. insmod는 지정한 모듈 파일 하나만 적재하고, lsmod는 적재된 모듈의 목록을 보여 주며, rmmod는 모듈을 제거합니다.",
        source: "modprobe(8), insmod(8)",
      },
      {
        id: "exam1-1-50",
        unit: "device",
        text: "프린터 대기열에 있는 인쇄 작업의 목록을 확인하는 명령은 무엇입니까?",
        choices: ["lpr", "lpadmin", "lprm", "lpq"],
        answer: 3,
        explanation:
          "lpq는 대기열의 상태를 보여 줍니다. lpr은 파일을 인쇄하고, lprm은 인쇄 작업을 취소하며, lpadmin은 프린터를 추가하거나 설정합니다.",
        source: "CUPS lpq(1), lpr(1), lprm(1), lpadmin(8)",
      },
    ],
  },
  exam12,
  exam21,
  exam22,
];
