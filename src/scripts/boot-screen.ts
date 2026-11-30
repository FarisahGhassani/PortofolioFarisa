// Urutan komputer menyala (dipanggil saat layar mati diklik):
//   1. layar "menyala" seperti TV tabung: garis putih tipis yang melebar
//   2. teks BIOS muncul baris per baris di layar hitam
// Setelah itu computer-mode.ts menampilkan layar login. Tanpa bunyi.
import { gsap } from 'gsap';

const wait = (seconds: number) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));

/** Efek layar tabung menyala: dari garis tipis jadi penuh. */
async function powerOnCrt(screen: HTMLElement): Promise<void> {
  await gsap
    .timeline()
    .fromTo(screen, { scaleX: 0.4, scaleY: 0.006, filter: 'brightness(5)' }, { scaleX: 1, duration: 0.18, ease: 'power2.out' })
    .to(screen, { scaleY: 1, duration: 0.22, ease: 'power2.out' })
    .to(screen, { filter: 'brightness(1)', duration: 0.3 })
    .set(screen, { clearProps: 'transform,filter' });
}

export async function playBootSequence(screen: HTMLElement, { reducedMotion }: { reducedMotion: boolean }): Promise<void> {
  const bootScreen = screen.querySelector<HTMLElement>('[data-boot-screen]');
  if (!bootScreen) return;

  const lines = [...bootScreen.querySelectorAll<HTMLElement>('[data-boot-line]')];
  lines.forEach((line) => (line.style.opacity = '0'));
  bootScreen.hidden = false;
  gsap.set(bootScreen, { opacity: 1 });

  if (!reducedMotion) await powerOnCrt(screen);

  // Baris BIOS muncul satu per satu
  for (const line of lines) {
    await wait(reducedMotion ? 0 : 0.18);
    line.style.opacity = '1';
  }
  await wait(reducedMotion ? 0.2 : 0.6);

  await gsap.to(bootScreen, { opacity: 0, duration: reducedMotion ? 0 : 0.3 });
  bootScreen.hidden = true;
}

const DESKTOP_LOADER_DURATION = 2.4; // detik

/** Loading berfoto (tampilan sama dengan loading pembuka) sebelum desktop terbuka. */
export async function playDesktopLoader(
  screen: HTMLElement,
  { reducedMotion, onFull }: { reducedMotion: boolean; onFull: () => void },
): Promise<void> {
  const loader = screen.querySelector<HTMLElement>('[data-desktop-loader]');
  if (!loader) {
    onFull();
    return;
  }

  const percentText = loader.querySelector<HTMLElement>('[data-intro-percent]');
  const progressBar = loader.querySelector<HTMLElement>('[data-intro-bar]');
  const progress = { value: 0 };
  const showProgress = () => {
    const percent = Math.round(progress.value);
    if (percentText) percentText.textContent = String(percent);
    if (progressBar) progressBar.style.width = `${percent}%`;
  };

  showProgress();
  loader.hidden = false;
  await gsap.fromTo(loader, { opacity: 0 }, { opacity: 1, duration: reducedMotion ? 0 : 0.3 });
  await gsap.to(progress, {
    value: 100,
    duration: reducedMotion ? 0 : DESKTOP_LOADER_DURATION,
    ease: 'power1.inOut',
    onUpdate: showProgress,
  });

  onFull();
  await gsap.to(loader, { opacity: 0, duration: reducedMotion ? 0 : 0.45, ease: 'power2.out' });
  loader.hidden = true;
}
