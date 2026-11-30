// Kartu ID di lanyard. Urutan saat diklik:
//   1. kamera zoom ke lanyard
//   2. kartu ID muncul besar dalam 3D (miring mengikuti mouse, bisa dibalik)
//   3. setelah ditutup: kamera zoom out
import type Lenis from 'lenis';
import { gsap } from 'gsap';
import type { Camera } from './camera';
import type { Overlay } from './overlay';
import { lockScroll, unlockScroll } from './scroll-lock';

const MAX_TILT = 14; // derajat

interface IdCardViewerOptions {
  camera: Camera;
  /** Overlay kartu ID (IdCardViewer.astro). */
  viewer: Overlay;
  lenis: Lenis | null;
  reducedMotion: boolean;
}

export function createIdCardViewer({ camera, viewer, lenis, reducedMotion }: IdCardViewerOptions) {
  // Kamera fokus ke kartu yang tergantung (bukan ke talinya)
  const lanyardCard = document.querySelector<HTMLElement>('[data-lanyard-card]');
  const card3d = viewer.element?.querySelector<HTMLElement>('[data-id-card-3d]');
  let isBusy = false;
  let isFlipped = false;

  /** Putar kartu: miring mengikuti mouse + 180° kalau sedang dibalik. */
  function rotateCard(tiltX = 0, tiltY = 0): void {
    if (!card3d) return;
    gsap.to(card3d, {
      rotateX: tiltX,
      rotateY: tiltY + (isFlipped ? 180 : 0),
      duration: 0.6,
      ease: 'power2.out',
    });
  }

  // Kartu miring mengikuti posisi mouse (efek 3D)
  if (!reducedMotion) {
    viewer.element?.addEventListener('pointermove', (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      rotateCard(-y * MAX_TILT * 2, x * MAX_TILT * 2);
    });
  }

  // Tombol / klik kartu → balik kartu
  viewer.element?.querySelectorAll('[data-flip-card]').forEach((button) =>
    button.addEventListener('click', () => {
      isFlipped = !isFlipped;
      rotateCard();
    }),
  );

  async function finishViewing(): Promise<void> {
    isFlipped = false;
    if (card3d) gsap.set(card3d, { rotateX: 0, rotateY: 0 });
    await camera.reset();
    unlockScroll(lenis);
    isBusy = false;
  }

  async function open(): Promise<void> {
    if (isBusy || !lanyardCard) return;
    isBusy = true;
    lockScroll(lenis);

    await camera.focusOn(lanyardCard, { fill: 0.55 });
    viewer.open({ onClose: finishViewing });

    // Kartu masuk sambil berputar sedikit, seperti diambil dari lanyard
    if (card3d && !reducedMotion) {
      gsap.fromTo(card3d, { rotateY: -70, rotateX: 10 }, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'back.out(1.6)' });
    }
  }

  return { open };
}
