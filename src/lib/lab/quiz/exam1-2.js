/** biome-ignore-all lint/suspicious/noTemplateCurlyInString: 문제에 나오는 셸 문법 */
/** 형식과 작성 원칙은 questions.js와 같다. */
export default {
  id: "exam1-2",
  title: "1차 모의고사 2회",
  minutes: 60,
  passScore: 60,
  questions: [
    {
      id: "exam1-2-1",
      unit: "intro",
      text: "1991년에 리눅스 커널을 처음 공개한 사람은 누구입니까?",
      choices: [
        "켄 톰프슨",
        "리누스 토르발스",
        "리처드 스톨먼",
        "앤드루 타넨바움",
      ],
      answer: 1,
      explanation:
        "리누스 토르발스는 핀란드 헬싱키 대학교에 다니던 1991년에 리눅스 커널을 공개했습니다. 켄 톰프슨은 유닉스를, 앤드루 타넨바움은 교육용 운영체제인 MINIX를 만들었습니다.",
      source: "Wikipedia History of Linux",
    },
    {
      id: "exam1-2-2",
      unit: "intro",
      text: "유닉스가 처음 개발된 곳은 어디입니까?",
      choices: [
        "제록스 파크",
        "IBM 왓슨 연구소",
        "MIT 인공지능 연구소",
        "AT&T 벨 연구소",
      ],
      answer: 3,
      explanation:
        "유닉스는 1969년 무렵 AT&T 벨 연구소에서 켄 톰프슨과 데니스 리치 등이 개발했습니다. GNU 프로젝트를 시작한 리처드 스톨먼은 MIT 인공지능 연구소에서 일했습니다.",
      source: "Wikipedia History of Unix",
    },
    {
      id: "exam1-2-3",
      unit: "intro",
      text: "유닉스를 다른 컴퓨터로 옮기기 쉬워진 가장 큰 이유는 무엇입니까?",
      choices: [
        "모든 명령을 하나의 프로그램으로 합쳤다.",
        "운영체제의 대부분을 C 언어로 다시 작성했다.",
        "하드웨어마다 별도의 어셈블리어로 작성했다.",
        "그래픽 화면을 기본으로 제공했다.",
      ],
      answer: 1,
      explanation:
        "유닉스는 처음에 어셈블리어로 작성되었지만 1973년에 C 언어로 다시 작성되었습니다. 특정 하드웨어에 의존하는 부분이 줄어 이식하기 쉬워졌습니다.",
      source: "Wikipedia History of Unix",
    },
    {
      id: "exam1-2-4",
      unit: "intro",
      text: "자유 소프트웨어 재단이 말하는 자유 소프트웨어의 '자유'가 뜻하는 것은 무엇입니까?",
      choices: [
        "항상 무료로 제공해야 하는 의무",
        "저작권이 전혀 없는 상태",
        "실행, 연구, 수정, 배포할 수 있는 권리",
        "개인만 사용할 수 있는 조건",
      ],
      answer: 2,
      explanation:
        "자유는 가격이 아니라 사용자의 권리를 뜻하므로 자유 소프트웨어를 돈을 받고 팔 수도 있습니다. 저작권을 포기한 소프트웨어는 퍼블릭 도메인입니다.",
      source: "Wikipedia The Free Software Definition",
    },
    {
      id: "exam1-2-5",
      unit: "intro",
      text: "리눅스 배포판에 대한 설명으로 알맞은 것은 무엇입니까?",
      choices: [
        "리눅스 커널의 소스 코드만 압축한 파일이다.",
        "윈도우에서만 실행되는 리눅스용 프로그램이다.",
        "커널에 기본 프로그램, 패키지 관리 도구 등을 묶어 제공하는 운영체제이다.",
        "리눅스 커널의 개발 버전을 부르는 이름이다.",
      ],
      answer: 2,
      explanation:
        "배포판은 커널과 GNU 도구, 라이브러리, 패키지 관리 도구 등을 함께 묶어 설치하기 쉽게 만든 것입니다. 배포판마다 커널 버전과 패키지 관리 방식이 다릅니다.",
      source: "Wikipedia Linux distribution",
    },
    {
      id: "exam1-2-6",
      unit: "intro",
      text: "여러 사용자가 동시에 접속해 각자 여러 프로그램을 실행할 수 있는 리눅스의 특징은 무엇입니까?",
      choices: [
        "실시간 일괄 처리",
        "다중 사용자, 단일 작업",
        "단일 사용자, 다중 작업",
        "다중 사용자, 다중 작업",
      ],
      answer: 3,
      explanation:
        "리눅스는 다중 사용자(multi-user), 다중 작업(multitasking) 운영체제입니다. 사용자마다 권한이 분리되고 커널이 CPU 시간을 나누어 여러 프로세스를 실행합니다.",
      source: "Wikipedia Multi-user software",
    },
    {
      id: "exam1-2-7",
      unit: "intro",
      text: "openSUSE에서 패키지를 설치하고 관리할 때 사용하는 명령 줄 도구는 무엇입니까?",
      choices: ["zypper", "apt", "dnf", "pacman"],
      answer: 0,
      explanation:
        "zypper는 SUSE 계열의 패키지 관리 도구이며 RPM 패키지를 사용합니다. apt는 데비안 계열, dnf는 레드햇 계열, pacman은 Arch Linux에서 사용합니다.",
      source: "Wikipedia ZYpp",
    },
    {
      id: "exam1-2-8",
      unit: "intro",
      text: "키보드, 디스크 같은 장치도 /dev 아래의 파일로 다루는 유닉스의 특징을 나타낸 말은 무엇입니까?",
      choices: [
        "파일에는 확장자가 필요하다.",
        "한 번에 하나의 작업만 한다.",
        "모든 것은 파일이다.",
        "사용자는 커널을 직접 수정한다.",
      ],
      answer: 2,
      explanation:
        "유닉스는 장치도 파일처럼 열고 읽고 쓸 수 있게 해서 같은 명령과 시스템 호출로 다룹니다. 리눅스에서 파일 확장자는 필수가 아닙니다.",
      source: "Wikipedia Everything is a file",
    },
    {
      id: "exam1-2-9",
      unit: "install",
      text: "스왑 영역의 역할은 무엇입니까?",
      choices: [
        "부트로더와 커널 파일을 저장한다.",
        "메모리가 부족할 때 사용하지 않는 메모리 내용을 디스크에 옮겨 둔다.",
        "디스크의 배드 블록을 자동으로 복구한다.",
        "삭제한 파일을 30일 동안 보관한다.",
      ],
      answer: 1,
      explanation:
        "스왑은 디스크를 이용해 메모리를 보충하는 공간입니다. 디스크는 메모리보다 느리므로 스왑을 많이 사용하면 시스템이 느려집니다.",
      source: "mkswap(8), swapon(8)",
    },
    {
      id: "exam1-2-10",
      unit: "install",
      text: "저널링 파일 시스템의 장점은 무엇입니까?",
      choices: [
        "갑자기 전원이 꺼진 뒤에도 기록을 이용해 빠르게 일관성을 복구한다.",
        "파일을 삭제해도 항상 되살릴 수 있다.",
        "디스크가 고장 나도 자료를 잃지 않는다.",
        "파일을 자동으로 압축해 저장 용량을 두 배로 늘린다.",
      ],
      answer: 0,
      explanation:
        "저널링은 변경 사항을 저널에 먼저 기록해 두고 비정상 종료 뒤에 그 기록으로 복구하는 방식입니다. ext3, ext4, XFS가 사용하며, 백업이나 RAID를 대신하지는 않습니다.",
      source: "ext4(5)",
    },
    {
      id: "exam1-2-11",
      unit: "install",
      text: "중복 저장 없이 여러 디스크에 데이터를 나누어 기록해 속도와 용량을 높이지만, 디스크 1개만 고장 나도 전체 데이터를 잃는 RAID 레벨은 무엇입니까?",
      choices: ["RAID 5", "RAID 1", "RAID 6", "RAID 0"],
      answer: 3,
      explanation:
        "RAID 0은 스트라이핑만 하고 중복 정보를 저장하지 않습니다. RAID 1은 미러링, RAID 5와 6은 패리티로 디스크 고장에 대비합니다.",
      source: "md(4)",
    },
    {
      id: "exam1-2-12",
      unit: "install",
      text: "RAID 5를 구성하는 데 필요한 디스크는 최소 몇 개입니까?",
      choices: ["2개", "3개", "1개", "5개"],
      answer: 1,
      explanation:
        "RAID 5는 데이터와 패리티를 디스크에 나누어 저장하므로 최소 3개가 필요합니다. 패리티를 2개 저장하는 RAID 6은 최소 4개가 필요합니다.",
      source: "Wikipedia Standard RAID levels",
    },
    {
      id: "exam1-2-13",
      unit: "install",
      text: "fdisk로 MBR 방식의 디스크를 나눌 때 리눅스 LVM에 해당하는 파티션 유형 코드는 무엇입니까?",
      choices: ["83", "8e", "fd", "82"],
      answer: 1,
      explanation:
        "8e는 Linux LVM, 82는 리눅스 스왑, 83은 일반적인 리눅스 파일 시스템, fd는 소프트웨어 RAID 자동 인식용입니다.",
      source: "fdisk 파티션 유형 목록",
    },
    {
      id: "exam1-2-14",
      unit: "install",
      text: "볼륨 그룹 vg0에 10GB 크기의 논리 볼륨 data를 만드는 명령은 무엇입니까?",
      choices: [
        "lvcreate -L 10G -n data vg0",
        "pvcreate -L 10G -n data vg0",
        "vgcreate -L 10G data vg0",
        "lvcreate -n vg0 -L data 10G",
      ],
      answer: 0,
      explanation:
        "lvcreate에서 -L은 크기, -n은 논리 볼륨의 이름이고 마지막에 볼륨 그룹을 씁니다. 만든 볼륨은 /dev/vg0/data로 사용합니다.",
      source: "lvcreate(8)",
    },
    {
      id: "exam1-2-15",
      unit: "install",
      text: "현재 설정된 기본 부팅 타깃을 확인하는 명령은 무엇입니까?",
      choices: [
        "runlevel --default",
        "systemctl get-default",
        "systemctl isolate default",
        "systemctl list-jobs",
      ],
      answer: 1,
      explanation:
        "get-default는 multi-user.target처럼 부팅할 때 사용할 타깃을 출력합니다. 값을 바꿀 때는 set-default를 사용합니다.",
      source: "systemctl(1)",
    },
    {
      id: "exam1-2-16",
      unit: "install",
      text: "우분투에서 /etc/default/grub을 수정한 뒤 변경 내용을 적용하는 명령은 무엇입니까?",
      choices: [
        "grub-reboot",
        "update-alternatives",
        "update-initramfs",
        "update-grub",
      ],
      answer: 3,
      explanation:
        "update-grub은 grub-mkconfig를 실행해 /boot/grub/grub.cfg를 다시 만듭니다. update-initramfs는 초기 램디스크를 다시 만드는 명령입니다.",
      source: "update-grub(8)",
    },
    {
      id: "exam1-2-17",
      unit: "command",
      text: "파일의 내용은 바꾸지 않고 수정 시각만 현재 시각으로 바꾸는 명령은 무엇입니까?",
      choices: ["touch", "cat", "stat", "date"],
      answer: 0,
      explanation:
        "touch는 파일이 있으면 접근 시각과 수정 시각을 바꾸고, 없으면 빈 파일을 만듭니다. stat은 시각을 확인만 하고, date는 시스템의 날짜를 출력합니다.",
      source: "touch(1)",
    },
    {
      id: "exam1-2-18",
      unit: "command",
      text: "mv로 파일을 옮길 때 같은 이름의 파일이 있으면 덮어쓰기 전에 확인하게 하는 옵션은 무엇입니까?",
      choices: ["-f", "-u", "-i", "-v"],
      answer: 2,
      explanation:
        "-i는 덮어쓰기 전에 확인합니다. -f는 묻지 않고 덮어쓰고, -v는 옮긴 파일을 출력하며, -u는 원본이 더 새로울 때만 옮깁니다.",
      source: "mv(1)",
    },
    {
      id: "exam1-2-19",
      unit: "command",
      text: "크기가 100MB보다 큰 일반 파일을 /var에서 찾는 명령은 무엇입니까?",
      choices: [
        "find /var -type f -size +100M",
        "find /var -type f -size -100M",
        "find /var -type f -name +100M",
        "find /var -type d -size +100M",
      ],
      answer: 0,
      explanation:
        "-size 뒤의 +는 지정한 크기보다 큰 것, -는 작은 것을 뜻합니다. -type f는 일반 파일이고 -type d는 디렉터리입니다.",
      source: "find(1)",
    },
    {
      id: "exam1-2-20",
      unit: "command",
      text: "man 명령으로 /etc/passwd 파일의 형식을 설명한 문서를 보는 방법은 무엇입니까?",
      choices: [
        "man 5 passwd",
        "man 8 passwd",
        "man -k passwd",
        "man 1 passwd",
      ],
      answer: 0,
      explanation:
        "5번 섹션은 설정 파일의 형식을 설명합니다. 1번은 일반 명령, 8번은 관리자용 명령이며, -k는 키워드로 문서를 검색합니다.",
      source: "man(1)",
    },
    {
      id: "exam1-2-21",
      unit: "command",
      text: "정렬된 파일에서 같은 줄이 몇 번씩 나왔는지 함께 출력하는 명령은 무엇입니까?",
      choices: ["uniq -d", "uniq -c", "wc -c", "uniq -u"],
      answer: 1,
      explanation:
        "-c는 줄 앞에 반복된 횟수를 붙입니다. -d는 중복된 줄만, -u는 한 번만 나온 줄만 출력하고, wc -c는 바이트 수를 셉니다.",
      source: "uniq(1)",
    },
    {
      id: "exam1-2-22",
      unit: "command",
      text: "다음 명령의 출력은 무엇입니까?",
      code: "printf 'a1\\nb2\\nab\\n' | grep -c a",
      choices: ["a1", "3", "2", "1"],
      answer: 2,
      explanation:
        "-c는 일치한 줄의 내용 대신 줄의 개수를 출력합니다. a가 들어간 줄은 a1과 ab로 2개입니다.",
      source: "grep(1)",
    },
    {
      id: "exam1-2-23",
      unit: "command",
      text: "사용자 kim에게 다른 보조 그룹은 그대로 두고 docker 그룹만 추가하는 명령은 무엇입니까?",
      choices: [
        "usermod -aG docker kim",
        "groupmod -n docker kim",
        "usermod -g docker kim",
        "usermod -G docker kim",
      ],
      answer: 0,
      explanation:
        "-a를 -G와 함께 쓰면 기존 보조 그룹에 더합니다. -G만 쓰면 지정하지 않은 보조 그룹에서 빠지고, -g는 기본 그룹을 바꿉니다.",
      source: "usermod(8)",
    },
    {
      id: "exam1-2-24",
      unit: "command",
      text: "사용자 kim이 다음에 로그인할 때 비밀번호를 반드시 바꾸게 하는 명령은 무엇입니까?",
      choices: [
        "chage -E 0 kim",
        "passwd -S kim",
        "chage -l kim",
        "chage -d 0 kim",
      ],
      answer: 3,
      explanation:
        "-d는 비밀번호를 마지막으로 바꾼 날짜를 정하며 0으로 지정하면 다음 로그인 때 변경해야 합니다. -E 0은 계정을 만료시키고, -l은 설정을 보여 줍니다.",
      source: "chage(1)",
    },
    {
      id: "exam1-2-25",
      unit: "command",
      text: "/etc/group의 다음 줄에서 kim,lee가 뜻하는 것은 무엇입니까?",
      code: "dev:x:2000:kim,lee",
      choices: [
        "dev를 기본 그룹으로 사용하는 모든 사용자",
        "dev 그룹에서 제외한 사용자",
        "dev 그룹의 관리자",
        "dev를 보조 그룹으로 사용하는 사용자",
      ],
      answer: 3,
      explanation:
        "/etc/group의 네 번째 필드는 보조 그룹으로 속한 사용자의 목록입니다. dev를 기본 그룹으로 사용하는 사용자는 /etc/passwd의 네 번째 필드에서 확인합니다.",
      source: "group(5)",
    },
    {
      id: "exam1-2-26",
      unit: "command",
      text: "/etc/sudoers 파일을 문법을 검사하면서 안전하게 편집하는 명령은 무엇입니까?",
      choices: ["sudoedit -l", "visudo", "sudo -l", "vipw"],
      answer: 1,
      explanation:
        "visudo는 여러 사람이 동시에 편집하지 못하게 잠그고 저장할 때 문법을 검사합니다. vipw는 /etc/passwd를 편집하고, sudo -l은 허용된 명령을 보여 줍니다.",
      source: "visudo(8)",
    },
    {
      id: "exam1-2-27",
      unit: "command",
      text: "xz로 압축된 backup.tar.xz를 푸는 tar 옵션은 무엇입니까?",
      choices: ["-xJf", "-xjf", "-cJf", "-xzf"],
      answer: 0,
      explanation:
        "-J는 xz, -z는 gzip, -j는 bzip2 압축을 뜻합니다. -x는 풀기, -c는 만들기, -f는 파일 이름을 지정하는 옵션입니다.",
      source: "tar(1)",
    },
    {
      id: "exam1-2-28",
      unit: "command",
      text: "파일을 한 화면씩 보면서 위아래로 자유롭게 이동하고 검색도 할 수 있는 명령은 무엇입니까?",
      choices: ["tac", "less", "cat", "echo"],
      answer: 1,
      explanation:
        "less는 화살표와 Page Up, Page Down으로 이동하고 /로 검색하며 q로 끝냅니다. cat은 전체를 한 번에 출력하고, tac은 줄의 순서를 뒤집어 출력합니다.",
      source: "less(1)",
    },
    {
      id: "exam1-2-29",
      unit: "admin",
      text: "권한을 rwxr-x---로 지정하는 명령은 무엇입니까?",
      choices: [
        "chmod 740 app",
        "chmod 755 app",
        "chmod u+rwx,o+rx app",
        "chmod u=rwx,g=rx,o= app",
      ],
      answer: 3,
      explanation:
        "rwx는 7, r-x는 5, ---는 0이므로 chmod 750 app과 같습니다. 기호로 쓸 때 o=처럼 뒤를 비우면 권한을 모두 없앱니다.",
      source: "chmod(1)",
    },
    {
      id: "exam1-2-30",
      unit: "admin",
      text: "읽기 전용으로 마운트된 루트 파일 시스템을 마운트를 해제하지 않고 쓸 수 있게 바꾸는 명령은 무엇입니까?",
      choices: [
        "mount -a -o ro /",
        "umount -r /",
        "mount --bind / /mnt",
        "mount -o remount,rw /",
      ],
      answer: 3,
      explanation:
        "remount는 이미 마운트된 파일 시스템의 옵션을 바꿉니다. 복구 모드에서 루트 파일 시스템을 수정할 때 자주 사용합니다.",
      source: "mount(8)",
    },
    {
      id: "exam1-2-31",
      unit: "admin",
      text: "마운트된 파일 시스템의 종류(ext4, xfs 등)를 용량과 함께 보여 주는 명령은 무엇입니까?",
      choices: ["free -h", "du -T", "df -T", "df -i"],
      answer: 2,
      explanation:
        "-T는 파일 시스템의 종류를 추가로 표시합니다. -i는 inode 사용량을 표시하고, du는 파일이나 디렉터리의 용량, free는 메모리 사용량을 보여 줍니다.",
      source: "df(1)",
    },
    {
      id: "exam1-2-32",
      unit: "admin",
      text: "파일 시스템 전체의 사용자별 디스크 할당량 사용 현황을 보고서로 출력하는 명령은 무엇입니까?",
      choices: ["setquota", "edquota", "quotaon", "repquota"],
      answer: 3,
      explanation:
        "repquota는 사용량과 제한값을 사용자별로 정리해 출력합니다. edquota와 setquota는 제한값을 바꾸고, quotaon은 할당량 기능을 켭니다.",
      source: "repquota(8)",
    },
    {
      id: "exam1-2-33",
      unit: "admin",
      text: "LVM 논리 볼륨을 늘린 뒤 그 위의 ext4 파일 시스템도 늘리는 명령은 무엇입니까?",
      choices: ["resize2fs", "e2label", "mkfs.ext4", "xfs_growfs"],
      answer: 0,
      explanation:
        "resize2fs는 ext2, ext3, ext4의 크기를 바꿉니다. XFS는 xfs_growfs를 사용하고, mkfs.ext4는 파일 시스템을 새로 만들어 자료를 지웁니다.",
      source: "resize2fs(8)",
    },
    {
      id: "exam1-2-34",
      unit: "admin",
      text: "ISO 파일을 디스크에 굽지 않고 /mnt에 마운트하는 명령은 무엇입니까?",
      choices: [
        "mkisofs image.iso /mnt",
        "mount -t swap image.iso /mnt",
        "umount image.iso /mnt",
        "mount -o loop image.iso /mnt",
      ],
      answer: 3,
      explanation:
        "loop 옵션은 일반 파일을 블록 장치처럼 사용하게 합니다. mkisofs는 ISO 파일을 만드는 명령입니다.",
      source: "mount(8)",
    },
    {
      id: "exam1-2-35",
      unit: "shell",
      text: "현재 시스템에서 로그인 셸로 사용할 수 있는 셸의 목록이 있는 파일은 무엇입니까?",
      choices: ["/etc/shells", "/etc/bashrc", "/etc/profile", "/etc/passwd"],
      answer: 0,
      explanation:
        "chsh는 이 파일에 있는 셸로만 바꿀 수 있습니다. /etc/passwd에는 사용자마다 지정된 로그인 셸이 있습니다.",
      source: "shells(5)",
    },
    {
      id: "exam1-2-36",
      unit: "shell",
      text: "수정한 ~/.bashrc를 다시 로그인하지 않고 현재 셸에 적용하는 명령은 무엇입니까?",
      choices: [
        "export ~/.bashrc",
        "cat ~/.bashrc",
        "source ~/.bashrc",
        "bash -n ~/.bashrc",
      ],
      answer: 2,
      explanation:
        "source나 마침표(.)는 파일의 명령을 현재 셸에서 실행합니다. bash -n은 문법만 검사하고 명령을 실행하지 않습니다.",
      source: "bash(1), SHELL BUILTIN COMMANDS",
    },
    {
      id: "exam1-2-37",
      unit: "shell",
      text: "find의 오류 메시지만 화면에 표시하지 않게 하는 방법은 무엇입니까?",
      choices: [
        "find / -name core > /dev/null",
        "find / -name core < /dev/null",
        "find / -name core 2> /dev/null",
        "find / -name core 1> error.txt",
      ],
      answer: 2,
      explanation:
        "2는 표준 오류의 번호이고 /dev/null로 보낸 내용은 버려집니다. >와 1>은 표준 출력을 보내므로 검색 결과가 화면에 나오지 않습니다.",
      source: "bash(1), REDIRECTION",
    },
    {
      id: "exam1-2-38",
      unit: "shell",
      text: "bash의 기본 프롬프트 모양을 정하는 변수는 무엇입니까?",
      choices: ["TERM", "PS2", "PATH", "PS1"],
      answer: 3,
      explanation:
        "PS1에는 사용자 이름(\\u), 호스트 이름(\\h), 현재 디렉터리(\\w) 등을 넣을 수 있습니다. PS2는 명령이 아직 끝나지 않았을 때 표시하는 프롬프트입니다.",
      source: "bash(1), PROMPTING",
    },
    {
      id: "exam1-2-39",
      unit: "shell",
      text: "다음 명령의 출력은 무엇입니까? (COLOR는 설정하지 않은 변수입니다.)",
      code: "echo ${COLOR:-blue}",
      choices: ["COLOR:-blue", "빈 줄", "blue", "COLOR"],
      answer: 2,
      explanation:
        "${변수:-값}은 변수가 없거나 비어 있으면 지정한 값을 대신 사용합니다. 이때 변수 자체의 값은 바뀌지 않습니다.",
      source: "bash(1), Parameter Expansion",
    },
    {
      id: "exam1-2-40",
      unit: "process",
      text: "백그라운드에서 실행 중인 2번 작업을 포그라운드로 가져오는 명령은 무엇입니까?",
      choices: ["jobs %2", "fg %2", "kill %2", "bg %2"],
      answer: 1,
      explanation:
        "%2는 작업 번호 2를 뜻합니다. bg는 멈춘 작업을 백그라운드에서 계속 실행하고, jobs는 목록을 보여 주며, kill은 시그널을 보냅니다.",
      source: "bash(1), JOB CONTROL",
    },
    {
      id: "exam1-2-41",
      unit: "process",
      text: "uptime의 load average에 표시되는 숫자 3개는 무엇을 뜻합니까?",
      choices: [
        "CPU, 메모리, 디스크의 사용률",
        "사용자 수, 프로세스 수, 스레드 수",
        "최근 1분, 5분, 15분의 평균 부하",
        "최근 1시간, 5시간, 15시간의 평균 부하",
      ],
      answer: 2,
      explanation:
        "평균 부하는 실행 중이거나 실행을 기다리는 프로세스의 평균 개수입니다. CPU 코어 수보다 계속 크면 처리할 작업이 밀려 있다는 뜻입니다.",
      source: "uptime(1)",
    },
    {
      id: "exam1-2-42",
      unit: "process",
      text: "crontab에 등록한 다음 작업은 언제 실행됩니까?",
      code: "0 9-18 * * 1-5 /root/check.sh",
      choices: [
        "월요일부터 금요일까지 9분부터 18분까지 매분",
        "매월 1일부터 5일까지 오전 9시부터 오후 6시까지 매시 정각",
        "매일 오전 9시와 오후 6시",
        "월요일부터 금요일까지 오전 9시부터 오후 6시까지 매시 정각",
      ],
      answer: 3,
      explanation:
        "필드는 분, 시, 일, 월, 요일 순서입니다. 9-18은 시의 범위, 1-5는 월요일부터 금요일까지를 뜻합니다.",
      source: "crontab(5)",
    },
    {
      id: "exam1-2-43",
      unit: "process",
      text: "80번 포트를 사용하는 프로세스를 확인하는 명령은 무엇입니까?",
      choices: ["lsof -i :80", "kill -l 80", "lsof -u 80", "ps -p 80"],
      answer: 0,
      explanation:
        "lsof -i는 네트워크 연결을 사용하는 프로세스를 보여 줍니다. lsof -u는 사용자, ps -p는 PID로 찾는 옵션이고, kill -l은 시그널의 이름을 출력합니다.",
      source: "lsof(8)",
    },
    {
      id: "exam1-2-44",
      unit: "editor",
      text: "vi에서 저장하고 종료하는 입력이 아닌 것은 무엇입니까?",
      choices: [":e!", ":wq", ":x", "ZZ"],
      answer: 0,
      explanation:
        ":e!는 수정한 내용을 버리고 파일을 다시 불러옵니다. :wq, :x와 명령 모드의 ZZ는 저장한 뒤 종료합니다.",
      source: "Vim :help editing.txt",
    },
    {
      id: "exam1-2-45",
      unit: "editor",
      text: "vi에서 현재 줄에서만 처음 나오는 cat을 dog로 바꾸는 명령은 무엇입니까?",
      choices: [":%s/cat/dog/g", ":s/cat/dog/", ":g/cat/d", ":%s/cat/dog/"],
      answer: 1,
      explanation:
        "범위를 쓰지 않으면 현재 줄에만 적용하고, 끝에 g가 없으면 처음 하나만 바꿉니다. %는 문서 전체를 뜻하고, :g/cat/d는 cat이 있는 줄을 삭제합니다.",
      source: "Vim :help change.txt",
    },
    {
      id: "exam1-2-46",
      unit: "editor",
      text: "vi를 실행할 때마다 줄 번호가 표시되도록 설정을 적어 두는 사용자 설정 파일은 무엇입니까?",
      choices: ["~/.viminfo", "~/.bashrc", "~/.vimrc", "/etc/profile"],
      answer: 2,
      explanation:
        "~/.vimrc에 set number를 적으면 Vim을 시작할 때마다 적용됩니다. ~/.viminfo에는 명령과 검색 기록이 저장됩니다.",
      source: "Vim :help starting.txt",
    },
    {
      id: "exam1-2-47",
      unit: "package",
      text: "내려받은 app.deb 파일을 설치하는 명령은 무엇입니까?",
      choices: [
        "dpkg -l app.deb",
        "dpkg -i app.deb",
        "rpm -ivh app.deb",
        "dpkg -r app.deb",
      ],
      answer: 1,
      explanation:
        "dpkg -i는 패키지 파일을 설치합니다. -l은 설치된 패키지의 목록, -r은 삭제이고, rpm은 .rpm 파일에 사용합니다.",
      source: "dpkg(1)",
    },
    {
      id: "exam1-2-48",
      unit: "package",
      text: "dnf로 설치한 httpd 패키지를 삭제하는 명령은 무엇입니까?",
      choices: [
        "dnf disable httpd",
        "dnf remove httpd",
        "dnf downgrade httpd",
        "dnf clean httpd",
      ],
      answer: 1,
      explanation:
        "remove는 패키지를 삭제하고 그 패키지가 필요한 다른 패키지도 함께 삭제합니다. clean은 캐시를 지우고, downgrade는 이전 버전으로 되돌립니다.",
      source: "dnf(8)",
    },
    {
      id: "exam1-2-49",
      unit: "device",
      text: "인쇄 대기열에 있는 작업을 취소하는 명령은 무엇입니까?",
      choices: ["lprm", "lpq", "lpr", "lpstat"],
      answer: 0,
      explanation:
        "lprm 뒤에 작업 번호를 쓰면 그 작업을 취소합니다. lpq와 lpstat은 상태를 확인하고, lpr은 인쇄를 요청합니다.",
      source: "CUPS lprm(1)",
    },
    {
      id: "exam1-2-50",
      unit: "device",
      text: "부팅 과정과 장치 인식 결과 등 커널이 남긴 메시지를 확인하는 명령은 무엇입니까?",
      choices: ["free", "last", "dmesg", "lsmod"],
      answer: 2,
      explanation:
        "dmesg는 커널 링 버퍼의 메시지를 출력하므로 새 장치를 연결했을 때 인식되었는지 확인할 수 있습니다. lsmod는 적재된 모듈의 목록을 보여 줍니다.",
      source: "dmesg(1)",
    },
  ],
};
