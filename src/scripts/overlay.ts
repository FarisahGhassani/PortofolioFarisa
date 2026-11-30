// Overlay = lapisan layar penuh di atas scene (dipakai lembar CV & kartu ID 3D).
//
// Cara pakai di HTML:
//   <div data-overlay="resume" hidden>          → wadah overlay (layar gelap)
//     <div data-overlay-panel>…</div>           → isi yang muncul dengan animasi
//     <button data-overlay-close>Close</button> → tombol tutup
//   </div>
// Ditutup juga dengan tombol Escape atau klik di area gelap.
import { gsap } from 'gsap';

export interface Overlay {
  /** onClose dipanggil setelah overlay tertutup (misalnya untuk zoom out kamera). */
  open: (options?: { onClose?: () => void }) => void;
  close: () => void;
  element: HTMLElement | null;
}

export function createOverlay(name: string): Overlay {
  const element = document.querySelector<HTMLElement>(`[data-overlay="${name}"]`);
  const panel = element?.querySelector<HTMLElement>('[data-overlay-panel]');
  let afterClose: (() => void) | undefined;

  function open({ onClose }: { onClose?: () => void } = {}): void {
    if (!element || !panel) return;

    afterClose = onClose;
    element.hidden = false;
    element.scrollTop = 0;

    gsap.fromTo(element, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(panel, { y: 60, scale: 0.9 }, { y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.4)' });
    element.querySelector<HTMLElement>('[data-overlay-close]')?.focus({ preventScroll: true });
  }

  function close(): void {
    if (!element || element.hidden) return;

    gsap.to(element, {
      opacity: 0,
      duration: 0.25,
      onComplete: () => {
        element.hidden = true;
        afterClose?.();
        afterClose = undefined;
      },
    });
  }

  element?.querySelectorAll('[data-overlay-close]').forEach((button) => button.addEventListener('click', close));

  // Klik di area gelap (bukan di isi overlay) juga menutup
  element?.addEventListener('click', (event) => {
    if (event.target === element) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });

  return { open, close, element };
}
