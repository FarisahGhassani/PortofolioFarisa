// Glitch layar CRT: sesekali (tiap 4–9 detik) layar "nyangkut" sebentar —
// bergeser, warnanya terpecah merah/biru, dan muncul pita terang.
// Hanya berjalan saat layar komputer terlihat, dan dimatikan untuk pengunjung reduced motion.

const GLITCH_CLASS = 'is-glitching';
const MIN_DELAY = 4000; // milidetik
const MAX_DELAY = 9000;

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

export function startCrtGlitches({ reducedMotion }: { reducedMotion: boolean }): void {
  const screen = document.querySelector<HTMLElement>('[data-computer]');
  if (!screen || reducedMotion) return;

  function glitchOnce(): void {
    // Lewati kalau layar komputer sedang tidak tampil
    if (!screen!.hidden) {
      screen!.classList.add(GLITCH_CLASS);
      setTimeout(() => screen!.classList.remove(GLITCH_CLASS), randomBetween(90, 220));
    }
    setTimeout(glitchOnce, randomBetween(MIN_DELAY, MAX_DELAY));
  }

  setTimeout(glitchOnce, randomBetween(MIN_DELAY, MAX_DELAY));
}
