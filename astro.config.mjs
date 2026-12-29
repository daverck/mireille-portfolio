import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = process.env.SITE_URL || 'https://mireille-serck.example';
const rawBase = (process.env.BASE_PATH || '').replace(/\/+$/, '');
const base = rawBase ? (rawBase.startsWith('/') ? rawBase : `/${rawBase}`) : '/';

/**
 * Préfixe proprement les chemins statiques (/assets/, /textes/, /og/, /agenda/, /favicon.svg, /#)
 * dans les fichiers HTML générés lorsque le site est déployé dans un sous-dossier (ex. GitHub Pages).
 */
function prefixStaticHtmlBase(basePrefix) {
  return {
    name: 'prefix-static-html-base',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (!basePrefix || basePrefix === '/') return;
        const rootDir = fileURLToPath(dir);

        async function walk(current) {
          const entries = await readdir(current, { withFileTypes: true });
          for (const entry of entries) {
            const fullPath = path.join(current, entry.name);
            if (entry.isDirectory()) {
              await walk(fullPath);
            } else if (entry.isFile() && entry.name.endsWith('.html')) {
              let html = await readFile(fullPath, 'utf8');
              const updated = html
                .replace(
                  /(href|src|srcset|data-full)="\/(assets\/|textes\/|og\/|agenda\/|favicon\.svg|#)/g,
                  `$1="${basePrefix}/$2`
                )
                .replace(/,\s*\/assets\//g, `, ${basePrefix}/assets/`);
              if (updated !== html) {
                await writeFile(fullPath, updated, 'utf8');
              }
            }
          }
        }

        await walk(rootDir);
      },
    },
  };
}

export default defineConfig({
  // Définir SITE_URL et BASE_PATH lors du déploiement (ex. GitHub Pages ou domaine personnalisé)
  site,
  base,
  output: 'static',
  integrations: [sitemap(), prefixStaticHtmlBase(base)],
  build: {
    format: 'directory',
  },
});
