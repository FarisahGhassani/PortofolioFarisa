// Efek suara dibuat langsung oleh browser (Web Audio API).
// Satu-satunya bunyi di website: klik keyboard di meja (supaya tidak berisik).
// Tidak perlu file suara: bunyi tombol dibuat dari noise pendek yang disaring.
// Suara hanya diputar setelah pengunjung mengklik keyboard (aturan browser).

let audio: AudioContext | null = null;
let isTyping = false;

/** Kata-kata yang "diketik" tiap kali keyboard diklik (hanya menentukan ritme bunyi). */
const WORDS = ['hello', 'portfolio', 'web', 'design', 'code', 'farisa', 'ideas', 'project', 'build'];

type KeyKind = 'letter' | 'space' | 'enter';

/** Karakter bunyi tiap jenis tombol: nada, panjang, dan kerasnya. */
const KEY_SOUNDS: Record<KeyKind, { pitch: [number, number]; length: number; loudness: number }> = {
  letter: { pitch: [1400, 2600], length: 0.035, loudness: 0.22 },
  space: { pitch: [450, 700], length: 0.07, loudness: 0.3 }, // lebih berat: "thock"
  enter: { pitch: [700, 1000], length: 0.06, loudness: 0.32 },
};

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);
const pickRandom = <T>(items: T[]): T => items[Math.floor(Math.random() * items.length)];
const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

function getAudio(): AudioContext | null {
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') void audio.resume();
    return audio;
  } catch {
    return null; // browser tidak mendukung audio
  }
}

/** Buat potongan noise (bunyi "kresek") sepanjang beberapa milidetik. */
function createNoise(context: AudioContext, seconds: number): AudioBuffer {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * seconds), context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
  return buffer;
}

/** Satu bunyi pendek (dipakai untuk tombol ditekan & dilepas). */
function playClick(context: AudioContext, startTime: number, frequency: number, length: number, loudness: number): void {
  const noise = context.createBufferSource();
  noise.buffer = createNoise(context, length);

  const filter = context.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = 1.2;

  const volume = context.createGain();
  volume.gain.setValueAtTime(loudness, startTime);
  volume.gain.exponentialRampToValueAtTime(0.001, startTime + length);

  noise.connect(filter).connect(volume).connect(context.destination);
  noise.start(startTime);
}

/** Satu tombol: bunyi ditekan, lalu bunyi dilepas yang lebih pelan. */
function playKey(kind: KeyKind): void {
  const context = getAudio();
  if (!context) return;

  const sound = KEY_SOUNDS[kind];
  const now = context.currentTime;
  const pitch = randomBetween(...sound.pitch);
  const loudness = sound.loudness * randomBetween(0.75, 1.1);

  playClick(context, now, pitch, sound.length, loudness); // ditekan
  playClick(context, now + randomBetween(0.05, 0.09), pitch * 1.3, sound.length * 0.6, loudness * 0.35); // dilepas
}

/** Jeda antar tombol seperti orang mengetik santai (kadang ragu sebentar). */
function delayAfter(kind: KeyKind): number {
  if (kind === 'space') return randomBetween(260, 420);
  const hesitates = Math.random() < 0.12;
  return hesitates ? randomBetween(350, 600) : randomBetween(130, 240);
}

/**
 * Bunyi orang mengetik satu atau dua kata, diakhiri spasi atau enter.
 * Klik saat masih mengetik diabaikan supaya bunyinya tidak menumpuk.
 */
export async function playTyping(): Promise<void> {
  if (isTyping) return;
  isTyping = true;

  const wordCount = Math.random() < 0.5 ? 1 : 2;
  const keys: KeyKind[] = [];
  for (let i = 0; i < wordCount; i += 1) {
    keys.push(...Array.from(pickRandom(WORDS), (): KeyKind => 'letter'));
    keys.push(i === wordCount - 1 && Math.random() < 0.3 ? 'enter' : 'space');
  }

  for (const kind of keys) {
    playKey(kind);
    await wait(delayAfter(kind));
  }

  isTyping = false;
}
