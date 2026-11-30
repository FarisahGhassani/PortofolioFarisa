// Bentuk (tipe) semua data konten website.
// Nanti data ini diisi lewat Keystatic, tapi bentuknya tetap sama,
// jadi komponen tidak perlu diubah.

export interface SocialLink {
  label: string;
  url: string;
}

export interface Profile {
  fullName: string;
  nickname: string;
  role: string;
  /** Status saat ini, tampil di kartu ID lanyard. Contoh "Informatics Graduate". */
  currentStatus: string;
  tagline: string;
  /** Ringkasan profesional dari CV (pembuka slide Get to know me di Quick View). */
  summary: string;
  /** 1-2 kalimat (Quick View, kartu ID, lembar CV cadangan). */
  shortBio: string;
  /** Isi jendela About Me. */
  whyIT: string;
  lookingFor: string;
  availability: string;
  howIWork: string;
  motto: string;
  mottoLine: string;
  outsideWork: string;
  /** Dipakai sebagai label di Quick View (slide penutup & hobi). */
  targetRoles: string[];
  targetIndustries: string[];
  hobbies: string[];
  location: string;
  email: string;
  /** Foto persegi kepala–bahu (login, Quick View). */
  photo: ImageMetadata;
  /** Foto setengah badan tanpa background (loading pembuka, Quick View). */
  halfBodyPhoto: ImageMetadata;
  /** Foto formal tanpa latar (slide Get to know me di Quick View). */
  formalCutoutPhoto: ImageMetadata;
  /** Foto formal berlatar asli (kartu ID lanyard). */
  formalPhoto: ImageMetadata;
  resumeUrl: string;
  socials: SocialLink[];
}

export interface Specialization {
  id: string;
  title: string;
  description: string;
  /** Aplikasi & tools (tampil dengan logo, lihat tool-logos.ts). */
  tools: string[];
  /** Metode & framework kerja (tanpa logo), contoh UML, Agile, COBIT 2019. */
  methods: string[];
}

export interface ProjectLinks {
  github?: string;
  demo?: string;
  video?: string;
}

/** Satu poin di bagian Process / Features. */
export interface ProjectPoint {
  title: string;
  text: string;
}

export interface ProjectScreenshot {
  image: ImageMetadata;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  year: number;
  category: string;
  summary: string;
  /** Overview: kalimat pertama tampil tebal. */
  description: string[];
  role: string;
  /** Bentuk kerjanya, contoh "Solo, end to end". */
  work: string;
  /** Isi bagian My role, cukup 1 kalimat. */
  myPart: string;
  techStack: string[];
  /** Kegunaan tiap tech di bagian How it's built, contoh { MySQL: 'Stores the data.' }. */
  techUse?: Record<string, string>;
  process?: ProjectPoint[];
  features?: ProjectPoint[];
  result?: string;
  thumbnail: ImageMetadata;
  /** Gambar pertama jadi cover di atas, sisanya masuk bagian Screenshots. */
  screenshots?: ProjectScreenshot[];
  links: ProjectLinks;
  /** Ditampilkan kalau demo tidak bisa dibuka, misalnya "Demo not available". */
  demoNote?: string;
  featured: boolean;
}

export type JourneyType = 'education' | 'experience' | 'organization' | 'certificate';

export interface JourneyItem {
  /** Foto di src/content/photos/ diawali journey-<id> (lihat src/data/photos.ts). */
  id: string;
  type: JourneyType;
  /** Nama singkat untuk judul di Quick View. Kalau kosong, dipakai bagian pertama `place`. */
  name?: string;
  title: string;
  place: string;
  period: string;
  /** Poin pencapaian / tanggung jawab (jendela Journey & Quick View). Kosongkan untuk sertifikat. */
  points: string[];
}

/** Soft skill + bukti nyatanya (jendela Specializations). */
export interface SoftSkill {
  title: string;
  proof: string;
}

export interface Language {
  name: string;
  level: string;
}

export type AppIconName = 'projects' | 'about' | 'specializations' | 'journey' | 'resume' | 'contact' | 'quick-view';

/** Apa yang terjadi saat ikon desktop / item start menu diklik. */
export type ShortcutAction =
  | { kind: 'window'; windowId: string }
  | { kind: 'action'; actionName: string }
  | { kind: 'link'; href: string };

export interface DesktopShortcut {
  label: string;
  icon: AppIconName;
  action: ShortcutAction;
}
