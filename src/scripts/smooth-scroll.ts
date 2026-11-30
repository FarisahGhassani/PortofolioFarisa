// Smooth scroll dengan Lenis, disinkronkan dengan GSAP ScrollTrigger
// supaya animasi zoom ikut halus.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createSmoothScroll(): Lenis {
  const lenis = new Lenis();

  // Setiap kali Lenis scroll, beri tahu ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  // Jalankan Lenis di "jam" GSAP supaya keduanya sinkron
  gsap.ticker.add((timeInSeconds) => lenis.raf(timeInSeconds * 1000));
  gsap.ticker.lagSmoothing(0);

  return lenis;
}
