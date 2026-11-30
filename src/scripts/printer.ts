// Printer di meja. Urutan saat diklik:
//   1. kamera zoom ke printer
//   2. kertas keluar pelan-pelan (tanpa bunyi)
//   3. lembar CV (PDF asli) muncul, lalu Download PDF / Close
//   4. setelah ditutup: kertas masuk lagi, kamera zoom out
import type Lenis from 'lenis';
import { gsap } from 'gsap';
import type { Camera } from './camera';
import type { Overlay } from './overlay';
import { lockScroll, unlockScroll } from './scroll-lock';

const PRINT_DURATION = 1.8; // detik

interface PrinterOptions {
  camera: Camera;
  /** Overlay lembar CV (ResumePrintout.astro). */
  printout: Overlay;
  lenis: Lenis | null;
  reducedMotion: boolean;
}

export function createPrinter({ camera, printout, lenis, reducedMotion }: PrinterOptions) {
  const paper = document.querySelector<HTMLElement>('[data-printer-paper]');
  const printerSpot = document.querySelector<HTMLElement>('[data-action="print-resume"]');
  let isBusy = false;

  async function finishPrinting(): Promise<void> {
    if (paper) gsap.set(paper, { clearProps: 'transform' }); // kertas kembali ke dalam printer
    await camera.reset();
    unlockScroll(lenis);
    isBusy = false;
  }

  async function print(): Promise<void> {
    if (isBusy || !paper || !printerSpot) return;
    isBusy = true;
    lockScroll(lenis);

    await camera.focusOn(printerSpot, { fill: 0.6 });

    // steps() membuat kertas maju patah-patah seperti printer sungguhan
    await gsap.to(paper, { y: 0, duration: reducedMotion ? 0 : PRINT_DURATION, ease: 'steps(14)' });

    printout.open({ onClose: finishPrinting });
  }

  return { print };
}
