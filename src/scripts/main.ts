// =========================================================
// main.ts — titik awal semua interaksi website.
// Di sini semua fitur dinyalakan dan dihubungkan satu sama lain.
// =========================================================
import { createCamera } from './camera';
import { startTaskbarClock } from './clock';
import { createComputerMode } from './computer-mode';
import { enableCopyButtons } from './copy-text';
import { startCrtGlitches } from './crt-glitch';
import { createIdCardViewer } from './id-card-viewer';
import { runIntroBoot } from './intro-boot';
import { toggleLamp } from './lamp';
import { createOverlay } from './overlay';
import { createPrinter } from './printer';
import { createProjectViewer } from './project-viewer';
import { createSceneZoom } from './scene-zoom';
import { createSmoothScroll } from './smooth-scroll';
import { playTyping } from './sound';
import { createStartMenu } from './start-menu';
import { enableTaskbarTasks } from './taskbar-tasks';
import { createWindowManager } from './window-manager';

const PROJECTS_WINDOW_ID = 'projects';

export function startExperience(): void {
  const experience = document.querySelector<HTMLElement>('[data-experience]');
  if (!experience) return;

  // Pengunjung yang mematikan animasi di perangkatnya
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Project yang langsung dibuka (dipakai halaman /projects/[slug])
  const initialProjectSlug = experience.dataset.initialProject ?? '';

  // Jendela tambahan yang dibuka setelah masuk komputer (misalnya klik telepon → Contact)
  let windowToOpenAfterEnter = '';

  // 1. Nyalakan semua fitur
  const lenis = reducedMotion ? null : createSmoothScroll();
  const windows = createWindowManager();
  const projectViewer = createProjectViewer();
  const startMenu = createStartMenu();
  const camera = createCamera({ reducedMotion });
  const printout = createOverlay('resume');
  const printer = createPrinter({ camera, printout, lenis, reducedMotion });
  const idCard = createIdCardViewer({ camera, viewer: createOverlay('id-card'), lenis, reducedMotion });

  // Link /projects/[slug] langsung ke desktop, tanpa layar mati & login
  const skipComputerStartup = Boolean(initialProjectSlug);

  // Desktop tampil dengan ikon shortcut; jendela hanya dibuka kalau ada yang diminta
  const computer = createComputerMode({
    lenis,
    reducedMotion,
    getScreenRect: () => zoom.getScreenRect(),
    onDesktopReady: () => {
      if (windowToOpenAfterEnter) windows.open(windowToOpenAfterEnter);
      windowToOpenAfterEnter = '';
    },
  });
  const zoom = createSceneZoom({
    lenis,
    reducedMotion,
    onReachScreen: () => computer.enter({ skipStartup: skipComputerStartup }),
  });

  startTaskbarClock();
  enableTaskbarTasks();
  enableCopyButtons();
  startCrtGlitches({ reducedMotion });

  // 2. Hubungkan tombol data-action="..." ke fungsinya
  const actions: Record<string, (trigger: HTMLElement) => void> = {
    'toggle-lamp': () => toggleLamp({ reducedMotion }),
    'type-on-keyboard': () => playTyping(),
    'print-resume': () => printer.print(),
    'open-resume': () => printout.open(),
    'view-id-card': () => idCard.open(),
    'enter-computer': (trigger) => {
      windowToOpenAfterEnter = trigger.dataset.openAfter ?? '';
      zoom.goToScreen();
    },
    'power-on': () => computer.powerOn(),
    'log-in': () => computer.logIn(),
    'exit-computer': () => {
      startMenu.close();
      windows.closeAll();
      computer.exit();
      zoom.goToDesk();
    },
  };

  document.addEventListener('click', (event) => {
    const trigger = (event.target as Element).closest<HTMLElement>('[data-action]');
    const runAction = actions[trigger?.dataset.action ?? ''];
    if (!trigger || !runAction) return;

    event.preventDefault();
    runAction(trigger);
  });

  // 3. Jalankan intro; halaman /projects/[slug] langsung masuk ke project itu
  runIntroBoot({ skip: Boolean(initialProjectSlug) || reducedMotion }).then(() => {
    if (!initialProjectSlug) return;
    projectViewer.select(initialProjectSlug);
    windowToOpenAfterEnter = PROJECTS_WINDOW_ID;
    zoom.jumpToScreen();
  });
}
