// Kunci / buka scroll halaman.
// Dipakai saat masuk komputer dan saat zoom ke printer.
import type Lenis from 'lenis';

const LOCK_CLASS = 'is-scroll-locked';

export function lockScroll(lenis: Lenis | null): void {
  document.documentElement.classList.add(LOCK_CLASS);
  lenis?.stop();
}

export function unlockScroll(lenis: Lenis | null): void {
  document.documentElement.classList.remove(LOCK_CLASS);
  lenis?.start();
}
