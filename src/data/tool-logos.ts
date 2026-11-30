// Logo aplikasi untuk jendela Specializations, dari paket "simple-icons" (lisensi CC0).
// Kunci di sini harus sama persis dengan nama tool di specializations.ts.
// Tool yang tidak ada di daftar ini (misalnya Bizagi Modeler, Katalon) tampil sebagai huruf depannya.
// Cari logo lain di https://simpleicons.org lalu tambahkan import-nya di bawah.
import type { SimpleIcon } from 'simple-icons';
import {
  siBootstrap,
  siDiagramsdotnet,
  siFigma,
  siGithub,
  siInstagram,
  siLaravel,
  siMysql,
  siNextdotjs,
  siPhp,
  siPostman,
  siPrisma,
  siReact,
  siSqlite,
  siTailwindcss,
  siTrello,
  siTypescript,
} from 'simple-icons';

export const toolLogos: Record<string, SimpleIcon> = {
  Laravel: siLaravel,
  PHP: siPhp,
  'Next.js': siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  'Tailwind CSS': siTailwindcss,
  Bootstrap: siBootstrap,
  Prisma: siPrisma,
  MySQL: siMysql,
  SQLite: siSqlite,
  'draw.io': siDiagramsdotnet,
  Figma: siFigma,
  Trello: siTrello,
  Postman: siPostman,
  // Logo sosial media untuk slide Contact di Quick View (LinkedIn tidak ada di simple-icons)
  GitHub: siGithub,
  Instagram: siInstagram,
};
