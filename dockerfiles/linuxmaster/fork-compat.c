/*
 * CheerpX에서 fork를 많이 한 셸이 멈추는 문제를 피하는 라이브러리. /etc/ld.so.preload로 불러온다.
 * 대화형 bash는 fork를 136번쯤 하면 CheerpX가 변환한 코드 안에서 끝나지 않는 반복에 빠진다(docs/LIMITATIONS.md).
 * 그 전에 실행 파일의 코드 영역에 같은 내용을 다시 쓰면 CheerpX가 코드를 처음부터 다시 변환한다.
 */
#define _GNU_SOURCE
#include <link.h>
#include <stddef.h>
#include <sys/mman.h>
#include <sys/types.h>

#define FORKS_PER_REWRITE 50
#define PAGE_MASK 4095u

extern pid_t __fork(void);

static int rewrite_code(struct dl_phdr_info *info, size_t size, void *data)
{
	int i;

	for (i = 0; i < info->dlpi_phnum; i++) {
		const ElfW(Phdr) *ph = &info->dlpi_phdr[i];
		ElfW(Addr) start = (info->dlpi_addr + ph->p_vaddr) & ~PAGE_MASK;
		ElfW(Addr) end = (info->dlpi_addr + ph->p_vaddr + ph->p_memsz + PAGE_MASK) & ~PAGE_MASK;
		volatile int *word;

		if (ph->p_type != PT_LOAD || !(ph->p_flags & PF_X) ||
		    mprotect((void *)start, end - start, PROT_READ | PROT_WRITE | PROT_EXEC) != 0)
			continue;
		for (word = (int *)start; word < (int *)end; word++)
			*word = *word;
		mprotect((void *)start, end - start, PROT_READ | PROT_EXEC);
	}
	/* 첫 항목이 실행 파일이므로 공유 라이브러리는 건너뛴다. */
	return 1;
}

pid_t fork(void)
{
	static int forks;

	if (++forks % FORKS_PER_REWRITE == 0)
		dl_iterate_phdr(rewrite_code, NULL);
	return __fork();
}
