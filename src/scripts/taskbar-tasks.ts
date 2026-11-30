// Tombol di taskbar untuk setiap jendela yang sedang terbuka (seperti komputer sungguhan).
// Mendengarkan event "window:opened" / "window:closed" dari window-manager.ts.
// Klik tombol → jendela itu maju ke depan (lewat data-open-window).

export function enableTaskbarTasks(): void {
  const taskList = document.querySelector<HTMLElement>('[data-taskbar-tasks]');
  if (!taskList) return;

  const findTask = (windowId: string) =>
    taskList.querySelector<HTMLElement>(`[data-task-for="${CSS.escape(windowId)}"]`);

  document.addEventListener('window:opened', (event) => {
    const windowId = (event as CustomEvent<string>).detail;
    const windowElement = document.querySelector<HTMLElement>(`[data-window="${CSS.escape(windowId)}"]`);
    if (!windowElement || findTask(windowId)) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'os-raised os-button taskbar-task';
    button.dataset.taskFor = windowId;
    button.dataset.openWindow = windowId;

    // Pakai ikon yang sama dengan title bar jendelanya
    const icon = windowElement.querySelector('.app-icon')?.cloneNode(true);
    if (icon) button.append(icon);
    button.append(document.createTextNode(windowElement.dataset.windowTitle ?? windowId));

    taskList.append(button);
  });

  document.addEventListener('window:closed', (event) => {
    findTask((event as CustomEvent<string>).detail)?.remove();
  });
}
