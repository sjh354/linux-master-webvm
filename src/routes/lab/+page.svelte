<script>
import { onMount } from "svelte";
import Lab from "$lib/lab/Lab.svelte";

const title = "리눅스마스터 2급 실습";
// 이미지 확인과 VM 부팅은 브라우저에서만 가능하다.
let mounted = false;
onMount(() => {
  document.documentElement.lang = "ko";
  document.title = title;
  mounted = true;
});
</script>

{#if mounted}
	<Lab />
{/if}
