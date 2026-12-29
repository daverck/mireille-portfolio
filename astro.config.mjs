import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://mireille-serck.example';

export default defineConfig({
  // Définir la variable d'environnement SITE_URL lors du déploiement (ex. https://mireilleserck.be)
  site,
  output: 'static',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
