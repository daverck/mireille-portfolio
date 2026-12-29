// Script léger pour les pages dédiées (/textes/[id]/) :
// navigation adaptative, thème Papier/Encre, bouton retour en haut et partage.

const header = document.getElementById('site-header');
const headerInner = header?.querySelector<HTMLElement>('.header-inner');
const siteMenu = document.getElementById('site-menu');

if (header && headerInner && siteMenu) {
  let lastHeaderWidth = 0;

  const syncNavLayout = () => {
    const currentWidth = header.clientWidth;
    if (Math.abs(currentWidth - lastHeaderWidth) < 2) return;
    lastHeaderWidth = currentWidth;

    header.classList.add('is-inline-nav');
    const overflows = headerInner.scrollWidth > headerInner.clientWidth + 2;
    if (overflows) {
      header.classList.remove('is-inline-nav');
    } else if (siteMenu.matches(':popover-open')) {
      siteMenu.hidePopover();
    }
  };

  new ResizeObserver(syncNavLayout).observe(header);
  document.fonts?.ready?.then(syncNavLayout);
  syncNavLayout();
}

const themeToggle = document.getElementById('theme-toggle');
const themeLabel = themeToggle?.querySelector<HTMLElement>('.control-label');
const root = document.documentElement;

const applyTheme = (theme: 'light' | 'dark') => {
  root.dataset.theme = theme;
  if (themeToggle && themeLabel) {
    const isDark = theme === 'dark';
    themeLabel.textContent = isDark ? 'Papier' : 'Nuit';
    themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Basculer en mode papier clair' : 'Basculer en mode scène nocturne'
    );
  }
};

const savedTheme = localStorage.getItem('mireille-theme');
if (savedTheme === 'dark' || savedTheme === 'light') {
  applyTheme(savedTheme);
} else {
  applyTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

themeToggle?.addEventListener('click', () => {
  const next: 'light' | 'dark' = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('mireille-theme', next);
});

const backToTop = document.getElementById('back-to-top');
if (backToTop) {
  const updateBackToTop = () => {
    backToTop.hidden = window.scrollY < 420;
  };
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const declamationBtn = document.getElementById('poem-page-declamation');
const articleEl = document.querySelector<HTMLElement>('.poem-page-article');
declamationBtn?.addEventListener('click', () => {
  if (!articleEl) return;
  const active = articleEl.classList.toggle('is-declamation');
  declamationBtn.textContent = active ? 'Quitter le mode déclamation' : 'Mode déclamation';
  declamationBtn.setAttribute('aria-pressed', String(active));
});

const shareBtn = document.getElementById('poem-page-share');
shareBtn?.addEventListener('click', async () => {
  const title = shareBtn.dataset.title || document.title;
  const url = window.location.href;
  try {
    if (navigator.share) {
      await navigator.share({ title, url });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      const prev = shareBtn.textContent;
      shareBtn.textContent = 'Lien copié ✓';
      setTimeout(() => {
        shareBtn.textContent = prev;
      }, 2200);
    }
  } catch {
    // Annulé par l'utilisateur
  }
});
