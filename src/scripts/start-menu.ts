// Menu utama: dibuka dengan tombol "Menu" di taskbar, tertutup saat klik di luar / pilih item / Escape.

export interface StartMenu {
  close: () => void;
}

export function createStartMenu(): StartMenu {
  const menu = document.querySelector<HTMLElement>('[data-start-menu]');
  const startButton = document.querySelector<HTMLButtonElement>('[data-start-toggle]');

  function setOpen(isOpen: boolean): void {
    if (!menu || !startButton) return;
    menu.hidden = !isOpen;
    startButton.setAttribute('aria-expanded', String(isOpen));
  }

  const close = () => setOpen(false);

  document.addEventListener('click', (event) => {
    if (!menu || !startButton) return;
    const target = event.target as Element;

    if (startButton.contains(target)) {
      setOpen(menu.hidden);
      return;
    }

    // Klik item menu atau klik di luar menu → tutup
    const clickedMenuItem = menu.contains(target) && target.closest('a, button');
    if (clickedMenuItem || !menu.contains(target)) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });

  return { close };
}
