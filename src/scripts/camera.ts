// "Kamera" scene meja: zoom ke satu benda (misalnya printer), lalu kembali.
// Bekerja di elemen [data-desk-camera], terpisah dari zoom scroll ke monitor
// (scene-zoom.ts) supaya keduanya tidak saling bentrok.
import { gsap } from 'gsap';

export interface Camera {
  focusOn: (target: Element, options?: { fill?: number }) => Promise<void>;
  reset: () => Promise<void>;
}

const ZOOM_DURATION = 0.9; // detik

export function createCamera({ reducedMotion }: { reducedMotion: boolean }): Camera {
  const camera = document.querySelector<HTMLElement>('[data-desk-camera]');
  const duration = reducedMotion ? 0 : ZOOM_DURATION;

  /**
   * Zoom sampai benda memenuhi sebagian layar.
   * fill = seberapa besar benda di layar (0.5 = setengah layar).
   */
  async function focusOn(target: Element, { fill = 0.55 } = {}): Promise<void> {
    if (!camera) return;

    const box = target.getBoundingClientRect();
    const viewWidth = camera.clientWidth;
    const viewHeight = camera.clientHeight;
    const scale = Math.min((viewWidth * fill) / box.width, (viewHeight * fill) / box.height);
    const centerX = box.left + box.width / 2;
    const centerY = box.top + box.height / 2;

    await gsap.to(camera, {
      transformOrigin: '0 0',
      scale,
      x: viewWidth / 2 - centerX * scale,
      y: viewHeight / 2 - centerY * scale,
      duration,
      ease: 'power3.inOut',
    });
  }

  async function reset(): Promise<void> {
    if (!camera) return;
    await gsap.to(camera, { scale: 1, x: 0, y: 0, duration, ease: 'power3.inOut' });
  }

  return { focusOn, reset };
}
