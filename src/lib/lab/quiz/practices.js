/** 단원별 연습문제. 형식과 작성 원칙은 questions.js와 같다. */
export const PRACTICES = [
  {
    id: "unit-intro",
    unit: "intro",
    questions: [
      {
        id: "intro-1",
        unit: "intro",
        text: "GNU라는 이름이 뜻하는 것은 무엇입니까?",
        choices: [
          "Great Native Unix",
          "GNU's Not Unix",
          "General Network Unix",
          "Global New Utility",
        ],
        answer: 1,
        explanation:
          "GNU는 'GNU's Not Unix'를 줄인 재귀 약자입니다. 유닉스와 호환되지만 유닉스 코드를 사용하지 않는 자유 운영체제를 만든다는 뜻을 담았습니다.",
        source: "Wikipedia GNU",
      },
      {
        id: "intro-2",
        unit: "intro",
        text: "리눅스 커널에 적용된 라이선스는 무엇입니까?",
        choices: ["GPL 버전 2", "MIT", "BSD", "GPL 버전 3"],
        answer: 0,
        explanation:
          "리눅스 커널은 GPL 버전 2로만 배포합니다. GPL 버전 3은 GNU 프로젝트의 많은 프로그램이 사용하지만 커널에는 적용되지 않습니다.",
        source: "docs.kernel.org, Linux kernel licensing rules",
      },
      {
        id: "intro-3",
        unit: "intro",
        text: "POSIX에 대한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "리눅스 커널의 소스 코드를 관리하는 도구이다.",
          "레드햇이 만든 패키지 관리 형식이다.",
          "리눅스의 그래픽 화면을 담당하는 서버이다.",
          "유닉스 계열 운영체제의 공통 인터페이스를 정한 표준이다.",
        ],
        answer: 3,
        explanation:
          "POSIX는 시스템 호출, 셸, 기본 명령의 동작을 정한 IEEE 표준입니다. 이 표준을 따르면 프로그램을 다른 유닉스 계열 운영체제로 옮기기 쉽습니다.",
        source: "Wikipedia POSIX",
      },
      {
        id: "intro-4",
        unit: "intro",
        text: "로그, 메일, 인쇄 대기 파일처럼 시스템이 동작하면서 계속 변하는 자료를 저장하는 디렉터리는 무엇입니까?",
        choices: ["/var", "/boot", "/usr", "/etc"],
        answer: 0,
        explanation:
          "/var는 변하는(variable) 자료를 저장합니다. /usr에는 프로그램과 라이브러리, /etc에는 설정 파일, /boot에는 커널과 부트로더 파일이 있습니다.",
        source: "hier(7)",
      },
      {
        id: "intro-5",
        unit: "intro",
        text: "/proc 디렉터리에 대한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "커널과 프로세스의 정보를 보여 주는 가상 파일 시스템이다.",
          "부팅에 필요한 커널 파일을 저장한다.",
          "일반 사용자의 홈 디렉터리를 모아 둔 곳이다.",
          "설치한 프로그램의 설정 파일을 저장한다.",
        ],
        answer: 0,
        explanation:
          "/proc의 파일은 디스크에 저장된 것이 아니라 커널이 메모리에서 만들어 보여 줍니다. /proc/cpuinfo나 /proc/meminfo로 하드웨어 정보도 확인할 수 있습니다.",
        source: "proc(5)",
      },
      {
        id: "intro-6",
        unit: "intro",
        text: "Ubuntu 22.04 LTS라는 이름에서 알 수 있는 것은 무엇입니까?",
        choices: [
          "2022년에 나와 4년 동안만 지원하는 버전이다.",
          "22번째로 나온 네 번째 수정 버전이다.",
          "커널 22.04를 사용하는 버전이다.",
          "2022년 4월에 나온 장기 지원 버전이다.",
        ],
        answer: 3,
        explanation:
          "우분투의 버전 번호는 출시한 연도와 월입니다. LTS는 Long Term Support의 약자로, 일반 버전보다 오래 지원하는 버전을 뜻합니다.",
        source: "ubuntu.com, Ubuntu release cycle",
      },
      {
        id: "intro-7",
        unit: "intro",
        text: "레드햇이 후원하며, 새로운 기술을 먼저 적용해 레드햇 엔터프라이즈 리눅스의 바탕이 되는 배포판은 무엇입니까?",
        choices: ["Linux Mint", "Fedora", "Kali Linux", "Slackware"],
        answer: 1,
        explanation:
          "Fedora는 레드햇이 후원하는 커뮤니티 배포판입니다. 여기서 검증한 기술이 레드햇 엔터프라이즈 리눅스에 반영됩니다. Linux Mint와 Kali Linux는 데비안 계열입니다.",
        source: "Wikipedia Fedora Linux",
      },
      {
        id: "intro-8",
        unit: "intro",
        text: "실행 중인 커널의 버전만 출력하는 명령은 무엇입니까?",
        choices: ["uname -n", "uname -r", "uname -s", "uname -m"],
        answer: 1,
        explanation:
          "-r은 커널 릴리스 버전을 출력합니다. -m은 하드웨어 종류, -n은 호스트 이름, -s는 커널 이름을 출력합니다.",
        source: "uname(1)",
      },
      {
        id: "intro-9",
        unit: "intro",
        text: "소스 코드를 공개하지 않는 프로그램이 LGPL 라이브러리를 수정하지 않고 동적으로 연결해 사용할 때의 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "프로그램을 판매할 수 없다.",
          "프로그램 전체를 LGPL로 공개해야 한다.",
          "프로그램의 소스 코드는 공개하지 않아도 된다.",
          "라이브러리 제작자에게 사용료를 내야 한다.",
        ],
        answer: 2,
        explanation:
          "LGPL은 라이브러리를 연결해 사용하는 프로그램까지 같은 라이선스로 공개하도록 요구하지 않습니다. 다만 라이브러리 자체를 수정해 배포하면 수정한 라이브러리의 소스 코드를 제공해야 합니다.",
        source: "Wikipedia GNU Lesser General Public License",
      },
      {
        id: "intro-10",
        unit: "intro",
        text: "저작물을 자유롭게 수정하고 배포하도록 허용하되, 수정한 저작물에도 같은 조건을 적용하게 하는 방식은 무엇입니까?",
        choices: ["퍼블릭 도메인", "프리웨어", "셰어웨어", "카피레프트"],
        answer: 3,
        explanation:
          "카피레프트는 GPL의 바탕이 되는 방식입니다. 퍼블릭 도메인은 저작권이 없거나 포기한 상태이고, 셰어웨어는 일정 기간 써 본 뒤 구매하는 방식이며, 프리웨어는 무료지만 소스 코드 공개나 수정을 보장하지 않습니다.",
        source: "Wikipedia Copyleft",
      },
      {
        id: "intro-11",
        unit: "intro",
        text: "리눅스 커널을 기반으로 만든 모바일 운영체제는 무엇입니까?",
        choices: ["Windows Phone", "iOS", "Android", "Symbian"],
        answer: 2,
        explanation:
          "Android는 리눅스 커널을 사용합니다. iOS는 다윈(Darwin)을 기반으로 하고, Symbian과 Windows Phone도 리눅스 커널을 사용하지 않습니다.",
        source: "Wikipedia Android (operating system)",
      },
      {
        id: "intro-12",
        unit: "intro",
        text: "Kali Linux의 주된 용도는 무엇입니까?",
        choices: [
          "슈퍼컴퓨터 운영",
          "사무용 문서 작성",
          "보안 점검과 침투 테스트",
          "게임 콘솔 운영",
        ],
        answer: 2,
        explanation:
          "Kali Linux는 데비안을 기반으로 만든 보안 점검용 배포판이며, 침투 테스트와 디지털 포렌식 도구를 함께 제공합니다.",
        source: "Wikipedia Kali Linux",
      },
      {
        id: "intro-13",
        unit: "intro",
        text: "그래픽 화면을 사용하다가 세 번째 가상 콘솔로 전환할 때 누르는 키는 무엇입니까?",
        choices: [
          "Ctrl + Shift + 3",
          "Alt + Tab + 3",
          "Ctrl + Alt + Delete",
          "Ctrl + Alt + F3",
        ],
        answer: 3,
        explanation:
          "그래픽 화면에서는 Ctrl, Alt와 기능 키를 함께 눌러 가상 콘솔을 바꿉니다. 텍스트 콘솔끼리는 Alt와 기능 키만으로도 바꿀 수 있습니다.",
        source: "Wikipedia Virtual console",
      },
      {
        id: "intro-14",
        unit: "intro",
        text: "응용 프로그램이 파일 읽기나 프로세스 생성 같은 커널 기능을 요청할 때 사용하는 것은 무엇입니까?",
        choices: ["시스템 호출", "심볼릭 링크", "환경 변수", "부트로더"],
        answer: 0,
        explanation:
          "응용 프로그램은 사용자 공간에서 실행되므로 하드웨어를 직접 다루지 못합니다. open, read, fork 같은 시스템 호출로 커널에 작업을 요청합니다.",
        source: "syscalls(2)",
      },
    ],
  },
  {
    id: "unit-install",
    unit: "install",
    questions: [
      {
        id: "install-1",
        unit: "install",
        text: "GPT 방식의 파티션을 MBR 방식과 비교한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "확장 파티션과 논리 파티션을 구분해야 한다.",
          "2TB보다 큰 디스크를 전부 사용할 수 있다.",
          "주 파티션을 최대 4개까지만 만들 수 있다.",
          "UEFI 시스템에서는 사용할 수 없다.",
        ],
        answer: 1,
        explanation:
          "512바이트 섹터를 쓰는 디스크에서 MBR은 약 2TB까지만 다룰 수 있지만 GPT는 훨씬 큰 디스크를 지원합니다. GPT는 보통 파티션을 128개까지 만들 수 있어 확장 파티션이 필요 없고, UEFI에서 주로 사용합니다.",
        source: "Wikipedia GUID Partition Table",
      },
      {
        id: "install-2",
        unit: "install",
        text: "UEFI 시스템에서 부트로더 파일을 저장하는 파티션과 그 파일 시스템을 바르게 연결한 것은 무엇입니까?",
        choices: [
          "스왑 파티션: swap",
          "루트 파티션: XFS",
          "홈 파티션: ext4",
          "EFI 시스템 파티션: FAT32",
        ],
        answer: 3,
        explanation:
          "UEFI 펌웨어는 EFI 시스템 파티션에 있는 부트로더를 실행합니다. 펌웨어가 읽을 수 있도록 FAT 계열 파일 시스템으로 만들고, 리눅스에서는 보통 /boot/efi에 마운트합니다.",
        source: "Wikipedia EFI system partition",
      },
      {
        id: "install-3",
        unit: "install",
        text: "첫 번째 NVMe 디스크의 두 번째 파티션을 나타내는 장치 파일은 무엇입니까?",
        choices: [
          "/dev/nvme2n1p1",
          "/dev/nvme1n2",
          "/dev/nvme0n1p2",
          "/dev/nvme0n2p1",
        ],
        answer: 2,
        explanation:
          "NVMe 장치 이름은 컨트롤러 번호(0부터), 네임스페이스 번호(1부터), 파티션 번호(1부터) 순서입니다. 첫 번째 디스크는 nvme0n1이고 두 번째 파티션은 p2입니다.",
        source: "Wikipedia Device file",
      },
      {
        id: "install-4",
        unit: "install",
        text: "커널 이미지와 초기 램디스크 파일이 있는 디렉터리는 무엇입니까?",
        choices: ["/root", "/boot", "/srv", "/lib"],
        answer: 1,
        explanation:
          "/boot에는 vmlinuz로 시작하는 커널, 초기 램디스크, GRUB 설정이 있습니다. /root는 root 사용자의 홈 디렉터리이고 /lib에는 라이브러리와 커널 모듈이 있습니다.",
        source: "hier(7)",
      },
      {
        id: "install-5",
        unit: "install",
        text: "부팅할 때 initramfs가 하는 일은 무엇입니까?",
        choices: [
          "실제 루트 파일 시스템을 마운트하는 데 필요한 드라이버와 도구를 제공한다.",
          "메모리가 부족할 때 디스크를 메모리처럼 사용하게 한다.",
          "사용자의 로그인 정보를 확인한다.",
          "부팅할 운영체제를 고르는 메뉴를 보여 준다.",
        ],
        answer: 0,
        explanation:
          "커널은 메모리에 올린 initramfs를 임시 루트로 사용합니다. 여기에 있는 모듈로 디스크, LVM, RAID를 인식한 뒤 실제 루트 파일 시스템을 마운트합니다. 운영체제를 고르는 메뉴는 부트로더가 보여 줍니다.",
        source: "bootup(7)",
      },
      {
        id: "install-6",
        unit: "install",
        text: "리눅스가 부팅되는 순서로 알맞은 것은 무엇입니까?",
        choices: [
          "펌웨어 → 커널 → 부트로더 → systemd",
          "펌웨어 → 부트로더 → systemd → 커널",
          "펌웨어 → 부트로더 → 커널 → systemd",
          "부트로더 → 펌웨어 → 커널 → systemd",
        ],
        answer: 2,
        explanation:
          "BIOS나 UEFI 펌웨어가 하드웨어를 점검하고 부트로더를 실행합니다. 부트로더가 커널을 메모리에 올리면 커널이 첫 번째 프로세스인 systemd를 실행합니다.",
        source: "bootup(7)",
      },
      {
        id: "install-7",
        unit: "install",
        text: "최근 배포판에서 커널이 처음으로 실행하는 프로세스와 그 PID를 바르게 연결한 것은 무엇입니까?",
        choices: ["systemd: 1", "bash: 1", "kthreadd: 1", "systemd: 0"],
        answer: 0,
        explanation:
          "systemd는 PID 1로 실행되어 다른 서비스를 시작하고 관리합니다. kthreadd는 커널 스레드를 만드는 프로세스입니다.",
        source: "systemd(1)",
      },
      {
        id: "install-8",
        unit: "install",
        text: "그래픽 화면 없이 여러 사용자가 네트워크로 사용할 수 있는 systemd 타깃은 무엇입니까?",
        choices: [
          "rescue.target",
          "poweroff.target",
          "graphical.target",
          "multi-user.target",
        ],
        answer: 3,
        explanation:
          "multi-user.target은 예전의 런레벨 3에 해당합니다. graphical.target은 그래픽 로그인 화면까지 시작하고, rescue.target은 관리자가 복구할 때 사용하며, poweroff.target은 시스템을 끕니다.",
        source: "systemd.special(7), runlevel(8)",
      },
      {
        id: "install-9",
        unit: "install",
        text: "다음 부팅부터 그래픽 로그인 화면으로 시작하도록 설정하는 명령은 무엇입니까?",
        choices: [
          "systemctl isolate graphical.target",
          "systemctl status graphical.target",
          "systemctl set-default graphical.target",
          "systemctl get-default",
        ],
        answer: 2,
        explanation:
          "set-default는 부팅할 때 사용할 기본 타깃을 바꿉니다. isolate는 지금 바로 해당 타깃으로 전환하지만 다음 부팅에는 영향을 주지 않고, get-default는 현재 기본 타깃을 보여 줍니다.",
        source: "systemctl(1)",
      },
      {
        id: "install-10",
        unit: "install",
        text: "LVM으로 논리 볼륨을 만드는 명령을 순서대로 나열한 것은 무엇입니까?",
        choices: [
          "lvcreate → vgcreate → pvcreate",
          "pvcreate → vgcreate → lvcreate",
          "pvcreate → lvcreate → vgcreate",
          "vgcreate → pvcreate → lvcreate",
        ],
        answer: 1,
        explanation:
          "먼저 pvcreate로 디스크나 파티션을 물리 볼륨으로 만들고, vgcreate로 볼륨 그룹을 만든 뒤, lvcreate로 논리 볼륨을 나눕니다.",
        source: "lvm(8)",
      },
      {
        id: "install-11",
        unit: "install",
        text: "다음 명령에서 -r 옵션의 역할은 무엇입니까?",
        code: "lvextend -r -L +5G /dev/vg0/data",
        choices: [
          "볼륨 그룹에서 물리 볼륨을 제거한다.",
          "논리 볼륨을 읽기 전용으로 바꾼다.",
          "논리 볼륨의 이름을 바꾼다.",
          "논리 볼륨과 함께 파일 시스템의 크기도 늘린다.",
        ],
        answer: 3,
        explanation:
          "-r은 --resizefs의 줄임입니다. 이 옵션이 없으면 논리 볼륨만 커지므로 resize2fs나 xfs_growfs로 파일 시스템을 따로 늘려야 합니다.",
        source: "lvextend(8)",
      },
      {
        id: "install-12",
        unit: "install",
        text: "1TB 디스크 4개로 RAID 5를 구성했을 때 자료를 저장할 수 있는 용량은 얼마입니까?",
        choices: ["3TB", "2TB", "4TB", "1TB"],
        answer: 0,
        explanation:
          "RAID 5는 디스크 1개 분량을 패리티에 사용하므로 (4 - 1) × 1TB = 3TB입니다. 같은 디스크로 RAID 0을 만들면 4TB, RAID 6을 만들면 2TB입니다.",
        source: "md(4), Wikipedia RAID",
      },
      {
        id: "install-13",
        unit: "install",
        text: "RAID 1+0(RAID 10)에 대한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "패리티를 2개 기록해 디스크 2개가 고장 나도 항상 복구한다.",
          "미러링한 디스크 묶음에 데이터를 나누어 기록한다.",
          "중복 없이 데이터를 나누어 기록한다.",
          "디스크를 순서대로 이어 붙이기만 한다.",
        ],
        answer: 1,
        explanation:
          "RAID 1+0은 RAID 1로 묶은 디스크들을 다시 RAID 0으로 묶은 구성이며, 용량의 절반을 중복 저장에 사용합니다. 패리티를 2개 기록하는 것은 RAID 6, 중복 없이 나누어 기록하는 것은 RAID 0입니다.",
        source: "Wikipedia RAID, Nested RAID levels",
      },
      {
        id: "install-14",
        unit: "install",
        text: "GRUB 메뉴에서 선택한 항목의 부팅 설정을 편집할 때 누르는 키는 무엇입니까?",
        choices: ["h", "q", "c", "e"],
        answer: 3,
        explanation:
          "e를 누르면 선택한 항목의 명령을 편집할 수 있고, 편집한 뒤 Ctrl+x를 누르면 그 설정으로 부팅합니다. c는 GRUB 명령 줄을 엽니다. 이렇게 편집한 내용은 저장되지 않습니다.",
        source: "GNU GRUB Manual, Menu interface",
      },
      {
        id: "install-15",
        unit: "install",
        text: "/etc/default/grub에서 부팅할 때 커널에 전달할 매개변수를 지정하는 항목은 무엇입니까?",
        choices: [
          "GRUB_CMDLINE_LINUX",
          "GRUB_DISTRIBUTOR",
          "GRUB_TIMEOUT",
          "GRUB_DEFAULT",
        ],
        answer: 0,
        explanation:
          "GRUB_CMDLINE_LINUX에 적은 값이 커널 매개변수로 추가됩니다. GRUB_DEFAULT는 기본으로 부팅할 항목, GRUB_DISTRIBUTOR는 메뉴에 표시할 배포판 이름을 정합니다.",
        source: "GNU GRUB Manual, Simple configuration",
      },
      {
        id: "install-16",
        unit: "install",
        text: "/home을 루트 파일 시스템과 다른 파티션으로 나누었을 때의 장점은 무엇입니까?",
        choices: [
          "스왑 영역을 만들지 않아도 된다.",
          "사용자마다 비밀번호가 필요 없어진다.",
          "사용자 파일이 가득 차도 루트 파일 시스템의 공간을 차지하지 않는다.",
          "CPU 처리 속도가 빨라진다.",
        ],
        answer: 2,
        explanation:
          "파티션을 나누면 한쪽이 가득 차도 다른 쪽에 영향을 주지 않습니다. 운영체제를 다시 설치할 때 /home 파티션을 포맷하지 않고 사용자 파일을 유지할 수도 있습니다.",
        source: "Debian Installation Guide, Recommended Partitioning Scheme",
      },
    ],
  },
  {
    id: "unit-command",
    unit: "command",
    questions: [
      {
        id: "command-1",
        unit: "command",
        text: "디렉터리 secret을 만들면서 권한을 바로 700으로 지정하는 명령은 무엇입니까?",
        choices: [
          "mkdir -m 700 secret",
          "mkdir -p 700 secret",
          "mkdir 700 secret",
          "mkdir -v 700 secret",
        ],
        answer: 0,
        explanation:
          "-m은 새 디렉터리의 권한을 지정합니다. -p는 상위 디렉터리를 함께 만들고, -v는 만든 결과를 출력합니다. 옵션 없이 쓰면 700과 secret이라는 디렉터리 2개가 생깁니다.",
        source: "mkdir(1)",
      },
      {
        id: "command-2",
        unit: "command",
        text: "다음 명령이 실패한 이유는 무엇입니까?",
        code: "$ rmdir work\nrmdir: failed to remove 'work': Directory not empty",
        choices: [
          "work를 삭제할 권한이 없다.",
          "work가 디렉터리가 아닌 일반 파일이다.",
          "work가 존재하지 않는다.",
          "work 디렉터리 안에 파일이나 디렉터리가 있다.",
        ],
        answer: 3,
        explanation:
          "rmdir은 빈 디렉터리만 삭제합니다. 안에 있는 항목까지 함께 삭제하려면 rm -r을 사용합니다.",
        source: "rmdir(1)",
      },
      {
        id: "command-3",
        unit: "command",
        text: "현재 디렉터리의 파일을 크기가 큰 순서로 자세히 출력하는 명령은 무엇입니까?",
        choices: ["ls -lS", "ls -lr", "ls -lt", "ls -li"],
        answer: 0,
        explanation:
          "-S는 크기가 큰 순서로 정렬합니다. -t는 최근에 수정한 순서로 정렬하고, -r은 정렬 순서를 뒤집으며, -i는 inode 번호를 함께 보여 줍니다.",
        source: "ls(1)",
      },
      {
        id: "command-4",
        unit: "command",
        text: "/etc 안의 목록이 아니라 /etc 디렉터리 자체의 권한과 소유자를 확인하는 명령은 무엇입니까?",
        choices: ["ls -lh /etc", "ls -ld /etc", "ls -la /etc", "ls -lR /etc"],
        answer: 1,
        explanation:
          "-d는 디렉터리의 내용 대신 디렉터리 자체의 정보를 보여 줍니다. -a는 숨김 파일까지, -R은 하위 디렉터리까지 목록을 출력하고, -h는 크기를 읽기 쉬운 단위로 바꿉니다.",
        source: "ls(1)",
      },
      {
        id: "command-5",
        unit: "command",
        text: "확장자와 관계없이 파일의 내용을 검사해 종류를 알려 주는 명령은 무엇입니까?",
        choices: ["file", "stat", "type", "which"],
        answer: 0,
        explanation:
          "file은 파일의 내용을 검사해 텍스트, 실행 파일, 압축 파일 등을 구분합니다. type은 명령의 종류, stat은 파일의 크기와 권한, which는 실행 파일의 경로를 보여 줍니다.",
        source: "file(1)",
      },
      {
        id: "command-6",
        unit: "command",
        text: "미리 만들어 둔 데이터베이스를 이용해 파일 이름을 빠르게 검색하는 명령은 무엇입니까?",
        choices: ["grep", "find", "locate", "which"],
        answer: 2,
        explanation:
          "locate는 데이터베이스를 검색하므로 빠르지만, 데이터베이스를 갱신하기 전에 만든 파일은 찾지 못합니다. find는 디렉터리를 직접 검색합니다.",
        source: "locate(1)",
      },
      {
        id: "command-7",
        unit: "command",
        text: "방금 만든 파일이 locate로 검색되지 않을 때 실행해야 하는 명령은 무엇입니까?",
        choices: ["updatedb", "sync", "ldconfig", "hash -r"],
        answer: 0,
        explanation:
          "updatedb는 locate가 사용하는 데이터베이스를 갱신합니다. ldconfig는 공유 라이브러리 정보를 갱신하고, hash -r은 셸이 기억한 명령의 경로를 지우며, sync는 메모리의 내용을 디스크에 기록합니다.",
        source: "updatedb(8)",
      },
      {
        id: "command-8",
        unit: "command",
        text: "하드 링크에 대한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "원본 파일과 inode 번호가 다르다.",
          "원본 파일을 삭제하면 내용을 읽을 수 없다.",
          "ls -l에서 파일 종류가 l로 표시된다.",
          "다른 파일 시스템에 있는 파일에는 만들 수 없다.",
        ],
        answer: 3,
        explanation:
          "하드 링크는 같은 inode를 가리키는 다른 이름이므로 같은 파일 시스템 안에서만 만들 수 있습니다. 원본 이름을 삭제해도 내용은 남습니다. 나머지는 심볼릭 링크의 특징입니다.",
        source: "ln(1), link(2)",
      },
      {
        id: "command-9",
        unit: "command",
        text: "쉼표로 구분된 data.csv에서 두 번째 필드만 출력하는 명령은 무엇입니까?",
        choices: [
          "cut -c2 data.csv",
          "cut -d, -f2 data.csv",
          "sort -t, -k2 data.csv",
          "cut -d2 -f, data.csv",
        ],
        answer: 1,
        explanation:
          "-d는 구분자, -f는 출력할 필드의 번호입니다. -c2는 줄마다 두 번째 글자를 출력하고, sort는 필드를 기준으로 정렬할 뿐 줄 전체를 출력합니다.",
        source: "cut(1)",
      },
      {
        id: "command-10",
        unit: "command",
        text: "다음 명령의 출력은 무엇입니까?",
        code: "echo linux | tr 'a-z' 'A-Z'",
        choices: ["linux", "Linux", "A-Z", "LINUX"],
        answer: 3,
        explanation:
          "tr은 첫 번째 집합의 문자를 두 번째 집합의 같은 위치에 있는 문자로 바꿉니다. 소문자가 모두 대문자로 바뀝니다.",
        source: "tr(1)",
      },
      {
        id: "command-11",
        unit: "command",
        text: "다음 명령의 출력은 무엇입니까?",
        code: "printf 'a\\nb\\na\\n' | uniq | wc -l",
        choices: ["0", "3", "2", "1"],
        answer: 1,
        explanation:
          "uniq는 바로 이어진 중복 줄만 제거합니다. a가 떨어져 있으므로 3줄이 그대로 남습니다. 전체에서 중복을 제거하려면 먼저 sort로 정렬합니다.",
        source: "uniq(1)",
      },
      {
        id: "command-12",
        unit: "command",
        text: "파일의 단어 수만 세는 명령은 무엇입니까?",
        choices: [
          "wc -L note.txt",
          "wc -l note.txt",
          "wc -c note.txt",
          "wc -w note.txt",
        ],
        answer: 3,
        explanation:
          "-w는 단어 수를 셉니다. -l은 줄 수, -c는 바이트 수, -L은 가장 긴 줄의 길이를 출력합니다.",
        source: "wc(1)",
      },
      {
        id: "command-13",
        unit: "command",
        text: "로그 파일에 새로 추가되는 내용을 계속 화면에 출력하는 명령은 무엇입니까?",
        choices: [
          "head -f /var/log/messages",
          "cat -n /var/log/messages",
          "tail -n 1 /var/log/messages",
          "tail -f /var/log/messages",
        ],
        answer: 3,
        explanation:
          "-f는 파일을 닫지 않고 새로 추가되는 내용을 이어서 출력하며, Ctrl+C로 끝냅니다. head에는 -f 옵션이 없고, cat -n은 줄 번호를 붙여 한 번만 출력합니다.",
        source: "tail(1)",
      },
      {
        id: "command-14",
        unit: "command",
        text: "다음 명령이 출력하는 것은 무엇입니까?",
        code: "sed -n '3p' list.txt",
        choices: [
          "마지막 3줄",
          "세 번째 줄을 뺀 나머지",
          "세 번째 줄만",
          "처음 3줄",
        ],
        answer: 2,
        explanation:
          "-n은 자동 출력을 끄고, 3p는 세 번째 줄을 출력하라는 뜻입니다. 세 번째 줄을 빼려면 sed '3d'를 사용합니다.",
        source: "sed(1)",
      },
      {
        id: "command-15",
        unit: "command",
        text: "/etc/passwd에서 사용자 이름만 출력하는 명령은 무엇입니까?",
        choices: [
          "awk -F: '{print NF}' /etc/passwd",
          "awk -F: '{print $1}' /etc/passwd",
          "awk -F: '{print $0}' /etc/passwd",
          "awk '{print $1}' /etc/passwd",
        ],
        answer: 1,
        explanation:
          "-F는 필드 구분자를 지정하고 $1은 첫 번째 필드입니다. $0은 줄 전체, NF는 필드의 개수입니다. -F가 없으면 공백으로 나누므로 이름만 분리되지 않습니다.",
        source: "gawk(1)",
      },
      {
        id: "command-16",
        unit: "command",
        text: "SetUID가 설정된 파일을 모두 찾는 명령은 무엇입니까?",
        choices: [
          "find / -type f -perm -2000",
          "find / -type f -user 4000",
          "find / -type f -perm -4000",
          "find / -type f -perm -1000",
        ],
        answer: 2,
        explanation:
          "SetUID는 4000, SetGID는 2000, Sticky Bit는 1000입니다. -perm 뒤의 값 앞에 하이픈을 붙이면 지정한 권한이 모두 포함된 파일을 찾습니다.",
        source: "find(1), chmod(1)",
      },
      {
        id: "command-17",
        unit: "command",
        text: "다음 명령에서 {}가 뜻하는 것은 무엇입니까?",
        code: "find /tmp -name '*.bak' -exec rm {} \\;",
        choices: [
          "현재 디렉터리",
          "명령의 종료 상태",
          "find가 찾은 파일의 경로",
          "빈 문자열",
        ],
        answer: 2,
        explanation:
          "find는 파일을 찾을 때마다 {}를 그 파일의 경로로 바꾸어 명령을 실행합니다. \\;는 실행할 명령이 끝났음을 나타냅니다.",
        source: "find(1)",
      },
      {
        id: "command-18",
        unit: "command",
        text: "표준 입력으로 받은 내용을 다른 명령의 인수로 바꾸어 실행하는 명령은 무엇입니까?",
        choices: ["eval", "tee", "exec", "xargs"],
        answer: 3,
        explanation:
          "xargs는 파이프로 받은 내용을 명령 뒤의 인수로 붙여 실행합니다. 예를 들어 find 결과를 xargs rm으로 보내면 찾은 파일을 삭제합니다. tee는 입력을 파일과 화면에 동시에 출력합니다.",
        source: "xargs(1)",
      },
      {
        id: "command-19",
        unit: "command",
        text: "사용자 kim을 dev 그룹에서 제거하는 명령은 무엇입니까?",
        choices: [
          "groupdel dev",
          "gpasswd -d kim dev",
          "gpasswd -a kim dev",
          "userdel kim",
        ],
        answer: 1,
        explanation:
          "gpasswd -d는 사용자를 그룹에서 제거하고 -a는 추가합니다. groupdel은 그룹 자체를, userdel은 사용자 계정을 삭제합니다.",
        source: "gpasswd(1)",
      },
      {
        id: "command-20",
        unit: "command",
        text: "사용자 kim이 비밀번호를 최대 90일까지만 사용하게 하는 명령은 무엇입니까?",
        choices: [
          "chage -M 90 kim",
          "chage -W 90 kim",
          "chage -I 90 kim",
          "chage -m 90 kim",
        ],
        answer: 0,
        explanation:
          "-M은 비밀번호의 최대 사용 일수입니다. -m은 다시 바꾸기까지 기다려야 하는 최소 일수, -W는 만료 전에 경고하는 일수, -I는 만료 뒤 계정을 잠그기까지의 일수입니다.",
        source: "chage(1)",
      },
      {
        id: "command-21",
        unit: "command",
        text: "사용자의 비밀번호를 해시 형태로 저장하며 일반 사용자가 읽을 수 없는 파일은 무엇입니까?",
        choices: [
          "/etc/login.defs",
          "/etc/passwd",
          "/etc/shadow",
          "/etc/group",
        ],
        answer: 2,
        explanation:
          "/etc/shadow에는 비밀번호 해시와 사용 기간이 저장됩니다. /etc/passwd는 누구나 읽을 수 있어 비밀번호 자리에 x만 표시하고, /etc/login.defs에는 계정을 만들 때의 기본값이 있습니다.",
        source: "shadow(5)",
      },
      {
        id: "command-22",
        unit: "command",
        text: "새 사용자의 홈 디렉터리를 만들 때 기본으로 복사할 파일을 넣어 두는 디렉터리는 무엇입니까?",
        choices: ["/usr/share", "/etc/skel", "/etc/default", "/home/default"],
        answer: 1,
        explanation:
          "useradd는 홈 디렉터리를 만들면서 /etc/skel의 파일을 복사합니다. 모든 새 사용자에게 같은 .bashrc를 주려면 여기에 넣습니다.",
        source: "useradd(8)",
      },
      {
        id: "command-23",
        unit: "command",
        text: "useradd가 사용하는 기본값(홈 디렉터리 위치, 셸 등)을 확인하는 명령은 무엇입니까?",
        choices: ["useradd -m", "useradd -r", "useradd -D", "useradd -d"],
        answer: 2,
        explanation:
          "대문자 -D만 쓰면 현재 기본값을 출력하고, 다른 옵션과 함께 쓰면 기본값을 바꿉니다. 소문자 -d는 홈 디렉터리의 경로를 지정하고, -r은 시스템 계정을 만듭니다.",
        source: "useradd(8)",
      },
      {
        id: "command-24",
        unit: "command",
        text: "지금까지의 로그인과 로그아웃, 재부팅 기록을 보여 주는 명령은 무엇입니까?",
        choices: ["id", "whoami", "who", "last"],
        answer: 3,
        explanation:
          "last는 /var/log/wtmp에 저장된 기록을 보여 줍니다. who는 지금 로그인한 사용자, whoami는 현재 사용자의 이름, id는 UID와 그룹을 보여 줍니다.",
        source: "last(1)",
      },
      {
        id: "command-25",
        unit: "command",
        text: "su kim과 비교했을 때 su - kim의 특징은 무엇입니까?",
        choices: [
          "kim으로 새로 로그인한 것처럼 환경 변수와 작업 디렉터리를 바꾼다.",
          "kim의 비밀번호를 묻지 않는다.",
          "kim의 권한에 root 권한을 더한다.",
          "명령 하나만 실행하고 원래 사용자로 돌아온다.",
        ],
        answer: 0,
        explanation:
          "하이픈을 붙이면 로그인 셸로 시작하므로 kim의 홈 디렉터리로 이동하고 환경 변수도 새로 설정합니다. 하이픈이 없으면 현재 디렉터리와 환경 변수 대부분을 유지합니다. 명령 하나만 실행할 때는 -c를 사용합니다.",
        source: "su(1)",
      },
      {
        id: "command-26",
        unit: "command",
        text: "gzip a.txt를 실행한 뒤의 상태로 알맞은 것은 무엇입니까?",
        choices: [
          "a.txt의 이름은 그대로이고 내용만 압축된다.",
          "a.gz만 남는다.",
          "a.txt는 사라지고 a.txt.gz만 남는다.",
          "a.txt와 a.txt.gz가 모두 남는다.",
        ],
        answer: 2,
        explanation:
          "gzip은 기본적으로 원본을 압축 파일로 바꿉니다. 원본을 남기려면 -k 옵션을 사용하고, 압축은 gzip -d나 gunzip으로 풉니다.",
        source: "gzip(1)",
      },
    ],
  },
  {
    id: "unit-admin",
    unit: "admin",
    questions: [
      {
        id: "admin-1",
        unit: "admin",
        text: "권한 754를 기호로 나타낸 것은 무엇입니까?",
        choices: ["rw-r-xr--", "rwxr-xr-x", "rwxr-xr--", "rwxrw-r--"],
        answer: 2,
        explanation:
          "7은 rwx, 5는 r-x, 4는 r--입니다. 755는 rwxr-xr-x, 764는 rwxrw-r--, 654는 rw-r-xr--입니다.",
        source: "chmod(1)",
      },
      {
        id: "admin-2",
        unit: "admin",
        text: "권한이 다음과 같은 디렉터리에 사용자 kim이 새 파일을 만들면 그 파일의 그룹은 무엇입니까?",
        code: "drwxrwsr-x 2 root dev 4096 Mar  1 09:00 /srv/share",
        choices: ["kim의 기본 그룹", "root", "users", "dev"],
        answer: 3,
        explanation:
          "그룹의 실행 권한 자리에 있는 s는 SetGID입니다. SetGID가 설정된 디렉터리에 만든 파일은 만든 사용자의 기본 그룹이 아니라 디렉터리의 그룹을 물려받습니다.",
        source: "chmod(1), inode(7)",
      },
      {
        id: "admin-3",
        unit: "admin",
        text: "소유자가 root이고 권한이 drwxrwxrwt인 디렉터리에서 다른 사용자가 만든 파일을 삭제할 수 있는 일반 사용자는 누구입니까?",
        choices: [
          "파일을 읽을 수 있는 사용자",
          "아무도 삭제할 수 없다.",
          "모든 사용자",
          "디렉터리 그룹에 속한 사용자",
        ],
        answer: 1,
        explanation:
          "마지막 t는 Sticky Bit입니다. 이 디렉터리에서는 파일의 소유자, 디렉터리의 소유자, root만 파일을 삭제하거나 이름을 바꿀 수 있습니다. /tmp가 대표적입니다.",
        source: "chmod(1)",
      },
      {
        id: "admin-4",
        unit: "admin",
        text: "파일에 SetUID를 설정하고 나머지 권한을 755로 지정하는 명령은 무엇입니까?",
        choices: [
          "chmod 4755 app",
          "chmod 1755 app",
          "chmod 2755 app",
          "chmod 7554 app",
        ],
        answer: 0,
        explanation:
          "맨 앞자리의 4는 SetUID, 2는 SetGID, 1은 Sticky Bit입니다. 기호로는 chmod u+s를 사용합니다.",
        source: "chmod(1)",
      },
      {
        id: "admin-5",
        unit: "admin",
        text: "ls -l에서 권한이 -rwSr--r--로 표시된 파일에 대한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "SetGID만 설정되었다.",
          "Sticky Bit가 설정되었다.",
          "SetUID와 소유자의 실행 권한이 모두 있다.",
          "SetUID는 설정되었지만 소유자의 실행 권한이 없다.",
        ],
        answer: 3,
        explanation:
          "대문자 S는 특수 권한만 있고 같은 자리의 실행 권한은 없다는 뜻입니다. 실행 권한까지 있으면 소문자 s로 표시합니다.",
        source: "ls(1), GNU Coreutils Manual",
      },
      {
        id: "admin-6",
        unit: "admin",
        text: "/srv/web과 그 아래 모든 항목의 소유자를 alice로, 그룹을 dev로 바꾸는 명령은 무엇입니까?",
        choices: [
          "chown -R dev:alice /srv/web",
          "chown -R alice:dev /srv/web",
          "chown alice:dev /srv/web",
          "chgrp -R alice:dev /srv/web",
        ],
        answer: 1,
        explanation:
          "-R은 하위 항목까지 적용하고, 소유자와 그룹은 소유자:그룹 순서로 씁니다. chgrp는 그룹만 바꾸는 명령입니다.",
        source: "chown(1)",
      },
      {
        id: "admin-7",
        unit: "admin",
        text: "다음 명령을 실행하면 무엇이 바뀝니까?",
        code: "chown :dev report.txt",
        choices: [
          "파일의 소유자만 dev로 바뀐다.",
          "소유자가 사라지고 그룹만 남는다.",
          "소유자와 그룹이 모두 dev로 바뀐다.",
          "파일의 그룹만 dev로 바뀐다.",
        ],
        answer: 3,
        explanation:
          "콜론 앞을 비우면 소유자는 그대로 두고 그룹만 바꿉니다. chgrp dev report.txt와 결과가 같습니다.",
        source: "chown(1)",
      },
      {
        id: "admin-8",
        unit: "admin",
        text: "umask가 077일 때 새로 만든 일반 파일의 권한은 무엇입니까?",
        choices: ["600", "700", "644", "077"],
        answer: 0,
        explanation:
          "일반 파일은 666에서 그룹과 기타 사용자의 권한을 모두 빼므로 600이 됩니다. 같은 umask에서 디렉터리의 권한은 700입니다.",
        source: "umask(2)",
      },
      {
        id: "admin-9",
        unit: "admin",
        text: "/dev/sdb1을 /data에 읽기 전용으로 마운트하는 명령은 무엇입니까?",
        choices: [
          "mount -o rw /dev/sdb1 /data",
          "umount -r /dev/sdb1 /data",
          "mount -o ro /dev/sdb1 /data",
          "mount -t ro /dev/sdb1 /data",
        ],
        answer: 2,
        explanation:
          "-o 뒤에는 마운트 옵션을 쓰며 ro는 읽기 전용, rw는 읽기와 쓰기입니다. -t는 파일 시스템의 종류를 지정합니다.",
        source: "mount(8)",
      },
      {
        id: "admin-10",
        unit: "admin",
        text: "umount /data를 실행했더니 target is busy라는 오류가 나왔습니다. /data를 사용하는 프로세스를 확인하는 명령은 무엇입니까?",
        choices: [
          "fuser -mv /data",
          "fdisk -l /data",
          "mkfs /data",
          "blkid /data",
        ],
        answer: 0,
        explanation:
          "fuser -m은 마운트한 파일 시스템을 사용하는 프로세스를 보여 줍니다. lsof로도 확인할 수 있습니다. fdisk는 파티션을, blkid는 UUID를 다루고, mkfs는 파일 시스템을 새로 만들어 자료를 지웁니다.",
        source: "fuser(1), umount(8)",
      },
      {
        id: "admin-11",
        unit: "admin",
        text: "/dev/sdb1에 ext4 파일 시스템을 만드는 명령은 무엇입니까?",
        choices: [
          "fsck -t ext4 /dev/sdb1",
          "mkfs -t ext4 /dev/sdb1",
          "mount -t ext4 /dev/sdb1",
          "mkswap -t ext4 /dev/sdb1",
        ],
        answer: 1,
        explanation:
          "mkfs는 파일 시스템을 만들고 -t로 종류를 지정합니다. mkfs.ext4 /dev/sdb1도 결과가 같습니다. fsck는 이미 있는 파일 시스템을 검사합니다.",
        source: "mkfs(8)",
      },
      {
        id: "admin-12",
        unit: "admin",
        text: "fsck로 파일 시스템을 검사하고 복구할 때 먼저 해야 하는 일은 무엇입니까?",
        choices: [
          "파일 시스템의 마운트를 해제한다.",
          "파일 시스템을 읽기와 쓰기로 마운트한다.",
          "파일 시스템을 다시 포맷한다.",
          "모든 파일의 권한을 777로 바꾼다.",
        ],
        answer: 0,
        explanation:
          "마운트된 파일 시스템을 복구하면 자료가 손상될 수 있습니다. umount로 마운트를 해제한 뒤 검사하고, 루트 파일 시스템은 부팅 과정이나 복구 환경에서 검사합니다.",
        source: "e2fsck(8)",
      },
      {
        id: "admin-13",
        unit: "admin",
        text: "블록 장치의 UUID와 파일 시스템 종류를 확인하는 명령은 무엇입니까?",
        choices: ["uptime", "uname", "free", "blkid"],
        answer: 3,
        explanation:
          "blkid는 장치마다 UUID, 레이블, 파일 시스템 종류를 출력합니다. 장치 이름은 바뀔 수 있으므로 /etc/fstab에는 UUID를 쓰는 것이 안전합니다.",
        source: "blkid(8)",
      },
      {
        id: "admin-14",
        unit: "admin",
        text: "/etc/fstab을 수정한 뒤 재부팅하지 않고, 아직 마운트되지 않은 항목을 모두 마운트하는 명령은 무엇입니까?",
        choices: ["swapon -a", "mount -l", "mount -a", "umount -a"],
        answer: 2,
        explanation:
          "mount -a는 /etc/fstab에서 noauto가 아닌 항목을 모두 마운트합니다. -l은 마운트된 목록에 레이블을 함께 표시하고, umount -a는 마운트를 해제하며, swapon -a는 스왑만 활성화합니다.",
        source: "mount(8)",
      },
      {
        id: "admin-15",
        unit: "admin",
        text: "/etc/fstab의 네 번째 필드에 noauto를 쓰면 어떻게 됩니까?",
        choices: [
          "일반 사용자도 마운트할 수 있다.",
          "부팅할 때 자동으로 마운트하지 않는다.",
          "부팅할 때 파일 시스템을 검사하지 않는다.",
          "읽기 전용으로만 마운트한다.",
        ],
        answer: 1,
        explanation:
          "noauto로 지정하면 부팅할 때나 mount -a를 실행할 때 제외되고 직접 지정해야만 마운트됩니다. 읽기 전용은 ro, 일반 사용자의 마운트 허용은 user, 검사하지 않는 설정은 여섯 번째 필드의 0입니다.",
        source: "mount(8), fstab(5)",
      },
      {
        id: "admin-16",
        unit: "admin",
        text: "디스크에 빈 공간이 있는데도 새 파일을 만들 수 없습니다. inode가 부족한지 확인하는 명령은 무엇입니까?",
        choices: ["df -i", "df -h", "ls -i", "du -s"],
        answer: 0,
        explanation:
          "df -i는 파일 시스템별 inode의 전체 개수와 사용량을 보여 줍니다. 작은 파일이 아주 많으면 용량이 남아도 inode가 먼저 부족해질 수 있습니다. ls -i는 파일마다 inode 번호를 보여 줍니다.",
        source: "df(1)",
      },
      {
        id: "admin-17",
        unit: "admin",
        text: "XFS 파일 시스템을 복구할 때 사용하는 명령은 무엇입니까?",
        choices: ["resize2fs", "e2fsck", "xfs_repair", "tune2fs"],
        answer: 2,
        explanation:
          "xfs_repair는 마운트를 해제한 XFS 파일 시스템을 검사하고 복구합니다. 나머지는 ext2, ext3, ext4 파일 시스템에 사용하는 명령입니다.",
        source: "xfs_repair(8), e2fsck(8)",
      },
      {
        id: "admin-18",
        unit: "admin",
        text: "report.txt의 소유자와 그룹은 그대로 두고 사용자 alice에게만 읽기와 쓰기 권한을 추가로 주는 명령은 무엇입니까?",
        choices: [
          "getfacl -m u:alice:rw report.txt",
          "setfacl -m u:alice:rw report.txt",
          "setfacl -x u:alice report.txt",
          "chmod alice+rw report.txt",
        ],
        answer: 1,
        explanation:
          "ACL을 사용하면 특정 사용자나 그룹에 권한을 따로 줄 수 있습니다. setfacl -m은 항목을 추가하거나 수정하고 -x는 제거하며, getfacl은 설정된 내용을 확인합니다.",
        source: "setfacl(1)",
      },
      {
        id: "admin-19",
        unit: "admin",
        text: "ls -l에서 다음과 같이 권한 뒤에 표시된 +가 뜻하는 것은 무엇입니까?",
        code: "-rw-rw-r--+ 1 kim kim 120 Mar  1 09:00 report.txt",
        choices: [
          "심볼릭 링크가 연결되어 있다.",
          "압축된 파일이다.",
          "ACL이 설정되어 있다.",
          "Sticky Bit가 설정되어 있다.",
        ],
        answer: 2,
        explanation:
          "+는 기본 권한 외에 ACL 같은 추가 접근 제어가 설정되어 있다는 표시입니다. 자세한 내용은 getfacl로 확인합니다.",
        source: "ls(1), GNU Coreutils Manual",
      },
      {
        id: "admin-20",
        unit: "admin",
        text: "다음 명령을 실행한 파일에 대한 설명으로 알맞은 것은 무엇입니까? (ext4 파일 시스템)",
        code: "chattr +i important.conf",
        choices: [
          "다른 사용자에게 보이지 않는다.",
          "내용을 추가할 수만 있고 기존 내용은 바꿀 수 없다.",
          "수정할 때마다 자동으로 백업된다.",
          "속성을 해제하기 전에는 root도 수정하거나 삭제할 수 없다.",
        ],
        answer: 3,
        explanation:
          "i는 변경 불가(immutable) 속성입니다. lsattr로 확인하고 chattr -i로 해제합니다. 내용을 추가하는 것만 허용하는 속성은 a입니다.",
        source: "chattr(1)",
      },
    ],
  },
  {
    id: "unit-shell",
    unit: "shell",
    questions: [
      {
        id: "shell-1",
        unit: "shell",
        text: "직전에 실행한 명령의 종료 상태를 확인하는 방법은 무엇입니까?",
        choices: ["echo $0", "echo $!", "echo $$", "echo $?"],
        answer: 3,
        explanation:
          "$?는 직전 명령의 종료 상태이고, 0이면 성공입니다. $$는 현재 셸의 PID, $!는 마지막으로 백그라운드에서 실행한 프로세스의 PID, $0은 셸이나 스크립트의 이름입니다.",
        source: "bash(1), Special Parameters",
      },
      {
        id: "shell-2",
        unit: "shell",
        text: "기존 검색 경로를 유지하면서 /opt/bin을 추가하는 명령은 무엇입니까?",
        choices: [
          "export $PATH=/opt/bin",
          "export PATH=/opt/bin",
          "export PATH=$PATH,/opt/bin",
          "export PATH=$PATH:/opt/bin",
        ],
        answer: 3,
        explanation:
          "PATH는 콜론으로 구분한 디렉터리 목록입니다. $PATH를 빼면 기존 경로가 사라져 ls 같은 명령도 찾지 못합니다. 값을 대입할 때 변수 이름 앞에는 $를 붙이지 않습니다.",
        source: "bash(1)",
      },
      {
        id: "shell-3",
        unit: "shell",
        text: "ls -l을 ll이라는 이름으로 실행하도록 별칭을 만드는 명령은 무엇입니까?",
        choices: [
          "alias 'ls -l'=ll",
          "alias ll='ls -l'",
          "alias ll 'ls -l'",
          "unalias ll='ls -l'",
        ],
        answer: 1,
        explanation:
          "별칭은 이름='명령' 형식으로 만들고 등호 앞뒤에 공백을 두지 않습니다. unalias는 별칭을 삭제합니다. 계속 사용하려면 ~/.bashrc에 적습니다.",
        source: "bash(1), ALIASES",
      },
      {
        id: "shell-4",
        unit: "shell",
        text: "bash에서 바로 전에 실행한 명령을 다시 실행하는 것은 무엇입니까?",
        choices: ["!$", "!!", "!1", "$!"],
        answer: 1,
        explanation:
          "!!는 직전 명령 전체를 뜻합니다. !$는 직전 명령의 마지막 인수, !1은 기록의 1번 명령입니다. $!는 마지막 백그라운드 프로세스의 PID를 나타내는 변수입니다.",
        source: "bash(1), HISTORY EXPANSION",
      },
      {
        id: "shell-5",
        unit: "shell",
        text: "명령 기록에서 vi로 시작하는 가장 최근 명령을 다시 실행하는 것은 무엇입니까?",
        choices: ["!-vi", "!?vi", "!vi", "vi!"],
        answer: 2,
        explanation:
          "!문자열은 그 문자열로 시작하는 가장 최근 명령을 실행합니다. !?문자열은 시작 위치와 관계없이 그 문자열이 들어간 가장 최근 명령을 찾습니다.",
        source: "bash(1), HISTORY EXPANSION",
      },
      {
        id: "shell-6",
        unit: "shell",
        text: "다음 명령의 출력은 무엇입니까?",
        code: "NAME=kim\necho '$NAME'",
        choices: ["$NAME", "'kim'", "kim", "NAME"],
        answer: 0,
        explanation:
          "작은따옴표 안에서는 변수를 값으로 바꾸지 않고 글자 그대로 출력합니다. 큰따옴표를 사용하면 kim이 출력됩니다.",
        source: "bash(1), QUOTING",
      },
      {
        id: "shell-7",
        unit: "shell",
        text: "명령의 실행 결과를 변수 TODAY에 저장하는 것은 무엇입니까?",
        choices: [
          "TODAY=$date",
          "TODAY = $(date)",
          "TODAY=$(date)",
          "TODAY='date'",
        ],
        answer: 2,
        explanation:
          "$(명령)은 명령을 실행한 결과로 바뀝니다. 백틱으로 감싸도 같습니다. $date는 date라는 변수의 값이고, 등호 앞뒤에 공백이 있으면 TODAY를 명령으로 해석합니다.",
        source: "bash(1), Command Substitution",
      },
      {
        id: "shell-8",
        unit: "shell",
        text: "log.txt의 기존 내용을 지우지 않고 뒤에 결과를 추가하는 것은 무엇입니까?",
        choices: [
          "date < log.txt",
          "date | log.txt",
          "date > log.txt",
          "date >> log.txt",
        ],
        answer: 3,
        explanation:
          ">>는 파일의 끝에 내용을 추가하고 >는 기존 내용을 지우고 새로 씁니다. <는 파일을 표준 입력으로 사용하고, |는 다른 명령에 결과를 보냅니다.",
        source: "bash(1), REDIRECTION",
      },
      {
        id: "shell-9",
        unit: "shell",
        text: "다음과 같이 여러 줄을 명령의 표준 입력으로 보내는 기능의 이름은 무엇입니까?",
        code: "cat << EOF\nhello\nlinux\nEOF",
        choices: ["here document", "별칭", "명령 치환", "프로세스 치환"],
        answer: 0,
        explanation:
          "here document는 << 뒤에 적은 구분 문자열이 다시 나올 때까지의 내용을 표준 입력으로 보냅니다. 명령 치환은 $(명령), 프로세스 치환은 <(명령) 형식입니다.",
        source: "bash(1), Here Documents",
      },
      {
        id: "shell-10",
        unit: "shell",
        text: "명령의 결과를 화면에 출력하면서 파일에도 저장하는 것은 무엇입니까?",
        choices: [
          "ls | cat out.txt",
          "ls | tee out.txt",
          "ls < out.txt",
          "ls > out.txt",
        ],
        answer: 1,
        explanation:
          "tee는 표준 입력을 파일과 표준 출력에 모두 씁니다. 기존 파일에 추가하려면 tee -a를 사용합니다. >는 화면에 출력하지 않고 파일에만 저장합니다.",
        source: "tee(1)",
      },
      {
        id: "shell-11",
        unit: "shell",
        text: "현재 디렉터리에 file1.txt, file2.txt, file10.txt가 있을 때 다음 명령이 출력하는 것은 무엇입니까?",
        code: "ls file?.txt",
        choices: [
          "file10.txt",
          "file1.txt, file2.txt, file10.txt",
          "file1.txt와 file2.txt",
          "file?.txt",
        ],
        answer: 2,
        explanation:
          "?는 정확히 한 글자와 일치하므로 두 글자인 10은 포함되지 않습니다. 모두 출력하려면 길이에 제한이 없는 *를 사용합니다.",
        source: "bash(1), Pattern Matching",
      },
      {
        id: "shell-12",
        unit: "shell",
        text: "다음 명령의 출력은 무엇입니까?",
        code: "echo {1..2}{a,b}",
        choices: ["{1..2}{a,b}", "1a 2b", "12ab", "1a 1b 2a 2b"],
        answer: 3,
        explanation:
          "중괄호 확장은 가능한 모든 조합을 차례로 만듭니다. 파일이 실제로 있는지와 관계없이 문자열을 만드는 점이 와일드카드와 다릅니다.",
        source: "bash(1), Brace Expansion",
      },
      {
        id: "shell-13",
        unit: "shell",
        text: "앞 명령의 성공 여부와 관계없이 두 명령을 차례로 실행하는 것은 무엇입니까?",
        choices: ["make ; date", "make && date", "make || date", "make & date"],
        answer: 0,
        explanation:
          "세미콜론은 앞 명령이 끝나면 결과와 관계없이 다음 명령을 실행합니다. &&는 성공했을 때, ||는 실패했을 때만 실행하고, &는 앞 명령을 백그라운드로 보내 끝나기를 기다리지 않습니다.",
        source: "bash(1), Lists",
      },
      {
        id: "shell-14",
        unit: "shell",
        text: "bash 스크립트에서 전달받은 인수의 개수를 나타내는 것은 무엇입니까?",
        choices: ["$1", "$?", "$#", "$@"],
        answer: 2,
        explanation:
          "$#은 인수의 개수입니다. $@는 모든 인수, $1은 첫 번째 인수, $?는 직전 명령의 종료 상태입니다.",
        source: "bash(1), Special Parameters",
      },
      {
        id: "shell-15",
        unit: "shell",
        text: "다음 조건이 참이 되는 경우는 언제입니까?",
        code: "[ -d /backup ]",
        choices: [
          "/backup이 비어 있을 때",
          "/backup이 디렉터리일 때",
          "/backup을 실행할 수 있을 때",
          "/backup이 일반 파일일 때",
        ],
        answer: 1,
        explanation:
          "-d는 디렉터리인지 검사합니다. 일반 파일인지는 -f, 실행할 수 있는지는 -x로 검사하고, 크기가 0보다 큰지는 -s로 검사합니다.",
        source: "test(1)",
      },
      {
        id: "shell-16",
        unit: "shell",
        text: "다음 스크립트의 출력은 무엇입니까?",
        code: 'for i in 1 2 3; do\n  echo -n "$i"\ndone',
        choices: ["123", "i", "1 2 3", "3"],
        answer: 0,
        explanation:
          "for는 목록의 값을 하나씩 변수에 넣어 반복합니다. echo -n은 줄을 바꾸지 않으므로 세 숫자가 이어서 출력됩니다.",
        source: "bash(1)",
      },
      {
        id: "shell-17",
        unit: "shell",
        text: "다음 명령의 출력은 무엇입니까?",
        code: "[ 5 -gt 3 ]; echo $?",
        choices: ["5", "1", "true", "0"],
        answer: 3,
        explanation:
          "-gt는 왼쪽 숫자가 더 큰지 검사합니다. 조건이 참이면 종료 상태가 0, 거짓이면 1입니다. [ ] 자체는 아무것도 출력하지 않습니다.",
        source: "test(1)",
      },
      {
        id: "shell-18",
        unit: "shell",
        text: "자식 프로세스에 전달되는 환경 변수만 출력하는 명령은 무엇입니까?",
        choices: ["jobs", "env", "set", "alias"],
        answer: 1,
        explanation:
          "env와 printenv는 환경 변수만 출력합니다. set은 export하지 않은 셸 변수와 함수까지 출력하고, alias는 별칭, jobs는 작업 목록을 출력합니다.",
        source: "env(1), bash(1)",
      },
      {
        id: "shell-19",
        unit: "shell",
        text: "로그인 셸이 아닌 대화형 bash를 시작할 때 읽는 사용자 설정 파일은 무엇입니까?",
        choices: [
          "~/.bashrc",
          "~/.bash_logout",
          "~/.profile",
          "~/.bash_profile",
        ],
        answer: 0,
        explanation:
          "터미널 창을 새로 열거나 bash를 실행하면 ~/.bashrc를 읽습니다. ~/.bash_profile과 ~/.profile은 로그인 셸이 읽고, ~/.bash_logout은 로그인 셸을 끝낼 때 읽습니다.",
        source: "bash(1), INVOCATION",
      },
      {
        id: "shell-20",
        unit: "shell",
        text: "C 셸 계열에 속하는 셸은 무엇입니까?",
        choices: ["ksh", "dash", "tcsh", "bash"],
        answer: 2,
        explanation:
          "tcsh는 C 셸(csh)을 개선한 셸이며 C 언어와 비슷한 문법을 사용합니다. ksh, bash, dash는 모두 본 셸(Bourne shell) 계열입니다.",
        source: "tcsh(1), Wikipedia Unix shell",
      },
    ],
  },
  {
    id: "unit-process",
    unit: "process",
    questions: [
      {
        id: "process-1",
        unit: "process",
        text: "ps -ef의 출력에서 PPID가 뜻하는 것은 무엇입니까?",
        choices: [
          "프로세스의 우선순위",
          "프로세스를 실행한 사용자",
          "프로세스가 사용한 CPU 시간",
          "부모 프로세스의 PID",
        ],
        answer: 3,
        explanation:
          "PPID는 이 프로세스를 만든 부모 프로세스의 번호입니다. 실행한 사용자는 UID, 사용한 CPU 시간은 TIME 열에 표시됩니다.",
        source: "ps(1)",
      },
      {
        id: "process-2",
        unit: "process",
        text: "ps aux의 STAT 열에 Z로 표시된 프로세스의 상태는 무엇입니까?",
        choices: [
          "CPU를 사용하며 실행 중인 상태",
          "입출력이 끝나기를 기다리는 상태",
          "종료되었지만 부모가 종료 상태를 거두지 않은 상태",
          "작업 제어 시그널로 멈춘 상태",
        ],
        answer: 2,
        explanation:
          "Z는 좀비 프로세스입니다. 실행은 끝났지만 부모가 종료 상태를 읽지 않아 목록에 남아 있습니다. 실행 중은 R, 작업 제어로 멈춘 상태는 T, 중단할 수 없는 대기는 D입니다.",
        source: "ps(1), PROCESS STATE CODES",
      },
      {
        id: "process-3",
        unit: "process",
        text: "새 프로세스를 만들지 않고 현재 프로세스의 내용을 다른 프로그램으로 바꾸는 시스템 호출 계열은 무엇입니까?",
        choices: ["wait", "exec", "kill", "fork"],
        answer: 1,
        explanation:
          "exec 계열은 PID를 유지한 채 실행할 프로그램만 바꿉니다. fork는 자신을 복제해 자식 프로세스를 만들고, wait는 자식이 끝나기를 기다리며, kill은 시그널을 보냅니다.",
        source: "execve(2), fork(2)",
      },
      {
        id: "process-4",
        unit: "process",
        text: "데몬에 대한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "종료되었지만 목록에 남아 있는 프로세스이다.",
          "사용자가 터미널에서 직접 입력을 주는 프로세스이다.",
          "백그라운드에서 계속 실행되며 서비스를 제공하는 프로세스이다.",
          "부모 프로세스가 없어 바로 종료되는 프로세스이다.",
        ],
        answer: 2,
        explanation:
          "sshd, crond처럼 이름이 d로 끝나는 프로세스가 대표적인 데몬입니다. 보통 터미널에 연결되지 않은 상태로 실행됩니다. 종료되었지만 목록에 남은 것은 좀비 프로세스입니다.",
        source: "daemon(7)",
      },
      {
        id: "process-5",
        unit: "process",
        text: "시그널을 지정하지 않고 kill 1234를 실행하면 어떤 시그널을 보냅니까?",
        choices: ["SIGTERM", "SIGINT", "SIGHUP", "SIGKILL"],
        answer: 0,
        explanation:
          "kill의 기본 시그널은 15번 SIGTERM입니다. 프로세스가 정리 작업을 한 뒤 끝낼 수 있게 요청하는 시그널입니다. 강제로 끝내려면 kill -9로 SIGKILL을 보냅니다.",
        source: "kill(1)",
      },
      {
        id: "process-6",
        unit: "process",
        text: "터미널에서 Ctrl+C를 누르면 실행 중인 프로세스에 전달되는 시그널은 무엇입니까?",
        choices: ["SIGTSTP", "SIGKILL", "SIGCONT", "SIGINT"],
        answer: 3,
        explanation:
          "Ctrl+C는 2번 SIGINT를 보내 실행을 중단하게 합니다. Ctrl+Z는 SIGTSTP를 보내 일시 정지시키고, SIGCONT는 멈춘 프로세스를 다시 실행합니다.",
        source: "signal(7), stty(1)",
      },
      {
        id: "process-7",
        unit: "process",
        text: "많은 데몬이 설정 파일을 다시 읽는 용도로 사용하는 시그널은 무엇입니까?",
        choices: ["SIGSTOP", "SIGKILL", "SIGSEGV", "SIGHUP"],
        answer: 3,
        explanation:
          "SIGHUP은 원래 터미널 연결이 끊어졌음을 알리는 1번 시그널입니다. 터미널이 없는 데몬은 관례적으로 이 시그널을 받으면 설정을 다시 읽습니다. SIGKILL과 SIGSTOP은 처리 방법을 바꿀 수 없습니다.",
        source: "signal(7), daemon(7)",
      },
      {
        id: "process-8",
        unit: "process",
        text: "사용자 kim이 실행한 모든 프로세스에 종료 시그널을 보내는 명령은 무엇입니까?",
        choices: ["ps -u kim", "pkill -u kim", "pgrep -u kim", "kill kim"],
        answer: 1,
        explanation:
          "pkill은 조건에 맞는 프로세스에 시그널을 보내며 -u로 사용자를 지정합니다. pgrep은 PID만 출력하고, ps는 목록을 보여 줍니다. kill에는 사용자 이름이 아니라 PID를 지정합니다.",
        source: "pkill(1)",
      },
      {
        id: "process-9",
        unit: "process",
        text: "이름이 httpd인 프로세스를 PID를 확인하지 않고 모두 종료하는 명령은 무엇입니까?",
        choices: ["killall httpd", "kill httpd", "nice httpd", "jobs httpd"],
        answer: 0,
        explanation:
          "killall은 프로세스 이름으로 시그널을 보냅니다. kill에는 PID나 작업 번호를 지정해야 합니다. nice는 우선순위를 정해 프로그램을 새로 실행합니다.",
        source: "killall(1)",
      },
      {
        id: "process-10",
        unit: "process",
        text: "로그아웃해도 작업이 계속되도록 백그라운드에서 실행하는 명령은 무엇입니까?",
        choices: [
          "exec ./job.sh",
          "nice ./job.sh &",
          "nohup ./job.sh &",
          "fg ./job.sh &",
        ],
        answer: 2,
        explanation:
          "nohup은 터미널이 끊어질 때 전달되는 SIGHUP을 무시하게 합니다. 출력을 따로 지정하지 않으면 nohup.out에 저장합니다. nice는 우선순위만 바꿉니다.",
        source: "nohup(1)",
      },
      {
        id: "process-11",
        unit: "process",
        text: "backup.sh를 기본값보다 낮은 우선순위로 실행하는 명령은 무엇입니까?",
        choices: [
          "nohup ./backup.sh",
          "nice -n 10 ./backup.sh",
          "renice 10 ./backup.sh",
          "nice -n -10 ./backup.sh",
        ],
        answer: 1,
        explanation:
          "nice 값이 클수록 우선순위가 낮습니다. -10처럼 음수를 지정하면 우선순위가 높아지며 root 권한이 필요합니다. renice는 이미 실행 중인 프로세스에 사용합니다.",
        source: "nice(1)",
      },
      {
        id: "process-12",
        unit: "process",
        text: "이미 실행 중인 PID 1234 프로세스의 nice 값을 5로 바꾸는 명령은 무엇입니까?",
        choices: [
          "nice -n 5 1234",
          "renice -n 5 -p 1234",
          "kill -5 1234",
          "renice -n 1234 -p 5",
        ],
        answer: 1,
        explanation:
          "renice는 실행 중인 프로세스의 nice 값을 바꾸며 -p로 PID를 지정합니다. nice는 프로그램을 새로 실행할 때 사용하고, kill -5는 5번 시그널을 보냅니다.",
        source: "renice(1)",
      },
      {
        id: "process-13",
        unit: "process",
        text: "top을 실행한 상태에서 메모리 사용률이 높은 순서로 정렬하는 키는 무엇입니까?",
        choices: ["k", "P", "M", "q"],
        answer: 2,
        explanation:
          "대문자 M은 메모리 사용률, 대문자 P는 CPU 사용률 순서로 정렬합니다. k는 프로세스에 시그널을 보내고 q는 top을 끝냅니다.",
        source: "top(1)",
      },
      {
        id: "process-14",
        unit: "process",
        text: "지정한 시각에 명령을 한 번만 실행하도록 예약하는 명령은 무엇입니까?",
        choices: ["at", "crontab", "nohup", "watch"],
        answer: 0,
        explanation:
          "at은 지정한 시각에 작업을 한 번 실행합니다. crontab은 정해진 주기로 반복하는 작업을 등록하고, watch는 명령을 일정한 간격으로 실행해 결과를 화면에 보여 줍니다.",
        source: "at(1)",
      },
      {
        id: "process-15",
        unit: "process",
        text: "crontab -r을 실행하면 어떻게 됩니까?",
        choices: [
          "crontab에 등록된 작업을 화면에 출력한다.",
          "현재 사용자의 crontab이 모두 삭제된다.",
          "등록된 작업을 바로 한 번 실행한다.",
          "crontab을 편집기로 연다.",
        ],
        answer: 1,
        explanation:
          "-r은 확인 없이 crontab 전체를 삭제하므로 주의해야 합니다. -l은 등록된 작업을 출력하고, -e는 편집기로 엽니다.",
        source: "crontab(1)",
      },
      {
        id: "process-16",
        unit: "process",
        text: "10분마다 작업을 실행하는 crontab 설정은 무엇입니까?",
        choices: [
          "* */10 * * * /root/job.sh",
          "10 * * * * /root/job.sh",
          "0 10 * * * /root/job.sh",
          "*/10 * * * * /root/job.sh",
        ],
        answer: 3,
        explanation:
          "첫 번째 필드가 분이고 */10은 10으로 나누어떨어지는 분마다라는 뜻입니다. 10 * * * *은 매시 10분에 한 번, 0 10 * * *은 매일 오전 10시에 한 번 실행합니다.",
        source: "crontab(5)",
      },
      {
        id: "process-17",
        unit: "process",
        text: "프로세스의 부모와 자식 관계를 나무 모양으로 보여 주는 명령은 무엇입니까?",
        choices: ["uptime", "pgrep", "pstree", "pidof"],
        answer: 2,
        explanation:
          "pstree는 프로세스의 계층을 나무 모양으로 출력합니다. pgrep과 pidof는 이름으로 PID를 찾고, uptime은 가동 시간과 평균 부하를 보여 줍니다.",
        source: "pstree(1)",
      },
      {
        id: "process-18",
        unit: "process",
        text: "sshd 서비스를 지금 시작하고 다음 부팅부터 자동으로 시작하게 하는 명령은 무엇입니까?",
        choices: [
          "systemctl enable --now sshd",
          "systemctl start sshd",
          "systemctl enable sshd",
          "systemctl restart sshd",
        ],
        answer: 0,
        explanation:
          "enable은 부팅할 때 자동으로 시작하도록 등록하고, --now를 붙이면 지금도 시작합니다. start와 restart는 현재 상태만 바꾸고 다음 부팅에는 영향을 주지 않습니다.",
        source: "systemctl(1)",
      },
    ],
  },
  {
    id: "unit-editor",
    unit: "editor",
    questions: [
      {
        id: "editor-1",
        unit: "editor",
        text: "vi를 실행한 직후의 상태에 대한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "명령 모드이므로 i를 눌러야 글자를 입력할 수 있다.",
          "ex 모드이므로 화면 아래에 :가 표시된다.",
          "입력 모드이므로 바로 글자를 입력할 수 있다.",
          "읽기 전용이므로 수정할 수 없다.",
        ],
        answer: 0,
        explanation:
          "vi는 명령 모드로 시작합니다. i, a, o 등으로 입력 모드에 들어가고 Esc로 명령 모드로 돌아옵니다. :를 누르면 ex 모드에서 저장이나 치환 명령을 쓸 수 있습니다.",
        source: "Vim :help intro.txt, vim-modes",
      },
      {
        id: "editor-2",
        unit: "editor",
        text: "vi의 명령 모드에서 현재 줄 아래에 새 줄을 만들고 입력 모드로 바꾸는 키는 무엇입니까?",
        choices: ["o", "i", "O", "a"],
        answer: 0,
        explanation:
          "소문자 o는 아래에, 대문자 O는 위에 새 줄을 만듭니다. a는 커서 다음 위치부터, i는 커서 위치부터 입력합니다.",
        source: "Vim :help insert.txt",
      },
      {
        id: "editor-3",
        unit: "editor",
        text: "vi에서 현재 줄부터 5줄을 삭제하는 명령은 무엇입니까?",
        choices: ["5x", "5dd", "5yy", "d5"],
        answer: 1,
        explanation:
          "dd는 줄을 삭제하고 앞에 숫자를 붙이면 그 수만큼 삭제합니다. yy는 복사하고, x는 글자를 삭제합니다. d5는 뒤에 이동 명령이 더 필요한 미완성 명령입니다.",
        source: "Vim :help change.txt",
      },
      {
        id: "editor-4",
        unit: "editor",
        text: "vi의 명령 모드에서 마지막 수정을 취소하는 키는 무엇입니까?",
        choices: ["c", "u", "z", "r"],
        answer: 1,
        explanation:
          "u는 마지막 수정을 취소합니다. Vim에서는 Ctrl+r로 취소한 내용을 다시 적용합니다. r은 글자 하나를 바꾸는 명령입니다.",
        source: "Vim :help undo.txt",
      },
      {
        id: "editor-5",
        unit: "editor",
        text: "vi에서 문서의 첫 번째 줄로 이동하는 명령은 무엇입니까?",
        choices: ["G", "$", "gg", "0"],
        answer: 2,
        explanation:
          "gg는 첫 줄, G는 마지막 줄로 이동합니다. 0은 현재 줄의 처음, $는 현재 줄의 끝으로 이동합니다. :1을 입력해도 첫 줄로 이동합니다.",
        source: "Vim :help motion.txt",
      },
      {
        id: "editor-6",
        unit: "editor",
        text: "vi에서 /error로 검색한 뒤 같은 방향의 다음 결과로 이동하는 키는 무엇입니까?",
        choices: ["*", "N", "n", "f"],
        answer: 2,
        explanation:
          "n은 같은 방향, N은 반대 방향의 다음 결과로 이동합니다. f는 현재 줄에서 지정한 글자를 찾고, *는 커서 아래의 단어를 검색합니다.",
        source: "Vim :help pattern.txt",
      },
      {
        id: "editor-7",
        unit: "editor",
        text: "vi에서 줄 번호를 표시하는 명령은 무엇입니까?",
        choices: [":set list", ":set nonumber", ":set hlsearch", ":set number"],
        answer: 3,
        explanation:
          ":set number나 줄임 표현인 :set nu로 줄 번호를 표시하고 :set nonumber로 끕니다. list는 탭과 줄 끝을 표시하고, hlsearch는 검색 결과를 강조합니다.",
        source: "Vim :help options.txt",
      },
      {
        id: "editor-8",
        unit: "editor",
        text: "vi에서 편집 중인 내용을 new.txt라는 다른 이름으로 저장하는 명령은 무엇입니까?",
        choices: [":q new.txt", ":r new.txt", ":e new.txt", ":w new.txt"],
        answer: 3,
        explanation:
          ":w 뒤에 이름을 쓰면 그 이름으로 저장합니다. :e는 다른 파일을 열고, :r은 다른 파일의 내용을 커서 아래에 불러옵니다.",
        source: "Vim :help editing.txt",
      },
      {
        id: "editor-9",
        unit: "editor",
        text: "vi에서 3번째 줄부터 7번째 줄까지 삭제하는 명령은 무엇입니까?",
        choices: [":3,7d", ":3-7d", ":3,7y", ":d3,7"],
        answer: 0,
        explanation:
          "ex 명령은 시작 줄,끝 줄 뒤에 명령을 씁니다. d는 삭제, y는 복사입니다. 예를 들어 :3,7s/a/b/g는 그 범위에서만 치환합니다.",
        source: "Vim :help cmdline-ranges",
      },
      {
        id: "editor-10",
        unit: "editor",
        text: "vi로 a.txt를 열었더니 .a.txt.swp 파일이 있다는 경고가 나왔습니다. 가능한 원인은 무엇입니까?",
        choices: [
          "a.txt의 용량이 너무 커서 스왑 영역을 사용했다.",
          "a.txt가 읽기 전용으로 설정되어 있다.",
          "a.txt가 심볼릭 링크이다.",
          "다른 곳에서 같은 파일을 편집 중이거나 이전 편집이 비정상적으로 끝났다.",
        ],
        answer: 3,
        explanation:
          "Vim은 편집하는 동안 스왑 파일에 변경 내용을 저장하고 정상적으로 끝나면 삭제합니다. 비정상적으로 끝난 경우 vim -r a.txt로 복구할 수 있습니다. 디스크의 스왑 영역과는 관계가 없습니다.",
        source: "Vim :help recover.txt",
      },
      {
        id: "editor-11",
        unit: "editor",
        text: "Emacs에서 파일을 저장하는 키는 무엇입니까?",
        choices: ["Ctrl+x Ctrl+f", "Ctrl+x Ctrl+s", "Ctrl+s", "Ctrl+x Ctrl+c"],
        answer: 1,
        explanation:
          "Ctrl+x Ctrl+s는 저장, Ctrl+x Ctrl+c는 종료, Ctrl+x Ctrl+f는 파일 열기입니다. Ctrl+s만 누르면 문서에서 검색을 시작합니다.",
        source: "GNU Emacs 기본 키 설정",
      },
      {
        id: "editor-12",
        unit: "editor",
        text: "nano에서 파일을 저장(Write Out)하는 키는 무엇입니까?",
        choices: ["Ctrl+W", "Ctrl+X", "Ctrl+O", "Ctrl+K"],
        answer: 2,
        explanation:
          "Ctrl+O는 파일을 저장하고, Ctrl+X는 nano를 끝냅니다. Ctrl+K는 줄을 잘라내고, Ctrl+W는 검색합니다. 화면 아래에 주요 키가 ^O처럼 표시됩니다.",
        source: "nano 5.6 매뉴얼",
      },
    ],
  },
  {
    id: "unit-package",
    unit: "package",
    questions: [
      {
        id: "package-1",
        unit: "package",
        text: "RPM 패키지 파일을 설치하면서 자세한 내용과 진행 상태를 표시하는 명령은 무엇입니까?",
        choices: [
          "rpm -qvh app.rpm",
          "rpm -evh app.rpm",
          "rpm -ivh app.rpm",
          "rpm -Vvh app.rpm",
        ],
        answer: 2,
        explanation:
          "-i는 설치, -v는 자세한 출력, -h는 진행 상태를 # 기호로 표시하는 옵션입니다. -e는 삭제, -q는 조회, -V는 검증입니다.",
        source: "rpm(8)",
      },
      {
        id: "package-2",
        unit: "package",
        text: "rpm -Uvh와 rpm -Fvh의 차이로 알맞은 것은 무엇입니까?",
        choices: [
          "-U는 의존성을 무시하고 -F는 의존성을 검사한다.",
          "-U는 패키지를 삭제하고 -F는 패키지를 설치한다.",
          "-U는 이전 버전으로 되돌리고 -F는 새 버전으로 바꾼다.",
          "-U는 설치되지 않은 패키지도 설치하지만 -F는 설치된 패키지만 업그레이드한다.",
        ],
        answer: 3,
        explanation:
          "-U는 이전 버전이 있으면 업그레이드하고 없으면 새로 설치합니다. -F(freshen)는 이전 버전이 설치된 경우에만 업그레이드합니다.",
        source: "rpm(8)",
      },
      {
        id: "package-3",
        unit: "package",
        text: "설치된 openssh-server 패키지의 설정 파일만 확인하는 명령은 무엇입니까?",
        choices: [
          "rpm -qR openssh-server",
          "rpm -qd openssh-server",
          "rpm -qc openssh-server",
          "rpm -qi openssh-server",
        ],
        answer: 2,
        explanation:
          "-c는 설정 파일, -d는 문서 파일만 보여 줍니다. -R은 필요한 의존성, -i는 패키지 정보를 보여 줍니다.",
        source: "rpm(8)",
      },
      {
        id: "package-4",
        unit: "package",
        text: "설치된 패키지의 파일이 설치한 뒤에 바뀌었는지 검사하는 명령은 무엇입니까?",
        choices: [
          "rpm -V openssh-server",
          "rpm -e openssh-server",
          "rpm -qi openssh-server",
          "rpm -ql openssh-server",
        ],
        answer: 0,
        explanation:
          "-V는 파일의 크기, 권한, 해시 등을 RPM 데이터베이스와 비교해 달라진 것만 출력합니다. 아무것도 출력하지 않으면 바뀐 파일이 없다는 뜻입니다.",
        source: "rpm(8), VERIFY OPTIONS",
      },
      {
        id: "package-5",
        unit: "package",
        text: "다음 RPM 파일 이름에서 5.el9가 뜻하는 것은 무엇입니까?",
        code: "httpd-2.4.57-5.el9.x86_64.rpm",
        choices: [
          "패키지의 이름",
          "패키지의 릴리스 번호",
          "CPU 아키텍처",
          "프로그램의 버전",
        ],
        answer: 1,
        explanation:
          "RPM 파일 이름은 이름-버전-릴리스.아키텍처.rpm 순서입니다. httpd가 이름, 2.4.57이 버전, 5.el9가 릴리스, x86_64가 아키텍처입니다.",
        source: "rpm(8), dnf(8)",
      },
      {
        id: "package-6",
        unit: "package",
        text: "아직 설치하지 않은 app.rpm에 어떤 파일이 들어 있는지 확인하는 명령은 무엇입니까?",
        choices: [
          "rpm -ql app.rpm",
          "rpm -qf app.rpm",
          "rpm -qpl app.rpm",
          "rpm -qa app.rpm",
        ],
        answer: 2,
        explanation:
          "-p를 붙이면 설치된 패키지 대신 지정한 패키지 파일을 조회합니다. -p가 없으면 설치된 패키지 중에서 찾고, -qa는 설치된 모든 패키지를 조회합니다.",
        source: "rpm(8)",
      },
      {
        id: "package-7",
        unit: "package",
        text: "/usr/sbin/semanage 파일을 제공하는 패키지를 설치되지 않은 것까지 포함해 찾는 명령은 무엇입니까?",
        choices: [
          "dnf provides /usr/sbin/semanage",
          "dnf install /usr/sbin/semanage",
          "dnf list installed",
          "rpm -qf /usr/sbin/semanage",
        ],
        answer: 0,
        explanation:
          "dnf provides는 저장소에 있는 패키지까지 검색합니다. rpm -qf는 이미 설치된 파일만 조회할 수 있고, dnf install은 검색하지 않고 설치를 진행합니다.",
        source: "dnf(8)",
      },
      {
        id: "package-8",
        unit: "package",
        text: "설치된 패키지 중 업데이트할 수 있는 것을 설치하지 않고 확인만 하는 명령은 무엇입니까?",
        choices: [
          "dnf clean all",
          "dnf autoremove",
          "dnf check-update",
          "dnf upgrade -y",
        ],
        answer: 2,
        explanation:
          "check-update는 업데이트할 수 있는 패키지의 목록만 보여 줍니다. upgrade는 실제로 업데이트하고, clean all은 캐시를 지우며, autoremove는 필요 없어진 의존 패키지를 삭제합니다.",
        source: "dnf(8)",
      },
      {
        id: "package-9",
        unit: "package",
        text: "Rocky Linux에서 dnf가 사용할 저장소 설정 파일을 두는 디렉터리는 무엇입니까?",
        choices: [
          "/var/cache/dnf",
          "/etc/rpm",
          "/etc/apt/sources.list.d",
          "/etc/yum.repos.d",
        ],
        answer: 3,
        explanation:
          "확장자가 .repo인 파일에 저장소의 이름과 주소를 적습니다. /etc/apt/sources.list.d는 데비안 계열에서 사용하고, /var/cache/dnf에는 내려받은 캐시가 저장됩니다.",
        source: "dnf.conf(5)",
      },
      {
        id: "package-10",
        unit: "package",
        text: "dnf로 작업한 내역을 번호와 함께 확인하는 명령은 무엇입니까?",
        choices: ["dnf history", "dnf repolist", "dnf search", "dnf info"],
        answer: 0,
        explanation:
          "dnf history는 설치, 업데이트, 삭제 내역을 번호와 함께 보여 주고, dnf history undo 번호로 작업을 되돌릴 수 있습니다. repolist는 사용하는 저장소의 목록을 보여 줍니다.",
        source: "dnf(8)",
      },
      {
        id: "package-11",
        unit: "package",
        text: "dpkg -i로 패키지를 설치하다가 의존성 오류가 났을 때 필요한 패키지를 설치해 해결하는 명령은 무엇입니까?",
        choices: ["apt clean", "apt install -f", "apt search", "dpkg -l"],
        answer: 1,
        explanation:
          "dpkg는 의존하는 패키지를 자동으로 설치하지 않습니다. apt install -f(--fix-broken)는 저장소에서 필요한 패키지를 받아 깨진 의존성을 해결합니다.",
        source: "apt-get(8)",
      },
      {
        id: "package-12",
        unit: "package",
        text: "설치된 bash 패키지가 설치한 파일의 목록을 보여 주는 명령은 무엇입니까?",
        choices: [
          "dpkg -L bash",
          "dpkg -r bash",
          "dpkg -l bash",
          "dpkg -S bash",
        ],
        answer: 0,
        explanation:
          "대문자 -L은 패키지가 설치한 파일의 목록을 출력합니다. -S는 파일이 속한 패키지를 찾고, 소문자 -l은 패키지의 설치 상태를, -r은 패키지 삭제를 뜻합니다.",
        source: "dpkg(1), dpkg-query(1)",
      },
      {
        id: "package-13",
        unit: "package",
        text: "우분투에서 패키지 목록을 갱신한 뒤, 설치된 패키지를 새 버전으로 바꾸는 명령은 무엇입니까?",
        choices: ["apt show", "apt upgrade", "apt update", "apt list"],
        answer: 1,
        explanation:
          "apt update는 저장소의 패키지 목록만 갱신하고, apt upgrade가 설치된 패키지를 실제로 업그레이드합니다. apt list는 패키지 목록을, apt show는 패키지 정보를 보여 줍니다.",
        source: "apt(8)",
      },
      {
        id: "package-14",
        unit: "package",
        text: "Ubuntu 22.04에서 apt 저장소의 주소를 적는 기본 파일은 무엇입니까?",
        choices: [
          "/var/lib/dpkg/status",
          "/etc/apt/sources.list",
          "/etc/apt/apt.conf",
          "/etc/yum.conf",
        ],
        answer: 1,
        explanation:
          "/etc/apt/sources.list와 /etc/apt/sources.list.d의 파일에 저장소 주소를 적습니다. apt.conf는 apt의 동작을 설정하고, /var/lib/dpkg/status에는 설치된 패키지의 상태가 저장됩니다.",
        source: "sources.list(5)",
      },
      {
        id: "package-15",
        unit: "package",
        text: "소스 코드로 프로그램을 설치하는 일반적인 순서는 무엇입니까?",
        choices: [
          "make install → make → ./configure",
          "make → ./configure → make install",
          "./configure → make install → make",
          "./configure → make → make install",
        ],
        answer: 3,
        explanation:
          "configure는 시스템 환경을 검사해 Makefile을 만들고, make는 프로그램을 컴파일하며, make install은 만든 파일을 지정한 위치에 복사합니다.",
        source: "Wikipedia Configure script",
      },
      {
        id: "package-16",
        unit: "package",
        text: "소스 코드로 설치할 때 설치 위치를 /opt/app으로 지정하는 명령은 무엇입니까?",
        choices: [
          "make clean /opt/app",
          "make --version /opt/app",
          "./configure --help=/opt/app",
          "./configure --prefix=/opt/app",
        ],
        answer: 3,
        explanation:
          "--prefix는 프로그램을 설치할 기준 디렉터리를 정하며, 지정하지 않으면 보통 /usr/local에 설치합니다. make clean은 컴파일하면서 만든 파일을 지웁니다.",
        source: "Autoconf configure --help",
      },
    ],
  },
  {
    id: "unit-device",
    unit: "device",
    questions: [
      {
        id: "device-1",
        unit: "device",
        text: "현재 커널에 적재된 모듈의 목록을 확인하는 명령은 무엇입니까?",
        choices: ["lsmod", "insmod", "depmod", "modinfo"],
        answer: 0,
        explanation:
          "lsmod는 /proc/modules의 내용을 보기 좋게 출력합니다. modinfo는 모듈 하나의 정보를 보여 주고, depmod는 모듈의 의존 관계 파일을 만들며, insmod는 모듈을 적재합니다.",
        source: "lsmod(8)",
      },
      {
        id: "device-2",
        unit: "device",
        text: "커널 모듈의 설명, 작성자, 매개변수를 확인하는 명령은 무엇입니까?",
        choices: ["rmmod", "lsmod", "modinfo", "modprobe"],
        answer: 2,
        explanation:
          "modinfo는 모듈 파일에 기록된 정보를 보여 줍니다. lsmod는 적재된 모듈의 목록과 크기만 보여 주고, rmmod는 제거, modprobe는 적재에 사용합니다.",
        source: "modinfo(8)",
      },
      {
        id: "device-3",
        unit: "device",
        text: "특정 모듈이 자동으로 적재되지 않도록 blacklist 설정을 두는 디렉터리는 무엇입니까?",
        choices: [
          "/etc/cron.d",
          "/etc/init.d",
          "/etc/profile.d",
          "/etc/modprobe.d",
        ],
        answer: 3,
        explanation:
          "/etc/modprobe.d에 있는 .conf 파일에 'blacklist 모듈이름'을 적습니다. /etc/cron.d는 예약 작업, /etc/profile.d는 로그인 셸 설정을 두는 곳입니다.",
        source: "modprobe.d(5)",
      },
      {
        id: "device-4",
        unit: "device",
        text: "PCI 버스에 연결된 그래픽 카드나 네트워크 카드의 정보를 확인하는 명령은 무엇입니까?",
        choices: ["lscpu", "lspci", "lsblk", "lsusb"],
        answer: 1,
        explanation:
          "lspci는 PCI 장치, lsusb는 USB 장치, lsblk는 블록 장치, lscpu는 CPU의 정보를 보여 줍니다.",
        source: "lspci(8)",
      },
      {
        id: "device-5",
        unit: "device",
        text: "장치가 연결되거나 제거될 때 /dev의 장치 파일을 관리하는 것은 무엇입니까?",
        choices: ["GRUB", "udev", "PAM", "cron"],
        answer: 1,
        explanation:
          "udev는 커널이 알린 장치 변화를 받아 /dev의 장치 파일과 링크를 관리합니다. 규칙은 /etc/udev/rules.d에 추가할 수 있습니다.",
        source: "udev(7)",
      },
      {
        id: "device-6",
        unit: "device",
        text: "CUPS의 웹 관리 화면이 사용하는 기본 포트는 무엇입니까?",
        choices: ["515", "80", "631", "9100"],
        answer: 2,
        explanation:
          "CUPS는 IPP 포트인 631을 사용하므로 http://localhost:631로 접속합니다. 515는 LPD, 9100은 프린터에 직접 출력할 때 주로 사용하는 포트입니다.",
        source: "CUPS cupsd.conf(5)",
      },
      {
        id: "device-7",
        unit: "device",
        text: "office라는 프린터로 report.txt를 3부 인쇄하는 명령은 무엇입니까?",
        choices: [
          "lpq -P office report.txt",
          "lpr -P office -# 3 report.txt",
          "lpr -p 3 -# office report.txt",
          "lprm -P office 3",
        ],
        answer: 1,
        explanation:
          "lpr에서 -P는 프린터, -#은 인쇄 부수를 지정합니다. lp 명령으로는 lp -d office -n 3 report.txt입니다. lpq는 대기열을 확인하고 lprm은 작업을 취소합니다.",
        source: "CUPS lpr(1), lp(1)",
      },
      {
        id: "device-8",
        unit: "device",
        text: "리눅스 커널에서 사운드 카드 드라이버와 오디오 기능을 제공하는 것은 무엇입니까?",
        choices: ["SANE", "CUPS", "LVM", "ALSA"],
        answer: 3,
        explanation:
          "ALSA는 Advanced Linux Sound Architecture의 약자입니다. SANE은 스캐너, CUPS는 인쇄, LVM은 디스크 볼륨을 다룹니다.",
        source: "Wikipedia Advanced Linux Sound Architecture",
      },
      {
        id: "device-9",
        unit: "device",
        text: "블록 장치에 해당하는 것은 무엇입니까?",
        choices: ["하드 디스크", "직렬 포트", "키보드", "마우스"],
        answer: 0,
        explanation:
          "블록 장치는 자료를 일정한 크기의 블록 단위로 다루며 원하는 위치를 바로 읽을 수 있습니다. 키보드, 마우스, 직렬 포트는 자료를 차례로 주고받는 문자 장치입니다.",
        source: "Wikipedia Device file",
      },
      {
        id: "device-10",
        unit: "device",
        text: "컴퓨터에 연결된 디스크와 파티션, 마운트 위치를 나무 모양으로 보여 주는 명령은 무엇입니까?",
        choices: ["lsblk", "lsusb", "lsof", "lsattr"],
        answer: 0,
        explanation:
          "lsblk는 디스크, 파티션, LVM 볼륨을 계층으로 보여 줍니다. lsusb는 USB 장치, lsof는 열린 파일, lsattr은 파일의 확장 속성을 보여 줍니다.",
        source: "lsblk(8)",
      },
    ],
  },
  {
    id: "unit-x11",
    unit: "x11",
    questions: [
      {
        id: "x11-1",
        unit: "x11",
        text: "X 윈도 시스템에서 X 서버의 역할은 무엇입니까?",
        choices: [
          "원격 컴퓨터의 파일을 공유한다.",
          "화면에 그림을 그리고 키보드와 마우스의 입력을 전달한다.",
          "창의 테두리와 배경 그림을 디자인한다.",
          "사용자가 실행한 응용 프로그램의 자료를 저장한다.",
        ],
        answer: 1,
        explanation:
          "X 서버는 사용자가 보는 화면과 입력 장치를 관리합니다. 응용 프로그램이 X 클라이언트가 되어 서버에 그리기를 요청합니다. 창의 테두리는 윈도 매니저가 담당합니다.",
        source: "X(7)",
      },
      {
        id: "x11-2",
        unit: "x11",
        text: "다음 설정에서 콜론 바로 뒤의 0이 뜻하는 것은 무엇입니까?",
        code: "export DISPLAY=192.168.0.10:0.0",
        choices: [
          "디스플레이 번호",
          "사용자의 UID",
          "화면의 밝기",
          "포트 번호",
        ],
        answer: 0,
        explanation:
          "DISPLAY는 호스트:디스플레이.스크린 형식입니다. X 클라이언트는 이 값에 적힌 서버에 화면을 표시합니다. 디스플레이 0은 보통 TCP 6000번 포트에 해당합니다.",
        source: "X(7), DISPLAY NAMES",
      },
      {
        id: "x11-3",
        unit: "x11",
        text: "192.168.0.20에서 실행한 X 클라이언트가 내 X 서버에 접속하도록 허용하는 명령은 무엇입니까?",
        choices: [
          "xhost +192.168.0.20",
          "xhost -192.168.0.20",
          "xauth 192.168.0.20",
          "startx 192.168.0.20",
        ],
        answer: 0,
        explanation:
          "xhost는 접속을 허용할 호스트를 관리하며 +는 추가, -는 제거입니다. 이름 없이 xhost +만 실행하면 모든 호스트를 허용하므로 위험합니다.",
        source: "xhost(1)",
      },
      {
        id: "x11-4",
        unit: "x11",
        text: "창의 위치, 크기, 테두리를 관리하는 프로그램은 무엇입니까?",
        choices: [
          "부트 매니저",
          "윈도 매니저",
          "디스플레이 매니저",
          "패키지 매니저",
        ],
        answer: 1,
        explanation:
          "윈도 매니저는 창의 배치와 모양을 담당하며 Mutter, KWin 등이 있습니다. 디스플레이 매니저는 그래픽 로그인 화면을 담당합니다.",
        source: "Wikipedia X window manager",
      },
      {
        id: "x11-5",
        unit: "x11",
        text: "그래픽 로그인 화면을 제공하는 디스플레이 매니저는 무엇입니까?",
        choices: ["GDM", "GTK", "GIMP", "GCC"],
        answer: 0,
        explanation:
          "GDM은 GNOME의 디스플레이 매니저입니다. SDDM과 LightDM도 같은 역할을 합니다. GTK는 그래픽 화면을 만드는 라이브러리, GIMP는 이미지 편집기, GCC는 컴파일러입니다.",
        source: "Wikipedia X display manager",
      },
      {
        id: "x11-6",
        unit: "x11",
        text: "데스크톱 환경과 그 바탕이 되는 그래픽 라이브러리를 바르게 연결한 것은 무엇입니까?",
        choices: ["GNOME: Qt", "KDE Plasma: Qt", "Xfce: Qt", "KDE Plasma: GTK"],
        answer: 1,
        explanation: "KDE Plasma는 Qt를, GNOME과 Xfce는 GTK를 사용합니다.",
        source: "Wikipedia KDE Plasma, GNOME, Xfce",
      },
      {
        id: "x11-7",
        unit: "x11",
        text: "텍스트 콘솔에 로그인한 상태에서 X 윈도를 직접 시작하는 명령은 무엇입니까?",
        choices: ["xterm", "startx", "xauth", "xhost"],
        answer: 1,
        explanation:
          "startx는 xinit을 이용해 X 서버와 데스크톱 환경을 시작합니다. xterm은 이미 실행 중인 X 윈도 안에서 사용하는 터미널 프로그램입니다.",
        source: "startx(1)",
      },
      {
        id: "x11-8",
        unit: "x11",
        text: "X 윈도 시스템을 대체하기 위해 만든 디스플레이 서버 프로토콜은 무엇입니까?",
        choices: ["Motif", "Samba", "Qt", "Wayland"],
        answer: 3,
        explanation:
          "Wayland는 X 윈도보다 단순한 구조로 만든 프로토콜이며, 최근의 GNOME과 KDE Plasma가 지원합니다. Qt와 Motif는 화면을 만드는 라이브러리입니다.",
        source: "Wikipedia Wayland (protocol)",
      },
      {
        id: "x11-9",
        unit: "x11",
        text: "예전 레드햇 계열의 런레벨 5에 해당하는 systemd 타깃은 무엇입니까?",
        choices: [
          "multi-user.target",
          "rescue.target",
          "graphical.target",
          "reboot.target",
        ],
        answer: 2,
        explanation:
          "런레벨 5는 graphical.target, 3은 multi-user.target, 6은 reboot.target, 1은 rescue.target에 해당합니다.",
        source: "runlevel(8)",
      },
      {
        id: "x11-10",
        unit: "x11",
        text: "X 서버 접속에 사용하는 인증 정보(쿠키)를 확인하거나 추가하는 명령은 무엇입니까?",
        choices: ["xrandr", "xhost", "xauth", "xset"],
        answer: 2,
        explanation:
          "xauth는 ~/.Xauthority에 저장된 인증 정보를 다룹니다. xhost는 호스트 단위로 접속을 허용하고, xset은 키보드와 화면 보호기 등을, xrandr은 화면 해상도를 설정합니다.",
        source: "xauth(1)",
      },
      {
        id: "x11-11",
        unit: "x11",
        text: "LibreOffice에서 표 계산(스프레드시트)에 사용하는 프로그램은 무엇입니까?",
        choices: ["Draw", "Writer", "Impress", "Calc"],
        answer: 3,
        explanation:
          "Calc는 표 계산, Writer는 문서 작성, Impress는 발표 자료, Draw는 그림과 도형 편집에 사용합니다.",
        source: "Wikipedia LibreOffice",
      },
      {
        id: "x11-12",
        unit: "x11",
        text: "사진 보정과 이미지 편집에 사용하는 공개 소프트웨어는 무엇입니까?",
        choices: ["GIMP", "Totem", "Evince", "Audacity"],
        answer: 0,
        explanation:
          "GIMP는 GNU Image Manipulation Program의 약자입니다. Evince는 PDF 문서 보기, Totem은 동영상 재생, Audacity는 소리 편집에 사용합니다.",
        source: "Wikipedia GIMP",
      },
      {
        id: "x11-13",
        unit: "x11",
        text: "원격 서버의 그래픽 프로그램을 내 화면에 표시하도록 X11 전달을 사용해 접속하는 명령은 무엇입니까?",
        choices: [
          "ssh -p 6000 kim@server",
          "ssh -v kim@server",
          "ssh -N kim@server",
          "ssh -X kim@server",
        ],
        answer: 3,
        explanation:
          "-X는 X11 전달을 켜서 원격 프로그램의 화면을 암호화된 SSH 연결로 보냅니다. -N은 원격 명령을 실행하지 않고, -v는 자세한 접속 과정을 보여 주며, -p는 접속할 포트를 지정합니다.",
        source: "ssh(1)",
      },
      {
        id: "x11-14",
        unit: "x11",
        text: "GNOME의 기본 파일 관리자는 무엇입니까?",
        choices: ["Dolphin", "Thunar", "Nautilus", "Konqueror"],
        answer: 2,
        explanation:
          "Nautilus는 GNOME의 파일 관리자이며 화면에는 '파일'로 표시됩니다. Dolphin은 KDE의 기본 파일 관리자, Konqueror는 KDE의 웹 브라우저 겸 파일 관리자, Thunar는 Xfce의 파일 관리자입니다.",
        source: "Wikipedia GNOME Files",
      },
    ],
  },
  {
    id: "unit-internet",
    unit: "internet",
    questions: [
      {
        id: "internet-1",
        unit: "internet",
        text: "OSI 7계층에서 IP가 속하며 경로를 정해 패킷을 전달하는 계층은 무엇입니까?",
        choices: [
          "데이터 링크 계층",
          "네트워크 계층",
          "응용 계층",
          "전송 계층",
        ],
        answer: 1,
        explanation:
          "3계층인 네트워크 계층은 IP 주소로 목적지까지의 경로를 정합니다. 전송 계층에는 TCP와 UDP가, 데이터 링크 계층에는 이더넷이 있습니다.",
        source: "Wikipedia OSI model",
      },
      {
        id: "internet-2",
        unit: "internet",
        text: "UDP와 비교했을 때 TCP의 특징은 무엇입니까?",
        choices: [
          "한 번에 여러 대상에게 동시에 전송한다.",
          "연결을 맺은 뒤 데이터를 순서대로 전달하고, 손실되면 다시 보낸다.",
          "연결을 맺지 않아 헤더가 더 작다.",
          "데이터가 손실되어도 확인하지 않는다.",
        ],
        answer: 1,
        explanation:
          "TCP는 연결을 맺고 확인 응답과 재전송으로 신뢰성을 보장합니다. UDP는 연결과 확인 과정이 없어 빠르므로 DNS 조회나 실시간 전송에 많이 사용합니다.",
        source: "tcp(7), udp(7)",
      },
      {
        id: "internet-3",
        unit: "internet",
        text: "서비스와 기본 포트 번호를 잘못 연결한 것은 무엇입니까?",
        choices: ["SMTP: 25", "FTP 제어: 21", "DNS: 110", "HTTP: 80"],
        answer: 2,
        explanation:
          "DNS는 53번 포트를 사용하고, 110번은 POP3의 포트입니다. 서비스별 포트는 /etc/services에서 확인할 수 있습니다.",
        source: "/etc/services",
      },
      {
        id: "internet-4",
        unit: "internet",
        text: "SSH와 Telnet의 기본 포트를 순서대로 나열한 것은 무엇입니까?",
        choices: ["22, 25", "23, 22", "21, 22", "22, 23"],
        answer: 3,
        explanation:
          "SSH는 22번, Telnet은 23번입니다. 21번은 FTP 제어, 25번은 SMTP입니다. Telnet은 내용을 암호화하지 않으므로 원격 접속에는 SSH를 사용합니다.",
        source: "/etc/services",
      },
      {
        id: "internet-5",
        unit: "internet",
        text: "사설 IP 주소에 해당하는 것은 무엇입니까?",
        choices: ["11.0.0.5", "192.169.1.5", "172.20.1.5", "172.32.1.5"],
        answer: 2,
        explanation:
          "사설 IP 주소의 범위는 10.0.0.0/8, 172.16.0.0/12(172.16부터 172.31까지), 192.168.0.0/16입니다. 172.32와 192.169, 11은 이 범위를 벗어납니다.",
        source: "RFC 1918",
      },
      {
        id: "internet-6",
        unit: "internet",
        text: "서브넷 마스크가 /26인 네트워크에서 호스트에 할당할 수 있는 IP 주소는 몇 개입니까?",
        choices: ["30개", "126개", "62개", "64개"],
        answer: 2,
        explanation:
          "호스트 부분이 32 - 26 = 6비트이므로 주소는 64개입니다. 네트워크 주소와 브로드캐스트 주소를 빼면 62개입니다. /27은 30개, /25는 126개입니다.",
        source: "RFC 950, 계산",
      },
      {
        id: "internet-7",
        unit: "internet",
        text: "IP 주소가 192.168.1.130/25인 호스트의 네트워크 주소는 무엇입니까?",
        choices: [
          "192.168.1.128",
          "192.168.1.0",
          "192.168.1.255",
          "192.168.1.130",
        ],
        answer: 0,
        explanation:
          "/25는 네트워크를 0부터 127까지와 128부터 255까지로 나눕니다. 130은 두 번째 범위에 있으므로 네트워크 주소는 192.168.1.128이고, 192.168.1.255는 브로드캐스트 주소입니다.",
        source: "RFC 950, 계산",
      },
      {
        id: "internet-8",
        unit: "internet",
        text: "/20을 서브넷 마스크로 나타낸 것은 무엇입니까?",
        choices: [
          "255.255.240.0",
          "255.255.255.0",
          "255.255.224.0",
          "255.255.248.0",
        ],
        answer: 0,
        explanation:
          "앞에서부터 1이 20개이므로 세 번째 자리는 11110000, 즉 240입니다. 255.255.224.0은 /19, 255.255.248.0은 /21입니다.",
        source: "RFC 4632, 계산",
      },
      {
        id: "internet-9",
        unit: "internet",
        text: "IPv6에서 자기 자신을 가리키는 루프백 주소는 무엇입니까?",
        choices: ["::", "::1", "fe80::1", "ff02::1"],
        answer: 1,
        explanation:
          "::1은 IPv4의 127.0.0.1에 해당합니다. ::은 주소가 정해지지 않은 상태, fe80으로 시작하는 주소는 링크 로컬 주소, ff02::1은 같은 링크의 모든 노드를 가리키는 멀티캐스트 주소입니다.",
        source: "RFC 4291",
      },
      {
        id: "internet-10",
        unit: "internet",
        text: "IPv4 주소와 IPv6 주소의 길이를 순서대로 나열한 것은 무엇입니까?",
        choices: [
          "64비트, 128비트",
          "32비트, 128비트",
          "32비트, 64비트",
          "48비트, 128비트",
        ],
        answer: 1,
        explanation:
          "IPv4는 32비트, IPv6는 128비트입니다. 48비트는 이더넷 MAC 주소의 길이입니다.",
        source: "RFC 791, RFC 4291",
      },
      {
        id: "internet-11",
        unit: "internet",
        text: "같은 네트워크에 있는 장비의 IP 주소로 MAC 주소를 알아내는 프로토콜은 무엇입니까?",
        choices: ["DNS", "DHCP", "ARP", "ICMP"],
        answer: 2,
        explanation:
          "ARP는 IPv4 주소에 해당하는 MAC 주소를 찾습니다. DNS는 도메인 이름을 IP 주소로 바꾸고, DHCP는 IP 주소를 자동으로 할당합니다.",
        source: "arp(7)",
      },
      {
        id: "internet-12",
        unit: "internet",
        text: "ping이 상대 호스트와 통신할 수 있는지 확인할 때 사용하는 프로토콜은 무엇입니까?",
        choices: ["ICMP", "SNMP", "SMTP", "FTP"],
        answer: 0,
        explanation:
          "ping은 ICMP의 에코 요청을 보내고 에코 응답을 기다립니다. SMTP는 메일 전송, SNMP는 네트워크 장비 관리, FTP는 파일 전송에 사용합니다.",
        source: "ping(8)",
      },
      {
        id: "internet-13",
        unit: "internet",
        text: "네트워크 인터페이스에 할당된 IP 주소를 확인하는 명령은 무엇입니까?",
        choices: ["ip neigh", "ip route", "ip addr", "hostname"],
        answer: 2,
        explanation:
          "ip addr은 인터페이스별 주소를 보여 주며 예전의 ifconfig를 대체합니다. ip route는 라우팅 테이블을, ip neigh는 이웃 장비의 MAC 주소를 보여 줍니다.",
        source: "ip(8), ip-address(8)",
      },
      {
        id: "internet-14",
        unit: "internet",
        text: "기본 게이트웨이의 주소를 확인하는 명령은 무엇입니까?",
        choices: ["nc", "ip addr", "dig", "ip route"],
        answer: 3,
        explanation:
          "ip route의 출력에서 default로 시작하는 줄이 기본 게이트웨이입니다. route -n이나 netstat -r로도 확인할 수 있습니다.",
        source: "ip-route(8)",
      },
      {
        id: "internet-15",
        unit: "internet",
        text: "연결을 기다리는 TCP 포트를 번호로 표시하는 명령은 무엇입니까?",
        choices: ["ss -uan", "ping -t", "ip link", "ss -tln"],
        answer: 3,
        explanation:
          "-t는 TCP, -l은 연결을 기다리는 소켓, -n은 이름 대신 번호로 표시하는 옵션입니다. -p를 더하면 프로세스도 표시합니다. -u는 UDP입니다.",
        source: "ss(8)",
      },
      {
        id: "internet-16",
        unit: "internet",
        text: "DNS 서버의 주소를 nameserver 항목으로 지정하는 파일은 무엇입니까?",
        choices: [
          "/etc/hostname",
          "/etc/services",
          "/etc/resolv.conf",
          "/etc/hosts",
        ],
        answer: 2,
        explanation:
          "/etc/resolv.conf에 'nameserver 주소' 형식으로 적습니다. 최근 배포판에서는 NetworkManager나 systemd-resolved가 이 파일을 관리하는 경우가 많습니다.",
        source: "resolv.conf(5)",
      },
      {
        id: "internet-17",
        unit: "internet",
        text: "DNS 서버에 묻지 않고 도메인 이름과 IP 주소의 대응을 직접 적어 두는 파일은 무엇입니까?",
        choices: [
          "/etc/nsswitch.conf",
          "/etc/hosts",
          "/etc/resolv.conf",
          "/etc/networks",
        ],
        answer: 1,
        explanation:
          "/etc/hosts에는 'IP주소 이름' 형식으로 적습니다. /etc/nsswitch.conf는 hosts 파일과 DNS 중 무엇을 먼저 확인할지 정합니다.",
        source: "hosts(5), nsswitch.conf(5)",
      },
      {
        id: "internet-18",
        unit: "internet",
        text: "도메인의 메일 서버(MX) 정보를 DNS에 조회하는 명령은 무엇입니까?",
        choices: [
          "dig example.com MX",
          "ping example.com MX",
          "traceroute example.com",
          "ip addr example.com",
        ],
        answer: 0,
        explanation:
          "dig는 DNS 레코드를 조회하며 종류를 함께 지정할 수 있습니다. nslookup과 host로도 조회할 수 있습니다. traceroute는 목적지까지의 경로를 보여 줍니다.",
        source: "dig(1)",
      },
      {
        id: "internet-19",
        unit: "internet",
        text: "목적지까지 거쳐 가는 라우터를 차례로 보여 주는 명령은 무엇입니까?",
        choices: ["ping", "whois", "ss", "traceroute"],
        answer: 3,
        explanation:
          "traceroute는 TTL을 1씩 늘린 패킷을 보내 거쳐 가는 라우터를 알아냅니다. whois는 도메인이나 IP 주소의 등록 정보를 조회합니다.",
        source: "traceroute(8)",
      },
      {
        id: "internet-20",
        unit: "internet",
        text: "SSH 서버가 2222번 포트를 사용할 때 kim으로 접속하는 명령은 무엇입니까?",
        choices: [
          "ssh -P 2222 kim@server",
          "ssh -p 2222 kim@server",
          "ssh kim@server:2222",
          "ssh -l 2222 kim@server",
        ],
        answer: 1,
        explanation:
          "ssh는 소문자 -p로 포트를 지정하고, scp와 sftp는 대문자 -P를 사용합니다. -l은 로그인할 사용자 이름을 지정하는 옵션입니다.",
        source: "ssh(1), scp(1)",
      },
      {
        id: "internet-21",
        unit: "internet",
        text: "로컬의 docs 디렉터리를 서버의 /tmp로 복사하는 명령은 무엇입니까?",
        choices: [
          "scp docs kim@server:/tmp",
          "scp -r kim@server:/tmp docs",
          "ssh -r docs kim@server:/tmp",
          "scp -r docs kim@server:/tmp",
        ],
        answer: 3,
        explanation:
          "scp는 원본을 먼저, 대상을 나중에 쓰고 디렉터리를 복사할 때 -r이 필요합니다. 순서를 바꾸면 서버의 /tmp를 로컬로 가져옵니다.",
        source: "scp(1)",
      },
      {
        id: "internet-22",
        unit: "internet",
        text: "네트워크에 연결한 컴퓨터에 IP 주소, 게이트웨이, DNS 정보를 자동으로 할당하는 프로토콜은 무엇입니까?",
        choices: ["DHCP", "ARP", "LDAP", "NTP"],
        answer: 0,
        explanation:
          "DHCP 서버가 주소를 일정 기간 빌려주는 방식으로 할당합니다. NTP는 시각을 맞추고, LDAP은 사용자 같은 디렉터리 정보를 조회합니다.",
        source: "RFC 2131",
      },
      {
        id: "internet-23",
        unit: "internet",
        text: "메일을 서버에 보관한 채 여러 기기에서 읽고 관리하기에 알맞은 프로토콜은 무엇입니까?",
        choices: ["POP3", "SNMP", "SMTP", "IMAP"],
        answer: 3,
        explanation:
          "IMAP은 메일과 폴더를 서버에서 관리합니다. POP3는 메일을 내려받아 기기에서 관리하는 방식이고, SMTP는 메일을 보내는 데 사용합니다.",
        source: "Wikipedia Internet Message Access Protocol",
      },
      {
        id: "internet-24",
        unit: "internet",
        text: "리눅스와 윈도우 컴퓨터가 파일과 프린터를 공유할 때 주로 사용하는 프로그램은 무엇입니까?",
        choices: ["Samba", "BIND", "Postfix", "Squid"],
        answer: 0,
        explanation:
          "Samba는 윈도우의 파일 공유 프로토콜인 SMB를 구현한 프로그램입니다. BIND는 DNS 서버, Postfix는 메일 서버, Squid는 프록시 서버입니다.",
        source: "samba(7)",
      },
    ],
  },
  {
    id: "unit-applied",
    unit: "applied",
    questions: [
      {
        id: "applied-1",
        unit: "applied",
        text: "가상 머신과 비교했을 때 컨테이너의 특징은 무엇입니까?",
        choices: [
          "한 호스트에서 하나만 실행할 수 있다.",
          "하드웨어를 직접 제어하는 하이퍼바이저가 반드시 필요하다.",
          "컨테이너마다 별도의 커널을 부팅한다.",
          "호스트의 커널을 함께 사용하므로 가볍고 빠르게 시작한다.",
        ],
        answer: 3,
        explanation:
          "컨테이너는 네임스페이스와 cgroups로 프로세스를 격리하고 호스트의 커널을 함께 사용합니다. 가상 머신은 저마다 운영체제와 커널을 부팅하므로 더 많은 자원이 필요합니다.",
        source: "Docker docs, Docker overview",
      },
      {
        id: "applied-2",
        unit: "applied",
        text: "실행 중인 Docker 컨테이너의 목록을 확인하는 명령은 무엇입니까?",
        choices: ["docker ps", "docker images", "docker pull", "docker build"],
        answer: 0,
        explanation:
          "docker ps는 실행 중인 컨테이너를, docker ps -a는 멈춘 것까지 보여 줍니다. images는 이미지 목록, pull은 이미지 내려받기, build는 이미지 만들기입니다.",
        source: "docker ps 도움말",
      },
      {
        id: "applied-3",
        unit: "applied",
        text: "여러 서버에서 많은 컨테이너의 배포, 확장, 복구를 자동화하는 도구는 무엇입니까?",
        choices: ["Kubernetes", "Nagios", "Jenkins", "VirtualBox"],
        answer: 0,
        explanation:
          "Kubernetes는 컨테이너 오케스트레이션 도구입니다. VirtualBox는 가상 머신, Jenkins는 빌드와 배포 자동화, Nagios는 시스템 감시에 사용합니다.",
        source: "kubernetes.io, Overview",
      },
      {
        id: "applied-4",
        unit: "applied",
        text: "리눅스 커널에 포함되어 커널을 하이퍼바이저로 동작하게 하는 가상화 기술은 무엇입니까?",
        choices: ["Hyper-V", "KVM", "Docker", "VMware ESXi"],
        answer: 1,
        explanation:
          "KVM은 Kernel-based Virtual Machine의 약자이며 커널 모듈로 제공됩니다. CPU의 가상화 지원 기능이 필요합니다. ESXi와 Hyper-V는 각각 VMware와 마이크로소프트의 제품이고, Docker는 컨테이너 도구입니다.",
        source: "Wikipedia Kernel-based Virtual Machine",
      },
      {
        id: "applied-5",
        unit: "applied",
        text: "가상 서버, 저장 공간, 네트워크를 빌려 주고 운영체제부터는 사용자가 관리하는 클라우드 서비스 모델은 무엇입니까?",
        choices: ["PaaS", "FaaS", "SaaS", "IaaS"],
        answer: 3,
        explanation:
          "IaaS는 서버 같은 기반 시설을 제공합니다. PaaS는 응용 프로그램을 개발하고 실행할 환경까지, SaaS는 완성된 소프트웨어를 제공합니다. FaaS는 함수 단위로 코드를 실행하는 방식입니다.",
        source: "Wikipedia Cloud computing",
      },
      {
        id: "applied-6",
        unit: "applied",
        text: "서버 한 대가 고장 나면 다른 서버가 서비스를 이어받아 중단 시간을 줄이는 클러스터는 무엇입니까?",
        choices: [
          "개발용 단일 노드 클러스터",
          "고성능 계산 클러스터",
          "고가용성 클러스터",
          "저장소 분할 클러스터",
        ],
        answer: 2,
        explanation:
          "고가용성(HA) 클러스터는 예비 서버가 상태를 확인하다가 장애가 나면 서비스를 넘겨받습니다. 고성능 계산(HPC) 클러스터는 여러 서버의 계산 능력을 모아 큰 계산을 처리합니다.",
        source: "Wikipedia High-availability cluster",
      },
      {
        id: "applied-7",
        unit: "applied",
        text: "빅데이터를 여러 서버에 나누어 저장하는 하둡의 분산 파일 시스템은 무엇입니까?",
        choices: ["ext4", "ISO 9660", "HDFS", "NTFS"],
        answer: 2,
        explanation:
          "HDFS는 Hadoop Distributed File System의 약자이며, 큰 파일을 블록으로 나누어 여러 서버에 복제해 저장합니다. NTFS와 ext4는 한 컴퓨터의 디스크에, ISO 9660은 CD-ROM에 사용합니다.",
        source: "Wikipedia Apache Hadoop",
      },
      {
        id: "applied-8",
        unit: "applied",
        text: "임베디드 시스템에 대한 설명으로 알맞은 것은 무엇입니까?",
        choices: [
          "여러 사용자가 동시에 접속하는 대형 컴퓨터이다.",
          "특정한 기능을 수행하도록 기기 안에 넣은 컴퓨터 시스템이다.",
          "인터넷으로 빌려 쓰는 가상 서버이다.",
          "여러 대의 컴퓨터를 묶은 계산 시스템이다.",
        ],
        answer: 1,
        explanation:
          "공유기, 셋톱박스, 자동차 제어 장치 등이 임베디드 시스템입니다. 리눅스는 필요한 기능만 골라 커널을 만들 수 있고 사용료가 없어 널리 사용됩니다.",
        source: "Wikipedia Embedded system",
      },
      {
        id: "applied-9",
        unit: "applied",
        text: "관리할 서버에 별도의 에이전트를 설치하지 않고 SSH로 접속해 설정을 자동화하는 도구는 무엇입니까?",
        choices: ["Eclipse", "Git", "Wireshark", "Ansible"],
        answer: 3,
        explanation:
          "Ansible은 플레이북이라는 YAML 파일에 적은 작업을 SSH로 여러 서버에 적용합니다. Wireshark는 패킷 분석, Eclipse는 통합 개발 환경, Git은 버전 관리에 사용합니다.",
        source: "Wikipedia Ansible (software)",
      },
      {
        id: "applied-10",
        unit: "applied",
        text: "호스트 운영체제 없이 하드웨어에서 직접 실행되는 하이퍼바이저의 종류는 무엇입니까?",
        choices: ["컨테이너 엔진", "Type 2", "Type 1", "에뮬레이터"],
        answer: 2,
        explanation:
          "Type 1(베어메탈)은 하드웨어에서 직접 실행되며 VMware ESXi와 Xen이 대표적입니다. Type 2는 VirtualBox처럼 일반 운영체제 위에서 실행됩니다.",
        source: "Wikipedia Hypervisor",
      },
    ],
  },
];
