/*
 * CheerpX에서 rpm, yum, dnf로 패키지를 설치하기 위한 라이브러리. CentOS 7 이미지의 /etc/ld.so.preload로 불러온다.
 * - CheerpX에 없는 utime 시스템 호출을 utimensat으로 바꾼다.
 * - CheerpX가 CPU를 i386으로 알려 i686 패키지가 거부되므로 i686으로 바꾼다.
 */
#define _GNU_SOURCE
#include <fcntl.h>
#include <string.h>
#include <sys/stat.h>
#include <sys/syscall.h>
#include <sys/utsname.h>
#include <unistd.h>
#include <utime.h>

int utime(const char *path, const struct utimbuf *times)
{
	struct timespec ts[2] = {{0, 0}, {0, 0}};

	if (times == NULL)
		return utimensat(AT_FDCWD, path, NULL, 0);
	ts[0].tv_sec = times->actime;
	ts[1].tv_sec = times->modtime;
	return utimensat(AT_FDCWD, path, ts, 0);
}

int uname(struct utsname *name)
{
	int ret = syscall(SYS_uname, name);

	if (ret == 0)
		strcpy(name->machine, "i686");
	return ret;
}
