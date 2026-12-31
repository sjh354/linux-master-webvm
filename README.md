# 리눅스마스터 셸 랩

국가공인 리눅스마스터 2급 실습과 문제 풀이를 위한 웹 터미널입니다. [WebVM](https://github.com/leaningtech/webvm)을 기반으로 하며, 실제 리눅스가 브라우저 안에서 실행되므로 별도 서버가 필요하지 않습니다. 원본 WebVM 문서는 [아래](#webvm)에 그대로 있습니다.

| 프로필 | 실제 배포판 | 패키지 관리자 |
| --- | --- | --- |
| `debian` (기본) | Debian 12 | `apt` / `dpkg` |
| `ubuntu` | Ubuntu 24.04 | `apt` / `dpkg` |
| `rocky` | CentOS 7 (Rocky Linux 대체, [사유](docs/LIMITATIONS.md#rocky-linux-대신-centos-7을-사용)) | `dnf` / `rpm` |

> [!IMPORTANT]
> CheerpX 엔진은 개인과 오픈소스 프로젝트만 무료로 사용할 수 있습니다. 학교, 학원, 기업에서 사용하려면 라이선스가 필요합니다. [라이선스 제약](docs/LIMITATIONS.md#cheerpx-라이선스)을 먼저 확인하세요.

## 로컬에서 실행

Docker와 Node.js가 필요합니다. nginx가 없으면 Docker의 nginx를 사용합니다.

```sh
npm ci
npm run build:images        # custom-disk-images/에 세 OS 이미지 생성. 하나만: npm run build:images -- debian
npm run build
npm run serve:local         # http://127.0.0.1:8081/lab.html
```

이미지 위치를 바꾸려면 `.env.example`을 `.env`로 복사해 수정한 뒤 다시 빌드합니다. 이미지를 직접 만들거나 배치하는 방법은 [docs/BUILD.md](docs/BUILD.md)에 있습니다.

## GitHub Pages에 배포

1. 저장소를 포크하고 원격을 연결합니다.

   ```sh
   gh repo fork leaningtech/webvm --fork-name linux-master-webvm --clone=false
   git remote rename origin upstream
   git remote add origin https://github.com/<YOUR_GITHUB_USER>/linux-master-webvm.git
   git push -u origin HEAD:main
   ```

2. 포크한 저장소의 Actions 탭에서 워크플로 사용을 허용합니다.
3. Settings → Pages에서 Source를 **GitHub Actions**로 선택합니다.
4. Actions에서 **Deploy Linux Master Lab** 워크플로를 실행합니다.

워크플로는 세 이미지를 빌드하고 128KB 조각으로 나누어 사이트와 함께 게시합니다. `GITHUB_RELEASE`를 선택하면 이미지가 Release에도 저장되고, 다음 배포에서 `IMAGE_SOURCE`를 `release`로 고르면 다시 빌드하지 않습니다. COOP/COEP 헤더는 원본과 같이 `serviceWorker.js`가 추가합니다. 기존 `Deploy` 워크플로는 바꾸지 않았지만 같은 Pages 사이트를 사용하므로 마지막에 실행한 쪽이 게시됩니다.

## 채점 구조

- **터미널**: `check`, `check 5`, `check all`, `check hint 5`, `check answer 5`, `check reset 5`. 스크립트는 `dockerfiles/linuxmaster/check`에 있으며 실제 파일, 권한, 계정 상태를 검사합니다.
- **웹 화면**: 미션 카드의 채점 실행을 누르면 열려 있는 셸에 `check <번호>`를 입력합니다. 화면은 터미널 출력에서 `[[LM_CHECK:m5:PASS]]` 형식의 마커를 찾아 진행률을 갱신하므로, 터미널에서 직접 실행해도 같은 결과가 반영됩니다. 초기화하면 `RESET` 마커가 출력됩니다.
- **안전한 입력**: 이미지의 `.bashrc`가 프롬프트 표시와 명령 시작을 제어 문자열(OSC 7777)로 알립니다. `vim`처럼 다른 프로그램이 실행 중이면 웹 화면은 명령을 입력하지 않습니다.

| 경로 | 역할 |
| --- | --- |
| `src/config/osProfiles.js` | OS 프로필의 단일 원본 |
| `src/lib/lab/`, `src/routes/lab/` | 학습 화면 |
| `src/lib/WebVM.svelte` | 원본 터미널 컴포넌트. `embedded`와 `hooks` 속성을 추가함 |
| `serviceWorker.js` | 원본 서비스 워커. 실패한 디스크 조각 요청을 다시 보내는 기능을 추가함 |
| `dockerfiles/linuxmaster*` | OS 이미지와 공용 파일 |

채점 스크립트나 미션을 수정한 뒤에는 `npm run test:check`를 실행합니다.

## 문제 풀이

모의고사 문제는 `src/lib/lab/quiz/questions.js`와 같은 폴더의 `exam1-2.js`, `exam2-1.js`, `exam2-2.js`, 단원별 연습문제는 `src/lib/lab/quiz/practices.js`에 있습니다. [KAIT 출제기준](https://www.ihd.or.kr/introducesubject1.do)과 공식 문서를 바탕으로 새로 만들었으며, `source`에 근거를 적습니다. KAIT 기출문제는 사용 허가 없이 옮기거나 고쳐 쓰지 않습니다. 문제를 수정한 뒤에는 `npm run test:quiz`를 실행합니다.

---

# WebVM

[![Discord server](https://img.shields.io/discord/988743885121548329?color=%235865F2&logo=discord&logoColor=%23fff)](https://discord.gg/yWRr2YnD9c)
[![Issues](https://img.shields.io/github/issues/leaningtech/webvm)](https://github.com/leaningtech/webvm/issues)

This repository hosts the source code for [https://webvm.io](https://webvm.io), a Linux virtual machine that runs in your browser.

Try out the new Alpine / Xorg / i3 graphical environment: [https://webvm.io/alpine.html](https://webvm.io/alpine.html)

<img src="/assets/welcome_to_WebVM_alpine_2024.png" width="90%">

## What is WebVM?

WebVM is a server-less virtual environment running fully client-side in HTML5/WebAssembly. It's designed to be Linux ABI-compatible and runs an unmodified Debian distribution including many native development toolchains.

WebVM is powered by the **CheerpX** virtualization engine, which provides:

- x86-to-WebAssembly JIT compiler
- Virtual block-based file system
- Linux syscall emulator
- Safe, sandboxed client-side execution

## Table of Contents

- [Networking](#networking)
  - [BrowserPod](#browserpod)
  - [Tailscale](#tailscale)
- [Development & Customization](#development--customization)
  - [Deploy to GitHub Pages](#deploy-to-github-pages)
  - [Local Serving & Image Configuration](#local-serving--image-configuration)
- [Claude AI Integration](#claude-ai-integration)
- [Community & Support](#community--support)
- [Learn More](#learn-more)
- [License](#license)

> [!NOTE]
> Visit [https://webvm.io](https://webvm.io) to get started immediately in your browser. No setup required.
>
> For local setup, custom image builds, and fork/deploy guidance, see [Development & Customization](#development--customization).

## Networking

Browsers do not support TCP/UDP sockets (yet!), so WebVM connects to the outside world through one of two backends:

- **BrowserPod**: sign in with GitHub and you are online. The quickest way to get going.
- **Tailscale**: reach your private network and, with an exit node, the public internet too.

Servers on `localhost` work without either of them, so you can start a web server in WebVM and talk to it from the same VM straight away.

> [!NOTE]
> Some low-level networking operations (especially ICMP used by `ping`) are not currently available in this environment. For connectivity checks, use `curl` or `wget`.

> [!NOTE]
> WebVM uses the first backend that connects. To switch to the other one, reload the page.

### BrowserPod

The first time a program tries to reach the Internet, for example `apt update` or `pip install`, WebVM offers to connect via BrowserPod. The program simply waits until you answer.

1.  Click "Connect via BrowserPod", either in the dialog or in the "Networking" panel from the sidebar
2.  Sign in with GitHub in the popup (allow popups for the site if your browser blocks it)
3.  That's it, the program carries on

A **Free** BrowserPod account gives you access to package managers and GitHub. Upgrade to a **Pro** account for full Internet access. Once connected, the button in the "Networking" panel takes you to your [BrowserPod dashboard](https://console.browserpod.io).

If you would rather stay offline, click "Not now" and the program gets a connection error instead. Tick "Don't show again" to stop WebVM from asking. You can still connect from the "Networking" panel at any time.

### Tailscale

#### Local network

1.  Open the "Networking" panel from the sidebar
2.  Click "Connect via Tailscale"
3.  Log in (create a free account at [tailscale.com](https://tailscale.com) if needed)
4.  Click "Connect" when prompted

WebVM now has access to all machines in your Tailscale network!

#### Internet Usage Tips

> [!TIP]
> On slower connections there may be a short delay before initialisation. Connection status is shown as a colored dot on the button: orange = local network, green = global/internet. The button text shows your Tailscale IP address once connected.

To access the public internet from WebVM, set up an **Exit Node** on another device in your Tailscale network:

1. Follow the [Tailscale Exit Node quickstart](https://tailscale.com/kb/1408/quick-guide-exit-nodes?tab=linux) (sections: "Advertise a device as an exit node")
2. WebVM automatically uses the exit node once advertised

#### Using an Auth Key

As an alternative to interactive login, add your Tailscale auth key to the URL fragment:

```
https://webvm.io/#authKey=<your-ephemeral-key>
```

This is equivalent to Tailscale's `--authkey` option.

> [!TIP]
> If you also need a custom control server, add `controlUrl` in the same URL fragment and separate values with `&`, for example: `#authKey=...&controlUrl=...`.

#### Self-Hosting Tailscale with Headscale

We also support [headscale](https://headscale.net/stable/), a selfhosted open source implementation of the Tailscale control server.
Because Headscale does not add CORS headers by default, you will need a proxy in front of it. See the [Headscale reverse proxy setup docs](https://headscale.net/stable/ref/integration/reverse-proxy/#nginx) for an example.

Once ready, add the following line to your `location /` block in your nginx config file.

```nginx
if ($http_origin = "https://yourdomain.com") {
    add_header 'Access-Control-Allow-Origin' "$http_origin";
    add_header 'Access-Control-Allow-Credentials' 'true' always;
}
```

Then access WebVM with:

```
https://yourdomain.com/#controlUrl=<your-headscale-url>
```

## Development & Customization

> [!NOTE]
> Users have root privileges by default. `sudo` is not installed though this can easily be added to the Dockerfile if needed.

### Deploy to GitHub Pages

This is a simple, beginner-friendly workflow. For local hosting and customization, see below [Local Serving & Image Configuration](#local-serving--image-configuration).

Fork the WebVM repository to deploy your own version to GitHub Pages:

<img src="/assets/fork_deploy_instructions.gif" alt="deploy_instructions_gif" width="90%">

1. **Fork the repository**
2. **Enable GitHub Pages** _via forked repository_ in Settings → Pages using "GitHub Actions" as source
3. **Run the `Deploy` workflow** from Actions
4. After completion, open the URL shown under the `deploy_to_github_pages` job

<img src="/assets/result.png" width="70%">

The same `Deploy` workflow also builds custom `.ext2` disk images from a Dockerfile. You can point it at `dockerfiles/debian_mini` or another Dockerfile, then either publish the result as a GitHub Release asset or deploy the Pages build from your fork.

> [!NOTE]
> `dockerfiles/debian_large` is too large of an image for GitHub pages.

### Local Serving & Image Configuration

#### 1. Clone the repository

```sh
git clone https://github.com/leaningtech/webvm.git
cd webvm
```

#### 2. Put your image in `custom-disk-images/`

This repository includes a persistent `custom-disk-images/` directory for local `.ext2` files.

To use the official Debian mini image, download it from Releases:

[debian_mini_20230519_5022088024.ext2](https://github.com/leaningtech/webvm/releases/download/ext2_image/debian_mini_20230519_5022088024.ext2)

You can also copy in an image you built yourself.

#### 3. Point WebVM to your local image

Edit `config_public_terminal.js`:

```js
export const diskImageUrl =
  "/custom-disk-images/debian_mini_20230519_5022088024.ext2";
export const diskImageType = "bytes";
```

#### 4. Install dependencies and build

```sh
npm install
npm run build
```

#### 5. Start Nginx and open WebVM

```sh
nginx -p . -c nginx.conf
```

Then open http://127.0.0.1:8081 and enjoy your local WebVM!

For the full Alpine desktop environment, see [leaningtech/alpine-image](https://github.com/leaningtech/alpine-image).

For more details, see [CheerpX Custom Images documentation](https://cheerpx.io/docs/guides/custom-images).

> [!TIP]
> For Python3 REPL, the `Deploy` workflow takes into account the `CMD` specified in the Dockerfile.
>
> To build a REPL you can simply change `CMD [ "/bin/bash" ]` to `CMD [ "/usr/bin/python3" ]` and deploy.

## Claude AI Integration

To access Claude AI, you need an API key. Follow these steps to get started:

#### 1. Create an account

- Visit [Anthropic Console](https://console.anthropic.com/login) and sign up with your e-mail. You'll receive a sign in link to the Anthropic Console.

#### 2. Get your API key

- Once logged in, navigate to **Get API keys**.
- Purchase the amount of credits you need. After completing the purchase, you'll be able to generate the key through the API console.

#### 3. Log in with your API key

- Navigate to your WebVM and hover over the robot icon. This will show the Claude AI Integration tab. For added convenience, you can click the pin button in the top right corner to keep the tab in place.
- You'll see a prompt where you can insert your Claude API key.

#### 4. Start using Claude AI

- Once your API key is entered, you can begin interacting with Claude AI by asking questions such as:

**"Solve the CTF challenge at `/home/user/chall1.bin.` Note that the binary reads from stdin."**

<img src="/assets/webvm_claude_ctf.gif" alt="deploy_instructions_gif" width="90%">

**Important:** Your API key is private and should never be shared. We do not have access to your key, it is only stored locally in your browser.

## Community & Support

**Report issues:** Use [GitHub Issues](https://github.com/leaningtech/webvm/issues) to report bugs or request features.

**Chat with us:** Join our [Discord community](https://discord.gg/yTNZgySKGa) to discuss WebVM, share ideas, and get help.

## Learn More

**Articles & Resources:**

- [WebVM: Server-less x86 virtual machines in the browser](https://leaningtech.com/webvm-server-less-x86-virtual-machines-in-the-browser/)
- [WebVM: Linux Virtualization in WebAssembly with Full Networking via Tailscale](https://leaningtech.com/webvm-virtual-machine-with-networking-via-tailscale/)
- [Mini.WebVM: Your own Linux box from Dockerfile, virtualized in the browser via WebAssembly](https://leaningtech.com/mini-webvm-your-linux-box-from-dockerfile-via-wasm/)
- [Crafting the Impossible: X86 Virtualization in the Browser with WebAssembly](https://www.youtube.com/watch?v=VqrbVycTXmw) — Talk at JsNation 2022

**Example Deployment:**

- [Mini.WebVM Reference](https://mini.webvm.io) — A running example deployed to GitHub Pages

**Technology Behind WebVM:**

This project is powered by:

- **[CheerpX](https://cheerpx.io/)** — x86-to-WebAssembly JIT compiler | by [Leaning Technologies](https://leaningtech.com/)
- **[xterm.js](https://xtermjs.org/)** — Web-based terminal emulator
- **[BrowserPod](https://browserpod.io/)** — Internet access with a GitHub login
- **[Tailscale](https://tailscale.com/)** — VPN networking layer
- **[lwIP](https://savannah.nongnu.org/projects/lwip/)** — TCP/IP stack, compiled for the Web via [Cheerp](https://github.com/leaningtech/cheerp-meta/)

**Versioning:**

WebVM uses the [CheerpX](https://www.npmjs.com/package/@leaningtech/cheerpx) NPM package, which is updated on every release.

Every build is immutable. If a specific version works well for you today, it will keep working forever.

## License

WebVM is released under the Apache License, Version 2.0.

You are welcome to use, modify, and redistribute the contents of this repository.

The public CheerpX deployment is provided **as-is** and is **free to use** for technological exploration, testing and use by individuals. Any other use by organizations, including non-profit, academia and the public sector, requires a license. Downloading a CheerpX build for the purpose of hosting it elsewhere is not permitted without a commercial license.

Read more [here](https://cheerpx.io/docs/licensing) about our licensing practices.

If you want to build a product on top of CheerpX/WebVM, please see our other licensing options: [CheerpX licensing](https://cheerpx.io/licensing) or get in touch: sales@leaningtech.com
