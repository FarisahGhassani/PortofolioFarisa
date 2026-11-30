// Jam kecil di taskbar, contoh: "9:41 PM". Diperbarui tiap 30 detik.

export function startTaskbarClock(): void {
  const clock = document.querySelector<HTMLElement>('[data-clock]');
  if (!clock) return;

  const showTime = () => {
    clock.textContent = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  showTime();
  setInterval(showTime, 30_000);
}
