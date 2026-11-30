// Project Viewer (jendela My Projects), alurnya seperti file explorer:
//   list project → klik salah satu → detail project → tombol Back → list lagi
// Alamat browser ikut berubah ke /projects/<slug> supaya link bisa dibagikan,
// dan kembali ke / saat di list atau jendela ditutup.

const PROJECTS_WINDOW_ID = 'projects';

export interface ProjectViewer {
  select: (slug: string) => void;
}

export function createProjectViewer(): ProjectViewer {
  const viewer = document.querySelector<HTMLElement>('[data-project-viewer]');
  const listView = viewer?.querySelector<HTMLElement>('[data-project-list]');
  const detailArea = viewer?.querySelector<HTMLElement>('[data-project-detail-area]');
  const backButton = viewer?.querySelector<HTMLButtonElement>('[data-project-back]');
  const pathText = viewer?.querySelector<HTMLElement>('[data-project-path]');
  const basePath = pathText?.textContent ?? '';
  let currentSlug = '';

  const setAddress = (path: string) => {
    if (window.location.pathname !== path) history.replaceState(null, '', path);
  };

  const isViewerOpen = () => !viewer?.closest<HTMLElement>('[data-window]')?.hidden;

  /** Buka detail satu project. */
  function select(slug: string): void {
    if (!viewer || !listView || !detailArea) return;

    let selectedTitle = '';
    viewer.querySelectorAll<HTMLElement>('[data-project-detail]').forEach((detail) => {
      detail.hidden = detail.dataset.projectDetail !== slug;
      if (!detail.hidden) selectedTitle = detail.dataset.projectTitle ?? '';
    });
    if (!selectedTitle) return;

    listView.hidden = true;
    detailArea.hidden = false;
    if (backButton) backButton.disabled = false;
    if (pathText) pathText.textContent = `${basePath}\\${selectedTitle}`;

    currentSlug = slug;
    detailArea.scrollTo({ top: 0 });
    detailArea.focus({ preventScroll: true });
    if (isViewerOpen()) setAddress(`/projects/${slug}`);
  }

  /** Kembali ke list, fokus ke project yang tadi dibuka. */
  function showList(): void {
    if (!viewer || !listView || !detailArea) return;

    const lastSlug = currentSlug;
    currentSlug = '';
    detailArea.hidden = true;
    listView.hidden = false;
    if (backButton) backButton.disabled = true;
    if (pathText) pathText.textContent = basePath;

    if (isViewerOpen()) {
      setAddress('/');
      viewer.querySelector<HTMLElement>(`[data-project-select="${CSS.escape(lastSlug)}"]`)?.focus({ preventScroll: true });
    }
  }

  viewer?.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (target.closest('[data-project-back]')) {
      showList();
      return;
    }

    const projectButton = target.closest<HTMLElement>('[data-project-select]');
    if (projectButton?.dataset.projectSelect) select(projectButton.dataset.projectSelect);
  });

  // Sinkronkan alamat browser dengan buka/tutup jendela
  document.addEventListener('window:opened', (event) => {
    if ((event as CustomEvent<string>).detail === PROJECTS_WINDOW_ID && currentSlug) setAddress(`/projects/${currentSlug}`);
  });
  document.addEventListener('window:closed', (event) => {
    if ((event as CustomEvent<string>).detail !== PROJECTS_WINDOW_ID) return;
    showList();
    setAddress('/');
  });

  return { select };
}
