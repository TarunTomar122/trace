import { OG_HOME_CARD_JPEG_B64 } from './og-home-card';

// Buffer needs the Node.js runtime.
export const runtime = 'nodejs';

export const alt = 'Trace: your morning in tech';

export const size = { width: 1200, height: 630 };

export const contentType = 'image/jpeg';

/** The site share card, pre-drawn by scripts/og-home-card.mjs. */
export default function Image() {
  return new Response(Buffer.from(OG_HOME_CARD_JPEG_B64, 'base64'), {
    headers: { 'Content-Type': 'image/jpeg' },
  });
}
