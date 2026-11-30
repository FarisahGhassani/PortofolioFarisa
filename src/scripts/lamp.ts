// Lampu meja = saklar tema.
// Lampu nyala → data-lamp="on",  data-theme="light"
// Lampu mati  → data-lamp="off", data-theme="dark"
// Semua warna terang/gelap di CSS membaca atribut ini.
import { gsap } from 'gsap';
import { saveValue } from './storage';

/** Kunci penyimpanan. Dipakai juga di BaseLayout (script awal sebelum halaman tampil). */
export const LAMP_STORAGE_KEY = 'farisa-lamp';

type LampState = 'on' | 'off';

function getLampState(): LampState {
  return document.documentElement.dataset.lamp === 'off' ? 'off' : 'on';
}

function applyLampState(state: LampState): void {
  const root = document.documentElement;
  root.dataset.lamp = state;
  root.dataset.theme = state === 'on' ? 'light' : 'dark';
  saveValue(LAMP_STORAGE_KEY, state);
}

/** Efek lampu berkedip sebentar saat dinyalakan, seperti lampu sungguhan. */
function flickerLampLight(): void {
  const lights = document.querySelectorAll('[data-lamp-light]');

  gsap
    .timeline({ onComplete: () => gsap.set(lights, { clearProps: 'opacity' }) })
    .set(lights, { opacity: 0 })
    .to(lights, { opacity: 0.8, duration: 0.05 })
    .to(lights, { opacity: 0.15, duration: 0.08 })
    .to(lights, { opacity: 1, duration: 0.35 });
}

export function toggleLamp({ reducedMotion }: { reducedMotion: boolean }): void {
  const nextState: LampState = getLampState() === 'on' ? 'off' : 'on';
  applyLampState(nextState);

  if (nextState === 'on' && !reducedMotion) {
    flickerLampLight();
  }
}
