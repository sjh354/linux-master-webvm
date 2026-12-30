/**
 * 학습용 OS 프로필의 단일 원본.
 *
 * 이미지 위치는 빌드 환경 변수로 정한다(.env.example 참고).
 * 실제로 배포되지 않은 이미지는 enabled 값과 별개로 실행 시 확인해 비활성으로 표시한다.
 */
const imageBase = import.meta.env.VITE_LM_IMAGE_BASE ?? "/custom-disk-images/";
const imageType = import.meta.env.VITE_LM_IMAGE_TYPE ?? "bytes";
const imageTag = import.meta.env.VITE_LM_IMAGE_TAG ?? "local";

const imageUrl = (id) => `${imageBase}lm_${id}_${imageTag}.ext2`;

export const DEFAULT_OS = "debian";

export const OS_PROFILES = [
  {
    id: "debian",
    host: "debian12",
    name: "Debian 12",
    label: "Debian 12 (Debian · apt/dpkg)",
    family: "Debian",
    packageManager: "apt",
    packageTool: "dpkg",
    diskImageUrl: imageUrl("debian"),
    diskImageType: imageType,
    osReleaseHint: "debian",
    logFile: "/var/log/syslog",
    lang: "C.UTF-8",
    note: null,
    enabled: true,
  },
  {
    id: "ubuntu",
    host: "ubuntu24",
    name: "Ubuntu 24.04",
    label: "Ubuntu 24.04 (Debian · apt/dpkg)",
    family: "Debian",
    packageManager: "apt",
    packageTool: "dpkg",
    diskImageUrl: imageUrl("ubuntu"),
    diskImageType: imageType,
    osReleaseHint: "ubuntu",
    logFile: "/var/log/syslog",
    lang: "C.UTF-8",
    note: null,
    enabled: true,
  },
  {
    id: "rocky",
    host: "centos7",
    name: "CentOS 7",
    label: "Rocky Linux 대체: CentOS 7 (RHEL · dnf/rpm)",
    family: "RHEL",
    packageManager: "dnf",
    packageTool: "rpm",
    diskImageUrl: imageUrl("rocky"),
    diskImageType: imageType,
    osReleaseHint: "centos",
    logFile: "/var/log/messages",
    lang: "en_US.UTF-8",
    note: "Rocky Linux는 32비트 x86을 배포하지 않아 웹에서 실행할 수 없습니다. 같은 RHEL 계열인 CentOS 7로 대신합니다. sudo로 rpm, yum, dnf를 실행하면 멈추므로 패키지 조회만 일반 사용자로 실습하세요. 멈추면 페이지를 새로 고치세요.",
    enabled: true,
  },
];

export function findProfile(id) {
  return OS_PROFILES.find((profile) => profile.id === id) ?? null;
}

/** WebVM 컴포넌트가 받는 설정 객체를 만든다. */
export function toWebVMConfig(profile) {
  return {
    diskImageUrl: profile.diskImageUrl,
    diskImageType: profile.diskImageType,
    printIntro: false,
    needsDisplay: false,
    cmd: "/bin/bash",
    args: ["--login"],
    opts: {
      env: [
        "HOME=/home/student",
        "USER=student",
        "LOGNAME=student",
        "SHELL=/bin/bash",
        "TERM=xterm-256color",
        "EDITOR=vim",
        `LANG=${profile.lang}`,
        "PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
      ],
      cwd: "/home/student",
      uid: 1000,
      gid: 1000,
    },
  };
}
