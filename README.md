# Mireille Serck — « Mine de rien »

Portfolio poétique et interactif de **Mireille Serck** (alias *Mine de rien* / *Do ré mi reille*), slameuse, poète et pair-aidante à Bruxelles.

Le site est entièrement construit en **HTML5, CSS3 moderne et JavaScript vanilla (ES Modules)** — sans framework ni étape de compilation — pour un chargement rapide, une grande durabilité et un hébergement gratuit simple.

---

## Aperçu des fonctionnalités

- **Héros poétique animé** : illustration aquarelle responsive (AVIF/WebP/JPEG), nappes de brume légères et citations rotatives (« murmures ») avec boutons **Pause / Lecture** et **Autre murmure**.
- **Univers & recueil 3D** : présentation de sa démarche artistique, de ses inspirations et maquette 3D interactive de son recueil ***Mine de rien : J’existe*** (BoD, avril 2026, ISBN `978-2-322-64155-0`).
- **Florilège de 19 textes & slams** :
  - Filtres thématiques (*Tous*, *Résilience*, *Brume & Lumière*, *Mots & Voix*).
  - Lecteur plein écran en modale native `<dialog>` avec navigation vers le poème suivant.
  - **Mode déclamation** : mise en évidence progressive vers par vers.
- **Voix, ondes & scènes** :
  - **Lecteur audio SoundCloud intégré** avec sélection parmi les **19 titres** (2017–2021) et **transcription accessible** pour les 18 slams solo.
  - Passage radio sur **Radio RCF** (*Des mots sur des maux — « J’existe »*) et lien vers *Les Zakoustik’s* (**Radio Panik**).
  - Frise des scènes et duos musicaux avec son compagnon **Julien** (*Julien Turlututu*), dont le **QUATRE Festival**, un colloque santé mentale, la *Grande Marche pour la santé mentale* et *l’Olivier* près de Tournai.
- **Pair-aidance & ateliers** : présentation générale de ses ateliers d’écriture créative à Bruxelles (aucune information confidentielle sur son lieu de travail).
- **Contact** : lien e-mail (`serckmireille@gmail.com`), blog (*Le blog de Mimi*), page Facebook *Mine de rien*, SoundCloud, et compositeur de message prêt à copier pour Messenger.
- **Accessibilité & thème** : mode clair (*Papier aquarelle*) / mode sombre (*Scène nocturne*), respect de `prefers-reduced-motion`, navigation clavier complète, barre de navigation adaptative et mode contraste forcé Windows (`forced-colors: active`).

---

## Structure du projet

```text
mireille-portfolio/
├── index.html          # Structure HTML5 sémantique et balises <picture>
├── styles.css          # Thèmes clair/sombre, mise en page, animations GPU & <dialog>
├── app.js              # Navigation adaptative, filtres, lecteur audio & modale de lecture
├── data/
│   └── poems.js        # Catalogue des 19 poèmes, 19 pistes SoundCloud & murmures
└── assets/             # Illustrations optimisées en AVIF, WebP et JPEG progressif
    ├── hero-mist-*
    ├── recueil-art-*
    └── scene-ondes-*
```

---

## Lancer le site en local

Le projet utilise des **ES Modules** (`type="module"`), il doit donc être servi par un petit serveur HTTP local plutôt qu’ouvert directement en `file://`.

Avec **Node.js** :

```bash
npx serve .
```

Ou avec **Python 3** :

```bash
python -m http.server 4173
```

Puis ouvrez `http://127.0.0.1:4173` dans votre navigateur.

---

## Ajouter un poème ou une piste audio

Toutes les données de contenu sont centralisées dans [`data/poems.js`](data/poems.js) :

- **`POEMS`** : ajoutez un objet avec `id`, `title`, `subtitle`, `date`, `theme` (`resilience`, `brume` ou `voix`), `themeLabel`, `excerpt`, `sourceNote` et `stanzas` (tableau de strophes). Pensez à mettre à jour le compteur `Tous (19)` dans `index.html`.
- **`SOUNDCLOUD_TRACKS`** : ajoutez un objet avec `title`, `duration`, `year`, `url` et `transcript`.
- **`HERO_WHISPERS`** : ajoutez simplement une citation à la liste.

---

## Déploiement

Aucun build n’est nécessaire. Déposez simplement les fichiers du dossier sur :

- **GitHub Pages**
- **Netlify** (glisser-déposer du dossier ou dépôt Git)
- **Vercel** / **Cloudflare Pages**

---

## Droits & sources

Textes, poèmes et enregistrements © **Mireille Serck** (*Mine de rien* / *Do ré mi reille*).  
Sources publiques utilisées : page Facebook *Mine de rien*, *Le blog de Mimi*, profil SoundCloud public, fiches du recueil *Mine de rien : J’existe* (BoD).
