import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { POEMS } from '../../data/poems';
import { getPoemOrnamentKey } from '../../data/ornaments';
import type { Poem } from '../../data/types';

export const getStaticPaths: GetStaticPaths = () => {
  return POEMS.map((poem) => ({
    params: { id: poem.id },
    props: { poem },
  }));
};

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapText(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  // Si du texte reste au-delà de maxLines, ajouter une ellipse propre
  const consumed = lines.join(' ').split(/\s+/).length;
  if (consumed < words.length && lines.length > 0) {
    const last = lines[lines.length - 1].replace(/[.,;:!?…]+$/, '');
    lines[lines.length - 1] = `${last}…`;
  }
  return lines;
}

export const GET: APIRoute = async ({ props }) => {
  const poem = props.poem as Poem;
  const ornamentKey = getPoemOrnamentKey(poem);
  const ornamentPath = path.join(process.cwd(), 'public', 'assets', `ornament-${ornamentKey}.jpg`);

  const titleLines = wrapText(poem.title, 22, 2);
  const excerptLines = wrapText(`« ${poem.excerpt} »`, 42, 4);

  // Préparer l'illustration arrondie (430x430)
  const artSize = 430;
  const artMask = Buffer.from(
    `<svg width="${artSize}" height="${artSize}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${artSize}" height="${artSize}" rx="28" ry="28" fill="#ffffff" />
    </svg>`
  );

  const artRaw = await readFile(ornamentPath);
  const artBuffer = await sharp(artRaw)
    .resize(artSize, artSize, { fit: 'cover', position: 'centre' })
    .composite([{ input: artMask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  const titleStartY = titleLines.length > 1 ? 225 : 255;
  const titleSvg = titleLines
    .map(
      (line, i) =>
        `<text x="72" y="${titleStartY + i * 64}" font-family="Georgia, 'Times New Roman', serif" font-size="54" font-weight="700" fill="#1e1b18">${escapeXml(line)}</text>`
    )
    .join('');

  const excerptStartY = titleStartY + titleLines.length * 64 + 34;
  const excerptSvg = excerptLines
    .map(
      (line, i) =>
        `<text x="72" y="${excerptStartY + i * 36}" font-family="Georgia, 'Times New Roman', serif" font-size="25" font-style="italic" fill="#4f4740">${escapeXml(line)}</text>`
    )
    .join('');

  const badgeText = `${poem.themeLabel} · ${poem.date}`;

  const overlaySvg = Buffer.from(
    `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#faf6f0" />
          <stop offset="100%" stop-color="#f2e9dc" />
        </linearGradient>
      </defs>

      <!-- Fond papier chaud -->
      <rect width="1200" height="630" fill="url(#bg)" />

      <!-- Filet coquelicot en haut -->
      <rect x="0" y="0" width="1200" height="10" fill="#c94435" />

      <!-- Cadre éditorial subtil -->
      <rect x="28" y="34" width="1144" height="568" rx="22" ry="22" fill="none" stroke="#dccfc0" stroke-width="1.5" />

      <!-- Cadre autour de l'illustration à droite -->
      <rect x="706" y="96" width="438" height="438" rx="32" ry="32" fill="#f7efe4" stroke="#d8c8b6" stroke-width="2" />

      <!-- Sur-titre -->
      <text x="72" y="102" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="18" font-weight="600" letter-spacing="2.4" fill="#c94435">MIREILLE SERCK · MINE DE RIEN</text>

      <!-- Pastille catégorie + date -->
      <rect x="72" y="124" width="${Math.min(540, Math.max(210, badgeText.length * 10.2 + 34))}" height="36" rx="18" ry="18" fill="#efe2d2" />
      <text x="90" y="148" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="16" font-weight="600" fill="#5b4d42">${escapeXml(badgeText)}</text>

      <!-- Titre & Extrait -->
      ${titleSvg}
      ${excerptSvg}

      <!-- Pied discret -->
      <line x1="72" y1="538" x2="640" y2="538" stroke="#dfd2c2" stroke-width="1.5" />
      <text x="72" y="572" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="17" fill="#6f655c">Slam, poésie parlée &amp; pair-aidance · Bruxelles</text>
    </svg>`
  );

  const jpeg = await sharp(overlaySvg)
    .composite([{ input: artBuffer, top: 100, left: 710 }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
