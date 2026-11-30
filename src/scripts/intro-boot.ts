// Loading pembuka "Farisa's Portfolio".
// Menghitung 0 → 100% sambil menunggu foto & gambar scene selesai dimuat,
// lalu menghilang. Bisa dilewati dengan tombol "Skip".
import { gsap } from 'gsap';
import { readSessionValue, saveSessionValue } from './storage';

const INTRO_SEEN_KEY = 'farisa-intro-seen';
const FIRST_VISIT_DURATION = 2.6; // detik
const REPEAT_VISIT_DURATION = 0.5; // detik, kalau sudah pernah lihat intro di tab ini

/** Tunggu sampai satu gambar siap ditampilkan (kalau gagal dimuat, tetap lanjut). */
async function waitForImage(selector: string): Promise<void> {
  const image = document.querySelector<HTMLImageElement>(selector);
  if (!image || image.complete) return;

  try {
    await image.decode();
  } catch {
    // Gambar gagal dimuat: intro tetap lanjut.
  }
}

/** Tunggu foto di intro & gambar meja. */
const waitForImages = () => Promise.all([waitForImage('[data-intro-photo]'), waitForImage('[data-scene-image]')]);

function wait(seconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}

export async function runIntroBoot({ skip }: { skip: boolean }): Promise<void> {
  const intro = document.querySelector<HTMLElement>('[data-intro]');
  if (!intro) return;

  if (skip) {
    intro.remove();
    return;
  }

  const percentText = intro.querySelector<HTMLElement>('[data-intro-percent]');
  const progressBar = intro.querySelector<HTMLElement>('[data-intro-bar]');
  const skipButton = intro.querySelector<HTMLButtonElement>('[data-intro-skip]');

  const duration = readSessionValue(INTRO_SEEN_KEY) ? REPEAT_VISIT_DURATION : FIRST_VISIT_DURATION;
  const progress = { value: 0 };

  const showProgress = () => {
    const percent = Math.round(progress.value);
    if (percentText) percentText.textContent = String(percent);
    if (progressBar) progressBar.style.width = `${percent}%`;
  };

  // Hitung sampai 90% dulu, sisanya setelah gambar siap
  const counter = gsap.to(progress, { value: 90, duration, ease: 'power1.out', onUpdate: showProgress });

  const skipClicked = new Promise<void>((resolve) => skipButton?.addEventListener('click', () => resolve(), { once: true }));
  const loadingDone = Promise.all([waitForImages(), wait(duration)]).then(() => undefined);

  await Promise.race([loadingDone, skipClicked]);
  counter.kill();

  await gsap.to(progress, { value: 100, duration: 0.25, onUpdate: showProgress });
  await gsap.to(intro, { opacity: 0, duration: 0.5, ease: 'power2.out' });

  intro.remove();
  saveSessionValue(INTRO_SEEN_KEY, 'yes');
}
