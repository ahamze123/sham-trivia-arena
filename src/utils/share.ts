/** A square picture of the final score, ready to send to the family group. */

export interface ShareResult {
  names: [string, string];
  scores: [number, number];
  winner: 0 | 1;
  english: boolean;
}

const WORDS = {
  ar: { game: 'ليالي الشام', well: 'مبروك', dare: 'مين بيقدر يغلبنا؟', play: 'العبوا ليالي الشام' },
  en: { game: 'Layali Al-Sham', well: 'Well done', dare: 'Who can beat us?', play: 'Play Layali Al-Sham' },
};
const wordsOf = (english: boolean) => (english ? WORDS.en : WORDS.ar);

const FONT = "'Baloo Bhaijaan 2', system-ui, sans-serif";
const SIZE = 1080;

export const gameLink = () => new URL(import.meta.env.BASE_URL, window.location.origin).href;

export const shareText = ({ names, scores, winner, english }: ShareResult) => {
  const w = wordsOf(english);
  const lost = winner === 0 ? 1 : 0;
  return `🏆 ${w.well} ${names[winner]}!\n${names[winner]}: ${scores[winner]}\n${names[lost]}: ${scores[lost]}\n${w.play}: ${gameLink()}`;
};

function loadPicture(name: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `${import.meta.env.BASE_URL}e3d/${name}.webp`;
  });
}

/** Writes in the middle, smaller when the words are long */
function write(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, width: number, weight = 800) {
  let px = size;
  do {
    ctx.font = `${weight} ${px}px ${FONT}`;
    px -= 2;
  } while (ctx.measureText(text).width > width && px > 20);
  ctx.fillText(text, x, y);
}

export async function drawResult({ names, scores, winner, english }: ShareResult): Promise<File | null> {
  const words = wordsOf(english);
  const letters = `${words.game} ${names.join(' ')} 0`;
  try {
    const [cup] = await Promise.all([
      loadPicture('1f3c6'),
      document.fonts.load(`800 60px ${FONT}`, letters),
      document.fonts.load(`700 40px ${FONT}`, letters),
    ]);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const sky = ctx.createRadialGradient(SIZE / 2, 0, 0, SIZE / 2, 0, SIZE * 1.1);
    sky.addColorStop(0, '#34489f');
    sky.addColorStop(0.6, '#1a2a6c');
    sky.addColorStop(1, '#101a47');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, SIZE, SIZE);

    ctx.direction = english ? 'ltr' : 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffc233';
    write(ctx, words.game, SIZE / 2, 92, 64, 900);
    if (cup) ctx.drawImage(cup, SIZE / 2 - 160, 150, 320, 320);
    ctx.fillStyle = '#ffffff';
    write(ctx, `${words.well} ${names[winner]}!`, SIZE / 2, 545, 84, 960);

    // The first team stands where it does on the board: right in Arabic, left in English
    ([0, 1] as const).forEach((t) => {
      const w = 455;
      const x = (t === 0) !== english ? SIZE / 2 + 20 : SIZE / 2 - 20 - w;
      ctx.globalAlpha = t === winner ? 1 : 0.65;
      ctx.fillStyle = t === 0 ? '#12a66a' : '#e8365d';
      ctx.beginPath();
      ctx.roundRect(x, 640, w, 270, 44);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      write(ctx, names[t], x + w / 2, 710, 46, w - 50, 700);
      write(ctx, String(scores[t]), x + w / 2, 822, 124, w - 50);
      ctx.globalAlpha = 1;
    });

    ctx.fillStyle = 'rgb(255 255 255 / 0.8)';
    write(ctx, words.dare, SIZE / 2, 990, 48, 900, 700);

    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.92));
    return blob && new File([blob], 'layali-alsham.jpg', { type: 'image/jpeg' });
  } catch {
    return null;
  }
}

/** Opens the phone's share menu; where there is none, copies the text. */
export async function shareResult(result: ShareResult, picture: File | null): Promise<'shared' | 'copied' | 'cancelled'> {
  const text = shareText(result);
  if (navigator.share) {
    try {
      const files = picture ? [picture] : [];
      await navigator.share(picture && navigator.canShare?.({ files }) ? { files, text } : { text });
      return 'shared';
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'cancelled';
    }
  }
  await navigator.clipboard.writeText(text);
  return 'copied';
}
