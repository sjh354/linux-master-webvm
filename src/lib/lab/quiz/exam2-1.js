/** 형식과 작성 원칙은 questions.js와 같다. */
export default {
  id: "exam2-1",
  title: "2차 모의고사 1회",
  minutes: 100,
  passScore: 60,
  questions: [
    {
      id: "exam2-1-1",
      unit: "intro",
      text: "리누스 토르발스가 리눅스를 만들 때 참고한 교육용 유닉스 계열 운영체제는 무엇입니까?",
      choices: ["MS-DOS", "MINIX", "BeOS", "OS/2"],
      answer: 1,
      explanation:
        "MINIX는 앤드루 타넨바움이 운영체제를 가르치려고 만들었습니다. 토르발스는 MINIX를 사용하면서 리눅스 커널을 개발했습니다.",
      source: "Wikipedia MINIX",
    },
    {
      id: "exam2-1-2",
      unit: "intro",
      text: "Apache License 2.0의 특징으로 알맞은 것은 무엇입니까?",
      choices: [
        "저작권 표시를 지워야 한다.",
        "기여자의 특허 사용 허락을 명시한다.",
        "수정한 소스 코드를 반드시 공개해야 한다.",
        "상업적으로 사용할 수 없다.",
      ],
      answer: 1,
      explanation:
        "Apache License 2.0은 허용적 라이선스이므로 수정한 소스 코드를 공개할 의무가 없고 상업적으로도 사용할 수 있습니다. 배포할 때는 라이선스와 저작권 고지를 유지해야 합니다.",
      source: "Wikipedia Apache License",
    },
    {
      id: "exam2-1-3",
      unit: "intro",
      text: "1993년에 처음 나와 지금까지 유지되는 배포판 중 가장 오래된 것으로 알려진 것은 무엇입니까?",
      choices: ["openSUSE", "Fedora", "Ubuntu", "Slackware"],
      answer: 3,
      explanation:
        "Slackware는 패트릭 볼커딩이 1993년에 발표했습니다. Fedora는 2003년, Ubuntu는 2004년, openSUSE는 그 뒤에 나왔습니다.",
      source: "Wikipedia Slackware",
    },
    {
      id: "exam2-1-4",
      unit: "intro",
      text: "레드햇 엔터프라이즈 리눅스와 호환되도록 만들어 무료로 배포하는 배포판은 무엇입니까?",
      choices: ["Rocky Linux", "Gentoo", "Debian", "Arch Linux"],
      answer: 0,
      explanation:
        "Rocky Linux는 CentOS의 개발 방향이 바뀐 뒤 이를 대신하기 위해 만들었습니다. AlmaLinux도 같은 목적의 배포판입니다.",
      source: "Wikipedia Rocky Linux",
    },
    {
      id: "exam2-1-5",
      unit: "intro",
      text: "리누스 토르발스가 리눅스 커널의 소스 코드를 관리하려고 개발한 분산 버전 관리 시스템은 무엇입니까?",
      choices: ["CVS", "Git", "Subversion", "Ansible"],
      answer: 1,
      explanation:
        "Git은 2005년에 커널 개발을 위해 만들었습니다. Subversion과 CVS는 중앙 서버에 저장소를 두는 버전 관리 시스템입니다.",
      source: "Wikipedia Git",
    },
    {
      id: "exam2-1-6",
      unit: "intro",
      text: "리눅스 배포판의 디렉터리 구조와 용도를 정한 표준은 무엇입니까?",
      choices: ["GPL", "ELF", "POSIX", "FHS"],
      answer: 3,
      explanation:
        "FHS(Filesystem Hierarchy Standard)는 /etc, /usr, /var 같은 디렉터리의 용도를 정합니다. ELF는 실행 파일의 형식이고, POSIX는 운영체제 인터페이스의 표준입니다.",
      source: "hier(7), Wikipedia Filesystem Hierarchy Standard",
    },
    {
      id: "exam2-1-7",
      unit: "install",
      text: "부팅할 때 커널 매개변수로 systemd.unit=rescue.target을 추가하면 어떻게 됩니까?",
      choices: [
        "그래픽 로그인 화면으로 부팅한다.",
        "커널을 이전 버전으로 되돌린다.",
        "관리자가 문제를 해결할 수 있는 최소한의 상태로 부팅한다.",
        "운영체제를 다시 설치한다.",
      ],
      answer: 2,
      explanation:
        "rescue.target은 예전의 단일 사용자 모드에 해당합니다. 기본 파일 시스템을 마운트하고 root 셸을 제공하므로 설정 오류를 고칠 때 사용합니다.",
      source: "systemd.special(7)",
    },
    {
      id: "exam2-1-8",
      unit: "install",
      text: "MBR 방식의 디스크에서 부트로더의 첫 단계와 파티션 테이블이 있는 위치는 어디입니까?",
      choices: [
        "디스크의 마지막 섹터",
        "/boot 디렉터리의 첫 번째 파일",
        "스왑 파티션의 첫 번째 섹터",
        "디스크의 첫 번째 섹터",
      ],
      answer: 3,
      explanation:
        "MBR은 디스크의 첫 섹터 512바이트이며 부트 코드와 파티션 항목 4개가 들어 있습니다. GPT는 보조 정보를 디스크 끝에도 저장합니다.",
      source: "Wikipedia Master boot record",
    },
    {
      id: "exam2-1-9",
      unit: "install",
      text: "이미 있는 볼륨 그룹 vg0에 새 물리 볼륨 /dev/sdc1을 추가하는 명령은 무엇입니까?",
      choices: [
        "vgcreate vg0 /dev/sdc1",
        "lvextend vg0 /dev/sdc1",
        "vgextend vg0 /dev/sdc1",
        "vgreduce vg0 /dev/sdc1",
      ],
      answer: 2,
      explanation:
        "vgextend는 볼륨 그룹에 물리 볼륨을 더해 용량을 늘립니다. vgreduce는 반대로 물리 볼륨을 빼고, lvextend는 논리 볼륨의 크기를 늘립니다.",
      source: "vgextend(8)",
    },
    {
      id: "exam2-1-10",
      unit: "install",
      text: "리눅스에서 소프트웨어 RAID를 만들고 관리하는 명령은 무엇입니까?",
      choices: ["fsck", "lvcreate", "parted", "mdadm"],
      answer: 3,
      explanation:
        "mdadm --create로 여러 디스크를 /dev/md0 같은 장치 하나로 묶습니다. 현재 상태는 /proc/mdstat에서 확인할 수 있습니다.",
      source: "mdadm(8)",
    },
    {
      id: "exam2-1-11",
      unit: "install",
      text: "RAID 6에 대한 설명으로 알맞은 것은 무엇입니까?",
      choices: [
        "디스크 2개로만 구성할 수 있다.",
        "전체 용량을 모두 자료 저장에 사용할 수 있다.",
        "중복 저장을 하지 않아 속도가 가장 빠르다.",
        "패리티를 2개 저장해 디스크 2개가 동시에 고장 나도 자료를 유지한다.",
      ],
      answer: 3,
      explanation:
        "RAID 6은 디스크 2개 분량을 패리티에 사용하며 최소 4개의 디스크가 필요합니다. 중복 저장을 하지 않는 것은 RAID 0입니다.",
      source: "Wikipedia Standard RAID levels",
    },
    {
      id: "exam2-1-12",
      unit: "install",
      text: "파티션 테이블을 수정한 뒤 재부팅하지 않고 커널에 변경 내용을 알리는 명령은 무엇입니까?",
      choices: ["partprobe", "blkid", "mkswap", "findmnt"],
      answer: 0,
      explanation:
        "partprobe는 커널이 파티션 테이블을 다시 읽게 합니다. blkid는 파일 시스템 정보를, findmnt는 마운트 상태를 보여 줍니다.",
      source: "partprobe(8)",
    },
    {
      id: "exam2-1-13",
      unit: "install",
      text: "UEFI의 보안 부팅(Secure Boot)이 하는 일은 무엇입니까?",
      choices: [
        "부팅할 때마다 디스크 전체를 암호화한다.",
        "서명된 부트로더와 커널만 실행하도록 확인한다.",
        "바이러스에 감염된 파일을 찾아 삭제한다.",
        "사용자의 로그인 비밀번호를 검사한다.",
      ],
      answer: 1,
      explanation:
        "펌웨어가 부트로더의 디지털 서명을 확인해 신뢰할 수 없는 프로그램이 부팅 과정에서 실행되는 것을 막습니다. 디스크 암호화와는 별개의 기능입니다.",
      source: "Wikipedia UEFI",
    },
    {
      id: "exam2-1-14",
      unit: "command",
      text: "중간 디렉터리가 없을 때 a, a/b, a/b/c를 한 번에 만드는 명령은 무엇입니까?",
      choices: [
        "touch a/b/c",
        "mkdir -p a/b/c",
        "mkdir a/b/c",
        "mkdir -m a/b/c",
      ],
      answer: 1,
      explanation:
        "-p는 필요한 상위 디렉터리를 함께 만들고, 이미 있어도 오류를 내지 않습니다. 옵션이 없으면 상위 디렉터리가 없다는 오류가 납니다.",
      source: "mkdir(1)",
    },
    {
      id: "exam2-1-15",
      unit: "command",
      text: "파일의 inode 번호, 권한, 접근과 수정 시각을 한꺼번에 자세히 보여 주는 명령은 무엇입니까?",
      choices: ["wc", "file", "stat", "du"],
      answer: 2,
      explanation:
        "stat은 inode에 저장된 정보를 보여 줍니다. file은 파일의 종류, wc는 줄과 단어 수, du는 디스크 사용량을 보여 줍니다.",
      source: "stat(1)",
    },
    {
      id: "exam2-1-16",
      unit: "command",
      text: "파일의 줄을 마지막 줄부터 거꾸로 출력하는 명령은 무엇입니까?",
      choices: ["tac", "rev", "sort", "tail"],
      answer: 0,
      explanation:
        "tac은 줄의 순서를 뒤집습니다. rev는 줄마다 글자의 순서를 뒤집고, tail은 마지막 몇 줄을 원래 순서로 출력합니다.",
      source: "tac(1)",
    },
    {
      id: "exam2-1-17",
      unit: "command",
      text: "다음 명령의 출력 형식으로 알맞은 것은 무엇입니까?",
      code: "date +%Y-%m-%d",
      choices: ["2026-03-01 09:00:00", "03-01-2026", "2026-03-01", "26/03/01"],
      answer: 2,
      explanation:
        "%Y는 네 자리 연도, %m은 두 자리 월, %d는 두 자리 일입니다. 시각은 %H, %M, %S로 나타냅니다.",
      source: "date(1)",
    },
    {
      id: "exam2-1-18",
      unit: "command",
      text: "로그인한 사용자가 지금 어떤 명령을 실행하고 있는지까지 보여 주는 명령은 무엇입니까?",
      choices: ["groups", "who", "id", "w"],
      answer: 3,
      explanation:
        "w는 사용자마다 접속 시각, 유휴 시간, 실행 중인 명령을 보여 줍니다. who는 접속한 사용자와 터미널만 보여 주고, id와 groups는 그룹 정보를 보여 줍니다.",
      source: "w(1)",
    },
    {
      id: "exam2-1-19",
      unit: "command",
      text: "사용자 kim의 로그인 이름을 kim2로 바꾸는 명령은 무엇입니까?",
      choices: [
        "usermod -c kim2 kim",
        "usermod -l kim2 kim",
        "usermod -d kim2 kim",
        "useradd kim2 kim",
      ],
      answer: 1,
      explanation:
        "-l은 로그인 이름을 바꾸며 홈 디렉터리의 이름은 그대로 둡니다. -d는 홈 디렉터리, -c는 설명을 바꾸는 옵션입니다.",
      source: "usermod(8)",
    },
    {
      id: "exam2-1-20",
      unit: "command",
      text: "사용자 kim을 홈 디렉터리와 메일함까지 함께 삭제하는 명령은 무엇입니까?",
      choices: [
        "groupdel kim",
        "userdel kim",
        "userdel -r kim",
        "usermod -L kim",
      ],
      answer: 2,
      explanation:
        "-r을 쓰지 않으면 홈 디렉터리가 남습니다. usermod -L은 계정을 삭제하지 않고 비밀번호만 잠급니다.",
      source: "userdel(8)",
    },
    {
      id: "exam2-1-21",
      unit: "command",
      text: "app.log에서 warn 또는 error가 들어간 줄을 찾는 명령은 무엇입니까?",
      choices: [
        "grep -F 'warn|error' app.log",
        "grep -v 'warn|error' app.log",
        "grep -E 'warn|error' app.log",
        "grep 'warn error' app.log",
      ],
      answer: 2,
      explanation:
        "-E는 확장 정규 표현식을 사용하게 하며 |는 '또는'을 뜻합니다. -F는 |도 일반 글자로 취급하고, -v는 일치하지 않는 줄을 출력합니다.",
      source: "grep(1)",
    },
    {
      id: "exam2-1-22",
      unit: "command",
      text: "큰 파일 big.log를 1000줄씩 여러 파일로 나누는 명령은 무엇입니까?",
      choices: [
        "split -b 1000 big.log",
        "split -l 1000 big.log",
        "cut -c 1000 big.log",
        "head -n 1000 big.log",
      ],
      answer: 1,
      explanation:
        "-l은 줄 수, -b는 바이트 수를 기준으로 나눕니다. head는 처음 1000줄만 출력하고, cut은 줄에서 일부분을 잘라 냅니다.",
      source: "split(1)",
    },
    {
      id: "exam2-1-23",
      unit: "command",
      text: "키워드 copy와 관련된 매뉴얼 문서를 검색하는 명령은 무엇입니까?",
      choices: ["man -f copy", "which copy", "man copy", "man -k copy"],
      answer: 3,
      explanation:
        "man -k는 apropos와 같으며 이름과 설명에서 키워드를 찾습니다. man -f는 whatis와 같아서 이름이 정확히 일치하는 문서의 설명을 보여 줍니다.",
      source: "man(1)",
    },
    {
      id: "exam2-1-24",
      unit: "admin",
      text: "/data 디렉터리의 바로 아래 항목별로 디스크 사용량을 읽기 쉬운 단위로 출력하는 명령은 무엇입니까?",
      choices: [
        "du -i /data",
        "ls -d /data",
        "du -h --max-depth=1 /data",
        "df -h /data",
      ],
      answer: 2,
      explanation:
        "--max-depth=1은 한 단계 아래의 디렉터리까지만 출력합니다. df는 디렉터리가 아니라 파일 시스템 전체의 사용량을 보여 줍니다.",
      source: "du(1)",
    },
    {
      id: "exam2-1-25",
      unit: "admin",
      text: "디스크 할당량에서 연성 한도(soft limit)에 대한 설명으로 알맞은 것은 무엇입니까?",
      choices: [
        "root 사용자에게만 적용된다.",
        "파일의 최대 크기 하나만 제한한다.",
        "유예 기간 동안에는 초과해서 사용할 수 있다.",
        "어떤 경우에도 초과할 수 없다.",
      ],
      answer: 2,
      explanation:
        "연성 한도를 넘으면 경고가 나오고 유예 기간이 지나면 더 쓸 수 없습니다. 경성 한도(hard limit)는 유예 기간에도 넘을 수 없습니다.",
      source: "edquota(8)",
    },
    {
      id: "exam2-1-26",
      unit: "admin",
      text: "ext4 파일 시스템 /dev/sdb1에 DATA라는 레이블을 붙이는 명령은 무엇입니까?",
      choices: [
        "blkid -L /dev/sdb1",
        "mount -L /dev/sdb1 DATA",
        "mkfs /dev/sdb1 DATA",
        "e2label /dev/sdb1 DATA",
      ],
      answer: 3,
      explanation:
        "tune2fs -L DATA /dev/sdb1도 결과가 같습니다. 레이블을 붙이면 /etc/fstab에 LABEL=DATA로 쓸 수 있습니다. mount -L은 레이블로 장치를 찾아 마운트합니다.",
      source: "e2label(8)",
    },
    {
      id: "exam2-1-27",
      unit: "admin",
      text: "디렉터리에 새로 만드는 파일에도 dev 그룹의 읽기 권한이 ACL로 자동 설정되게 하는 명령은 무엇입니까?",
      choices: [
        "getfacl -d /srv/share",
        "setfacl -m g:dev:r /srv/share",
        "setfacl -m d:g:dev:r /srv/share",
        "setfacl -b /srv/share",
      ],
      answer: 2,
      explanation:
        "앞에 d:를 붙이면 기본 ACL이 되어 새로 만든 파일과 디렉터리가 물려받습니다. d:가 없으면 디렉터리 자체에만 적용되고, -b는 ACL을 모두 제거합니다.",
      source: "setfacl(1)",
    },
    {
      id: "exam2-1-28",
      unit: "admin",
      text: "파일의 소유자가 아닌 일반 사용자가 다른 사람의 파일을 삭제할 수 있는 경우는 언제입니까? (Sticky Bit는 없습니다.)",
      choices: [
        "파일이 있는 디렉터리에 쓰기와 실행 권한이 있을 때",
        "파일에 읽기 권한이 있을 때",
        "파일이 심볼릭 링크일 때만",
        "파일에 실행 권한이 있을 때",
      ],
      answer: 0,
      explanation:
        "파일의 삭제는 디렉터리의 내용을 바꾸는 작업이므로 파일이 아니라 디렉터리의 권한을 따릅니다. 이를 막으려면 디렉터리에 Sticky Bit를 설정합니다.",
      source: "unlink(2)",
    },
    {
      id: "exam2-1-29",
      unit: "admin",
      text: "chattr로 설정한 파일 속성을 확인하는 명령은 무엇입니까?",
      choices: ["lsattr", "stat -f", "ls -l", "getfacl"],
      answer: 0,
      explanation:
        "lsattr은 i나 a 같은 확장 속성을 보여 줍니다. ls -l에는 이 속성이 나타나지 않고, getfacl은 ACL을 보여 줍니다.",
      source: "lsattr(1)",
    },
    {
      id: "exam2-1-30",
      unit: "shell",
      text: "스크립트 파일의 첫 줄에 쓰는 다음 내용의 역할은 무엇입니까?",
      code: "#!/bin/bash",
      choices: [
        "스크립트를 백그라운드에서 실행한다.",
        "스크립트에 실행 권한을 부여한다.",
        "스크립트의 실행을 관리자에게만 허용한다.",
        "스크립트를 해석할 프로그램을 지정한다.",
      ],
      answer: 3,
      explanation:
        "#! 뒤에 적은 프로그램이 스크립트를 읽어 실행합니다. 직접 실행하려면 chmod +x로 실행 권한도 부여해야 합니다.",
      source: "execve(2), Interpreter scripts",
    },
    {
      id: "exam2-1-31",
      unit: "shell",
      text: "다음 명령의 출력은 무엇입니까?",
      code: "echo $((7 + 3 * 2))",
      choices: ["13", "10", "20", "7 + 3 * 2"],
      answer: 0,
      explanation:
        "$(( ))는 정수 계산 결과로 바뀌며 곱셈을 덧셈보다 먼저 계산합니다.",
      source: "bash(1), Arithmetic Expansion",
    },
    {
      id: "exam2-1-32",
      unit: "shell",
      text: "이전에 실행한 명령을 문자열로 검색하는 bash의 단축키는 무엇입니까?",
      choices: ["Ctrl+R", "Ctrl+Z", "Ctrl+L", "Ctrl+D"],
      answer: 0,
      explanation:
        "Ctrl+R을 누르고 글자를 입력하면 명령 기록을 거꾸로 검색합니다. Ctrl+D는 입력의 끝, Ctrl+L은 화면 지우기, Ctrl+Z는 작업 일시 정지입니다.",
      source: "bash(1), READLINE",
    },
    {
      id: "exam2-1-33",
      unit: "shell",
      text: "설정한 변수 NAME을 삭제하는 명령은 무엇입니까?",
      choices: ["unalias NAME", "unset NAME", "export NAME", "rm $NAME"],
      answer: 1,
      explanation:
        "unset은 변수나 함수를 삭제합니다. unalias는 별칭을 삭제하고, export는 변수를 환경 변수로 내보냅니다.",
      source: "bash(1), SHELL BUILTIN COMMANDS",
    },
    {
      id: "exam2-1-34",
      unit: "shell",
      text: '조건 [ -z "$NAME" ]이 참이 되는 경우는 언제입니까?',
      choices: [
        "NAME이 0보다 클 때",
        "NAME이라는 파일이 있을 때",
        "NAME의 값이 숫자일 때",
        "NAME의 값이 비어 있을 때",
      ],
      answer: 3,
      explanation:
        "-z는 문자열의 길이가 0인지, -n은 0이 아닌지 검사합니다. 파일이 있는지는 -e, 숫자의 크기는 -gt 등으로 비교합니다.",
      source: "test(1)",
    },
    {
      id: "exam2-1-35",
      unit: "process",
      text: "부모 프로세스가 먼저 종료되어 다른 프로세스가 부모 역할을 이어받은 프로세스를 무엇이라고 합니까?",
      choices: [
        "데몬 프로세스",
        "고아 프로세스",
        "커널 스레드",
        "좀비 프로세스",
      ],
      answer: 1,
      explanation:
        "고아 프로세스는 계속 실행되며 보통 systemd가 새 부모가 됩니다. 좀비 프로세스는 이미 종료되었지만 부모가 종료 상태를 읽지 않은 프로세스입니다.",
      source: "Wikipedia Orphan process",
    },
    {
      id: "exam2-1-36",
      unit: "process",
      text: "ps aux의 출력에서 실제로 사용 중인 물리 메모리의 크기를 나타내는 열은 무엇입니까?",
      choices: ["START", "VSZ", "TTY", "RSS"],
      answer: 3,
      explanation:
        "RSS는 물리 메모리에 올라와 있는 크기를 KiB 단위로 나타냅니다. VSZ는 가상 메모리의 크기, TTY는 연결된 터미널, START는 시작 시각입니다.",
      source: "ps(1)",
    },
    {
      id: "exam2-1-37",
      unit: "process",
      text: "at으로 예약한 작업의 목록을 확인하는 명령은 무엇입니까?",
      choices: ["at -f", "atrm", "crontab -l", "atq"],
      answer: 3,
      explanation:
        "atq는 at -l과 같으며 대기 중인 작업의 번호와 시각을 보여 줍니다. atrm은 작업을 취소하고, at -f는 파일에서 명령을 읽어 예약합니다.",
      source: "at(1)",
    },
    {
      id: "exam2-1-38",
      unit: "process",
      text: "sshd 서비스가 남긴 로그만 확인하는 명령은 무엇입니까?",
      choices: [
        "journalctl -k",
        "systemctl cat sshd",
        "journalctl -u sshd",
        "systemctl list-units",
      ],
      answer: 2,
      explanation:
        "-u는 지정한 systemd 유닛의 로그만 보여 줍니다. -k는 커널 메시지만 보여 주고, systemctl cat은 유닛 파일의 내용을 출력합니다.",
      source: "journalctl(1)",
    },
    {
      id: "exam2-1-39",
      unit: "process",
      text: "일반 사용자가 할 수 있는 nice 값 변경은 무엇입니까?",
      choices: [
        "자신의 프로세스의 nice 값을 0에서 5로 높인다.",
        "root가 실행한 프로세스의 nice 값을 높인다.",
        "다른 사용자의 프로세스의 nice 값을 낮춘다.",
        "자신의 프로세스의 nice 값을 0에서 -5로 낮춘다.",
      ],
      answer: 0,
      explanation:
        "일반 사용자는 자신의 프로세스의 우선순위를 낮추는 방향, 즉 nice 값을 높이는 방향으로만 바꿀 수 있습니다. 나머지는 관리자 권한이 필요합니다.",
      source: "renice(1)",
    },
    {
      id: "exam2-1-40",
      unit: "editor",
      text: "vi의 명령 모드에서 커서가 있는 글자 하나를 삭제하는 키는 무엇입니까?",
      choices: ["p", "d", "x", "y"],
      answer: 2,
      explanation:
        "x는 커서 위치의 글자를 삭제합니다. d와 y는 뒤에 범위를 더 입력해야 하는 삭제와 복사 명령이고, p는 붙여 넣기입니다.",
      source: "Vim :help change.txt",
    },
    {
      id: "exam2-1-41",
      unit: "editor",
      text: "vi에서 15번째 줄로 바로 이동하는 입력은 무엇입니까?",
      choices: ["15u", ":15", "15x", ":d15"],
      answer: 1,
      explanation:
        ":15를 입력하거나 명령 모드에서 15G를 누르면 이동합니다. 15x는 글자 15개를 삭제하고, 15u는 수정한 내용을 15번 취소합니다.",
      source: "Vim :help motion.txt",
    },
    {
      id: "exam2-1-42",
      unit: "editor",
      text: "GNU Emacs를 처음 개발한 사람은 누구입니까?",
      choices: ["리처드 스톨먼", "브람 몰레나르", "빌 조이", "데니스 리치"],
      answer: 0,
      explanation:
        "리처드 스톨먼은 GNU 프로젝트의 편집기로 GNU Emacs를 만들었습니다. vi는 빌 조이, Vim은 브람 몰레나르가 만들었습니다.",
      source: "Wikipedia GNU Emacs, Vim (text editor)",
    },
    {
      id: "exam2-1-43",
      unit: "package",
      text: "설치된 bash 패키지의 버전, 제작자, 설명 등 자세한 정보를 보여 주는 명령은 무엇입니까?",
      choices: ["rpm -e bash", "rpm -ql bash", "rpm -qi bash", "rpm -qf bash"],
      answer: 2,
      explanation:
        "-i는 패키지의 정보, -l은 설치한 파일의 목록을 보여 줍니다. -f는 파일이 속한 패키지를 찾고, -e는 패키지를 삭제합니다.",
      source: "rpm(8)",
    },
    {
      id: "exam2-1-44",
      unit: "package",
      text: "의존성 때문에 자동으로 설치되었지만 더는 필요하지 않은 패키지를 우분투에서 삭제하는 명령은 무엇입니까?",
      choices: ["apt autoremove", "apt autoclean", "apt list", "apt update"],
      answer: 0,
      explanation:
        "autoremove는 다른 패키지가 더는 사용하지 않는 의존 패키지를 삭제합니다. autoclean은 내려받아 둔 오래된 패키지 파일만 지웁니다.",
      source: "apt(8)",
    },
    {
      id: "exam2-1-45",
      unit: "package",
      text: "사용할 수 있도록 설정된 dnf 저장소의 목록을 확인하는 명령은 무엇입니까?",
      choices: [
        "dnf history",
        "dnf list installed",
        "dnf makecache",
        "dnf repolist",
      ],
      answer: 3,
      explanation:
        "repolist는 활성화된 저장소의 이름을 보여 줍니다. makecache는 저장소의 정보를 미리 내려받고, list installed는 설치된 패키지를 보여 줍니다.",
      source: "dnf(8)",
    },
    {
      id: "exam2-1-46",
      unit: "package",
      text: "다음과 같이 의존성을 무시하고 RPM 패키지를 삭제할 때 생길 수 있는 문제는 무엇입니까?",
      code: "rpm -e --nodeps openssl-libs",
      choices: [
        "커널이 이전 버전으로 바뀐다.",
        "삭제한 패키지가 재부팅할 때 자동으로 다시 설치된다.",
        "이 패키지가 필요한 다른 프로그램이 실행되지 않을 수 있다.",
        "모든 저장소의 설정이 초기화된다.",
      ],
      answer: 2,
      explanation:
        "--nodeps는 의존성을 검사하지 않으므로 다른 패키지에 필요한 파일도 삭제합니다. 의존 관계를 확인하며 삭제하려면 dnf remove를 사용합니다.",
      source: "rpm(8)",
    },
    {
      id: "exam2-1-47",
      unit: "device",
      text: "사용하지 않는 커널 모듈을 의존하던 모듈까지 함께 제거하는 명령은 무엇입니까?",
      choices: ["depmod -a", "insmod", "modprobe -r", "modinfo"],
      answer: 2,
      explanation:
        "modprobe -r은 모듈을 제거하면서 더는 쓰이지 않는 의존 모듈도 제거합니다. rmmod는 지정한 모듈만 제거하고, insmod는 모듈을 적재합니다.",
      source: "modprobe(8)",
    },
    {
      id: "exam2-1-48",
      unit: "device",
      text: "터미널 화면에서 ALSA의 음량을 조절하는 프로그램은 무엇입니까?",
      choices: ["alsamixer", "scanimage", "xrandr", "lpadmin"],
      answer: 0,
      explanation:
        "alsamixer는 텍스트 화면에서 채널별 음량을 조절합니다. scanimage는 스캐너, lpadmin은 프린터, xrandr은 화면 해상도를 설정합니다.",
      source: "alsamixer(1)",
    },
    {
      id: "exam2-1-49",
      unit: "x11",
      text: "원격 서버에서 실행한 X 응용 프로그램의 창을 내 컴퓨터의 화면에 표시할 때, X 서버가 실행되는 곳은 어디입니까?",
      choices: [
        "DNS 서버",
        "화면이 있는 내 컴퓨터",
        "두 컴퓨터 사이의 라우터",
        "응용 프로그램이 실행되는 원격 서버",
      ],
      answer: 1,
      explanation:
        "X 서버는 화면, 키보드, 마우스가 있는 쪽에서 실행됩니다. 원격 서버에서 실행한 응용 프로그램은 X 클라이언트가 되어 내 컴퓨터의 X 서버에 접속합니다.",
      source: "X(7)",
    },
    {
      id: "exam2-1-50",
      unit: "x11",
      text: "X 응용 프로그램을 실행했더니 다음 오류가 나왔습니다. 먼저 확인할 것은 무엇입니까?",
      code: "Error: Can't open display:",
      choices: [
        "crontab에 등록된 작업",
        "프린터 대기열의 상태",
        "/etc/fstab의 마운트 옵션",
        "DISPLAY 환경 변수의 값",
      ],
      answer: 3,
      explanation:
        "X 클라이언트는 DISPLAY 변수로 접속할 X 서버를 찾습니다. 값이 비어 있거나 잘못되었으면 화면을 열 수 없습니다. 접속 권한이 없을 때도 비슷한 오류가 납니다.",
      source: "X(7), DISPLAY NAMES",
    },
    {
      id: "exam2-1-51",
      unit: "x11",
      text: "startx로 X 윈도를 시작할 때 실행할 프로그램을 사용자가 지정하는 파일은 무엇입니까?",
      choices: ["~/.Xauthority", "~/.vimrc", "~/.xinitrc", "~/.bash_history"],
      answer: 2,
      explanation:
        "startx와 xinit은 홈 디렉터리의 .xinitrc를 읽어 윈도 매니저나 데스크톱 환경을 실행합니다. .Xauthority에는 X 서버에 접속할 때 쓰는 인증 정보가 있습니다.",
      source: "startx(1), xinit(1)",
    },
    {
      id: "exam2-1-52",
      unit: "x11",
      text: "X 서버의 접속 제어를 끄고 모든 호스트의 접속을 허용하는 명령은 무엇입니까?",
      choices: ["xhost", "xhost +", "xauth list", "xhost -"],
      answer: 1,
      explanation:
        "xhost +는 누구나 접속할 수 있게 하므로 보안에 취약합니다. xhost -는 접속 제어를 다시 켜고, xhost만 실행하면 현재 상태와 허용 목록을 보여 줍니다.",
      source: "xhost(1)",
    },
    {
      id: "exam2-1-53",
      unit: "x11",
      text: "KDM을 대신해 KDE Plasma 5부터 사용한, Qt 기반의 디스플레이 매니저는 무엇입니까?",
      choices: ["SDDM", "GDM", "Dolphin", "KWin"],
      answer: 0,
      explanation:
        "SDDM은 로그인 화면을 제공하고 세션을 시작합니다. Plasma 6.6부터는 SDDM에서 갈라져 나온 Plasma Login Manager가 기본입니다. GDM은 GNOME의 디스플레이 매니저, KWin은 KDE의 윈도 매니저, Dolphin은 파일 관리자입니다.",
      source: "Wikipedia Simple Desktop Display Manager",
    },
    {
      id: "exam2-1-54",
      unit: "x11",
      text: "낮은 사양의 컴퓨터에서도 가볍게 동작하는 것을 목표로 만든, GTK 기반의 데스크톱 환경은 무엇입니까?",
      choices: ["Xfce", "Wayland", "Mutter", "KDE Plasma"],
      answer: 0,
      explanation:
        "Xfce는 빠르고 가벼우면서 사용하기 쉬운 것을 목표로 합니다. KDE Plasma는 Qt 기반이고, Wayland는 디스플레이 서버 프로토콜, Mutter는 GNOME의 윈도 매니저입니다.",
      source: "Wikipedia Xfce",
    },
    {
      id: "exam2-1-55",
      unit: "x11",
      text: "X 윈도에서 화면 해상도와 여러 모니터의 배치를 설정하는 명령은 무엇입니까?",
      choices: ["xset", "xclock", "xrandr", "xauth"],
      answer: 2,
      explanation:
        "xrandr은 RandR 확장을 이용해 해상도, 회전, 모니터 배치를 바꿉니다. xset은 키 반복이나 화면 보호기 같은 사용자 설정을 바꿉니다.",
      source: "xrandr(1)",
    },
    {
      id: "exam2-1-56",
      unit: "x11",
      text: "리브레오피스에서 발표용 슬라이드를 만드는 프로그램과 문서를 작성하는 프로그램을 순서대로 나열한 것은 무엇입니까?",
      choices: [
        "Calc, Writer",
        "Impress, Writer",
        "Impress, Base",
        "Draw, Math",
      ],
      answer: 1,
      explanation:
        "Impress는 발표 자료, Writer는 문서 작성에 사용합니다. Calc는 표 계산, Base는 데이터베이스, Draw는 그림, Math는 수식 편집에 사용합니다.",
      source: "Wikipedia LibreOffice",
    },
    {
      id: "exam2-1-57",
      unit: "x11",
      text: "확대해도 깨지지 않는 벡터 그래픽(SVG)을 편집하는 공개 소프트웨어는 무엇입니까?",
      choices: ["Audacity", "Inkscape", "VLC", "GIMP"],
      answer: 1,
      explanation:
        "Inkscape는 SVG를 기본 형식으로 사용하는 벡터 그래픽 편집기입니다. GIMP는 사진 같은 비트맵 이미지를 편집합니다.",
      source: "Wikipedia Inkscape",
    },
    {
      id: "exam2-1-58",
      unit: "x11",
      text: "Wayland 환경에서 기존의 X11 응용 프로그램을 실행할 수 있게 해 주는 것은 무엇입니까?",
      choices: ["XWayland", "GTK", "SANE", "xterm"],
      answer: 0,
      explanation:
        "XWayland는 Wayland 컴포지터 위에서 동작하는 X 서버입니다. Wayland를 지원하지 않는 프로그램은 XWayland를 통해 화면에 표시됩니다.",
      source: "Wikipedia Wayland (protocol)",
    },
    {
      id: "exam2-1-59",
      unit: "internet",
      text: "TCP가 연결을 맺을 때 주고받는 패킷의 순서로 알맞은 것은 무엇입니까?",
      choices: [
        "SYN+ACK → SYN → ACK",
        "ACK → SYN → SYN+ACK",
        "SYN → ACK → FIN",
        "SYN → SYN+ACK → ACK",
      ],
      answer: 3,
      explanation:
        "이 과정을 3방향 핸드셰이크라고 합니다. FIN은 연결을 끝낼 때 사용합니다.",
      source: "RFC 9293",
    },
    {
      id: "exam2-1-60",
      unit: "internet",
      text: "OSI 7계층에서 TCP와 UDP가 속하는 계층은 무엇입니까?",
      choices: ["세션 계층", "전송 계층", "물리 계층", "네트워크 계층"],
      answer: 1,
      explanation:
        "4계층인 전송 계층은 포트 번호로 프로그램을 구분하고 데이터를 전달합니다. IP는 3계층인 네트워크 계층에 속합니다.",
      source: "Wikipedia OSI model",
    },
    {
      id: "exam2-1-61",
      unit: "internet",
      text: "MAC 주소를 이용해 같은 네트워크 안에서 프레임을 전달하는 장비와 OSI 계층을 바르게 연결한 것은 무엇입니까?",
      choices: [
        "스위치: 데이터 링크 계층",
        "허브: 네트워크 계층",
        "스위치: 응용 계층",
        "라우터: 데이터 링크 계층",
      ],
      answer: 0,
      explanation:
        "스위치는 2계층인 데이터 링크 계층에서 MAC 주소를 보고 프레임을 전달합니다. 라우터는 3계층에서 IP 주소를 이용하고, 허브는 1계층에서 신호를 모든 포트로 보냅니다.",
      source: "Wikipedia Network switch",
    },
    {
      id: "exam2-1-62",
      unit: "internet",
      text: "IPv4 주소 172.16.5.4가 속하는 클래스와 기본 서브넷 마스크를 바르게 연결한 것은 무엇입니까?",
      choices: [
        "C 클래스, 255.255.255.0",
        "A 클래스, 255.0.0.0",
        "B 클래스, 255.255.255.0",
        "B 클래스, 255.255.0.0",
      ],
      answer: 3,
      explanation:
        "첫 번째 숫자가 1~126이면 A, 128~191이면 B, 192~223이면 C 클래스입니다. 기본 서브넷 마스크는 A가 /8, B가 /16, C가 /24입니다.",
      source: "Wikipedia Classful network",
    },
    {
      id: "exam2-1-63",
      unit: "internet",
      text: "IP 주소가 192.168.10.70/27인 호스트의 브로드캐스트 주소는 무엇입니까?",
      choices: [
        "192.168.10.64",
        "192.168.10.255",
        "192.168.10.95",
        "192.168.10.127",
      ],
      answer: 2,
      explanation:
        "/27은 주소를 32개씩 나눕니다. 70은 64부터 95까지의 범위에 있으므로 네트워크 주소는 192.168.10.64, 브로드캐스트 주소는 192.168.10.95입니다.",
      source: "RFC 4632, 계산",
    },
    {
      id: "exam2-1-64",
      unit: "internet",
      text: "하나의 공인 IP 주소로 사설 네트워크의 여러 컴퓨터가 인터넷을 사용하게 하는 기술은 무엇입니까?",
      choices: ["DNS", "NAT", "DHCP", "ARP"],
      answer: 1,
      explanation:
        "NAT는 사설 IP 주소를 공인 IP 주소로 바꾸어 전달합니다. 가정용 공유기가 대표적인 예입니다. DHCP는 주소를 자동으로 할당할 뿐 변환하지 않습니다.",
      source: "Wikipedia Network address translation",
    },
    {
      id: "exam2-1-65",
      unit: "internet",
      text: "웹 통신을 TLS로 암호화하는 HTTPS의 기본 포트는 무엇입니까?",
      choices: ["443", "80", "8080", "22"],
      answer: 0,
      explanation:
        "HTTPS는 TCP 443번을 사용합니다. 80번은 암호화하지 않는 HTTP, 22번은 SSH입니다.",
      source: "/etc/services",
    },
    {
      id: "exam2-1-66",
      unit: "internet",
      text: "암호를 입력하지 않고 SSH에 접속하려고 키 쌍을 만드는 명령은 무엇입니까?",
      choices: ["sshd -t", "ssh-keygen", "ssh-keyscan", "ssh-add -l"],
      answer: 1,
      explanation:
        "ssh-keygen은 개인 키와 공개 키를 만듭니다. 공개 키를 서버에 등록해야 접속할 수 있습니다. ssh-keyscan은 서버의 호스트 공개 키를 수집합니다.",
      source: "ssh-keygen(1)",
    },
    {
      id: "exam2-1-67",
      unit: "internet",
      text: "SSH 서버에서 접속을 허용할 사용자의 공개 키를 저장하는 파일은 무엇입니까?",
      choices: [
        "~/.ssh/id_rsa",
        "~/.ssh/authorized_keys",
        "~/.ssh/known_hosts",
        "/etc/ssh/ssh_config",
      ],
      answer: 1,
      explanation:
        "authorized_keys에 공개 키를 한 줄에 하나씩 적습니다. known_hosts에는 접속한 적이 있는 서버의 호스트 키가 있고, id_rsa는 개인 키이므로 공유하면 안 됩니다.",
      source: "sshd(8)",
    },
    {
      id: "exam2-1-68",
      unit: "internet",
      text: "이전에 받다가 중단된 파일을 이어서 받는 wget 옵션은 무엇입니까?",
      choices: ["-c", "-O", "-q", "-r"],
      answer: 0,
      explanation:
        "-c는 이미 받은 부분 다음부터 이어서 받습니다. -O는 저장할 이름을 지정하고, -q는 메시지를 표시하지 않으며, -r은 링크를 따라가며 받습니다.",
      source: "wget(1)",
    },
    {
      id: "exam2-1-69",
      unit: "internet",
      text: "유닉스 계열 시스템끼리 네트워크로 디렉터리를 공유해 로컬처럼 마운트하는 서비스는 무엇입니까?",
      choices: ["SNMP", "SMTP", "NFS", "NTP"],
      answer: 2,
      explanation:
        "NFS는 서버의 /etc/exports에 공유할 디렉터리를 정하고 클라이언트가 마운트해 사용합니다. 윈도우와 공유할 때는 주로 Samba를 사용합니다.",
      source: "nfs(5), exports(5)",
    },
    {
      id: "exam2-1-70",
      unit: "internet",
      text: "도메인 이름을 IPv6 주소로 연결하는 DNS 레코드는 무엇입니까?",
      choices: ["A", "MX", "CNAME", "AAAA"],
      answer: 3,
      explanation:
        "A 레코드는 IPv4 주소, AAAA 레코드는 IPv6 주소를 저장합니다. MX는 메일 서버, CNAME은 다른 도메인 이름을 가리키는 별칭입니다.",
      source: "RFC 3596",
    },
    {
      id: "exam2-1-71",
      unit: "internet",
      text: "네트워크 인터페이스 eth0을 활성화하는 명령은 무엇입니까?",
      choices: [
        "ip link set eth0 up",
        "ip route add eth0",
        "ip addr show eth0",
        "ip link show eth0",
      ],
      answer: 0,
      explanation:
        "ip link set은 인터페이스의 상태를 바꾸며 down을 쓰면 비활성화합니다. ip addr show와 ip link show는 상태를 보여 주기만 합니다.",
      source: "ip-link(8)",
    },
    {
      id: "exam2-1-72",
      unit: "internet",
      text: "여러 장비의 시각을 정확하게 맞추는 프로토콜은 무엇입니까?",
      choices: ["SNMP", "NTP", "LDAP", "FTP"],
      answer: 1,
      explanation:
        "NTP는 시간 서버와 시각을 동기화하며 UDP 123번 포트를 사용합니다. Rocky Linux 9에서는 chronyd가 이 역할을 합니다.",
      source: "Wikipedia Network Time Protocol, /etc/services",
    },
    {
      id: "exam2-1-73",
      unit: "internet",
      text: "DHCP 서버를 찾지 못한 컴퓨터가 스스로 설정하기도 하는 링크 로컬 IPv4 주소 대역은 무엇입니까?",
      choices: [
        "192.168.0.0/16",
        "127.0.0.0/8",
        "169.254.0.0/16",
        "224.0.0.0/4",
      ],
      answer: 2,
      explanation:
        "169.254로 시작하는 주소는 같은 네트워크 안에서만 통신할 수 있습니다. 127.0.0.0/8은 루프백, 224.0.0.0/4는 멀티캐스트에 사용합니다.",
      source: "RFC 3927",
    },
    {
      id: "exam2-1-74",
      unit: "internet",
      text: "웹 서버로 사용하는 프로그램끼리 묶은 것은 무엇입니까?",
      choices: [
        "MariaDB, PostgreSQL",
        "Postfix, Sendmail",
        "BIND, Unbound",
        "Apache HTTP Server, Nginx",
      ],
      answer: 3,
      explanation:
        "Apache HTTP Server와 Nginx는 웹 서버입니다. Postfix와 Sendmail은 메일 서버, BIND와 Unbound는 DNS 서버, MariaDB와 PostgreSQL은 데이터베이스입니다.",
      source: "Wikipedia Web server",
    },
    {
      id: "exam2-1-75",
      unit: "applied",
      text: "Docker 이미지와 컨테이너의 관계로 알맞은 것은 무엇입니까?",
      choices: [
        "이미지 하나로는 컨테이너를 하나만 실행할 수 있다.",
        "컨테이너는 이미지의 압축 파일이다.",
        "컨테이너는 이미지를 바탕으로 실행한 인스턴스이다.",
        "이미지는 컨테이너를 실행해야만 만들어지는 로그이다.",
      ],
      answer: 2,
      explanation:
        "이미지는 컨테이너를 만드는 읽기 전용 틀입니다. 이미지 하나로 컨테이너를 여러 개 실행할 수 있습니다.",
      source: "Docker docs, What is an image?",
    },
    {
      id: "exam2-1-76",
      unit: "applied",
      text: "별도의 설치 없이 웹 브라우저로 완성된 소프트웨어를 이용하는 클라우드 서비스 모델은 무엇입니까?",
      choices: ["IaaS", "PaaS", "DaaS", "SaaS"],
      answer: 3,
      explanation:
        "SaaS의 예로는 웹 메일과 온라인 문서 도구가 있습니다. PaaS는 개발과 실행 환경, IaaS는 서버와 네트워크 같은 기반 시설을 제공합니다.",
      source: "Wikipedia Cloud computing",
    },
    {
      id: "exam2-1-77",
      unit: "applied",
      text: "접속 요청을 여러 서버에 나누어 처리해 한 서버에 부하가 몰리지 않게 하는 클러스터는 무엇입니까?",
      choices: [
        "단일 서버 클러스터",
        "부하 분산 클러스터",
        "백업 전용 클러스터",
        "고성능 계산 클러스터",
      ],
      answer: 1,
      explanation:
        "부하 분산 장치가 요청을 여러 서버로 보냅니다. 고성능 계산 클러스터는 큰 계산 하나를 여러 서버가 나누어 처리합니다.",
      source: "Wikipedia Computer cluster",
    },
    {
      id: "exam2-1-78",
      unit: "applied",
      text: "여러 서버의 계산, 저장, 네트워크 자원을 묶어 IaaS 클라우드를 구축하는 공개 소프트웨어는 무엇입니까?",
      choices: ["OpenStack", "OpenSSL", "LibreOffice", "OpenVPN"],
      answer: 0,
      explanation:
        "OpenStack은 Nova(계산), Neutron(네트워크), Cinder(블록 저장소) 같은 구성 요소로 클라우드를 만듭니다. OpenSSL은 암호화 라이브러리입니다.",
      source: "Wikipedia OpenStack",
    },
    {
      id: "exam2-1-79",
      unit: "applied",
      text: "하둡에서 데이터를 여러 서버에 나누어 처리한 뒤 결과를 합치는 프로그래밍 모델은 무엇입니까?",
      choices: ["MQTT", "MariaDB", "Memcached", "MapReduce"],
      answer: 3,
      explanation:
        "Map 단계에서 데이터를 나누어 처리하고 Reduce 단계에서 결과를 모읍니다. MariaDB는 관계형 데이터베이스이고, MQTT는 사물인터넷에서 쓰는 메시지 프로토콜입니다.",
      source: "Wikipedia MapReduce",
    },
    {
      id: "exam2-1-80",
      unit: "applied",
      text: "libvirt로 관리하는 가상 머신을 명령 줄에서 시작하고 종료하는 도구는 무엇입니까?",
      choices: ["virsh", "ansible", "kubectl", "docker"],
      answer: 0,
      explanation:
        "virsh start와 virsh shutdown으로 KVM 가상 머신을 제어합니다. kubectl은 Kubernetes, docker는 컨테이너를 관리합니다.",
      source: "Wikipedia Libvirt",
    },
  ],
};
