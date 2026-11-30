// Pengatur jendela: buka, tutup, fokus (paling depan), dan drag.
//
// Cara pakai di HTML:
//   <button data-open-window="about">   → buka jendela id "about"
//   <button data-close-window>          → tutup jendela tempat tombol ini berada
//   <section data-window="about">       → elemen jendelanya (lihat OsWindow.astro)
//
// Setiap kali jendela dibuka/ditutup, dikirim event "window:opened" / "window:closed"
// (detail = id jendela), supaya fitur lain bisa ikut bereaksi.
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';

gsap.registerPlugin(Draggable);

const MOBILE_QUERY = '(max-width: 767px)';
const CASCADE_STEP = 28; // jarak geser tiap jendela baru supaya tidak menumpuk persis
const CLEAN_SCREEN_WINDOW = 'projects'; // efek CRT mati saat jendela ini paling depan
const CLEAN_SCREEN_CLASS = 'is-clean-screen';

export interface WindowManager {
  open: (windowId: string) => void;
  close: (windowId: string) => void;
  closeAll: () => void;
}

export function createWindowManager(): WindowManager {
  const layer = document.querySelector<HTMLElement>('[data-window-layer]');
  let highestZIndex = 10;
  let openedCount = 0;

  const findWindow = (windowId: string) =>
    document.querySelector<HTMLElement>(`[data-window="${CSS.escape(windowId)}"]`);

  const findOpenWindows = () => [...document.querySelectorAll<HTMLElement>('[data-window]:not([hidden])')];

  const isMobile = () => window.matchMedia(MOBILE_QUERY).matches;

  const announce = (eventName: 'window:opened' | 'window:closed', windowId: string) =>
    document.dispatchEvent(new CustomEvent(eventName, { detail: windowId }));

  /** Bawa jendela ke paling depan. */
  function bringToFront(windowElement: HTMLElement): void {
    highestZIndex += 1;
    windowElement.style.zIndex = String(highestZIndex);
    updateScreenEffects();
  }

  /** Screenshot project harus jelas, jadi efek retro dimatikan selama My Projects di depan. */
  function updateScreenEffects(): void {
    const isCleanScreen = findFrontWindow()?.dataset.window === CLEAN_SCREEN_WINDOW;
    document.querySelector('[data-computer]')?.classList.toggle(CLEAN_SCREEN_CLASS, isCleanScreen);
  }

  /** Taruh jendela di tengah layar komputer, sedikit bergeser dari jendela sebelumnya. */
  function placeInCenter(windowElement: HTMLElement): void {
    if (!layer) return;
    const offset = (openedCount % 4) * CASCADE_STEP;
    const maxLeft = layer.clientWidth - windowElement.offsetWidth - 8;
    const maxTop = layer.clientHeight - windowElement.offsetHeight - 8;
    const left = Math.min(maxLeft, (layer.clientWidth - windowElement.offsetWidth) / 2 + offset);
    const top = Math.min(maxTop, (layer.clientHeight - windowElement.offsetHeight) / 2 + offset);

    windowElement.style.left = `${Math.max(8, left)}px`;
    windowElement.style.top = `${Math.max(8, top)}px`;
  }

  /** Aktifkan drag lewat title bar (hanya di layar besar). */
  function enableDragging(windowElement: HTMLElement): void {
    const handle = windowElement.querySelector<HTMLElement>('[data-window-handle]');
    if (!handle || !layer || windowElement.dataset.draggable === 'ready') return;

    Draggable.create(windowElement, {
      trigger: handle,
      bounds: layer,
      dragClickables: false,
      onPress: () => bringToFront(windowElement),
    });
    windowElement.dataset.draggable = 'ready';
  }

  function open(windowId: string): void {
    const windowElement = findWindow(windowId);
    if (!windowElement) return;

    const wasHidden = windowElement.hidden;
    windowElement.hidden = false;
    bringToFront(windowElement);

    if (wasHidden) {
      if (!isMobile()) {
        placeInCenter(windowElement);
        enableDragging(windowElement);
      }
      openedCount += 1;
      gsap.fromTo(windowElement, { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.22, ease: 'back.out(1.8)' });
      announce('window:opened', windowId);
    }

    windowElement.focus({ preventScroll: true });
  }

  function close(windowId: string): void {
    const windowElement = findWindow(windowId);
    if (!windowElement || windowElement.hidden) return;

    windowElement.hidden = true;
    updateScreenEffects();
    announce('window:closed', windowId);
  }

  /** Tutup semua jendela (dipakai saat kembali ke meja). */
  function closeAll(): void {
    findOpenWindows().forEach((windowElement) => close(windowElement.dataset.window ?? ''));
  }

  /** Jendela terbuka yang paling depan (untuk tombol Escape). */
  function findFrontWindow(): HTMLElement | null {
    return findOpenWindows().sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0] ?? null;
  }

  // Satu pendengar klik untuk semua tombol buka/tutup
  document.addEventListener('click', (event) => {
    const target = event.target as Element;

    const openTrigger = target.closest<HTMLElement>('[data-open-window]');
    if (openTrigger?.dataset.openWindow) {
      open(openTrigger.dataset.openWindow);
      return;
    }

    const closeTrigger = target.closest<HTMLElement>('[data-close-window]');
    const windowToClose = closeTrigger?.closest<HTMLElement>('[data-window]');
    if (windowToClose?.dataset.window) close(windowToClose.dataset.window);
  });

  // Klik di dalam jendela → jendela itu maju ke depan
  document.addEventListener('pointerdown', (event) => {
    const clickedWindow = (event.target as Element).closest<HTMLElement>('[data-window]');
    if (clickedWindow) bringToFront(clickedWindow);
  });

  // Tombol Escape menutup jendela paling depan
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const frontWindow = findFrontWindow();
    if (frontWindow?.dataset.window) close(frontWindow.dataset.window);
  });

  return { open, close, closeAll };
}
