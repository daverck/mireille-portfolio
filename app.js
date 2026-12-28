import { POEMS, HERO_WHISPERS, SOUNDCLOUD_TRACKS, RCF_EPISODES } from './data/poems.js';

// ==========================================================================
// 1. Polyfill Popover conditionnel (uniquement si non supporté nativement)
// ==========================================================================
if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js');
}

const announcer = document.getElementById('live-announcer');
function announce(message) {
  if (!announcer) return;
  announcer.textContent = '';
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}

// ==========================================================================
// 2. Navigation adaptative (un seul <nav>, mesure dynamique sans breakpoint)
// ==========================================================================
const header = document.getElementById('site-header');
const headerInner = header?.querySelector('.header-inner');
const siteMenu = document.getElementById('site-menu');

if (header && headerInner && siteMenu) {
  let lastHeaderWidth = 0;

  function syncNavLayout() {
    const currentWidth = header.clientWidth;
    const isCurrentlyWide = header.classList.contains('is-wide');

    // Quand replié, ne remesurer que si la largeur a grandi (évite le layout thrash)
    if (!isCurrentlyWide && currentWidth <= lastHeaderWidth && lastHeaderWidth !== 0) {
      return;
    }
    lastHeaderWidth = currentWidth;

    const wasOpen = siteMenu.hasAttribute('popover') && siteMenu.matches(':popover-open');

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    siteMenu.removeAttribute('popover');

    const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth + 1;

    if (!fitsInline) {
      header.classList.remove('is-wide');
      siteMenu.setAttribute('popover', 'auto');
      if (wasOpen && typeof siteMenu.showPopover === 'function') {
        try {
          siteMenu.showPopover();
        } catch {
          // Ignore si le popover ne peut pas encore s'ouvrir
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  }

  const menuButton = header.querySelector('.menu-button');
  let rafId = 0;

  function scheduleSyncNav() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      syncNavLayout();
    });
  }

  const ro = new ResizeObserver(scheduleSyncNav);
  ro.observe(header);
  ro.observe(siteMenu);

  // Synchroniser aria-expanded sur le bouton Menu lors de l'ouverture/fermeture du popover
  siteMenu.addEventListener('toggle', (event) => {
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', String(event.newState === 'open'));
    }
  });

  // Fermer le popover mobile lorsqu'on choisit une ancre
  siteMenu.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link && siteMenu.hasAttribute('popover') && siteMenu.matches(':popover-open')) {
      siteMenu.hidePopover();
    }
  });

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      lastHeaderWidth = 0;
      syncNavLayout();
    });
  }
  syncNavLayout();
}

// ==========================================================================
// 3. Scrollspy accessible (aria-current="location")
// ==========================================================================
const navLinks = Array.from(document.querySelectorAll('.site-menu a[data-section]'));
const sections = navLinks
  .map((link) => document.getElementById(link.dataset.section))
  .filter(Boolean);

if (sections.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.id;
        for (const link of navLinks) {
          if (link.dataset.section === id) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        }
      }
    },
    { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));
}

// ==========================================================================
// 4. Thème Jour/Nuit (les animations respectent prefers-reduced-motion)
// ==========================================================================
const themeToggle = document.getElementById('theme-toggle');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const isMotionPaused = prefersReducedMotion.matches;

// Thème papier (clair) / scène nocturne (sombre)
const storedTheme = localStorage.getItem('mireille-theme');
if (storedTheme === 'light' || storedTheme === 'dark') {
  document.documentElement.dataset.theme = storedTheme;
}

function getEffectiveTheme() {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === 'light' || explicit === 'dark') return explicit;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function updateThemeButton() {
  if (!themeToggle) return;
  const isDark = getEffectiveTheme() === 'dark';
  const labelSpan = themeToggle.querySelector('.control-label');
  themeToggle.setAttribute(
    'aria-label',
    isDark ? 'Basculer en mode papier clair' : 'Basculer en mode scène nocturne'
  );
  if (labelSpan) labelSpan.textContent = isDark ? 'Papier' : 'Nuit';
}

updateThemeButton();

themeToggle?.addEventListener('click', () => {
  const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('mireille-theme', next);
  updateThemeButton();
  announce(next === 'dark' ? 'Mode scène nocturne activé.' : 'Mode papier clair activé.');
});

// ==========================================================================
// 5. Murmures poétiques du héros (rotation douce + pause / suivant)
// ==========================================================================
const whisperBox = document.querySelector('.hero-whisper');
const whisperText = document.getElementById('hero-whisper-text');
const whisperNext = document.getElementById('whisper-next');
const whisperToggle = document.getElementById('whisper-toggle');
const WHISPER_DELAY_MS = 12000;
let whisperIndex = 0;
let isWhisperPaused = prefersReducedMotion.matches;
let isWhisperHovered = false;
let whisperTimer = null;
let whisperFadeTimer = null;

function clearWhisperTimer() {
  if (whisperTimer) {
    clearTimeout(whisperTimer);
    whisperTimer = null;
  }
}

function scheduleNextWhisper() {
  clearWhisperTimer();
  if (isWhisperPaused || isWhisperHovered || document.hidden) return;
  whisperTimer = setTimeout(() => {
    showWhisper(whisperIndex + 1, false);
  }, WHISPER_DELAY_MS);
}

function applyWhisperPauseState() {
  if (!whisperToggle) return;
  const label = whisperToggle.querySelector('.whisper-toggle-label');
  whisperToggle.classList.toggle('is-paused', isWhisperPaused);
  if (isWhisperPaused) {
    whisperToggle.setAttribute('aria-label', 'Reprendre le défilement des citations');
    if (label) label.textContent = 'Lecture';
    clearWhisperTimer();
  } else {
    whisperToggle.setAttribute('aria-label', 'Mettre en pause le défilement des citations');
    if (label) label.textContent = 'Pause';
    scheduleNextWhisper();
  }
}

function showWhisper(nextIndex, userTriggered = false) {
  if (!whisperText) return;
  clearWhisperTimer();
  if (whisperFadeTimer) {
    clearTimeout(whisperFadeTimer);
    whisperFadeTimer = null;
  }

  whisperIndex = (nextIndex + HERO_WHISPERS.length) % HERO_WHISPERS.length;

  if (prefersReducedMotion.matches) {
    whisperText.textContent = HERO_WHISPERS[whisperIndex];
    if (userTriggered) announce('Nouveau murmure poétique affiché.');
    scheduleNextWhisper();
    return;
  }

  whisperText.classList.add('is-fading');
  whisperFadeTimer = setTimeout(() => {
    whisperFadeTimer = null;
    whisperText.textContent = HERO_WHISPERS[whisperIndex];
    whisperText.classList.remove('is-fading');
    if (userTriggered) announce('Nouveau murmure poétique affiché.');
    scheduleNextWhisper();
  }, 320);
}

whisperToggle?.addEventListener('click', () => {
  isWhisperPaused = !isWhisperPaused;
  applyWhisperPauseState();
  announce(
    isWhisperPaused
      ? 'Défilement des citations mis en pause.'
      : 'Défilement des citations relancé.'
  );
});

whisperNext?.addEventListener('click', () => {
  showWhisper(whisperIndex + 1, true);
});

whisperBox?.addEventListener('mouseenter', () => {
  isWhisperHovered = true;
  clearWhisperTimer();
});

whisperBox?.addEventListener('mouseleave', () => {
  isWhisperHovered = false;
  scheduleNextWhisper();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearWhisperTimer();
  } else {
    scheduleNextWhisper();
  }
});

applyWhisperPauseState();

// ==========================================================================
// 6. Florilège de poèmes & filtres thématiques
// ==========================================================================
const poemsGrid = document.getElementById('poems-grid');
const filterButtons = Array.from(document.querySelectorAll('.filter-chip'));
const randomPoemBtn = document.getElementById('random-poem-btn');
const poemSearchInput = document.getElementById('poem-search');
const poemsEmpty = document.getElementById('poems-empty');
const poemsEmptyText = document.getElementById('poems-empty-text');
const poemsResetBtn = document.getElementById('poems-reset-btn');
const poemsMoreWrap = document.getElementById('poems-more-wrap');
const poemsMoreBtn = document.getElementById('poems-more-btn');
const INITIAL_POEMS_COUNT = 6;
let showAllPoems = false;
let currentFilter = 'all';
let currentQuery = '';
let searchAnnounceTimer = null;

function normalizeText(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function getFilteredPoems(filter = currentFilter, query = currentQuery) {
  const byTheme = filter === 'all' ? POEMS : POEMS.filter((p) => p.theme === filter);
  const q = normalizeText(query.trim());
  if (!q) return byTheme;
  return byTheme.filter((p) => {
    const haystack = normalizeText(
      [p.title, p.subtitle, p.excerpt, p.themeLabel, ...p.stanzas.flat()].join(' ')
    );
    return haystack.includes(q);
  });
}

randomPoemBtn?.addEventListener('click', () => {
  if (POEMS.length === 0) return;
  const pool = POEMS.length > 1 ? POEMS.filter((p) => p.id !== activePoemId) : POEMS;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  if (chosen) {
    openPoemById(chosen.id, true);
    announce(`Poème tiré au hasard : ${chosen.title}.`);
  }
});

const CUSTOM_POEM_ORNAMENTS = new Set([
  'porte-secrete',
  'tel-un-volcan',
  'langage-allie',
  'nuit-vers-jour',
  'les-declics',
  'effet-papillon',
  'jexiste-slam',
  'les-mots-slam',
  'poesie-magique',
  'petit-bonhomme',
  'trop-cest-trop',
  'kaleidoscope',
  'petites-fulgurances',
  'je-suis-vague',
  'entre-deux-portes',
  'une-danse-figee',
  'les-yeux',
]);

function getPoemOrnamentKey(poem) {
  if (CUSTOM_POEM_ORNAMENTS.has(poem.id)) {
    return poem.id;
  }
  const haystack = normalizeText(`${poem.id} ${poem.title} ${poem.subtitle || ''}`);
  if (/(flamme|lumiere|soleil|envol|etincelle|bougie|chance)/.test(haystack)) {
    return 'lumiere';
  }
  if (poem.theme === 'voix') return 'voix';
  if (poem.theme === 'brume') return 'brume';
  return 'resilience';
}

function renderPoems(filter = currentFilter, animate = false, query = currentQuery, animateFrom = 0) {
  if (!poemsGrid) return;
  const filtered = getFilteredPoems(filter, query);
  const isSearching = query.trim().length > 0;
  const limit = showAllPoems || isSearching ? filtered.length : Math.min(INITIAL_POEMS_COUNT, filtered.length);
  const visible = filtered.slice(0, limit);

  poemsGrid.innerHTML = '';

  if (poemsEmpty && poemsEmptyText) {
    if (filtered.length === 0) {
      poemsEmpty.hidden = false;
      poemsEmptyText.textContent = query.trim()
        ? `Aucun texte ne correspond à « ${query.trim()} » dans cette catégorie.`
        : 'Aucun texte dans cette catégorie.';
    } else {
      poemsEmpty.hidden = true;
    }
  }

  visible.forEach((poem, idx) => {
    const li = document.createElement('li');
    const shouldAnimate = animate && idx >= animateFrom;
    li.className = shouldAnimate ? 'poem-card is-stagger-in' : 'poem-card';
    if (shouldAnimate) {
      li.style.setProperty('--stagger-i', String(Math.min(idx - animateFrom, 10)));
    }

    const audioTag = poem.soundCloudUrl
      ? '<span class="poem-audio-badge" title="Version audio disponible sur SoundCloud">♪ Audio</span>'
      : '';
    const rcfTag = poem.rcfEpisodeId
      ? '<span class="poem-rcf-badge" title="Chronique audio disponible sur Radio RCF">◉ Radio RCF</span>'
      : '';
    const ornamentKey = getPoemOrnamentKey(poem);

    li.innerHTML = `
      <div>
        <div class="poem-card-meta">
          <span class="poem-card-badges">
            <span class="poem-theme-badge">${poem.themeLabel}</span>
            ${audioTag}
            ${rcfTag}
          </span>
          <span>${poem.date}</span>
        </div>
        <div class="poem-card-art" aria-hidden="true">
          <picture>
            <source type="image/avif" srcset="assets/ornament-${ornamentKey}.avif">
            <source type="image/webp" srcset="assets/ornament-${ornamentKey}.webp">
            <img src="assets/ornament-${ornamentKey}.jpg" alt="" class="poem-card-art-img" loading="lazy" decoding="async">
          </picture>
        </div>
        <h3>${poem.title}</h3>
        <p class="poem-excerpt">« ${poem.excerpt} »</p>
      </div>
      <button type="button" class="poem-open-btn" data-open-poem="${poem.id}">
        <span>Lire le texte</span>
        <span class="visually-hidden"> — ${poem.title}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14"></path>
          <path d="m13 6 6 6-6 6"></path>
        </svg>
      </button>
    `;

    poemsGrid.appendChild(li);
  });

  if (poemsMoreWrap && poemsMoreBtn) {
    const canToggle = !isSearching && filtered.length > INITIAL_POEMS_COUNT;
    poemsMoreWrap.hidden = !canToggle;
    if (canToggle) {
      const remaining = filtered.length - INITIAL_POEMS_COUNT;
      poemsMoreBtn.setAttribute('aria-expanded', String(showAllPoems));
      poemsMoreBtn.textContent = showAllPoems
        ? `Réduire à ${INITIAL_POEMS_COUNT} textes`
        : `Afficher les ${remaining} autres textes (${filtered.length} au total)`;
    }
  }
}

poemsMoreBtn?.addEventListener('click', () => {
  showAllPoems = !showAllPoems;
  renderPoems(currentFilter, showAllPoems, currentQuery, showAllPoems ? INITIAL_POEMS_COUNT : 0);
  const total = getFilteredPoems(currentFilter, currentQuery).length;
  announce(
    showAllPoems
      ? `Tous les ${total} textes sont affichés.`
      : `Affichage réduit aux ${INITIAL_POEMS_COUNT} textes les plus récents.`
  );
  if (!showAllPoems) {
    document.getElementById('textes')?.scrollIntoView({
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
      block: 'start',
    });
  }
});

function updateFilterChipCounts() {
  for (const btn of filterButtons) {
    const key = btn.dataset.filter || 'all';
    const baseLabel = btn.dataset.baseLabel || btn.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
    btn.dataset.baseLabel = baseLabel;
    const count = key === 'all' ? POEMS.length : POEMS.filter((p) => p.theme === key).length;
    btn.textContent = `${baseLabel} (${count})`;
  }
}

updateFilterChipCounts();
renderPoems('all');

// ==========================================================================
// 6b. Helpers de transcription aérée & synchronisation audio (RCF + SoundCloud)
// ==========================================================================
function parseDurationSec(durationStr) {
  if (!durationStr || !durationStr.includes(':')) return 0;
  const [m, s] = durationStr.split(':').map((n) => Number.parseInt(n, 10));
  if (Number.isNaN(m) || Number.isNaN(s)) return 0;
  return m * 60 + s;
}

function renderSyncedTranscript(container, transcript, onLineClick) {
  if (!container) return { lines: [], weights: [] };
  container.innerHTML = '';
  if (!transcript) return { lines: [], weights: [] };

  const stanzas = transcript
    .split(/\n{2,}/)
    .map((block) => block.split('\n').map((l) => l.trim()).filter(Boolean))
    .filter((block) => block.length > 0);

  const lines = [];
  const rawLengths = [];

  stanzas.forEach((stanza) => {
    const stanzaEl = document.createElement('div');
    stanzaEl.className = 'transcript-stanza';
    stanza.forEach((lineText) => {
      const idx = lines.length;
      const p = document.createElement('p');
      p.className = 'transcript-line';
      p.textContent = lineText;
      p.dataset.lineIndex = String(idx);
      p.tabIndex = 0;
      p.setAttribute('role', 'button');
      p.addEventListener('click', () => onLineClick?.(idx));
      p.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onLineClick?.(idx);
        }
      });
      stanzaEl.appendChild(p);
      lines.push(p);
      rawLengths.push(Math.max(12, lineText.length));
    });
    container.appendChild(stanzaEl);
  });

  const totalWeight = rawLengths.reduce((acc, n) => acc + n, 0) || 1;
  let acc = 0;
  const weights = rawLengths.map((len) => {
    const startRatio = acc / totalWeight;
    acc += len;
    return { startRatio, endRatio: acc / totalWeight };
  });

  container.scrollTop = 0;
  return { lines, weights };
}

function highlightTranscriptLine(container, lines, activeIdx) {
  if (!lines || lines.length === 0) return;
  lines.forEach((line, i) => {
    line.classList.toggle('is-active', i === activeIdx);
    line.classList.toggle('is-past', activeIdx >= 0 && i < activeIdx);
  });

  if (container && activeIdx >= 0 && lines[activeIdx]) {
    const target = lines[activeIdx];
    const targetTop = target.offsetTop - container.offsetTop;
    const desired = targetTop - container.clientHeight * 0.36;
    if (desired > 0 || container.scrollTop > 0) {
      container.scrollTo({
        top: Math.max(0, desired),
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
      });
    }
  }
}

function ratioToLineIndex(weights, ratio) {
  if (!weights || weights.length === 0) return -1;
  const clamped = Math.max(0, Math.min(0.9999, ratio));
  const idx = weights.findIndex((w) => clamped >= w.startRatio && clamped < w.endRatio);
  return idx === -1 ? weights.length - 1 : idx;
}

// ==========================================================================
// 6c. Onglets du lecteur audio unifié (Radio RCF <-> SoundCloud)
// ==========================================================================
const audioTabs = Array.from(document.querySelectorAll('.audio-tab[data-audio-tab]'));
const panelRcf = document.getElementById('panel-rcf');
const panelSoundCloud = document.getElementById('panel-soundcloud');
const audioPlayerCard = document.getElementById('audio-player-card');
let activeAudioTab = 'rcf';

function switchAudioTab(tabName, userTriggered = false) {
  if (tabName !== 'rcf' && tabName !== 'soundcloud') return;
  activeAudioTab = tabName;

  audioTabs.forEach((tab) => {
    const isActive = tab.dataset.audioTab === tabName;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  if (panelRcf) panelRcf.hidden = tabName !== 'rcf';
  if (panelSoundCloud) panelSoundCloud.hidden = tabName !== 'soundcloud';

  // Pause automatique de l'autre source au changement d'onglet
  if (tabName === 'soundcloud') {
    stopRcfSync(false);
    if (!scWidget && typeof window.SC?.Widget === 'function') {
      bindSoundCloudWidget();
    }
  } else if (tabName === 'rcf') {
    try {
      scWidget?.pause();
    } catch {
      // Ignore if widget not ready
    }
  }

  if (userTriggered) {
    announce(
      tabName === 'rcf'
        ? 'Onglet Radio RCF affiché (8 chroniques).'
        : 'Onglet SoundCloud affiché (19 titres).'
    );
  }
}

audioTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    switchAudioTab(tab.dataset.audioTab, true);
  });
});

// Catalogue Radio RCF (« Des mots sur des maux ») + lecteur officiel & suivi synchronisé
const rcfEpisodesList = document.getElementById('rcf-episodes-list');
let rcfIframe = document.getElementById('rcf-player-iframe');
const rcfTitle = document.getElementById('rcf-track-title');
const rcfExtLink = document.getElementById('rcf-external-link');
const rcfTranscriptText = document.getElementById('rcf-transcript-text');
const rcfTranscriptDetails = document.getElementById('rcf-transcript-details');
const rcfSyncToggle = document.getElementById('rcf-sync-toggle');
const rcfSyncReset = document.getElementById('rcf-sync-reset');
const rcfSyncStatus = document.getElementById('rcf-sync-status');

let activeRcfIndex = 0;
let rcfTranscriptState = { lines: [], weights: [] };
let rcfSyncRunning = false;
let rcfSyncTimer = null;
let rcfSyncElapsedSec = 0;
let rcfSyncLastTick = 0;
let rcfLastHighlighted = -1;

function updateRcfSyncUi() {
  if (!rcfSyncToggle) return;
  rcfSyncToggle.classList.toggle('is-running', rcfSyncRunning);
  rcfSyncToggle.setAttribute('aria-pressed', String(rcfSyncRunning));
  const label = rcfSyncToggle.querySelector('.transcript-sync-label');
  if (label) label.textContent = rcfSyncRunning ? 'Pause suivi' : 'Suivre la lecture';
}

function stopRcfSync(reset = false) {
  rcfSyncRunning = false;
  if (rcfSyncTimer) {
    clearInterval(rcfSyncTimer);
    rcfSyncTimer = null;
  }
  if (reset) {
    rcfSyncElapsedSec = 0;
    rcfLastHighlighted = -1;
    highlightTranscriptLine(rcfTranscriptText, rcfTranscriptState.lines, -1);
    if (rcfSyncStatus) {
      rcfSyncStatus.textContent = 'Lancez l’audio puis cliquez sur « Suivre » (ou cliquez sur un vers)';
    }
  }
  updateRcfSyncUi();
}

function applyRcfSyncProgress() {
  const episode = RCF_EPISODES[activeRcfIndex];
  if (!episode) return;
  const totalSec = parseDurationSec(episode.duration) || 95;
  const introSec = episode.introSec ?? 14;
  const outroSec = episode.outroSec ?? 10;
  const speechSpan = Math.max(15, totalSec - introSec - outroSec);

  if (rcfSyncElapsedSec < introSec) {
    const remaining = Math.ceil(introSec - rcfSyncElapsedSec);
    if (rcfSyncStatus) {
      rcfSyncStatus.textContent = `Intro musicale RCF… (${remaining} s)`;
    }
    return;
  }

  const speechElapsed = rcfSyncElapsedSec - introSec;
  if (speechElapsed >= speechSpan) {
    const lastIdx = rcfTranscriptState.lines.length - 1;
    if (rcfLastHighlighted !== lastIdx) {
      rcfLastHighlighted = lastIdx;
      highlightTranscriptLine(rcfTranscriptText, rcfTranscriptState.lines, lastIdx);
    }
    if (rcfSyncStatus) rcfSyncStatus.textContent = 'Fin de la chronique';
    stopRcfSync(false);
    return;
  }

  const ratio = speechElapsed / speechSpan;
  const idx = ratioToLineIndex(rcfTranscriptState.weights, ratio);
  if (idx !== rcfLastHighlighted) {
    rcfLastHighlighted = idx;
    highlightTranscriptLine(rcfTranscriptText, rcfTranscriptState.lines, idx);
  }
  if (rcfSyncStatus) {
    rcfSyncStatus.textContent = `Vers ${idx + 1} / ${rcfTranscriptState.lines.length} — cliquez sur un vers pour recaler`;
  }
}

function startRcfSync() {
  if (rcfSyncRunning) return;
  rcfSyncRunning = true;
  rcfSyncLastTick = performance.now();
  updateRcfSyncUi();
  applyRcfSyncProgress();
  rcfSyncTimer = setInterval(() => {
    const now = performance.now();
    rcfSyncElapsedSec += (now - rcfSyncLastTick) / 1000;
    rcfSyncLastTick = now;
    applyRcfSyncProgress();
  }, 200);
}

function renderRcfTranscriptFor(episode) {
  stopRcfSync(true);
  if (!rcfTranscriptText || !rcfTranscriptDetails) return;
  if (episode?.transcript) {
    rcfTranscriptDetails.hidden = false;
    rcfTranscriptState = renderSyncedTranscript(rcfTranscriptText, episode.transcript, (lineIdx) => {
      const totalSec = parseDurationSec(episode.duration) || 95;
      const introSec = episode.introSec ?? 14;
      const outroSec = episode.outroSec ?? 10;
      const speechSpan = Math.max(15, totalSec - introSec - outroSec);
      const weight = rcfTranscriptState.weights[lineIdx];
      if (!weight) return;
      rcfSyncElapsedSec = introSec + weight.startRatio * speechSpan;
      rcfSyncLastTick = performance.now();
      rcfLastHighlighted = lineIdx;
      highlightTranscriptLine(rcfTranscriptText, rcfTranscriptState.lines, lineIdx);
      if (rcfSyncStatus) {
        rcfSyncStatus.textContent = `Recalé sur le vers ${lineIdx + 1} / ${rcfTranscriptState.lines.length}`;
      }
    });
  } else {
    rcfTranscriptDetails.hidden = true;
    rcfTranscriptText.innerHTML = '';
    rcfTranscriptState = { lines: [], weights: [] };
  }
}

rcfSyncToggle?.addEventListener('click', () => {
  if (rcfSyncRunning) {
    stopRcfSync(false);
    if (rcfSyncStatus) rcfSyncStatus.textContent = 'Suivi en pause — cliquez pour reprendre';
  } else {
    startRcfSync();
  }
});

rcfSyncReset?.addEventListener('click', () => {
  stopRcfSync(true);
});

function selectRcfEpisode(index, userTriggered = false) {
  const episode = RCF_EPISODES[index];
  if (!episode) return;
  activeRcfIndex = index;

  if (rcfTitle) {
    rcfTitle.textContent = `${episode.title} — Des mots sur des maux (${episode.date})`;
  }
  if (rcfExtLink) {
    rcfExtLink.href = episode.url;
  }
  if (rcfIframe) {
    const freshIframe = document.createElement('iframe');
    freshIframe.id = 'rcf-player-iframe';
    freshIframe.title = `Lecteur audio Radio RCF — ${episode.title} par Mireille Serck (Mine de rien)`;
    freshIframe.width = '100%';
    freshIframe.height = '140';
    freshIframe.loading = 'eager';
    freshIframe.allowFullscreen = true;
    freshIframe.src = episode.embedUrl;
    rcfIframe.replaceWith(freshIframe);
    rcfIframe = freshIframe;
  }
  renderRcfTranscriptFor(episode);

  renderRcfEpisodes();
  if (userTriggered) {
    announce(`Chronique Radio RCF chargée : ${episode.title} (${episode.date}).`);
  }
}

function renderRcfEpisodes() {
  if (!rcfEpisodesList) return;
  rcfEpisodesList.innerHTML = '';

  RCF_EPISODES.forEach((episode, i) => {
    const li = document.createElement('li');
    const isCurrent = i === activeRcfIndex;
    const meta = [episode.date, episode.duration].filter(Boolean).join(' · ');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `track-btn${isCurrent ? ' is-playing' : ''}`;
    btn.setAttribute('aria-current', isCurrent ? 'true' : 'false');
    btn.innerHTML = `
      <span class="track-play" aria-hidden="true">${isCurrent ? '●' : '▶'}</span>
      <span class="track-name">${episode.title}</span>
      <span class="track-meta">${meta}</span>
    `;
    btn.addEventListener('click', () => {
      selectRcfEpisode(i, true);
      rcfIframe?.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'nearest',
      });
    });

    li.appendChild(btn);
    rcfEpisodesList.appendChild(li);
  });
}

if (RCF_EPISODES[0]) {
  renderRcfTranscriptFor(RCF_EPISODES[0]);
  if (rcfTitle) {
    rcfTitle.textContent = `${RCF_EPISODES[0].title} — Des mots sur des maux (${RCF_EPISODES[0].date})`;
  }
}
renderRcfEpisodes();

// Catalogue SoundCloud dynamique + lecteur audio intégré & synchronisation temps réel (SC.Widget)
const tracksList = document.getElementById('soundcloud-tracks');
const tracksToggle = document.getElementById('tracks-toggle');
const playerIframe = document.getElementById('sc-player-iframe');
const playerTitle = document.getElementById('player-track-title');
const playerExtLink = document.getElementById('player-external-link');
const playerTranscriptText = document.getElementById('player-transcript-text');
const playerTranscriptDetails = document.getElementById('player-transcript-details');
const scSyncStatus = document.getElementById('sc-sync-status');

let showAllTracks = false;
let activeTrackIndex = 0;
let scTranscriptState = { lines: [], weights: [] };
let scWidget = null;
let scLastHighlighted = -1;

function bindSoundCloudWidget() {
  if (!playerIframe || typeof window.SC?.Widget !== 'function') return;
  try {
    scWidget = window.SC.Widget(playerIframe);
    const Events = window.SC.Widget.Events;

    scWidget.bind(Events.PLAY_PROGRESS, (e) => {
      if (!e || typeof e.relativePosition !== 'number') return;
      if (scTranscriptState.lines.length <= 1) return;
      // Légère marge de 2% début/fin pour correspondre au souffle d'entrée/sortie
      const adj = Math.max(0, Math.min(0.9999, (e.relativePosition - 0.02) / 0.96));
      const idx = ratioToLineIndex(scTranscriptState.weights, adj);
      if (idx !== scLastHighlighted) {
        scLastHighlighted = idx;
        highlightTranscriptLine(playerTranscriptText, scTranscriptState.lines, idx);
        if (scSyncStatus) {
          scSyncStatus.textContent = `Lecture en cours — vers ${idx + 1} / ${scTranscriptState.lines.length}`;
        }
      }
    });

    scWidget.bind(Events.PAUSE, () => {
      if (scSyncStatus && scLastHighlighted >= 0) {
        scSyncStatus.textContent = `En pause — vers ${scLastHighlighted + 1} / ${scTranscriptState.lines.length}`;
      }
    });

    scWidget.bind(Events.FINISH, () => {
      scLastHighlighted = -1;
      highlightTranscriptLine(playerTranscriptText, scTranscriptState.lines, -1);
      if (scSyncStatus) {
        scSyncStatus.textContent = 'Synchronisé automatiquement avec l’audio — cliquez sur un vers pour y accéder';
      }
    });
  } catch {
    scWidget = null;
  }
}

function renderSoundCloudTranscriptFor(track) {
  scLastHighlighted = -1;
  if (!playerTranscriptText || !playerTranscriptDetails) return;
  if (track?.transcript) {
    playerTranscriptDetails.hidden = false;
    scTranscriptState = renderSyncedTranscript(playerTranscriptText, track.transcript, (lineIdx) => {
      const weight = scTranscriptState.weights[lineIdx];
      if (!weight) return;
      scLastHighlighted = lineIdx;
      highlightTranscriptLine(playerTranscriptText, scTranscriptState.lines, lineIdx);
      if (scWidget) {
        scWidget.getDuration((durMs) => {
          if (durMs > 0) {
            const targetRatio = 0.02 + weight.startRatio * 0.96;
            scWidget.seekTo(Math.round(durMs * targetRatio));
            scWidget.play();
          }
        });
      }
    });
    if (scSyncStatus) {
      scSyncStatus.textContent = 'Synchronisé automatiquement avec l’audio — cliquez sur un vers pour y accéder';
    }
  } else {
    playerTranscriptDetails.hidden = true;
    playerTranscriptText.innerHTML = '';
    scTranscriptState = { lines: [], weights: [] };
  }
}

function selectSoundCloudTrack(index, autoplay = true) {
  const track = SOUNDCLOUD_TRACKS[index];
  if (!track) return;
  activeTrackIndex = index;

  if (playerTitle) {
    playerTitle.textContent = `${track.title} — Mireille${track.year ? ` (${track.year})` : ''}`;
  }
  if (playerExtLink) {
    playerExtLink.href = track.url;
  }
  if (playerIframe) {
    const encoded = encodeURIComponent(track.url);
    playerIframe.title = `Lecteur audio SoundCloud — ${track.title} par Mireille Serck`;
    playerIframe.src = `https://w.soundcloud.com/player/?url=${encoded}&color=%23c94435&auto_play=${autoplay ? 'true' : 'false'}&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false`;
    playerIframe.addEventListener('load', () => bindSoundCloudWidget(), { once: true });
  }
  renderSoundCloudTranscriptFor(track);

  renderSoundCloudTracks();
  if (autoplay) {
    announce(`Piste chargée dans le lecteur : ${track.title}.`);
  }
}

function renderSoundCloudTracks(animateFrom = Infinity) {
  if (!tracksList) return;
  const visibleCount = showAllTracks ? SOUNDCLOUD_TRACKS.length : 6;
  tracksList.innerHTML = '';

  for (let i = 0; i < visibleCount; i += 1) {
    const track = SOUNDCLOUD_TRACKS[i];
    const li = document.createElement('li');
    if (i >= animateFrom) {
      li.className = 'is-stagger-in';
      li.style.setProperty('--stagger-i', String(Math.min(i - animateFrom, 10)));
    }
    const meta = [track.duration, track.year].filter(Boolean).join(' · ');
    const isCurrent = i === activeTrackIndex;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `track-btn${isCurrent ? ' is-playing' : ''}`;
    btn.setAttribute('aria-current', isCurrent ? 'true' : 'false');
    btn.innerHTML = `
      <span class="track-play" aria-hidden="true">${isCurrent ? '●' : '▶'}</span>
      <span class="track-name">${track.title}</span>
      <span class="track-meta">${meta}</span>
    `;
    btn.addEventListener('click', () => {
      selectSoundCloudTrack(i, true);
      playerIframe?.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'nearest',
      });
    });

    li.appendChild(btn);
    tracksList.appendChild(li);
  }

  if (tracksToggle) {
    tracksToggle.setAttribute('aria-expanded', String(showAllTracks));
    tracksToggle.textContent = showAllTracks
      ? 'Réduire la liste'
      : `Afficher les ${SOUNDCLOUD_TRACKS.length} titres`;
  }
}

// Initialise la transcription aérée de la première piste SoundCloud + attache SC.Widget
if (SOUNDCLOUD_TRACKS[0]) {
  renderSoundCloudTranscriptFor(SOUNDCLOUD_TRACKS[0]);
}
if (typeof window.SC?.Widget === 'function') {
  bindSoundCloudWidget();
} else {
  window.addEventListener('load', () => bindSoundCloudWidget(), { once: true });
}
renderSoundCloudTracks();

tracksToggle?.addEventListener('click', () => {
  showAllTracks = !showAllTracks;
  renderSoundCloudTracks(showAllTracks ? 6 : Infinity);
  announce(
    showAllTracks
      ? `${SOUNDCLOUD_TRACKS.length} titres SoundCloud affichés.`
      : 'Liste réduite aux 6 titres principaux.'
  );
});

for (const btn of filterButtons) {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter || 'all';
    showAllPoems = false;
    for (const b of filterButtons) {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    }
    renderPoems(currentFilter, true, currentQuery);
    const count = getFilteredPoems(currentFilter, currentQuery).length;
    announce(`${count} texte${count > 1 ? 's' : ''} affiché${count > 1 ? 's' : ''}.`);
  });
}

poemSearchInput?.addEventListener('input', () => {
  currentQuery = poemSearchInput.value;
  renderPoems(currentFilter, false, currentQuery);
  if (searchAnnounceTimer) clearTimeout(searchAnnounceTimer);
  searchAnnounceTimer = setTimeout(() => {
    const count = getFilteredPoems(currentFilter, currentQuery).length;
    announce(`${count} texte${count > 1 ? 's' : ''} trouvé${count > 1 ? 's' : ''}.`);
  }, 350);
});

poemsResetBtn?.addEventListener('click', () => {
  currentFilter = 'all';
  currentQuery = '';
  if (poemSearchInput) poemSearchInput.value = '';
  for (const b of filterButtons) {
    const isAll = b.dataset.filter === 'all';
    b.classList.toggle('is-active', isAll);
    b.setAttribute('aria-pressed', String(isAll));
  }
  renderPoems('all', true, '');
  announce(`Tous les ${POEMS.length} textes sont affichés.`);
  poemSearchInput?.focus();
});

// ==========================================================================
// 7. Modale native <dialog> + Top-Layer Exit Fallback + Mode Déclamation
// ==========================================================================
const poemDialog = document.getElementById('poem-dialog');
const dialogMeta = document.getElementById('poem-dialog-meta');
const dialogTitle = document.getElementById('poem-dialog-title');
const dialogBody = document.getElementById('poem-dialog-body');
const dialogSource = document.getElementById('poem-dialog-source');
const dialogClose = document.getElementById('poem-dialog-close');
const declamationBtn = document.getElementById('declamation-toggle');
const declamationPaceSelect = document.getElementById('declamation-pace');
const fontDecBtn = document.getElementById('poem-font-dec');
const fontIncBtn = document.getElementById('poem-font-inc');
const listenPoemBtn = document.getElementById('poem-listen-btn');
const rcfPoemBtn = document.getElementById('poem-rcf-btn');
const sharePoemBtn = document.getElementById('poem-share-btn');
const prevPoemBtn = document.getElementById('poem-prev-btn');
const nextPoemBtn = document.getElementById('poem-next-btn');

const FONT_SCALES = [0.9, 1, 1.14, 1.28];
const PACE_MS = { slow: 3100, normal: 2200, fast: 1450 };
let fontScaleIndex = 1;
let declamationPace = 'normal';
let declamationIndex = 0;

try {
  const savedScale = Number.parseInt(localStorage.getItem('mireille-poem-scale') || '', 10);
  if (savedScale >= 0 && savedScale < FONT_SCALES.length) {
    fontScaleIndex = savedScale;
  }
  const savedPace = localStorage.getItem('mireille-declamation-pace');
  if (savedPace && Object.hasOwn(PACE_MS, savedPace)) {
    declamationPace = savedPace;
  }
} catch {
  // Ignore storage restrictions
}

function applyPoemFontScale(announceChange = false) {
  const scale = FONT_SCALES[fontScaleIndex];
  if (dialogBody) {
    dialogBody.style.setProperty('--poem-font-scale', String(scale));
  }
  if (fontDecBtn) fontDecBtn.disabled = fontScaleIndex <= 0;
  if (fontIncBtn) fontIncBtn.disabled = fontScaleIndex >= FONT_SCALES.length - 1;
  try {
    localStorage.setItem('mireille-poem-scale', String(fontScaleIndex));
  } catch {
    // Ignore storage restrictions
  }
  if (announceChange) {
    announce(`Taille du texte : ${Math.round(scale * 100)} %.`);
  }
}

if (declamationPaceSelect) {
  declamationPaceSelect.value = declamationPace;
}
applyPoemFontScale(false);

let activePoemId = null;
let declamationTimer = null;
let shareResetTimer = null;

// Probe fiable pour la transition discrète de display (contournement bug Firefox 1882408)
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  stopDeclamation();
  if (!dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }

  dialog.close();
}

function stopDeclamation() {
  if (declamationTimer) {
    clearInterval(declamationTimer);
    declamationTimer = null;
  }
  if (dialogBody) {
    dialogBody.classList.remove('is-declaiming');
    dialogBody.querySelectorAll('.poem-line').forEach((line) => line.classList.remove('is-spoken'));
  }
  if (declamationBtn) {
    declamationBtn.textContent = 'Mode déclamation';
  }
}

function startDeclamation(startAt = 0) {
  if (!dialogBody) return;
  const lines = Array.from(dialogBody.querySelectorAll('.poem-line'));
  if (lines.length === 0) return;

  stopDeclamation();
  dialogBody.classList.add('is-declaiming');
  if (declamationBtn) {
    declamationBtn.textContent = 'Arrêter la déclamation';
  }

  declamationIndex = Math.max(0, Math.min(startAt, lines.length - 1));
  const paceDelay = PACE_MS[declamationPace] || PACE_MS.normal;

  const highlight = () => {
    lines.forEach((l, i) => l.classList.toggle('is-spoken', i === declamationIndex));
    lines[declamationIndex]?.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
    declamationIndex += 1;
    if (declamationIndex >= lines.length) {
      clearInterval(declamationTimer);
      declamationTimer = setTimeout(() => {
        stopDeclamation();
      }, paceDelay + 400);
    }
  };

  highlight();
  declamationTimer = setInterval(highlight, paceDelay);
}

function createPoemOrnament(poem) {
  const key = getPoemOrnamentKey(poem);
  const wrap = document.createElement('div');
  wrap.className = 'poem-ornament';
  wrap.setAttribute('aria-hidden', 'true');

  const picture = document.createElement('picture');

  const avif = document.createElement('source');
  avif.type = 'image/avif';
  avif.srcset = `assets/ornament-${key}.avif`;

  const webp = document.createElement('source');
  webp.type = 'image/webp';
  webp.srcset = `assets/ornament-${key}.webp`;

  const img = document.createElement('img');
  img.src = `assets/ornament-${key}.jpg`;
  img.alt = '';
  img.className = 'poem-ornament-img';
  img.decoding = 'async';

  picture.append(avif, webp, img);
  wrap.appendChild(picture);
  return wrap;
}

function populateDialog(poem) {
  activePoemId = poem.id;
  stopDeclamation();
  if (dialogMeta) dialogMeta.textContent = `${poem.themeLabel} · ${poem.date}`;
  if (dialogTitle) dialogTitle.textContent = poem.title;
  if (dialogSource) dialogSource.textContent = poem.sourceNote;
  if (listenPoemBtn) {
    const trackIdx = poem.soundCloudUrl
      ? SOUNDCLOUD_TRACKS.findIndex((t) => t.url === poem.soundCloudUrl)
      : -1;
    listenPoemBtn.hidden = trackIdx === -1;
    listenPoemBtn.dataset.trackIndex = trackIdx === -1 ? '' : String(trackIdx);
  }
  if (rcfPoemBtn) {
    const rcfIdx = poem.rcfEpisodeId
      ? RCF_EPISODES.findIndex((ep) => ep.id === poem.rcfEpisodeId)
      : -1;
    rcfPoemBtn.hidden = rcfIdx === -1;
    rcfPoemBtn.dataset.rcfIndex = rcfIdx === -1 ? '' : String(rcfIdx);
  }

  if (dialogBody) {
    dialogBody.innerHTML = '';
    dialogBody.appendChild(createPoemOrnament(poem));
    for (const stanza of poem.stanzas) {
      const block = document.createElement('div');
      block.className = 'poem-stanza';
      for (const verse of stanza) {
        const p = document.createElement('p');
        p.className = 'poem-line';
        p.textContent = verse;
        block.appendChild(p);
      }
      dialogBody.appendChild(block);
    }
    dialogBody.scrollTop = 0;
  }
}

function getPoemShareUrl(id) {
  const url = new URL(window.location.href);
  url.hash = `poeme=${encodeURIComponent(id)}`;
  return url.toString();
}

function syncPoemHash(id) {
  const nextHash = id ? `#poeme=${encodeURIComponent(id)}` : '';
  if (id) {
    if (window.location.hash !== nextHash) {
      history.replaceState(null, '', nextHash);
    }
  } else if (window.location.hash.startsWith('#poeme=')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

function resetShareButtonLabel() {
  if (shareResetTimer) {
    clearTimeout(shareResetTimer);
    shareResetTimer = null;
  }
  const label = sharePoemBtn?.querySelector('.poem-share-label');
  if (label) label.textContent = 'Partager';
}

function openPoemById(id, updateHash = true) {
  const poem = POEMS.find((p) => p.id === id);
  if (!poem || !poemDialog) return;
  populateDialog(poem);
  resetShareButtonLabel();
  if (updateHash) syncPoemHash(poem.id);
  if (!poemDialog.open) {
    poemDialog.showModal();
  }
}

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-open-poem]');
  if (!trigger) return;
  const poemId = trigger.dataset.openPoem;
  if (poemId === 'porte-secrete' && trigger.closest('.book-actions')) {
    const book = document.getElementById('book-3d');
    if (book) {
      book.classList.remove('is-opening');
      void book.offsetWidth;
      book.classList.add('is-opening');
      setTimeout(() => book.classList.remove('is-opening'), 950);
    }
  }
  openPoemById(poemId);
});

dialogClose?.addEventListener('click', () => {
  if (poemDialog) closeTopLayer(poemDialog);
});

poemDialog?.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeTopLayer(poemDialog);
});

poemDialog?.addEventListener('close', () => {
  stopDeclamation();
  resetShareButtonLabel();
  syncPoemHash(null);
  poemDialog.returnValue = '';
});

declamationBtn?.addEventListener('click', () => {
  if (declamationTimer) {
    stopDeclamation();
  } else {
    startDeclamation();
  }
});

listenPoemBtn?.addEventListener('click', async () => {
  const idx = Number.parseInt(listenPoemBtn.dataset.trackIndex || '', 10);
  if (Number.isNaN(idx) || idx < 0) return;
  if (poemDialog) {
    await closeTopLayer(poemDialog);
  }
  switchAudioTab('soundcloud', false);
  selectSoundCloudTrack(idx, true);
  audioPlayerCard?.scrollIntoView({
    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    block: 'start',
  });
});

rcfPoemBtn?.addEventListener('click', async () => {
  const idx = Number.parseInt(rcfPoemBtn.dataset.rcfIndex || '', 10);
  if (Number.isNaN(idx) || idx < 0) return;
  if (poemDialog) {
    await closeTopLayer(poemDialog);
  }
  switchAudioTab('rcf', false);
  selectRcfEpisode(idx, true);
  audioPlayerCard?.scrollIntoView({
    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    block: 'start',
  });
});

sharePoemBtn?.addEventListener('click', async () => {
  const poem = POEMS.find((p) => p.id === activePoemId);
  if (!poem) return;
  const shareUrl = getPoemShareUrl(poem.id);
  const label = sharePoemBtn.querySelector('.poem-share-label');

  if (navigator.share) {
    try {
      await navigator.share({
        title: `${poem.title} — Mireille Serck (Mine de rien)`,
        text: `« ${poem.excerpt} » — Mireille Serck`,
        url: shareUrl,
      });
      announce(`Poème « ${poem.title} » partagé.`);
      return;
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
  }

  let copied = false;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(shareUrl);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (label) {
    label.textContent = copied ? 'Lien copié !' : 'Lien dans l’URL';
  }
  announce(
    copied
      ? `Lien vers « ${poem.title} » copié dans le presse-papiers.`
      : `L’adresse directe du poème « ${poem.title} » est prête dans la barre d’adresse.`
  );
  if (shareResetTimer) clearTimeout(shareResetTimer);
  shareResetTimer = setTimeout(resetShareButtonLabel, 2400);
});

function stepPoem(delta) {
  const currentIdx = POEMS.findIndex((p) => p.id === activePoemId);
  if (currentIdx === -1) return;
  const nextIdx = (currentIdx + delta + POEMS.length) % POEMS.length;
  const targetPoem = POEMS[nextIdx];
  if (targetPoem) {
    populateDialog(targetPoem);
    if (!prefersReducedMotion.matches) {
      const turnClass = delta > 0 ? 'is-turning-next' : 'is-turning-prev';
      for (const el of [dialogBody, dialogTitle]) {
        if (!el) continue;
        el.classList.remove('is-turning-next', 'is-turning-prev');
        void el.offsetWidth;
        el.classList.add(turnClass);
      }
    }
    resetShareButtonLabel();
    syncPoemHash(targetPoem.id);
    announce(`${delta > 0 ? 'Poème suivant' : 'Poème précédent'} : ${targetPoem.title}.`);
  }
}

for (const el of [dialogBody, dialogTitle]) {
  el?.addEventListener('animationend', () => {
    el.classList.remove('is-turning-next', 'is-turning-prev');
  });
}

prevPoemBtn?.addEventListener('click', () => stepPoem(-1));
nextPoemBtn?.addEventListener('click', () => stepPoem(1));

fontDecBtn?.addEventListener('click', () => {
  if (fontScaleIndex > 0) {
    fontScaleIndex -= 1;
    applyPoemFontScale(true);
  }
});

fontIncBtn?.addEventListener('click', () => {
  if (fontScaleIndex < FONT_SCALES.length - 1) {
    fontScaleIndex += 1;
    applyPoemFontScale(true);
  }
});

declamationPaceSelect?.addEventListener('change', () => {
  const nextPace = declamationPaceSelect.value;
  if (!Object.hasOwn(PACE_MS, nextPace)) return;
  declamationPace = nextPace;
  try {
    localStorage.setItem('mireille-declamation-pace', declamationPace);
  } catch {
    // Ignore storage restrictions
  }
  const paceLabels = { slow: 'Lent', normal: 'Normal', fast: 'Vif' };
  announce(`Rythme de déclamation : ${paceLabels[declamationPace]}.`);
  if (declamationTimer) {
    startDeclamation(Math.max(0, declamationIndex - 1));
  }
});

poemDialog?.addEventListener('keydown', (event) => {
  if (!poemDialog.open) return;
  const tag = event.target?.tagName;
  if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    stepPoem(1);
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    stepPoem(-1);
  }
});

// Ouverture automatique si l'URL contient #poeme=<id>
function checkPoemHashOnLoad() {
  const match = window.location.hash.match(/^#poeme=([^&]+)$/);
  if (!match) return;
  const poemId = decodeURIComponent(match[1]);
  if (POEMS.some((p) => p.id === poemId)) {
    openPoemById(poemId, false);
  }
}

window.addEventListener('hashchange', checkPoemHashOnLoad);
checkPoemHashOnLoad();

// Fallback light-dismiss closedby="any" pour navigateurs sans HTMLDialogElement.prototype.closedBy (Safari)
if (poemDialog && !('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  poemDialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e, poemDialog);
  });
  poemDialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e, poemDialog)) {
      closeTopLayer(poemDialog);
    }
  });
}

// ==========================================================================
// 8. Fallback IntersectionObserver pour les animations au scroll
//    (uniquement si scroll-driven animations non supportées + no-preference)
// ==========================================================================
const supportsScrollDriven = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
if (!supportsScrollDriven && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const revealTargets = document.querySelectorAll('.reveal-up');
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('io-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => {
    el.classList.add('io-pending');
    io.observe(el);
  });
}

// ==========================================================================
// 9. Effet perspective subtil sur le recueil 3D (souris uniquement)
// ==========================================================================
const book3d = document.getElementById('book-3d');
if (book3d && matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  book3d.addEventListener('pointermove', (e) => {
    if (isMotionPaused || e.pointerType === 'touch') return;
    const rect = book3d.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = -10 + x * 18;
    const rotX = 2 - y * 12;
    book3d.style.transform = `rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) translateY(-6px)`;
  });

  book3d.addEventListener('pointerleave', () => {
    book3d.style.transform = '';
  });
}

// ==========================================================================
// 10. Bouton d'impression fiche PDF & compositeur de message contact
// ==========================================================================
const printSheetBtn = document.getElementById('print-sheet-btn');
printSheetBtn?.addEventListener('click', () => {
  window.print();
});

const contactForm = document.getElementById('contact-form');
const feedbackBox = document.getElementById('form-feedback');
const feedbackText = document.getElementById('form-feedback-text');

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const nameInput = document.getElementById('sender-name');
  const topicSelect = document.getElementById('sender-topic');
  const msgInput = document.getElementById('sender-message');

  const name = nameInput?.value.trim() || '';
  const topic = topicSelect?.value || '';
  const msg = msgInput?.value.trim() || '';

  nameInput?.setAttribute('aria-invalid', String(!name));
  msgInput?.setAttribute('aria-invalid', String(!msg));

  if (!name || !msg) {
    if (!name) nameInput?.focus();
    else msgInput?.focus();
    if (feedbackBox && feedbackText) {
      feedbackBox.hidden = false;
      feedbackText.textContent = 'Merci d’indiquer votre nom ainsi que votre message avant de le préparer.';
    }
    announce('Veuillez remplir votre nom et votre message.');
    return;
  }

  const formatted = `Bonjour Mireille,\n\nObjet : ${topic}\n\n${msg}\n\nBien à vous,\n${name}`;

  let copied = false;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(formatted);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (feedbackBox && feedbackText) {
    feedbackBox.hidden = false;
    feedbackText.textContent = copied
      ? 'Votre message a été copié dans le presse-papiers ! Il ne vous reste plus qu’à ouvrir la page « Mine de rien » et le coller dans Messenger.'
      : `Message prêt à envoyer : « ${topic} » — ouvrez la page « Mine de rien » pour contacter Mireille sur Messenger.`;
  }
  announce(copied ? 'Message copié dans le presse-papiers.' : 'Message prêt à envoyer.');
});

// ==========================================================================
// 11. Lightbox native <dialog> pour les photos de scène
// ==========================================================================
const photoLightbox = document.getElementById('photo-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const stagePhotoTriggers = Array.from(document.querySelectorAll('.stage-photo-trigger[data-lightbox-index]'));

const stagePhotos = stagePhotoTriggers.map((trigger) => {
  const card = trigger.closest('.stage-photo-card');
  const img = trigger.querySelector('img');
  const caption = card?.querySelector('.stage-photo-caption');
  return {
    src: img?.getAttribute('src') || '',
    alt: img?.getAttribute('alt') || '',
    captionHtml: caption?.innerHTML || '',
    captionText: caption?.textContent?.trim() || '',
  };
});

let activePhotoIndex = 0;

function showLightboxPhoto(index, announceChange = false) {
  if (stagePhotos.length === 0) return;
  activePhotoIndex = (index + stagePhotos.length) % stagePhotos.length;
  const item = stagePhotos[activePhotoIndex];
  if (lightboxImg) {
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
  }
  if (lightboxCaption) {
    lightboxCaption.innerHTML = item.captionHtml;
  }
  if (lightboxCounter) {
    lightboxCounter.textContent = `${activePhotoIndex + 1} / ${stagePhotos.length}`;
  }
  if (announceChange) {
    announce(`Photo ${activePhotoIndex + 1} sur ${stagePhotos.length} : ${item.captionText}`);
  }
}

stagePhotoTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const idx = Number.parseInt(trigger.dataset.lightboxIndex || '0', 10);
    if (!photoLightbox || Number.isNaN(idx)) return;
    showLightboxPhoto(idx, false);
    if (!photoLightbox.open) {
      photoLightbox.showModal();
    }
    announce(`Photo agrandie : ${stagePhotos[activePhotoIndex]?.captionText || ''}`);
  });
});

lightboxClose?.addEventListener('click', () => {
  if (photoLightbox) closeTopLayer(photoLightbox);
});

lightboxPrev?.addEventListener('click', () => showLightboxPhoto(activePhotoIndex - 1, true));
lightboxNext?.addEventListener('click', () => showLightboxPhoto(activePhotoIndex + 1, true));

photoLightbox?.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeTopLayer(photoLightbox);
});

photoLightbox?.addEventListener('keydown', (event) => {
  if (!photoLightbox.open) return;
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    showLightboxPhoto(activePhotoIndex + 1, true);
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showLightboxPhoto(activePhotoIndex - 1, true);
  }
});

if (photoLightbox && !('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  photoLightbox.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e, photoLightbox);
  });
  photoLightbox.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e, photoLightbox)) {
      closeTopLayer(photoLightbox);
    }
  });
}

// ==========================================================================
// 11b. Masquage automatique des boutons d’événement une fois la date passée
// ==========================================================================
document.querySelectorAll('.upcoming-event-card[data-event-end]').forEach((card) => {
  const endTs = Date.parse(card.dataset.eventEnd || '');
  if (Number.isNaN(endTs) || Date.now() <= endTs) return;

  card.classList.add('is-past');
  const badge = card.querySelector('.badge-upcoming');
  if (badge) badge.textContent = 'Rencontre passée';
  const actions = card.querySelector('.upcoming-event-actions');
  if (actions) actions.hidden = true;
});

// ==========================================================================
// 12. Bouton discret « Haut de page » après défilement
// ==========================================================================
const backToTopBtn = document.getElementById('back-to-top');

if (backToTopBtn) {
  let topTicking = false;

  const updateBackToTop = () => {
    topTicking = false;
    const show = window.scrollY > 680;
    if (show) {
      if (backToTopBtn.hidden) backToTopBtn.hidden = false;
      requestAnimationFrame(() => backToTopBtn.classList.add('is-visible'));
    } else {
      backToTopBtn.classList.remove('is-visible');
      if (prefersReducedMotion.matches) backToTopBtn.hidden = true;
    }
  };

  backToTopBtn.addEventListener('transitionend', () => {
    if (!backToTopBtn.classList.contains('is-visible')) {
      backToTopBtn.hidden = true;
    }
  });

  window.addEventListener(
    'scroll',
    () => {
      if (!topTicking) {
        topTicking = true;
        requestAnimationFrame(updateBackToTop);
      }
    },
    { passive: true }
  );

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    });
  });

  updateBackToTop();
}
