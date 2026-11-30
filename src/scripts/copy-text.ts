// Tombol salin: <button data-copy-text="hello@farisa.dev">Copy</button>
// Setelah diklik, label berubah jadi "Copied!" sebentar.

const FEEDBACK_DURATION = 1500; // milidetik

export function enableCopyButtons(): void {
  document.addEventListener('click', async (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-copy-text]');
    if (!button?.dataset.copyText) return;

    const originalLabel = button.textContent;

    try {
      await navigator.clipboard.writeText(button.dataset.copyText);
      button.textContent = 'Copied!';
    } catch {
      button.textContent = 'Copy failed';
    }

    setTimeout(() => {
      button.textContent = originalLabel;
    }, FEEDBACK_DURATION);
  });
}
