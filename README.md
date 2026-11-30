# Portofolio Farisa — "Farisa's Desk"

Website portofolio dengan konsep **meja kerja cubicle tahun 2000-an**.
Pengunjung scroll → kamera zoom masuk ke monitor → menjelajah komputer (fokus utama: **My Projects**).

## Cara menjalankan

| Perintah | Fungsi |
| --- | --- |
| `npm install` | Pasang semua library (cukup sekali, atau setelah `package.json` berubah) |
| `npm run dev` | Jalankan website di `http://localhost:4321` (biarkan terminal tetap terbuka) |
| `npm run build` | Buat versi siap online ke folder `dist/` |

## Peta folder (yang penting saja)

```text
design/                     referensi desain (moodboard, master scene, gambar asli) — tidak ikut website
public/
├── resume/                 file CV (PDF) yang bisa diunduh
├── wallpaper/              wallpaper desktop pixel (langit biru + bukit hijau)
└── cursors/                kursor panah & tangan pixel
src/
├── data/                   SEMUA ISI WEBSITE ada di sini (profil, project, dll.)
├── assets/
│   ├── scene/              gambar meja, lampu, lanyard (+ spare/ untuk cadangan)
│   └── placeholders/       gambar sementara (foto profil, thumbnail project)
├── components/
│   ├── intro/              layar "welcome" dengan foto
│   ├── scene/              scene meja: lampu, printer, lanyard, keyboard, telepon
│   ├── desktop/            layar komputer CRT: booting, ikon, jendela, taskbar, start menu
│   ├── windows/            isi jendela: My Projects, About Me, Specializations, Journey, Contact
│   ├── resume/             lembar CV hasil print
│   └── quick/              bagian halaman Quick View
├── scripts/                interaksi & animasi (satu file = satu fitur)
├── layouts/                kerangka HTML dasar
├── pages/                  halaman: / , /quick , /projects/[slug]
└── styles/                 global.css (warna & font), os-ui.css (gaya komputer 2000-an)
```

## Mau ubah apa? Buka file ini

| Mau ubah | File |
| --- | --- |
| Nama, bio, email, sosmed, CV | `src/data/profile.ts` |
| Daftar project | `src/data/projects.ts` |
| Spesialisasi & tools | `src/data/specializations.ts` |
| Pendidikan / pengalaman | `src/data/journey.ts` |
| Ikon desktop & start menu | `src/data/desktop.ts` |
| Posisi benda di meja | `src/components/scene/scene-layout.ts` |
| Warna & font | `src/styles/global.css`, `src/styles/os-ui.css` |
| Bunyi keyboard & printer | `src/scripts/sound.ts` |
| Teks layar booting | `src/components/desktop/BootScreen.astro` |
| Efek glitch layar | `src/scripts/crt-glitch.ts`, CSS di `ComputerScreen.astro` |
| Ikon pixel | `src/components/desktop/AppIcon.astro` |

## Cara kerja interaksi (wiring)

Semua interaksi memakai **atribut HTML**, jadi mudah ditelusuri:

| Atribut | Artinya |
| --- | --- |
| `data-open-window="about"` | klik → buka jendela dengan id `about` |
| `data-close-window` | klik → tutup jendela tempat tombol ini berada |
| `data-action="toggle-lamp"` | klik → lampu nyala/mati (tema terang/gelap) |
| `data-action="type-on-keyboard"` | klik → bunyi orang mengetik |
| `data-action="print-resume"` | klik → zoom ke printer, kertas keluar, lalu lembar CV muncul |
| `data-action="open-resume"` | klik → lembar CV langsung muncul (tanpa printer) |
| `data-action="enter-computer"` | klik → zoom masuk ke monitor (layar masih mati) |
| `data-action="power-on"` | klik layar mati → komputer menyala, BIOS, lalu layar login |
| `data-action="log-in"` | klik foto di layar login → masuk desktop |
| `data-action="exit-computer"` | klik → kembali ke meja |
| `data-copy-text="..."` | klik → teks disalin ke clipboard |

Semua dihubungkan di `src/scripts/main.ts`.

## Catatan data dummy

Semua isi di `src/data/` masih **contoh**. Foto profil, thumbnail project, dan CV memakai file di
`src/assets/placeholders/` dan `public/resume/resume-placeholder.pdf` — ganti dengan file asli.
