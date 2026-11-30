// Posisi & bentuk benda di gambar scene (src/assets/scene/desk-scene.png, 1672 × 941 px).
//
// Semua angka ditulis dalam PIXEL gambar asli supaya mudah diukur:
// buka desk-scene.png di aplikasi gambar, arahkan kursor ke benda, catat koordinatnya.
// Fungsi di bawah mengubahnya jadi PERSEN, jadi posisinya tetap pas di semua ukuran layar.

import phoneMask from '../../assets/scene/masks/phone-mask.png';

export const SCENE_IMAGE_SIZE = { width: 1672, height: 941 };

/** Kotak dalam pixel gambar: x, y = pojok kiri atas. */
export interface PixelBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Titik dalam pixel gambar. */
export type PixelPoint = [x: number, y: number];

/**
 * Benda yang bisa diklik: kotak area klik + bentuk bendanya untuk efek "timbul".
 * Bentuk ditulis dengan salah satu cara:
 *   - outline: titik-titik garis luar (untuk bentuk sederhana, misalnya keyboard)
 *   - mask: PNG transparan seukuran box, bagian benda tidak transparan (untuk bentuk rumit)
 * Tanpa keduanya = tidak ada efek "timbul" (hanya label & titik berdenyut).
 */
export interface SceneObject {
  box: PixelBox;
  /** Garis luar benda (titik-titik searah jarum jam). */
  outline?: PixelPoint[];
  /** Mask PNG transparan (dibuat dari warna benda di gambar scene). */
  mask?: ImageMetadata;
}

export const sceneObjects = {
  monitor: {
    box: { x: 566, y: 154, width: 534, height: 566 },
    outline: [
      [574, 160], [1094, 160], [1098, 595], [975, 597], [980, 612], [1086, 616],
      [1088, 716], [578, 716], [578, 616], [690, 612], [700, 597], [570, 595],
    ],
  },
  keyboard: {
    box: { x: 470, y: 712, width: 706, height: 124 },
    outline: [[522, 714], [1140, 714], [1174, 826], [1168, 834], [476, 834], [470, 826]],
  },
  /** Printer: sengaja tanpa outline (tidak timbul), karena sebagian tertutup telepon. */
  printer: {
    box: { x: 1174, y: 462, width: 446, height: 236 },
  },
  /** Telepon: bentuknya rumit, jadi pakai mask yang dibuat dari warna pink-nya. */
  phone: {
    box: { x: 1490, y: 578, width: 168, height: 204 },
    mask: phoneMask,
  },
  /** Lampu meja (gambar terpisah desk-lamp.png), duduk di atas tumpukan buku. */
  lamp: { box: { x: 105, y: 153, width: 381, height: 475 } },
  /** Lanyard (gambar terpisah lanyard.png), tergantung di paku dinding cubicle. */
  // Ukurannya mengikuti perbandingan lanyard.png (269 × 1475). Tali sengaja dibuat lebih pendek
  // supaya kartu ID besar di bawahnya tidak menabrak printer (atas printer di y = 462).
  lanyard: { box: { x: 1512, y: 88, width: 57, height: 311 } },
} satisfies Record<string, SceneObject>;

/** Titik-titik penting lain di scene. */
export const scenePoints = {
  /** Area layar hitam di dalam monitor. */
  screen: { x: 628, y: 222, width: 408, height: 308 } satisfies PixelBox,
  /** Slot tempat kertas keluar dari printer. */
  printerSlot: { x: 1300, y: 652, width: 218, height: 282 } satisfies PixelBox,
  /** Bohlam lampu, pusat cahaya. */
  lampBulb: [384, 325] satisfies PixelPoint,
  /** Paku tempat lanyard digantung. */
  lanyardPin: [1542, 96] satisfies PixelPoint,
};

// ---------- Fungsi bantu: pixel → persen ----------

const toPercentX = (x: number) => (x / SCENE_IMAGE_SIZE.width) * 100;
const toPercentY = (y: number) => (y / SCENE_IMAGE_SIZE.height) * 100;

/** Kotak dalam persen (dipakai untuk menghitung zoom di scene-zoom.ts). */
export function toPercentBox(box: PixelBox) {
  return {
    left: toPercentX(box.x),
    top: toPercentY(box.y),
    width: toPercentX(box.width),
    height: toPercentY(box.height),
  };
}

/** Style CSS posisi absolut untuk sebuah kotak. */
export function toPositionStyle(box: PixelBox): string {
  const percent = toPercentBox(box);
  return `left:${percent.left}%;top:${percent.top}%;width:${percent.width}%;height:${percent.height}%;`;
}

/** Style CSS posisi sebuah titik. */
export function toPointStyle([x, y]: PixelPoint): string {
  return `left:${toPercentX(x)}%;top:${toPercentY(y)}%;`;
}

/** Ubah garis luar benda jadi clip-path, relatif terhadap kotak bendanya. */
export function toClipPath(box: PixelBox, outline: PixelPoint[]): string {
  const points = outline.map(([x, y]) => {
    const left = ((x - box.x) / box.width) * 100;
    const top = ((y - box.y) / box.height) * 100;
    return `${left.toFixed(2)}% ${top.toFixed(2)}%`;
  });
  return `polygon(${points.join(', ')})`;
}
