/** 형식과 작성 원칙은 questions.js와 같다. */
export default {
  id: "exam2-2",
  title: "2차 모의고사 2회",
  minutes: 100,
  passScore: 60,
  questions: [
    {
      id: "exam2-2-1",
      unit: "intro",
      text: "리눅스의 공식 마스코트인 펭귄의 이름은 무엇입니까?",
      choices: ["Tux", "Beastie", "Wilber", "Konqi"],
      answer: 0,
      explanation:
        "Tux는 1996년에 래리 유잉이 그렸습니다. Beastie는 BSD, Konqi는 KDE, Wilber는 GIMP의 마스코트입니다.",
      source: "Wikipedia Tux (mascot)",
    },
    {
      id: "exam2-2-2",
      unit: "intro",
      text: "오픈 소스의 정의를 관리하고 라이선스가 그 정의에 맞는지 심사하는 단체는 무엇입니까?",
      choices: ["OSI(Open Source Initiative)", "W3C", "IEEE", "IETF"],
      answer: 0,
      explanation:
        "OSI는 1998년에 설립되어 오픈 소스 정의(OSD)를 관리합니다. IETF는 인터넷 표준, W3C는 웹 표준, IEEE는 POSIX 같은 기술 표준을 다룹니다.",
      source: "Wikipedia Open Source Initiative",
    },
    {
      id: "exam2-2-3",
      unit: "intro",
      text: "수정한 프로그램을 배포하지 않고 네트워크 서비스로만 제공해도, 이용자가 소스 코드를 받을 수 있게 요구하는 라이선스는 무엇입니까?",
      choices: ["MIT", "AGPL 버전 3", "BSD", "LGPL 버전 2.1"],
      answer: 1,
      explanation:
        "GPL은 프로그램을 배포할 때 소스 코드 제공 의무가 생기지만, AGPL은 네트워크로 이용하는 사용자에게도 제공하도록 요구합니다.",
      source: "Wikipedia GNU Affero General Public License",
    },
    {
      id: "exam2-2-4",
      unit: "intro",
      text: "BSD 유닉스에서 갈라져 나온 운영체제는 무엇입니까?",
      choices: ["FreeBSD", "Fedora", "MINIX", "Debian"],
      answer: 0,
      explanation:
        "FreeBSD는 캘리포니아 대학교 버클리에서 만든 BSD를 이어받은 운영체제이며 리눅스 커널을 사용하지 않습니다. Debian과 Fedora는 리눅스 배포판입니다.",
      source: "Wikipedia FreeBSD",
    },
    {
      id: "exam2-2-5",
      unit: "intro",
      text: "Arch Linux의 패키지 관리 도구는 무엇입니까?",
      choices: ["zypper", "dpkg", "portage", "pacman"],
      answer: 3,
      explanation:
        "pacman -S로 패키지를 설치하고 pacman -Syu로 시스템 전체를 업데이트합니다. zypper는 SUSE 계열, dpkg는 데비안 계열, Portage는 Gentoo에서 사용합니다.",
      source: "Wikipedia Arch Linux",
    },
    {
      id: "exam2-2-6",
      unit: "intro",
      text: "MIT 라이선스가 적용된 코드를 사용할 때 지켜야 하는 조건은 무엇입니까?",
      choices: [
        "같은 라이선스로만 배포한다.",
        "저작권 표시와 라이선스 문구를 포함한다.",
        "수정한 소스 코드를 공개한다.",
        "수익의 일부를 원저작자에게 낸다.",
      ],
      answer: 1,
      explanation:
        "MIT 라이선스는 조건이 가장 단순한 허용적 라이선스에 속하며 수정과 상업적 이용을 허용합니다. 같은 조건으로 배포하도록 요구하는 것은 GPL 같은 카피레프트 라이선스입니다.",
      source: "Wikipedia MIT License",
    },
    {
      id: "exam2-2-7",
      unit: "install",
      text: "GRUB 2에서 (hd0,msdos1)이 가리키는 것은 무엇입니까?",
      choices: [
        "두 번째 디스크의 첫 번째 MBR 파티션",
        "첫 번째 디스크의 첫 번째 MBR 파티션",
        "첫 번째 디스크의 두 번째 MBR 파티션",
        "첫 번째 디스크의 첫 번째 GPT 파티션",
      ],
      answer: 1,
      explanation:
        "GRUB 2에서 디스크 번호는 0부터, 파티션 번호는 1부터 시작합니다. GPT 파티션은 (hd0,gpt1)처럼 씁니다.",
      source: "GNU GRUB Manual, Naming convention",
    },
    {
      id: "exam2-2-8",
      unit: "install",
      text: "XFS 파일 시스템에 대한 설명으로 알맞은 것은 무엇입니까?",
      choices: [
        "파일 하나의 크기가 4GB를 넘을 수 없다.",
        "윈도우의 기본 파일 시스템이다.",
        "마운트한 상태에서 크기를 늘릴 수 있다.",
        "저널링을 지원하지 않는다.",
      ],
      answer: 2,
      explanation:
        "XFS는 xfs_growfs로 마운트한 상태에서 크기를 늘립니다. 큰 파일을 다루는 데 알맞은 저널링 파일 시스템이며, 파일 크기가 4GB로 제한되는 것은 FAT32입니다.",
      source: "xfs_growfs(8), xfs(5)",
    },
    {
      id: "exam2-2-9",
      unit: "install",
      text: "LVM의 물리 볼륨과 볼륨 그룹을 나누는 일정한 크기의 단위는 무엇입니까?",
      choices: ["inode", "PE(Physical Extent)", "슈퍼블록", "UUID"],
      answer: 1,
      explanation:
        "볼륨 그룹의 공간은 PE 단위로 나뉘고 논리 볼륨은 이를 모아 만듭니다. 기본 크기는 4MiB입니다. inode와 슈퍼블록은 파일 시스템의 구성 요소입니다.",
      source: "vgcreate(8), lvm.conf의 physical_extent_size",
    },
    {
      id: "exam2-2-10",
      unit: "install",
      text: "LVM 볼륨 그룹의 전체 크기와 남은 공간을 자세히 확인하는 명령은 무엇입니까?",
      choices: ["pvcreate", "vgrename", "vgdisplay", "lvremove"],
      answer: 2,
      explanation:
        "vgdisplay는 볼륨 그룹의 크기, PE 크기, 남은 PE 수를 보여 줍니다. 간단히 확인할 때는 vgs를 사용합니다.",
      source: "vgdisplay(8)",
    },
    {
      id: "exam2-2-11",
      unit: "install",
      text: "GPT 방식의 파티션을 대화형으로 만들고 수정하는 명령은 무엇입니까?",
      choices: ["gdisk", "mkswap", "tune2fs", "grub2-install"],
      answer: 0,
      explanation:
        "gdisk는 fdisk와 비슷한 방식으로 GPT 파티션을 편집합니다. parted와 최근의 fdisk도 GPT를 지원합니다. tune2fs는 ext 계열 파일 시스템의 설정을 바꿉니다.",
      source: "gdisk(8)",
    },
    {
      id: "exam2-2-12",
      unit: "install",
      text: "파일 시스템의 특정 시점 상태를 스냅샷으로 저장하고 하위 볼륨을 만들 수 있는 리눅스 파일 시스템은 무엇입니까?",
      choices: ["FAT32", "ext2", "Btrfs", "ISO 9660"],
      answer: 2,
      explanation:
        "Btrfs는 쓰기 시 복사 방식을 사용해 스냅샷과 하위 볼륨을 지원합니다. ext2에는 스냅샷 기능과 저널링이 없습니다.",
      source: "Wikipedia Btrfs",
    },
    {
      id: "exam2-2-13",
      unit: "install",
      text: "/etc/default/grub의 GRUB_DEFAULT=0은 무엇을 뜻합니까?",
      choices: [
        "가장 오래된 커널로 부팅한다.",
        "기본으로 부팅할 항목이 없어 항상 멈춘다.",
        "부팅 메뉴를 표시하지 않는다.",
        "부팅 메뉴의 첫 번째 항목을 기본으로 부팅한다.",
      ],
      answer: 3,
      explanation:
        "항목 번호는 0부터 시작합니다. saved로 지정하면 grub2-set-default로 저장해 둔 항목을 사용합니다. 메뉴 표시 시간은 GRUB_TIMEOUT으로 정합니다.",
      source: "GNU GRUB Manual, Simple configuration",
    },
    {
      id: "exam2-2-14",
      unit: "command",
      text: "/usr/bin/python3을 가리키는 심볼릭 링크 python을 현재 디렉터리에 만드는 명령은 무엇입니까?",
      choices: [
        "cp -r /usr/bin/python3 python",
        "ln -s python /usr/bin/python3",
        "ln -s /usr/bin/python3 python",
        "ln /usr/bin/python3 python",
      ],
      answer: 2,
      explanation:
        "ln -s 뒤에 원본을 먼저, 링크 이름을 나중에 씁니다. -s가 없으면 하드 링크를 만듭니다.",
      source: "ln(1)",
    },
    {
      id: "exam2-2-15",
      unit: "command",
      text: "명령의 실행 파일뿐 아니라 매뉴얼과 소스의 위치까지 찾아 주는 명령은 무엇입니까?",
      choices: ["type", "locate -c", "which", "whereis"],
      answer: 3,
      explanation:
        "whereis는 표준 위치에서 실행 파일, 소스, 매뉴얼을 찾습니다. which는 PATH에서 실행할 파일의 경로만 보여 줍니다.",
      source: "whereis(1)",
    },
    {
      id: "exam2-2-16",
      unit: "command",
      text: "두 파일의 같은 번호의 줄을 옆으로 이어 붙여 출력하는 명령은 무엇입니까?",
      choices: ["split", "diff", "cat", "paste"],
      answer: 3,
      explanation:
        "paste는 파일의 줄을 탭으로 구분해 나란히 이어 붙입니다. cat은 파일을 위아래로 이어서 출력하고, diff는 차이를 보여 줍니다.",
      source: "paste(1)",
    },
    {
      id: "exam2-2-17",
      unit: "command",
      text: "파일의 모든 줄 앞에 줄 번호를 붙여 출력하는 명령은 무엇입니까? (빈 줄 포함)",
      choices: [
        "cat -n file.txt",
        "wc -l file.txt",
        "cat -b file.txt",
        "head -n file.txt",
      ],
      answer: 0,
      explanation:
        "-n은 빈 줄까지 번호를 붙이고 -b는 빈 줄을 제외합니다. wc -l은 줄의 개수만 출력합니다.",
      source: "cat(1)",
    },
    {
      id: "exam2-2-18",
      unit: "command",
      text: "사용자 kim의 비밀번호 만료일 등 사용 기간 설정을 확인하는 명령은 무엇입니까?",
      choices: ["chage -M kim", "chage -l kim", "id -u kim", "passwd -u kim"],
      answer: 1,
      explanation:
        "-l은 마지막 변경일, 만료일, 최소와 최대 사용 일수를 보여 줍니다. passwd -u는 잠긴 비밀번호를 풀고, id -u는 UID를 출력합니다.",
      source: "chage(1)",
    },
    {
      id: "exam2-2-19",
      unit: "command",
      text: "GID가 3000인 그룹 web을 만드는 명령은 무엇입니까?",
      choices: [
        "groupadd -g 3000 web",
        "groupadd web 3000",
        "useradd -g 3000 web",
        "groupmod -n 3000 web",
      ],
      answer: 0,
      explanation:
        "-g로 GID를 지정합니다. groupmod -n은 그룹의 이름을 바꾸고, useradd -g는 새 사용자의 기본 그룹을 지정합니다.",
      source: "groupadd(8)",
    },
    {
      id: "exam2-2-20",
      unit: "command",
      text: "현재 셸에서 기본 그룹을 dev로 바꾸어 새로 만드는 파일의 그룹이 dev가 되게 하는 명령은 무엇입니까?",
      choices: ["chgrp dev", "groupmod dev", "newgrp dev", "groups dev"],
      answer: 2,
      explanation:
        "newgrp은 지정한 그룹을 기본 그룹으로 하는 새 셸을 시작합니다. chgrp는 이미 있는 파일의 그룹을 바꿉니다.",
      source: "newgrp(1)",
    },
    {
      id: "exam2-2-21",
      unit: "command",
      text: "find로 찾은 .tmp 파일을 바로 삭제하는 명령은 무엇입니까?",
      choices: [
        "find . -name '*.tmp' -empty",
        "find . -name '*.tmp' -print",
        "find . -delete -name '*.tmp'",
        "find . -name '*.tmp' -delete",
      ],
      answer: 3,
      explanation:
        "-delete는 앞의 조건에 맞는 파일을 삭제합니다. find는 표현식을 왼쪽부터 처리하므로 -delete를 -name보다 먼저 쓰면 모든 파일이 삭제됩니다.",
      source: "find(1)",
    },
    {
      id: "exam2-2-22",
      unit: "command",
      text: "로그인한 모든 사용자의 터미널에 메시지를 보내는 명령은 무엇입니까?",
      choices: ["echo", "mail", "logger", "wall"],
      answer: 3,
      explanation:
        "wall은 모든 사용자에게 메시지를 보내므로 시스템을 점검하기 전에 알릴 때 사용합니다. write는 한 사용자에게 보내고, logger는 시스템 로그에 기록합니다.",
      source: "wall(1)",
    },
    {
      id: "exam2-2-23",
      unit: "command",
      text: "다음 명령의 출력은 무엇입니까?",
      code: "echo 'one two three' | awk '{print $NF}'",
      choices: ["three", "$NF", "3", "one"],
      answer: 0,
      explanation:
        "NF는 필드의 개수이므로 $NF는 마지막 필드의 내용입니다. 필드의 개수를 출력하려면 $ 없이 NF만 씁니다.",
      source: "gawk(1)",
    },
    {
      id: "exam2-2-24",
      unit: "admin",
      text: "umask가 022일 때 새로 만드는 디렉터리의 권한은 무엇입니까?",
      choices: ["644", "777", "022", "755"],
      answer: 3,
      explanation:
        "디렉터리는 777에서 022를 뺀 755가 됩니다. 일반 파일은 666을 기준으로 하므로 644가 됩니다.",
      source: "umask(2)",
    },
    {
      id: "exam2-2-25",
      unit: "admin",
      text: "디렉터리에 Sticky Bit를 설정하는 명령은 무엇입니까?",
      choices: [
        "chmod u+s /shared",
        "chmod o+t /shared",
        "chmod o+x /shared",
        "chmod g+s /shared",
      ],
      answer: 1,
      explanation:
        "Sticky Bit는 t로 나타내며 8진수로는 맨 앞자리에 1을 씁니다. u+s는 SetUID, g+s는 SetGID를 설정합니다.",
      source: "chmod(1)",
    },
    {
      id: "exam2-2-26",
      unit: "admin",
      text: "현재 마운트된 파일 시스템을 트리 형태로 보여 주는 명령은 무엇입니까?",
      choices: ["mkfs", "findmnt", "swapon -s", "fdisk -l"],
      answer: 1,
      explanation:
        "findmnt는 마운트 위치, 장치, 종류, 옵션을 트리로 보여 줍니다. fdisk -l은 디스크의 파티션을 보여 줍니다.",
      source: "findmnt(8)",
    },
    {
      id: "exam2-2-27",
      unit: "admin",
      text: "파일 시스템의 사용자 할당량 정보를 검사해 aquota.user 파일을 만드는 명령은 무엇입니까?",
      choices: ["quota", "edquota", "quotaoff", "quotacheck"],
      answer: 3,
      explanation:
        "quotacheck는 사용량을 조사해 할당량 파일을 만들거나 갱신합니다. 그다음 edquota로 한도를 정하고 quotaon으로 기능을 켭니다.",
      source: "quotacheck(8)",
    },
    {
      id: "exam2-2-28",
      unit: "admin",
      text: "/etc/fstab의 다음 줄에서 세 번째 필드인 xfs가 뜻하는 것은 무엇입니까?",
      code: "UUID=3f1c-22aa  /data  xfs  defaults  0  0",
      choices: [
        "파일 시스템의 종류",
        "마운트 옵션",
        "장치의 이름",
        "마운트할 위치",
      ],
      answer: 0,
      explanation:
        "/etc/fstab의 필드는 장치, 마운트할 위치, 파일 시스템의 종류, 옵션, dump 여부, 검사 순서입니다.",
      source: "fstab(5)",
    },
    {
      id: "exam2-2-29",
      unit: "admin",
      text: "파일의 소유자를 바꾸지 않고 그룹만 dev로 바꾸는 전용 명령은 무엇입니까?",
      choices: [
        "newgrp dev report.txt",
        "chgrp dev report.txt",
        "groupmod dev report.txt",
        "chmod dev report.txt",
      ],
      answer: 1,
      explanation:
        "chgrp는 파일의 그룹만 바꿉니다. chmod는 권한을 바꾸고, groupmod는 그룹 자체의 이름이나 GID를 바꿉니다.",
      source: "chgrp(1)",
    },
    {
      id: "exam2-2-30",
      unit: "shell",
      text: "Ubuntu 22.04에서 /bin/sh가 가리키는 셸은 무엇입니까?",
      choices: ["zsh", "bash", "dash", "tcsh"],
      answer: 2,
      explanation:
        "dash는 크기가 작고 시작이 빨라 시스템 스크립트를 실행하는 데 사용합니다. 사용자의 로그인 셸은 보통 bash입니다.",
      source: "Ubuntu 22.04의 /bin/sh",
    },
    {
      id: "exam2-2-31",
      unit: "shell",
      text: "현재 사용자의 로그인 셸 경로가 들어 있는 환경 변수는 무엇입니까?",
      choices: ["SHELL", "PWD", "HOME", "EDITOR"],
      answer: 0,
      explanation:
        "echo $SHELL로 확인합니다. HOME은 홈 디렉터리, PWD는 현재 디렉터리입니다. 다른 셸을 실행해도 SHELL의 값은 로그인 셸로 유지됩니다.",
      source: "bash(1), Shell Variables",
    },
    {
      id: "exam2-2-32",
      unit: "shell",
      text: "다음 스크립트의 출력은 무엇입니까?",
      code: "x=5\nif [ $x -lt 3 ]; then\n  echo small\nelif [ $x -lt 10 ]; then\n  echo medium\nelse\n  echo large\nfi",
      choices: ["small", "large", "medium", "small과 medium"],
      answer: 2,
      explanation:
        "5는 3보다 작지 않고 10보다 작으므로 두 번째 조건에서 medium을 출력합니다. 조건 하나가 참이면 나머지는 확인하지 않습니다.",
      source: "bash(1), Compound Commands",
    },
    {
      id: "exam2-2-33",
      unit: "shell",
      text: "bash가 명령 기록을 저장하는 파일을 정하는 변수는 무엇입니까?",
      choices: ["HISTFILE", "MAIL", "HISTSIZE", "LOGNAME"],
      answer: 0,
      explanation:
        "HISTFILE의 기본값은 ~/.bash_history입니다. HISTSIZE는 메모리에 저장할 명령의 개수를 정합니다.",
      source: "bash(1), Shell Variables",
    },
    {
      id: "exam2-2-34",
      unit: "shell",
      text: "표준 출력은 그대로 두고 표준 오류만 err.txt의 끝에 추가하는 방법은 무엇입니까?",
      choices: [
        "make &> err.txt",
        "make 2>> err.txt",
        "make 2> err.txt",
        "make >> err.txt",
      ],
      answer: 1,
      explanation:
        "2>>는 표준 오류를 파일 끝에 추가합니다. 2>는 기존 내용을 지우고, >>는 표준 출력을 추가하며, &>는 두 출력을 모두 파일로 보냅니다.",
      source: "bash(1), REDIRECTION",
    },
    {
      id: "exam2-2-35",
      unit: "process",
      text: "SIGSTOP으로 멈춘 프로세스를 다시 실행하게 하는 시그널은 무엇입니까?",
      choices: ["SIGHUP", "SIGTERM", "SIGUSR1", "SIGCONT"],
      answer: 3,
      explanation:
        "kill -CONT PID로 보냅니다. SIGSTOP은 프로세스가 무시할 수 없는 정지 시그널이고, SIGTERM은 종료를 요청합니다.",
      source: "signal(7)",
    },
    {
      id: "exam2-2-36",
      unit: "process",
      text: "사용할 수 있는 시그널의 이름과 번호를 모두 출력하는 명령은 무엇입니까?",
      choices: ["kill -l", "kill -9", "jobs -l", "ps -l"],
      answer: 0,
      explanation:
        "kill -l은 시그널 목록을 보여 줍니다. kill -9는 SIGKILL을 보내고, jobs -l은 작업의 PID까지 보여 줍니다.",
      source: "bash(1), SHELL BUILTIN COMMANDS",
    },
    {
      id: "exam2-2-37",
      unit: "process",
      text: "전체 메모리와 사용 중인 메모리, 스왑 사용량을 읽기 쉬운 단위로 보여 주는 명령은 무엇입니까?",
      choices: ["df -h", "du -sh", "uptime", "free -h"],
      answer: 3,
      explanation:
        "free는 메모리와 스왑의 사용량을 보여 줍니다. df와 du는 디스크 사용량을, uptime은 가동 시간과 평균 부하를 보여 줍니다.",
      source: "free(1)",
    },
    {
      id: "exam2-2-38",
      unit: "process",
      text: "kim만 crontab을 사용할 수 있게 하려면 이름을 어느 파일에 적어야 합니까?",
      choices: [
        "/etc/crontab",
        "/etc/cron.allow",
        "/etc/cron.deny",
        "/etc/anacrontab",
      ],
      answer: 1,
      explanation:
        "/etc/cron.allow가 있으면 여기에 적힌 사용자만 crontab을 사용할 수 있습니다. cron.deny에는 사용을 막을 사용자를 적습니다.",
      source: "crontab(1)",
    },
    {
      id: "exam2-2-39",
      unit: "process",
      text: "다음 systemctl 명령의 효과로 알맞은 것은 무엇입니까?",
      code: "systemctl mask cups",
      choices: [
        "cups를 지금 중지하고 삭제한다.",
        "cups를 직접 시작하거나 다른 서비스가 시작하지 못하게 한다.",
        "cups의 로그를 화면에 표시하지 않는다.",
        "cups를 부팅할 때 가장 먼저 시작한다.",
      ],
      answer: 1,
      explanation:
        "mask는 유닛을 /dev/null로 연결해 수동으로도 시작할 수 없게 합니다. disable은 부팅할 때의 자동 시작만 막습니다. 되돌릴 때는 unmask를 사용합니다.",
      source: "systemctl(1)",
    },
    {
      id: "exam2-2-40",
      unit: "editor",
      text: "vi에서 커서 위치부터 단어 하나를 삭제하는 입력은 무엇입니까?",
      choices: ["dw", "yw", "cc", "dd"],
      answer: 0,
      explanation:
        "d는 삭제, w는 다음 단어까지의 이동을 뜻합니다. dd는 줄 전체를 삭제하고, yw는 단어를 복사하며, cc는 줄을 지우고 입력 모드로 바뀝니다.",
      source: "Vim :help change.txt",
    },
    {
      id: "exam2-2-41",
      unit: "editor",
      text: "vi를 끝내지 않고 ls 명령을 실행해 결과를 보는 방법은 무엇입니까?",
      choices: [":!ls", ":r ls", ":ls!", ":w ls"],
      answer: 0,
      explanation:
        ":! 뒤에 쓴 명령을 셸에서 실행하고 결과를 보여 줍니다. :r ls는 ls라는 이름의 파일을 불러오고, :w ls는 그 이름으로 저장합니다.",
      source: "Vim :help various.txt",
    },
    {
      id: "exam2-2-42",
      unit: "editor",
      text: "vi에서 검색할 때 대문자와 소문자를 구분하지 않게 하는 설정은 무엇입니까?",
      choices: [
        ":set autoindent",
        ":set number",
        ":set ignorecase",
        ":set noignorecase",
      ],
      answer: 2,
      explanation:
        ":set ic로 줄여 쓸 수 있습니다. noignorecase는 다시 구분하게 하고, autoindent는 새 줄에 들여쓰기를 자동으로 적용합니다.",
      source: "Vim :help options.txt",
    },
    {
      id: "exam2-2-43",
      unit: "package",
      text: "설치된 RPM 패키지 중 이름에 ssh가 들어간 것을 찾는 명령은 무엇입니까?",
      choices: [
        "rpm -V ssh",
        "rpm -qa | grep ssh",
        "rpm -ivh ssh",
        "rpm -ql ssh",
      ],
      answer: 1,
      explanation:
        "-qa는 설치된 모든 패키지를 출력하므로 grep으로 골라냅니다. -ql은 이름이 정확히 ssh인 패키지의 파일 목록을 조회합니다.",
      source: "rpm(8)",
    },
    {
      id: "exam2-2-44",
      unit: "package",
      text: "RPM 패키지의 서명을 확인하는 데 쓸 GPG 공개 키를 등록하는 명령은 무엇입니까?",
      choices: [
        "rpm --checksig RPM-GPG-KEY",
        "rpm -e RPM-GPG-KEY",
        "rpm --import RPM-GPG-KEY",
        "rpm --initdb RPM-GPG-KEY",
      ],
      answer: 2,
      explanation:
        "--import로 공개 키를 등록한 뒤 --checksig(-K)로 패키지의 서명을 확인합니다. 서명을 확인하면 패키지가 변조되지 않았는지 알 수 있습니다.",
      source: "rpmkeys(8)",
    },
    {
      id: "exam2-2-45",
      unit: "package",
      text: "데비안 계열에서 설치된 bash 패키지의 상태, 버전, 의존성을 확인하는 명령은 무엇입니까?",
      choices: ["dpkg -i bash", "dpkg -L bash", "dpkg -s bash", "dpkg -P bash"],
      answer: 2,
      explanation:
        "-s는 패키지의 상태와 자세한 정보를 보여 줍니다. -i는 설치, -P는 설정 파일까지 삭제, -L은 설치한 파일의 목록입니다.",
      source: "dpkg(1), dpkg-query(1)",
    },
    {
      id: "exam2-2-46",
      unit: "package",
      text: "Makefile에 정한 규칙에 따라 소스 코드에서 바뀐 부분만 다시 컴파일하는 도구는 무엇입니까?",
      choices: ["tar", "make", "patch", "gcc"],
      answer: 1,
      explanation:
        "make는 파일의 수정 시각을 비교해 필요한 부분만 다시 만듭니다. gcc는 소스 코드를 컴파일하고, patch는 변경 내용을 파일에 적용합니다.",
      source: "make(1)",
    },
    {
      id: "exam2-2-47",
      unit: "device",
      text: "프린터의 상태와 인쇄 요청 목록을 함께 보여 주는 System V 계열 명령은 무엇입니까?",
      choices: ["lpstat", "lprm", "lpadmin", "lpr"],
      answer: 0,
      explanation:
        "lpstat -t는 프린터, 대기열, 스케줄러의 상태를 모두 보여 줍니다. lpadmin은 프린터를 추가하거나 설정하고, lpr과 lprm은 BSD 계열 명령입니다.",
      source: "CUPS lpstat(1)",
    },
    {
      id: "exam2-2-48",
      unit: "device",
      text: "리눅스에서 스캐너를 사용할 수 있게 하는 표준 인터페이스는 무엇입니까?",
      choices: ["udev", "ALSA", "CUPS", "SANE"],
      answer: 3,
      explanation:
        "SANE은 스캐너 드라이버와 프로그램을 연결하며 scanimage와 XSane이 사용합니다. ALSA는 사운드, CUPS는 인쇄를 담당합니다.",
      source: "Wikipedia Scanner Access Now Easy",
    },
    {
      id: "exam2-2-49",
      unit: "x11",
      text: "X 윈도 시스템이 처음 개발된 곳은 어디입니까?",
      choices: ["벨 연구소", "제록스 파크", "스탠퍼드 대학교", "MIT"],
      answer: 3,
      explanation:
        "X는 1984년에 MIT의 아테나 프로젝트에서 시작했습니다. 현재는 X.Org 재단이 공개 구현을 관리합니다.",
      source: "Wikipedia X Window System",
    },
    {
      id: "exam2-2-50",
      unit: "x11",
      text: "X 윈도 시스템에 대한 설명으로 틀린 것은 무엇입니까?",
      choices: [
        "서버와 클라이언트로 역할이 나뉜다.",
        "네트워크를 통해 다른 컴퓨터의 프로그램을 표시할 수 있다.",
        "창의 모양과 배치를 X 서버가 모두 정해 윈도 매니저를 바꿀 수 없다.",
        "여러 종류의 데스크톱 환경을 사용할 수 있다.",
      ],
      answer: 2,
      explanation:
        "X는 창의 모양을 정하지 않고 윈도 매니저에 맡기므로 사용자가 원하는 윈도 매니저와 데스크톱 환경을 고를 수 있습니다.",
      source: "X(7)",
    },
    {
      id: "exam2-2-51",
      unit: "x11",
      text: "X.Org 서버의 화면, 입력 장치, 드라이버를 직접 설정할 때 사용하는 파일은 무엇입니까?",
      choices: [
        "/etc/gdm.passwd",
        "/etc/sysctl.conf",
        "/etc/default/grub",
        "/etc/X11/xorg.conf",
      ],
      answer: 3,
      explanation:
        "최근의 X 서버는 장치를 자동으로 인식하므로 이 파일이 없어도 동작합니다. 필요하면 /etc/X11/xorg.conf.d에 일부 설정만 추가할 수 있습니다.",
      source: "xorg.conf(5)",
    },
    {
      id: "exam2-2-52",
      unit: "x11",
      text: "X 서버에 접속할 때 사용하는 인증 정보(쿠키)가 저장되는 파일은 무엇입니까?",
      choices: ["~/.Xauthority", "~/.profile", "/etc/hosts", "~/.xinitrc"],
      answer: 0,
      explanation:
        "xauth list로 내용을 확인합니다. ~/.xinitrc는 startx가 실행할 프로그램을 적는 파일입니다.",
      source: "xauth(1)",
    },
    {
      id: "exam2-2-53",
      unit: "x11",
      text: "KDE Plasma의 윈도 매니저는 무엇입니까?",
      choices: ["Openbox", "Mutter", "KWin", "Xfwm"],
      answer: 2,
      explanation:
        "KWin은 KDE Plasma의 기본 윈도 매니저이며 Wayland 컴포지터 역할도 합니다. Mutter는 GNOME, Xfwm은 Xfce, Openbox는 LXDE에서 사용합니다.",
      source: "Wikipedia KWin",
    },
    {
      id: "exam2-2-54",
      unit: "x11",
      text: "그래픽 프로그램을 만드는 라이브러리끼리 묶은 것은 무엇입니까?",
      choices: ["GDM, SDDM", "GTK, Qt", "GNOME, Xfce", "Mutter, KWin"],
      answer: 1,
      explanation:
        "GTK와 Qt는 버튼과 메뉴 같은 화면 요소를 제공하는 위젯 도구 모음입니다. GDM과 SDDM은 디스플레이 매니저, GNOME과 Xfce는 데스크톱 환경입니다.",
      source: "Wikipedia GTK, Qt (software)",
    },
    {
      id: "exam2-2-55",
      unit: "x11",
      text: "GNOME 데스크톱용으로 만든 PDF 문서 뷰어는 무엇입니까?",
      choices: ["Evince", "Rhythmbox", "Thunderbird", "GIMP"],
      answer: 0,
      explanation:
        "Evince는 PDF와 PostScript 등을 지원하며, 최근의 GNOME에서는 후속 프로그램인 Papers로 바뀌었습니다. Rhythmbox는 음악 재생, Thunderbird는 메일, GIMP는 이미지 편집에 사용합니다.",
      source: "Wikipedia Evince",
    },
    {
      id: "exam2-2-56",
      unit: "x11",
      text: "모질라 재단에서 시작한 공개 소프트웨어 메일 클라이언트는 무엇입니까?",
      choices: ["Firefox", "Postfix", "Thunderbird", "Konsole"],
      answer: 2,
      explanation:
        "Thunderbird는 메일과 일정을 관리하는 프로그램입니다. Firefox는 웹 브라우저, Postfix는 메일 서버, Konsole은 KDE의 터미널 프로그램입니다.",
      source: "Wikipedia Mozilla Thunderbird",
    },
    {
      id: "exam2-2-57",
      unit: "x11",
      text: "음성을 녹음하고 편집하는 공개 소프트웨어는 무엇입니까?",
      choices: ["Dolphin", "Inkscape", "Evince", "Audacity"],
      answer: 3,
      explanation:
        "Audacity는 여러 트랙의 소리를 녹음하고 자르거나 효과를 적용할 수 있습니다. Inkscape는 벡터 그래픽, Evince는 문서, Dolphin은 파일 관리에 사용합니다.",
      source: "Wikipedia Audacity (audio editor)",
    },
    {
      id: "exam2-2-58",
      unit: "x11",
      text: "텍스트 모드로 부팅한 시스템을 재부팅하지 않고 그래픽 모드로 전환하는 명령은 무엇입니까?",
      choices: [
        "systemctl set-default graphical.target",
        "systemctl isolate graphical.target",
        "systemctl get-default",
        "systemctl isolate rescue.target",
      ],
      answer: 1,
      explanation:
        "isolate는 지금 바로 지정한 타깃으로 전환합니다. set-default는 다음 부팅부터 사용할 타깃만 바꿉니다.",
      source: "systemctl(1)",
    },
    {
      id: "exam2-2-59",
      unit: "internet",
      text: "OSI 7계층을 아래에서부터 순서대로 나열한 것은 무엇입니까?",
      choices: [
        "응용 → 표현 → 세션 → 전송 → 네트워크 → 데이터 링크 → 물리",
        "물리 → 네트워크 → 데이터 링크 → 전송 → 세션 → 표현 → 응용",
        "물리 → 데이터 링크 → 전송 → 네트워크 → 표현 → 세션 → 응용",
        "물리 → 데이터 링크 → 네트워크 → 전송 → 세션 → 표현 → 응용",
      ],
      answer: 3,
      explanation:
        "1계층이 물리, 7계층이 응용 계층입니다. 응용 계층부터 나열한 것은 위에서 아래로 가는 순서입니다.",
      source: "Wikipedia OSI model",
    },
    {
      id: "exam2-2-60",
      unit: "internet",
      text: "서브넷 마스크 255.255.255.240인 네트워크에서 호스트에 할당할 수 있는 IP 주소는 몇 개입니까?",
      choices: ["16개", "30개", "14개", "62개"],
      answer: 2,
      explanation:
        "255.255.255.240은 /28이고 호스트 부분은 4비트이므로 주소가 16개입니다. 네트워크 주소와 브로드캐스트 주소를 빼면 14개입니다.",
      source: "RFC 4632, 계산",
    },
    {
      id: "exam2-2-61",
      unit: "internet",
      text: "자기 자신을 가리키는 IPv4 루프백 주소는 무엇입니까?",
      choices: ["127.0.0.1", "0.0.0.0", "169.254.0.1", "255.255.255.255"],
      answer: 0,
      explanation:
        "127.0.0.0/8 전체가 루프백에 예약되어 있고 보통 127.0.0.1을 사용합니다. 255.255.255.255는 현재 네트워크 전체에 보내는 브로드캐스트 주소입니다.",
      source: "RFC 1122",
    },
    {
      id: "exam2-2-62",
      unit: "internet",
      text: "IPv6 주소 2001:0db8:0000:0000:0000:0000:0000:0001을 바르게 줄인 것은 무엇입니까?",
      choices: ["2001:db8:1", "2001:db8:::1", "2001::db8::1", "2001:db8::1"],
      answer: 3,
      explanation:
        "각 부분의 앞쪽 0은 생략하고, 0으로만 이루어진 연속된 부분은 ::로 한 번만 줄일 수 있습니다.",
      source: "RFC 5952",
    },
    {
      id: "exam2-2-63",
      unit: "internet",
      text: "멀티캐스트에 사용하는 IPv4 주소의 클래스는 무엇입니까?",
      choices: ["D 클래스", "A 클래스", "C 클래스", "B 클래스"],
      answer: 0,
      explanation:
        "D 클래스는 224.0.0.0부터 239.255.255.255까지이며 여러 대상에게 동시에 보내는 데 사용합니다. E 클래스는 연구용으로 예약되어 있습니다.",
      source: "Wikipedia Classful network",
    },
    {
      id: "exam2-2-64",
      unit: "internet",
      text: "모든 장비가 중앙의 스위치나 허브에 연결되어, 케이블 하나가 끊어져도 나머지 장비는 통신할 수 있는 네트워크 형태는 무엇입니까?",
      choices: [
        "성형(star)",
        "링형(ring)",
        "직렬형(daisy chain)",
        "버스형(bus)",
      ],
      answer: 0,
      explanation:
        "성형은 관리하기 쉽지만 중앙 장비가 고장 나면 전체가 통신할 수 없습니다. 버스형은 모든 장비가 하나의 케이블을 함께 사용합니다.",
      source: "Wikipedia Star network, Bus network",
    },
    {
      id: "exam2-2-65",
      unit: "internet",
      text: "포트 번호와 서비스를 바르게 연결한 것은 무엇입니까?",
      choices: ["25: POP3", "143: IMAP", "110: SMTP", "53: DHCP"],
      answer: 1,
      explanation:
        "IMAP은 143번을 사용합니다. 110번은 POP3, 25번은 SMTP, 53번은 DNS이고, DHCP 서버는 UDP 67번을 사용합니다.",
      source: "/etc/services",
    },
    {
      id: "exam2-2-66",
      unit: "internet",
      text: "FTP가 데이터 연결과 별도로 명령을 주고받을 때 사용하는 포트는 무엇입니까?",
      choices: ["22", "20", "21", "69"],
      answer: 2,
      explanation:
        "FTP는 제어 연결에 21번을 사용하고, 능동 모드에서는 서버가 20번 포트로 데이터 연결을 만듭니다. 69번은 TFTP입니다.",
      source: "/etc/services, RFC 959",
    },
    {
      id: "exam2-2-67",
      unit: "internet",
      text: "Telnet 대신 SSH를 사용해야 하는 주된 이유는 무엇입니까?",
      choices: [
        "항상 더 빠르게 접속한다.",
        "통신 내용을 암호화한다.",
        "비밀번호 없이 누구나 접속할 수 있다.",
        "UDP를 사용해 연결이 끊어지지 않는다.",
      ],
      answer: 1,
      explanation:
        "Telnet은 비밀번호까지 암호화하지 않고 보내므로 중간에서 가로챌 수 있습니다. SSH는 통신을 암호화하고 서버의 신원도 확인합니다.",
      source: "ssh(1)",
    },
    {
      id: "exam2-2-68",
      unit: "internet",
      text: "바뀐 부분만 전송해 두 디렉터리를 효율적으로 동기화하는 명령은 무엇입니까?",
      choices: ["telnet", "scp", "ftp", "rsync"],
      answer: 3,
      explanation:
        "rsync는 원본과 대상을 비교해 달라진 부분만 보냅니다. scp는 지정한 파일을 매번 전부 복사합니다.",
      source: "rsync(1)",
    },
    {
      id: "exam2-2-69",
      unit: "internet",
      text: "eth0에 IP 주소 192.168.0.50/24를 추가하는 명령은 무엇입니까?",
      choices: [
        "ip route add 192.168.0.50/24 dev eth0",
        "ip link add 192.168.0.50/24 dev eth0",
        "ip addr add 192.168.0.50/24 dev eth0",
        "ip addr show 192.168.0.50/24",
      ],
      answer: 2,
      explanation:
        "ip addr add로 추가한 주소는 재부팅하면 사라집니다. 계속 사용하려면 NetworkManager나 netplan 설정에 저장합니다. ip route add는 경로를 추가합니다.",
      source: "ip-address(8)",
    },
    {
      id: "exam2-2-70",
      unit: "internet",
      text: "Rocky Linux 9에서 NetworkManager의 연결을 명령 줄에서 설정하는 도구는 무엇입니까?",
      choices: ["netplan", "nmcli", "iptables", "ifconfig"],
      answer: 1,
      explanation:
        "nmcli connection으로 IP 주소, 게이트웨이, DNS를 설정하며 텍스트 화면 도구로는 nmtui가 있습니다. netplan은 우분투에서 사용합니다.",
      source: "nmcli(1)",
    },
    {
      id: "exam2-2-71",
      unit: "internet",
      text: "IP 주소로 도메인 이름을 찾는 역방향 조회에 사용하는 DNS 레코드는 무엇입니까?",
      choices: ["CNAME", "MX", "NS", "PTR"],
      answer: 3,
      explanation:
        "PTR 레코드는 IP 주소에 해당하는 도메인 이름을 저장합니다. NS는 도메인을 담당하는 네임 서버, MX는 메일 서버를 가리킵니다.",
      source: "RFC 1035",
    },
    {
      id: "exam2-2-72",
      unit: "internet",
      text: "네트워크 인터페이스를 지나가는 패킷을 명령 줄에서 캡처해 분석하는 도구는 무엇입니까?",
      choices: ["netstat", "nslookup", "tcpdump", "traceroute"],
      answer: 2,
      explanation:
        "tcpdump -i eth0 port 80처럼 조건을 지정할 수 있습니다. 화면에서 분석할 때는 Wireshark를 사용합니다. netstat은 연결 상태를 보여 줍니다.",
      source: "tcpdump(8)",
    },
    {
      id: "exam2-2-73",
      unit: "internet",
      text: "네트워크 장비의 상태와 통신량을 원격으로 수집하고 관리하는 프로토콜은 무엇입니까?",
      choices: ["SSH", "SNMP", "SMB", "SMTP"],
      answer: 1,
      explanation:
        "SNMP는 라우터, 스위치, 서버의 정보를 관리 시스템이 수집하는 데 사용합니다. SMTP는 메일 전송, SMB는 파일 공유에 사용합니다.",
      source: "Wikipedia Simple Network Management Protocol",
    },
    {
      id: "exam2-2-74",
      unit: "internet",
      text: "시스템의 호스트 이름을 server1로 바꾸고 재부팅 뒤에도 유지하는 명령은 무엇입니까?",
      choices: [
        "hostname server1",
        "ip link set server1 up",
        "hostnamectl set-hostname server1",
        "uname -n server1",
      ],
      answer: 2,
      explanation:
        "hostnamectl은 /etc/hostname도 함께 바꿉니다. hostname server1은 현재 실행 중인 시스템에만 적용되어 재부팅하면 원래 이름으로 돌아갑니다.",
      source: "hostnamectl(1), hostname(1)",
    },
    {
      id: "exam2-2-75",
      unit: "applied",
      text: "컨테이너 이미지를 만드는 과정을 명령으로 적어 두는 파일은 무엇입니까?",
      choices: ["crontab", "Makefile", "docker.log", "Dockerfile"],
      answer: 3,
      explanation:
        "Dockerfile에 FROM, RUN, COPY 같은 명령을 적고 docker build로 이미지를 만듭니다. Makefile은 make가 사용하는 파일입니다.",
      source: "Docker docs, Docker overview",
    },
    {
      id: "exam2-2-76",
      unit: "applied",
      text: "개발자가 서버와 운영체제를 관리하지 않고 응용 프로그램만 올려 실행하는 클라우드 서비스 모델은 무엇입니까?",
      choices: ["SaaS", "IaaS", "PaaS", "온프레미스"],
      answer: 2,
      explanation:
        "PaaS는 실행 환경을 제공하고 운영체제와 서버는 제공자가 관리합니다. IaaS는 운영체제부터 사용자가 관리하고, 온프레미스는 시설을 직접 보유하는 방식입니다.",
      source: "Wikipedia Cloud computing",
    },
    {
      id: "exam2-2-77",
      unit: "applied",
      text: "기업 내부의 클라우드와 외부 업체의 공용 클라우드를 연결해 함께 사용하는 방식은 무엇입니까?",
      choices: [
        "커뮤니티 클라우드",
        "퍼블릭 클라우드",
        "하이브리드 클라우드",
        "프라이빗 클라우드",
      ],
      answer: 2,
      explanation:
        "중요한 자료는 내부에 두고 부하가 많을 때 공용 클라우드를 사용할 수 있습니다. 퍼블릭은 여러 고객이 함께, 프라이빗은 한 조직이 단독으로 사용합니다.",
      source: "Wikipedia Cloud computing",
    },
    {
      id: "exam2-2-78",
      unit: "applied",
      text: "일반 PC나 서버 여러 대를 리눅스와 네트워크로 묶어 병렬 계산에 사용하는 클러스터를 무엇이라고 합니까?",
      choices: [
        "베오울프 클러스터",
        "고가용성 클러스터",
        "미러링 클러스터",
        "프록시 클러스터",
      ],
      answer: 0,
      explanation:
        "베오울프 클러스터는 1994년에 NASA에서 시작했으며 비싼 슈퍼컴퓨터 대신 일반 컴퓨터로 고성능 계산을 합니다. 고가용성 클러스터는 서비스 중단을 막는 것이 목적입니다.",
      source: "Wikipedia Beowulf cluster",
    },
    {
      id: "exam2-2-79",
      unit: "applied",
      text: "데몬을 따로 실행하지 않고 Docker와 비슷한 명령으로 컨테이너를 다루는 도구는 무엇입니까?",
      choices: ["OpenStack", "Podman", "Hadoop", "VirtualBox"],
      answer: 1,
      explanation:
        "Podman은 중앙 데몬 없이 컨테이너를 실행하며 일반 사용자 권한으로도 사용할 수 있습니다. RHEL 계열 배포판에서 기본으로 제공합니다.",
      source: "podman(1)",
    },
    {
      id: "exam2-2-80",
      unit: "applied",
      text: "교육과 사물인터넷 실습에 널리 쓰이는, ARM 프로세서를 사용한 소형 단일 보드 컴퓨터는 무엇입니까?",
      choices: ["메인프레임", "아두이노 우노", "베오울프", "라즈베리 파이"],
      answer: 3,
      explanation:
        "라즈베리 파이는 데비안 기반의 Raspberry Pi OS 같은 리눅스를 실행할 수 있습니다. 아두이노 우노는 마이크로컨트롤러 보드여서 일반적인 리눅스를 실행하지 못합니다.",
      source: "Wikipedia Raspberry Pi",
    },
  ],
};
