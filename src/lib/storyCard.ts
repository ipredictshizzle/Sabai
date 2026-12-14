// "I'm going to … on Sabai": a 1080×1920 picture for Instagram / TikTok / WhatsApp stories,
// drawn in the browser (nothing is uploaded). Includes a QR code that opens the plan.

import QRCode from 'qrcode';
import { TELEGRAM_HANDLE } from '../config/contact';

export interface StoryInfo {
  emoji: string;
  title: string;
  when: string;
  where: string;
  going: number;
  url: string;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const cut = lines.slice(0, maxLines);
    cut[maxLines - 1] = cut[maxLines - 1].replace(/\s*\S*$/, '') + '…';
    return cut;
  }
  return lines;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function makeStoryCard(info: StoryInfo): Promise<Blob> {
  const W = 1080,
    H = 1920;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d')!;
  const font = (weight: number, size: number) => `${weight} ${size}px Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;

  // Sunset background
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#ff8a3d');
  g.addColorStop(0.45, '#ff4f78');
  g.addColorStop(1, '#8b3dff');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // soft sun
  const sun = ctx.createRadialGradient(W * 0.78, H * 0.16, 10, W * 0.78, H * 0.16, 420);
  sun.addColorStop(0, 'rgba(255,240,180,0.75)');
  sun.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#fff';
  ctx.textBaseline = 'top';
  ctx.font = font(900, 84);
  ctx.fillText('Sabai.', 90, 120);
  ctx.font = font(700, 40);
  ctx.globalAlpha = 0.9;
  ctx.fillText('I’m going! Come with me 👇', 90, 240);
  ctx.globalAlpha = 1;

  // White card, sized to its content
  const cx = 70,
    cy = 380,
    cw = W - 140;
  ctx.font = font(900, 84);
  const titleLines = wrap(ctx, info.title, cw - 140, 3);
  ctx.font = font(700, 46);
  const whereLines = wrap(ctx, `📍 ${info.where}`, cw - 140, 2);
  const ch = 260 + titleLines.length * 100 + 30 + 80 + whereLines.length * 62 + 18 + 60 + 70;
  ctx.save();
  ctx.shadowColor = 'rgba(40,10,60,0.35)';
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 24;
  ctx.fillStyle = '#fff';
  roundRect(ctx, cx, cy, cw, ch, 64);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#14162a';
  ctx.font = font(400, 150);
  ctx.fillText(info.emoji, cx + 70, cy + 70);
  ctx.font = font(900, 84);
  let y = cy + 260;
  for (const l of titleLines) {
    ctx.fillText(l, cx + 70, y);
    y += 100;
  }
  y += 30;
  ctx.font = font(700, 46);
  ctx.fillStyle = '#ff3b5c';
  ctx.fillText(`🕗 ${info.when}`, cx + 70, y);
  y += 80;
  ctx.fillStyle = '#4a4e6a';
  for (const l of whereLines) {
    ctx.fillText(l, cx + 70, y);
    y += 62;
  }
  y += 18;
  ctx.fillStyle = '#12a866';
  ctx.fillText(`🙌 ${info.going} going`, cx + 70, y);

  // QR code
  const qr = await QRCode.toDataURL(info.url, { margin: 1, width: 300, color: { dark: '#14162a', light: '#ffffff' } });
  const img = new Image();
  img.src = qr;
  await img.decode();
  const qy = Math.max(cy + ch + 110, 1180);
  ctx.fillStyle = '#fff';
  roundRect(ctx, 90, qy, 300, 300, 36);
  ctx.fill();
  ctx.drawImage(img, 105, qy + 15, 270, 270);
  ctx.fillStyle = '#fff';
  ctx.font = font(900, 54);
  ctx.fillText('Scan to join', 440, qy + 50);
  ctx.font = font(600, 38);
  ctx.globalAlpha = 0.92;
  for (const [i, l] of ['the plan on Sabai.', 'Free on any phone or computer.'].entries()) ctx.fillText(l, 440, qy + 130 + i * 54);
  ctx.globalAlpha = 1;

  ctx.font = font(700, 36);
  ctx.textAlign = 'center';
  ctx.fillText(`Telegram ${TELEGRAM_HANDLE} · all of Thailand`, W / 2, H - 110);

  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('Could not make the picture.'))), 'image/png'));
}

/** Share the picture (phones), or download it (computers). */
export async function shareStory(info: StoryInfo) {
  const blob = await makeStoryCard(info);
  const file = new File([blob], 'sabai-plan.png', { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.share && nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], title: info.title, text: `${info.title} · ${info.url}` });
      return 'shared';
    } catch {
      return 'cancelled';
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'sabai-plan.png';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  return 'downloaded';
}
