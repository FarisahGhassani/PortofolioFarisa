// Tumpukan screenshot project di Quick View, dikocok seperti kartu.
//
// HTML (lihat src/pages/quick.astro):
//   <button data-shot-stack>                ← seluruh tumpukan bisa diklik / Enter / Space
//     <figure data-shot data-caption="...">  ← satu kartu screenshot (yang terakhir = paling atas)
//   </button>
//   <p data-shot-caption></p>               ← keterangan kartu teratas
//   <span data-shot-count></span>           ← "1 / 3"
//
// Klik → kartu teratas terlempar ke kanan, pindah ke paling bawah tumpukan, lalu masuk lagi.
// Posisi miring tiap lapisan diatur CSS (nth-last-child), jadi di sini cukup ubah urutan DOM.
import { gsap } from 'gsap';

export function enableShotStacks(): void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll<HTMLElement>('[data-shot-stack]').forEach((stack) => {
    const wrapper = stack.parentElement;
    const caption = wrapper?.querySelector<HTMLElement>('[data-shot-caption]');
    const count = wrapper?.querySelector<HTMLElement>('[data-shot-count]');
    const total = stack.querySelectorAll('[data-shot]').length;
    let shown = 1; // nomor screenshot yang sedang di atas
    let isMoving = false;

    const topCard = () => stack.querySelector<HTMLElement>('[data-shot]:last-of-type');

    function updateInfo(): void {
      if (caption) caption.textContent = topCard()?.dataset.caption ?? '';
      if (count) count.textContent = `${shown} / ${total}`;
    }

    async function shuffle(): Promise<void> {
      const card = topCard();
      if (!card || total < 2 || isMoving) return;
      isMoving = true;

      if (!reducedMotion) {
        await gsap.to(card, { x: '115%', rotation: 14, duration: 0.32, ease: 'power2.in' });
      }
      stack.prepend(card); // pindah ke paling bawah tumpukan
      shown = (shown % total) + 1;
      updateInfo();
      if (!reducedMotion) {
        await gsap.to(card, { x: 0, rotation: 0, duration: 0.38, ease: 'power2.out' });
      }
      gsap.set(card, { clearProps: 'transform' });

      isMoving = false;
    }

    stack.addEventListener('click', shuffle);
    updateInfo();
  });
}
