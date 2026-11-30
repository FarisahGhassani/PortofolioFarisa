// Komputer di dalam monitor punya 5 tahap, seperti komputer sungguhan:
//
//   off ──klik layar──▶ booting (BIOS) ──▶ login ──klik foto──▶ loading ──▶ desktop
//
// - "Masuk" (enter): layar komputer ditaruh tepat di atas layar monitor (CRT 4:3).
//   Kalau komputer belum pernah dinyalakan di tab ini → tampil layar mati.
//   Kalau sudah pernah menyala → langsung ke desktop.
// - "Keluar" (exit): sembunyikan layar komputer & buka kunci scroll (komputer tetap menyala).
import type Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playBootSequence, playDesktopLoader } from './boot-screen';
import type { ScreenRect } from './scene-zoom';
import { lockScroll, unlockScroll } from './scroll-lock';
import { readSessionValue, saveSessionValue } from './storage';

/** Disimpan per tab browser: komputer sudah pernah dinyalakan & login. */
const COMPUTER_ON_KEY = 'farisa-computer-on';
/** Class di <html> selama berada di dalam komputer (benda di meja jadi tidak bisa diklik). */
const INSIDE_CLASS = 'is-inside-computer';
/** Class di <html> kalau ada ruang di samping monitor untuk tombol "Back to desk". */
const SIDE_ROOM_CLASS = 'has-monitor-side-room';
/** Lebar minimal (px) di kiri monitor supaya tombol tidak menutupi layar. */
const BACK_BUTTON_ROOM = 175;

type ComputerStage = 'off' | 'booting' | 'login' | 'loading' | 'desktop';

export interface ComputerMode {
  /** skipStartup = langsung ke desktop (dipakai link /projects/[slug]). */
  enter: (options?: { skipStartup?: boolean }) => void;
  exit: () => void;
  powerOn: () => void;
  logIn: () => void;
}

interface ComputerModeOptions {
  lenis: Lenis | null;
  reducedMotion: boolean;
  /** Posisi layar monitor setelah zoom selesai (dari scene-zoom.ts). */
  getScreenRect: () => ScreenRect;
  /** Dijalankan setiap kali desktop tampil (membuka jendela My Projects). */
  onDesktopReady: () => void;
}

export function createComputerMode({ lenis, reducedMotion, getScreenRect, onDesktopReady }: ComputerModeOptions): ComputerMode {
  const computer = document.querySelector<HTMLElement>('[data-computer]');
  const powerScreen = computer?.querySelector<HTMLElement>('[data-power-screen]');
  const loginScreen = computer?.querySelector<HTMLElement>('[data-login-screen]');
  const root = document.documentElement;

  let isInside = false;
  let stage: ComputerStage = readSessionValue(COMPUTER_ON_KEY) ? 'desktop' : 'off';

  /** Taruh layar komputer tepat di atas layar monitor (dipotong kalau keluar dari viewport). */
  function fitToMonitor(): void {
    const screen = getScreenRect();
    const left = Math.max(0, screen.x);
    const top = Math.max(0, screen.y);
    const right = Math.min(window.innerWidth, screen.x + screen.width);
    const bottom = Math.min(window.innerHeight, screen.y + screen.height);
    const fillsViewport = left === 0 && top === 0 && right === window.innerWidth && bottom === window.innerHeight;

    root.style.setProperty('--crt-x', `${left}px`);
    root.style.setProperty('--crt-y', `${top}px`);
    root.style.setProperty('--crt-width', `${right - left}px`);
    root.style.setProperty('--crt-height', `${bottom - top}px`);
    root.style.setProperty('--crt-radius', fillsViewport ? '0px' : `${screen.width * 0.03}px`);
    root.classList.toggle(SIDE_ROOM_CLASS, left >= BACK_BUTTON_ROOM);
  }

  // Ukuran layar berubah → posisi monitor berubah → ukur ulang
  ScrollTrigger.addEventListener('refresh', () => {
    if (isInside) fitToMonitor();
  });

  /** Tampilkan hanya layar milik tahap saat ini (mati / login / desktop). */
  function showStage(nextStage: ComputerStage): void {
    stage = nextStage;
    root.dataset.computerStage = stage; // dipakai CSS tombol "Back to desk"
    if (powerScreen) powerScreen.hidden = stage !== 'off';
    if (loginScreen) loginScreen.hidden = stage !== 'login';
    // Kalau pengunjung keluar saat loading, jendela baru dibuka ketika masuk lagi
    if (stage === 'desktop' && isInside) onDesktopReady();
  }

  function enter({ skipStartup = false } = {}): void {
    if (isInside || !computer) return;
    isInside = true;

    lockScroll(lenis);
    fitToMonitor();
    root.classList.add(INSIDE_CLASS);
    computer.hidden = false;
    gsap.set(computer, { opacity: 1 });

    if (skipStartup) saveSessionValue(COMPUTER_ON_KEY, 'yes');
    // Lanjut dari tahap terakhir (kalau tadi keluar saat booting/login, tidak mulai dari awal)
    showStage(skipStartup ? 'desktop' : stage);
    (powerScreen && !powerScreen.hidden ? powerScreen : computer).focus({ preventScroll: true });
  }

  async function powerOn(): Promise<void> {
    if (stage !== 'off' || !computer) return;
    showStage('booting');
    await playBootSequence(computer, { reducedMotion });
    showStage('login');
    loginScreen?.querySelector<HTMLElement>('[data-action="log-in"]')?.focus({ preventScroll: true });
  }

  async function logIn(): Promise<void> {
    if (stage !== 'login' || !computer) return;
    stage = 'loading'; // mencegah klik dua kali

    await playDesktopLoader(computer, {
      reducedMotion,
      // Desktop disiapkan di balik loading, lalu loading memudar
      onFull: () => {
        saveSessionValue(COMPUTER_ON_KEY, 'yes');
        showStage('desktop');
      },
    });
  }

  function exit(): void {
    if (!isInside || !computer) return;
    isInside = false;

    root.classList.remove(INSIDE_CLASS);
    unlockScroll(lenis);
    gsap.to(computer, {
      opacity: 0,
      duration: 0.35,
      onComplete: () => {
        computer.hidden = true;
      },
    });
  }

  return { enter, exit, powerOn, logIn };
}
