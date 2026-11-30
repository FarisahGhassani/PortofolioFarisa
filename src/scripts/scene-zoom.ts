// Zoom kamera dari meja ke layar monitor, dikendalikan oleh scroll.
//
// Ide dasarnya:
//   1. Hitung posisi & ukuran layar monitor di dalam gambar meja.
//   2. Perbesar (scale) gambar meja dengan titik pusat = tengah layar monitor.
//   3. Geser supaya tengah layar monitor ada di tengah viewport.
//   4. Saat scroll mencapai akhir → masuk ke komputer (onReachScreen).
//
// Di layar lebar, zoom berhenti saat layar CRT pas di tengah dan bingkai monitor
// masih terlihat (desktop tampil di dalam layar 4:3, terasa jadul).
// Di layar sempit (HP), layar CRT memenuhi seluruh layar supaya isinya tetap terbaca.
import type Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scenePoints, toPercentBox } from '../components/scene/scene-layout';

gsap.registerPlugin(ScrollTrigger);

const SCREEN_FIT = 0.9; // layar lebar: layar CRT setinggi 90% viewport
const ENTER_AT_PROGRESS = 0.99; // masuk komputer saat scroll hampir selesai
const REARM_BELOW_PROGRESS = 0.9; // boleh masuk lagi setelah scroll naik di bawah ini

interface SceneZoomOptions {
  lenis: Lenis | null;
  reducedMotion: boolean;
  onReachScreen: () => void;
}

export interface ScreenRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SceneZoom {
  goToScreen: () => void;
  goToDesk: () => void;
  /** Langsung lompat ke posisi zoom penuh tanpa animasi (dipakai /projects/[slug]). */
  jumpToScreen: () => void;
  /** Posisi & ukuran layar monitor di viewport SETELAH zoom selesai. */
  getScreenRect: () => ScreenRect;
}

const fullViewportRect = (): ScreenRect => ({ x: 0, y: 0, width: window.innerWidth, height: window.innerHeight });

export function createSceneZoom({ lenis, reducedMotion, onReachScreen }: SceneZoomOptions): SceneZoom {
  const section = document.querySelector<HTMLElement>('[data-desk-scroll]');
  const stage = document.querySelector<HTMLElement>('[data-scene-stage]');
  const monitorScreen = document.querySelector<HTMLElement>('[data-monitor-screen]');
  const turnOnHint = document.querySelector<HTMLElement>('[data-turn-on-hint]');
  const viewport = stage?.parentElement?.parentElement; // .desk-viewport

  // Tanpa animasi: klik monitor langsung masuk, tidak ada zoom
  if (reducedMotion || !section || !stage || !monitorScreen || !viewport) {
    return {
      goToScreen: onReachScreen,
      goToDesk: () => window.scrollTo({ top: 0 }),
      jumpToScreen: onReachScreen,
      getScreenRect: fullViewportRect,
    };
  }

  /** Hitung titik tengah layar monitor (dalam pixel stage) dan besar zoom yang dibutuhkan. */
  function measureScreen() {
    const screen = toPercentBox(scenePoints.screen);
    const stageWidth = stage!.offsetWidth;
    const stageHeight = stage!.offsetHeight;
    const viewportWidth = viewport!.clientWidth;
    const viewportHeight = viewport!.clientHeight;

    const screenWidth = (stageWidth * screen.width) / 100;
    const screenHeight = (stageHeight * screen.height) / 100;
    const centerX = (stageWidth * (screen.left + screen.width / 2)) / 100;
    const centerY = (stageHeight * (screen.top + screen.height / 2)) / 100;

    // Layar lebar → pas di dalam viewport; layar sempit → menutupi viewport
    const isWideViewport = viewportWidth / viewportHeight > 1.1;
    const scale = isWideViewport
      ? Math.min(viewportWidth / screenWidth, viewportHeight / screenHeight) * SCREEN_FIT
      : Math.max(viewportWidth / screenWidth, viewportHeight / screenHeight) * 1.02;

    // Stage selalu di tengah viewport (lihat CSS .desk-stage)
    const stageLeft = (viewportWidth - stageWidth) / 2;
    const stageTop = (viewportHeight - stageHeight) / 2;

    return {
      centerX,
      centerY,
      scale,
      moveX: viewportWidth / 2 - (stageLeft + centerX),
      moveY: viewportHeight / 2 - (stageTop + centerY),
      // Setelah zoom, layar monitor tepat di tengah viewport dengan ukuran ini
      finalScreen: {
        x: viewportWidth / 2 - (screenWidth * scale) / 2,
        y: viewportHeight / 2 - (screenHeight * scale) / 2,
        width: screenWidth * scale,
        height: screenHeight * scale,
      },
    };
  }

  // Titik pusat zoom = tengah layar monitor (dihitung ulang saat ukuran layar berubah)
  const setZoomOrigin = () => {
    const { centerX, centerY } = measureScreen();
    gsap.set(stage, { transformOrigin: `${centerX}px ${centerY}px` });
  };
  setZoomOrigin();
  ScrollTrigger.addEventListener('refreshInit', setZoomOrigin);

  let canEnter = true;

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      invalidateOnRefresh: true,
      onUpdate: ({ progress }) => {
        // dipakai CSS tombol Quick View: di tengah sebelum zoom, pindah ke pojok saat zoom
        document.documentElement.classList.toggle('is-zooming', progress > 0.04);
        if (progress < REARM_BELOW_PROGRESS) canEnter = true;
        if (canEnter && progress >= ENTER_AT_PROGRESS) {
          canEnter = false;
          onReachScreen();
        }
      },
    },
  });

  timeline
    .to(turnOnHint, { opacity: 0, duration: 0.1 }, 0)
    .to(
      stage,
      {
        scale: () => measureScreen().scale,
        x: () => measureScreen().moveX,
        y: () => measureScreen().moveY,
        ease: 'power2.inOut',
        duration: 1,
      },
      0,
    )
    // Layar CRT "menyala" (masih gelap, siap booting)
    .to(monitorScreen, { opacity: 1, duration: 0.3 }, 0.6);

  const scrollTo = (position: number, duration: number) => {
    if (lenis) lenis.scrollTo(position, { duration });
    else window.scrollTo({ top: position, behavior: 'smooth' });
  };

  const screenScrollPosition = () => timeline.scrollTrigger?.end ?? section.offsetHeight;

  return {
    goToScreen: () => scrollTo(screenScrollPosition(), 2),
    goToDesk: () => scrollTo(0, 1.6),
    jumpToScreen: () => {
      if (lenis) lenis.scrollTo(screenScrollPosition(), { immediate: true, force: true });
      else window.scrollTo({ top: screenScrollPosition() });
      timeline.scrollTrigger?.update();
      timeline.progress(1);
      onReachScreen();
    },
    getScreenRect: () => measureScreen().finalScreen,
  };
}
