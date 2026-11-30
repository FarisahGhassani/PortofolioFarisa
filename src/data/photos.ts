// Foto & stiker Quick View ada di src/content/photos/, foto sertifikat di src/content/certificate/.
// Awal nama file menentukan di mana foto tampil, sisanya jadi caption foto:
//
//   journey pgncom ...   → foto di slide magang PGNCOM
//   journey hmif ...     → foto di slide HMIF
//   journey undip ...    → foto di slide kuliah / wisuda
//   journey kkn ...      → foto di slide KKN Desa Sono
//   cert-<id> ...        → foto sertifikat di src/content/certificate/, id & caption dari journey.ts.
//                          File asli (PDF dll) boleh di folder yang sama, yang tampil hanya cert-*
//   logo pgncom, logo undip ... → logo PNG tanpa latar, hiasan di slide journey (logo <id>)
//   sticker ...          → stiker PNG transparan di pojok kanvas    (maks 4)
//
// Contoh: "journey KKN 2 Presenting my work program.jpeg"
//   → tampil di slide KKN, urutan ke-2, caption "Presenting my work program"
// Huruf besar, spasi & garis bawah tidak masalah. Angka setelah awalan hanya untuk urutan.
// Tidak ada file = bagian itu tidak tampil.

export interface Photo {
  src: ImageMetadata;
  caption: string;
}

const allPhotos = import.meta.glob<ImageMetadata>(
  ['../content/photos/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}', '../content/certificate/cert-*.{png,jpg,jpeg,webp}'],
  { eager: true, import: 'default' },
);

/** Nama file tanpa ekstensi, spasi/garis bawah jadi tanda strip, huruf asli dipertahankan. */
const fileName = (path: string) => (path.split('/').pop() ?? '').replace(/\.[^.]+$/, '').replace(/[\s_]+/g, '-');

/** Semua foto yang nama filenya diawali `prefix`, contoh photosFor('journey-kkn'). */
export function photosFor(prefix: string): Photo[] {
  return Object.keys(allPhotos)
    .map((path) => ({ path, name: fileName(path) }))
    // huruf setelah prefix tidak boleh huruf lagi, jadi "logo-hmif" tidak ikut mengambil "logo-hmifundip.png"
    .filter(({ name }) => name.toLowerCase().startsWith(prefix) && !/[a-z]/i.test(name.charAt(prefix.length)))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }))
    .map(({ path, name }) => ({
      src: allPhotos[path],
      // "-2-Presenting-my-work-program" → "Presenting my work program"
      caption: name.slice(prefix.length).replace(/^[-\d]+/, '').replaceAll('-', ' ').trim(),
    }));
}
