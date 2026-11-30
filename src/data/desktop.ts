// Ikon di desktop & item di start menu.
// Tambah / hapus cukup di sini, komponen akan mengikuti.
import type { DesktopShortcut } from './types';

/** Ikon di desktop. My Projects paling atas karena itu fokus utama. */
export const desktopShortcuts: DesktopShortcut[] = [
  { label: 'My Projects', icon: 'projects', action: { kind: 'window', windowId: 'projects' } },
  { label: 'About Me', icon: 'about', action: { kind: 'window', windowId: 'about' } },
  { label: 'Specializations', icon: 'specializations', action: { kind: 'window', windowId: 'specializations' } },
  { label: 'Journey', icon: 'journey', action: { kind: 'window', windowId: 'journey' } },
  { label: 'Resume', icon: 'resume', action: { kind: 'action', actionName: 'open-resume' } },
  { label: 'Contact', icon: 'contact', action: { kind: 'window', windowId: 'contact' } },
];

/** Start menu = semua ikon desktop + Quick View. */
export const startMenuShortcuts: DesktopShortcut[] = [
  ...desktopShortcuts,
  { label: 'Quick View', icon: 'quick-view', action: { kind: 'link', href: '/quick' } },
];
