<script>
import { onMount } from "svelte";

export let title;
export let confirmText;
export let cancelText = "취소";
export let onConfirm;
export let onCancel;
let confirmButton;

onMount(() => {
  const previous = document.activeElement;
  confirmButton.focus();
  return () => previous?.focus();
});

function handleKeydown(e) {
  if (e.key === "Escape") onCancel();
  if (e.key !== "Tab") return;
  // 버튼이 두 개뿐이므로 서로 오가게 해서 초점이 뒤 화면으로 빠지지 않게 한다.
  e.preventDefault();
  const other =
    document.activeElement === confirmButton
      ? confirmButton.previousElementSibling
      : confirmButton;
  other.focus();
}
</script>

<svelte:window on:keydown={handleKeydown} />
<div class="modal-backdrop">
	<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
		<h2 id="modal-title">{title}</h2>
		<p><slot /></p>
		<div class="modal-actions">
			<button class="ctrl-btn" on:click={onCancel}>{cancelText}</button>
			<button class="ctrl-btn primary" bind:this={confirmButton} on:click={onConfirm}>{confirmText}</button>
		</div>
	</div>
</div>
