// Quick View gaya presentasi: satu slide penuh layar, pindah dengan Next / Prev.
//
// Cara pindah slide:
//   tombol panah, titik, menu bar, keyboard (→ ← Space PageUp PageDown Home End),
//   scroll mouse, dan swipe kiri/kanan di HP.
//   Link/tombol dengan data-deck-go="2" langsung lompat ke slide index 2 (mulai dari 0).
//
// Transisi: slide lama bergeser keluar, slide baru masuk, lalu elemen [data-anim]
// di dalamnya muncul bergantian. Pengunjung reduced motion hanya mendapat fade singkat.
// Nomor slide disimpan di alamat (#3) supaya refresh tetap di slide yang sama.
import { gsap } from 'gsap';

const WHEEL_COOLDOWN = 900; // milidetik, supaya satu gerakan scroll = satu slide
const SWIPE_DISTANCE = 50; // piksel minimal untuk dianggap swipe

const pad = (value: number) => String(value).padStart(2, '0');

export function startQuickDeck(): void {
  const deck = document.querySelector<HTMLElement>('[data-deck]');
  const slides = [...(deck?.querySelectorAll<HTMLElement>('[data-slide]') ?? [])];
  if (!deck || slides.length === 0) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const currentText = deck.querySelector<HTMLElement>('[data-deck-current]');
  const totalText = deck.querySelector<HTMLElement>('[data-deck-total]');
  const progressBar = deck.querySelector<HTMLElement>('[data-deck-progress]');
  const statusText = deck.querySelector<HTMLElement>('[data-deck-status]');
  const labelText = deck.querySelector<HTMLElement>('[data-deck-label]');
  const menuItems = [...deck.querySelectorAll<HTMLElement>('[data-deck-menu]')];
  const prevButton = deck.querySelector<HTMLButtonElement>('[data-deck-prev]');
  const nextButton = deck.querySelector<HTMLButtonElement>('[data-deck-next]');
  const dotsBox = deck.querySelector<HTMLElement>('[data-deck-dots]');

  const isValidIndex = (index: number) => Number.isInteger(index) && index >= 0 && index < slides.length;
  const indexFromAddress = Number(window.location.hash.slice(1)) - 1;
  let current = isValidIndex(indexFromAddress) ? indexFromAddress : 0;
  let isMoving = false;

  // Titik navigasi, satu per slide
  const dots = slides.map((slide, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'deck__dot';
    dot.setAttribute('aria-label', `Go to slide ${index + 1}: ${slide.dataset.label ?? ''}`);
    dot.addEventListener('click', () => goTo(index));
    dotsBox?.append(dot);
    return dot;
  });

  /** Perbarui nomor, progress bar, titik, tombol, alamat, dan pengumuman pembaca layar. */
  function updateControls(): void {
    const slide = slides[current];
    if (currentText) currentText.textContent = pad(current + 1);
    if (totalText) totalText.textContent = pad(slides.length);
    if (progressBar) progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
    dots.forEach((dot, index) => dot.toggleAttribute('aria-current', index === current));
    dots[current]?.setAttribute('aria-current', 'step');
    if (prevButton) prevButton.disabled = current === 0;
    if (nextButton) nextButton.disabled = current === slides.length - 1;
    if (statusText) statusText.textContent = `Slide ${current + 1} of ${slides.length}: ${slide.dataset.label ?? ''}`;
    if (labelText) labelText.textContent = slide.dataset.label ?? '';

    // Menu bar: tandai bagian yang sedang dibuka (menu terakhir yang slidenya sudah dilewati)
    const activeMenu = menuItems.filter((item) => Number(item.dataset.deckMenu) <= current).pop();
    menuItems.forEach((item) => item.setAttribute('aria-current', String(item === activeMenu)));
    history.replaceState(null, '', `#${current + 1}`);
  }

  /** Animasi masuk: slide bergeser masuk, isinya muncul satu per satu. */
  function animateIn(slide: HTMLElement, direction: number): void {
    const items = slide.querySelectorAll('[data-anim]');
    const points = slide.querySelectorAll('[data-pop]'); // poin yang muncul satu per satu

    if (reducedMotion) {
      gsap.fromTo(slide, { opacity: 0 }, { opacity: 1, duration: 0.2 });
      return;
    }

    gsap.fromTo(slide, { xPercent: direction * 6, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.55, ease: 'power3.out' });
    gsap.fromTo(
      items,
      { y: 28, opacity: 0, filter: 'blur(6px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out', stagger: 0.07, delay: 0.12, clearProps: 'filter' },
    );
    if (points.length > 0) {
      gsap.fromTo(
        points,
        { x: -24, scale: 0.7, opacity: 0, transformOrigin: 'left center' },
        { x: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2.2)', stagger: 0.4, delay: 0.6, overwrite: true },
      );
    }
  }

  async function goTo(index: number): Promise<void> {
    if (!isValidIndex(index) || index === current || isMoving) return;
    isMoving = true;

    const direction = index > current ? 1 : -1;
    const from = slides[current];
    const to = slides[index];
    const focusWasInside = from.contains(document.activeElement);

    if (!reducedMotion) {
      await gsap.to(from, { xPercent: -direction * 6, opacity: 0, duration: 0.3, ease: 'power2.in' });
    }
    from.hidden = true;
    from.inert = true;
    gsap.set(from, { clearProps: 'transform,opacity' });

    to.hidden = false;
    to.inert = false;
    to.scrollTop = 0;
    current = index;
    updateControls();
    animateIn(to, direction);
    if (focusWasInside) to.focus({ preventScroll: true });

    isMoving = false;
  }

  const goNext = () => goTo(current + 1);
  const goPrev = () => goTo(current - 1);

  // Mulai mode presentasi
  deck.classList.add('deck--ready');
  slides.forEach((slide, index) => {
    slide.hidden = index !== current;
    slide.inert = index !== current;
  });
  updateControls();
  animateIn(slides[current], 0);

  prevButton?.addEventListener('click', goPrev);
  nextButton?.addEventListener('click', goNext);

  // Lompat ke slide tertentu, contoh kartu project di slide daftar project
  deck.addEventListener('click', (event) => {
    const jump = (event.target as Element).closest<HTMLElement>('[data-deck-go]');
    if (!jump) return;
    event.preventDefault();
    goTo(Number(jump.dataset.deckGo));
  });

  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const onControl = (event.target as Element).closest('button, a, input, textarea');

    if (event.key === 'ArrowRight' || event.key === 'PageDown' || (event.key === ' ' && !onControl)) {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'Home') {
      goTo(0);
    } else if (event.key === 'End') {
      goTo(slides.length - 1);
    }
  });

  // Scroll mouse: pindah slide, kecuali isi slide masih bisa di-scroll (layar pendek)
  let lastWheelTime = 0;
  deck.addEventListener(
    'wheel',
    (event) => {
      const slide = slides[current];
      const atTop = slide.scrollTop <= 0;
      const atBottom = slide.scrollTop + slide.clientHeight >= slide.scrollHeight - 2;
      if ((event.deltaY > 0 && !atBottom) || (event.deltaY < 0 && !atTop)) return;
      if (Math.abs(event.deltaY) < 20) return;

      const now = Date.now();
      if (now - lastWheelTime < WHEEL_COOLDOWN) return;
      lastWheelTime = now;
      if (event.deltaY > 0) goNext();
      else goPrev();
    },
    { passive: true },
  );

  // Swipe kiri/kanan di layar sentuh
  let touchStartX = 0;
  let touchStartY = 0;
  deck.addEventListener(
    'touchstart',
    (event) => {
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    },
    { passive: true },
  );
  deck.addEventListener(
    'touchend',
    (event) => {
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      const deltaY = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(deltaX) < SWIPE_DISTANCE || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;
      if (deltaX < 0) goNext();
      else goPrev();
    },
    { passive: true },
  );
}
