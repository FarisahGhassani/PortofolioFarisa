// Simpan & baca data kecil di browser dengan aman.
// Penyimpanan browser bisa gagal (mode private, diblokir), jadi selalu dibungkus try/catch
// dan website tetap jalan walaupun gagal.

export function readSaved(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveValue(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Tidak apa-apa kalau gagal: pilihan hanya tidak diingat.
  }
}

export function readSessionValue(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveSessionValue(key: string, value: string): void {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // Tidak apa-apa kalau gagal.
  }
}
