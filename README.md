# Mireille Serck — « Mine de rien »

Portfolio poétique et interactif de **Mireille Serck** (alias *Mine de rien* / *Do ré mi reille*), slameuse, poète et pair-aidante à Bruxelles.

Le site est construit avec **Astro 5**, **TypeScript**, **CSS natif moderne** et **pnpm**, et compilé en **site 100 % statique** (`dist/`) — déployable gratuitement sur Cloudflare Pages, GitHub Pages, Netlify ou tout hébergement statique.

---

## Aperçu des fonctionnalités

- **Héros poétique & animations saisonnières** :
  - Illustration aquarelle responsive (AVIF/WebP/JPEG), nappes de brume légères et citations rotatives (« murmures ») avec boutons **Pause / Lecture** et **Autre murmure**.
  - **Ambiances saisonnières automatiques** (Hero & section Scène) : flocons + étoiles dorées en décembre, neige en hiver, pétales de coquelicot au printemps, lucioles en été, feuilles en automne — avec bouton discret de désactivation dans l’en-tête et prévisualisation via `?saison=decembre|hiver|printemps|ete|automne`.
- **Univers & recueil 3D** : présentation de sa démarche artistique, 4 piliers illustrés et maquette 3D tactile de son recueil ***Mine de rien : J’existe*** (BoD, avril 2026, ISBN `978-2-322-64155-0`).
- **Florilège de 25 slams & textes choisis** :
  - Pré-rendus statiquement en HTML (avec **25 illustrations aquarelle dédiées**).
  - Recherche instantanée par mot-clé, filtres thématiques (*Tous*, *Résilience*, *Brume & Lumière*, *Mots & Voix*), pagination progressive et bouton **Poème au hasard**.
  - Modale native `<dialog>` avec **mode déclamation** (rythme réglable), taille de texte, lien audio/vidéo et lien direct vers la **page dédiée**.
  - **25 pages dédiées (`/textes/<id>/`)** générées statiquement, chacune dotée de sa propre **carte Open Graph `1200×630` (`/og/<id>.jpg`)**, de ses données structurées JSON-LD et, le cas échéant, du lecteur audio intégré (Radio RCF / SoundCloud) ou lien vidéo.
- **Voix, ondes & scènes** :
  - **Lecteur audio unifié à 3 onglets** (navigation clavier WAI-ARIA `←` / `→` / `Début` / `Fin`) :
    1. **Radio RCF** (*Des mots sur des maux*) : **8 chroniques** intégrées, flux RSS et transcriptions synchronisées.
    2. **SoundCloud** : **18 slams solo** (2017–2021), transcriptions synchronisées au fil de l’écoute et mode **« Enchaîner les pistes »**.
    3. **Radio Panik** (*Les Zakoustik’s*, 105.4 FM — 1h21) : lecteur dédié avec les **6 interventions de Mireille transcrites et horodatées** (accès direct par repère temporel).
  - **Prochains rendez-vous** pilotés par `src/data/events.ts`, avec génération automatique du fichier calendrier `.ics` (`/agenda/<id>.ics`) et disparition automatique une fois la date passée.
  - Galerie photos de scène agrandissables (lightbox clavier) et frise des scènes & duos musicaux avec **Julien** (*Julien Turlututu*).
- **Pair-aidance & ateliers** : présentation illustrée de ses ateliers d’écriture créative à Bruxelles.
- **Contact** : lien e-mail (`serckmireille@gmail.com`), page Facebook *Mine de rien*, SoundCloud, Radio RCF, et compositeur de message prêt à copier.
- **Animations natives & accessibilité** :
  - **View Transitions API** multi-pages (`/` ↔ `/textes/<id>/` avec morphing de l’illustration et du titre) et **Scroll-Driven Animations** en pur CSS.
  - Mode clair (*Papier aquarelle*) / mode sombre (*Scène nocturne*), respect de `prefers-reduced-motion`, navigation adaptative et score Lighthouse **100 / 100** en Accessibilité, Bonnes pratiques et SEO.

---

## Structure du projet

```text
mireille-portfolio/
├── astro.config.mjs            # Configuration Astro (output: static, SITE_URL, sitemap)
├── package.json                # Dépendances & scripts (pnpm)
├── pnpm-workspace.yaml         # Autorisation des builds natifs (esbuild, sharp)
├── tsconfig.json               # Configuration TypeScript stricte
├── public/
│   ├── assets/                 # Illustrations optimisées (AVIF, WebP, JPEG) & og-card.jpg
│   ├── favicon.svg
│   ├── robots.txt
│   └── _headers                # En-têtes HTTP de sécurité & cache (Cloudflare Pages / Netlify)
└── src/
    ├── components/             # Sections Astro (Hero, Univers, Recueil, Poems, VoixOndes, etc.)
    ├── data/
    │   ├── types.ts            # Types TypeScript (Poem, RcfEpisode, SoundCloudTrack, UpcomingEvent…)
    │   ├── poems.ts            # 25 poèmes, 8 chroniques RCF, 18 slams SoundCloud, Radio Panik & murmures
    │   ├── events.ts           # Prochains rendez-vous (génère les cartes + fichiers .ics)
    │   └── ornaments.ts        # Correspondance poème → illustration aquarelle
    ├── layouts/
    │   └── BaseLayout.astro    # Layout global, balises SEO/Open Graph absolues & JSON-LD
    ├── pages/
    │   ├── index.astro         # Page d’accueil
    │   ├── textes/[id].astro   # 25 pages statiques dédiées par poème
    │   ├── og/[id].jpg.ts      # Générateur statique des 25 cartes Open Graph 1200×630 (Sharp)
    │   └── agenda/[id].ics.ts  # Générateur statique des fichiers calendrier .ics
    ├── scripts/
    │   ├── main.ts             # Interactions accueil (filtres, modale, lecteurs synchronisés, lightbox)
    │   ├── seasonal.ts         # Animations saisonnières canvas (Hero & Scène)
    │   └── subpage.ts          # Script léger pour les pages /textes/[id]/
    └── styles/
        └── global.css          # Thèmes Papier/Nuit, typographie, 3D book, View Transitions & scroll animations
```

---

## Commandes (pnpm)

Prérequis : **Node.js 20+** et **pnpm** (`v12`).

```bash
# Installer les dépendances
pnpm install

# Lancer le serveur de développement (rechargement à chaud)
pnpm dev

# Vérifier TypeScript (astro check) et compiler le site statique dans dist/
pnpm build

# Prévisualiser le site compilé (dist/) sur http://127.0.0.1:4173/
pnpm preview
```

---

## Ajouter du contenu facilement

- **Ajouter un événement** : copiez-collez un objet dans [`src/data/events.ts`](src/data/events.ts) puis lancez `pnpm build`. La carte s’affiche automatiquement, le fichier `/agenda/<id>.ics` est généré tout seul, et la carte se masque automatiquement une fois `endIso` dépassée.
- **Ajouter un slam / poème** : ajoutez une entrée typée dans `POEMS` dans [`src/data/poems.ts`](src/data/poems.ts) (et son illustration dans `public/assets/ornament-<id>.{avif,webp,jpg}` + [`src/data/ornaments.ts`](src/data/ornaments.ts)). Au build, la carte, la page `/textes/<id>/`, la carte Open Graph `/og/<id>.jpg` et le `sitemap-index.xml` sont générés automatiquement.
- **Ajouter une chronique RCF ou un slam SoundCloud** : ajoutez une entrée dans `RCF_EPISODES` ou `SOUNDCLOUD_TRACKS` dans [`src/data/poems.ts`](src/data/poems.ts).

---

## Déploiement

Définissez la variable d’environnement `SITE_URL` avec le domaine public final (ex. `https://mireilleserck.be`) afin que toutes les balises `canonical`, `og:url`, `og:image` et le `sitemap-index.xml` pointent sur la bonne URL :

```bash
# PowerShell
$env:SITE_URL="https://mireilleserck.be"; pnpm build

# Bash / CI (Cloudflare Pages, GitHub Pages, Netlify)
SITE_URL=https://mireilleserck.be pnpm build
```

Puis publiez simplement le contenu du dossier **`dist/`** (commande de build : `pnpm build`, dossier de sortie : `dist`).

---

## Droits & sources

Textes, poèmes et enregistrements © **Mireille Serck** (*Mine de rien* / *Do ré mi reille*).  
Sources publiques utilisées : page Facebook *Mine de rien*, profil SoundCloud public, Radio RCF, Radio Panik (*Les Zakoustik’s*), fiches du recueil *Mine de rien : J’existe* (BoD).
