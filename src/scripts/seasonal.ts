export type SeasonKey = 'decembre' | 'hiver' | 'printemps' | 'ete' | 'automne';

interface SeasonMeta {
  key: SeasonKey;
  label: string;
  symbol: string;
}

const SEASONS: Record<SeasonKey, SeasonMeta> = {
  decembre: { key: 'decembre', label: 'Décembre', symbol: '✦' },
  hiver: { key: 'hiver', label: 'Hiver', symbol: '❄' },
  printemps: { key: 'printemps', label: 'Printemps', symbol: '❀' },
  ete: { key: 'ete', label: 'Été', symbol: '✧' },
  automne: { key: 'automne', label: 'Automne', symbol: '❦' },
};

const STORAGE_KEY = 'mireille-seasonal-fx';

function detectSeason(): SeasonKey {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get('saison') || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  if (raw === 'decembre' || raw === 'fetes' || raw === 'noel') return 'decembre';
  if (raw === 'hiver') return 'hiver';
  if (raw === 'printemps') return 'printemps';
  if (raw === 'ete') return 'ete';
  if (raw === 'automne') return 'automne';

  const now = new Date();
  const month = now.getMonth() + 1; // 1–12
  const day = now.getDate();

  if (month === 12) return 'decembre';
  if ((month === 3 && day >= 20) || month === 4 || month === 5 || (month === 6 && day < 21)) {
    return 'printemps';
  }
  if ((month === 6 && day >= 21) || month === 7 || month === 8 || (month === 9 && day < 23)) {
    return 'ete';
  }
  if ((month === 9 && day >= 23) || month === 10 || month === 11) {
    return 'automne';
  }
  return 'hiver';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  angle: number;
  spin: number;
  phase: number;
  kind: 'primary' | 'accent';
  color: string;
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function getPalette(season: SeasonKey, isDarkZone: boolean): { primary: string[]; accent: string[] } {
  switch (season) {
    case 'decembre':
      return {
        primary: isDarkZone
          ? ['rgba(255, 250, 242, 0.85)', 'rgba(236, 228, 220, 0.72)']
          : ['rgba(176, 158, 146, 0.58)', 'rgba(255, 252, 248, 0.88)'],
        accent: ['rgba(218, 168, 86, 0.85)', 'rgba(235, 196, 118, 0.8)'],
      };
    case 'hiver':
      return {
        primary: isDarkZone
          ? ['rgba(244, 248, 255, 0.78)', 'rgba(218, 230, 244, 0.65)']
          : ['rgba(148, 166, 184, 0.5)', 'rgba(255, 255, 255, 0.85)'],
        accent: isDarkZone
          ? ['rgba(202, 220, 240, 0.65)']
          : ['rgba(175, 190, 206, 0.48)'],
      };
    case 'printemps':
      return {
        primary: ['rgba(201, 68, 53, 0.56)', 'rgba(224, 112, 102, 0.52)', 'rgba(238, 164, 152, 0.54)'],
        accent: isDarkZone
          ? ['rgba(250, 234, 224, 0.65)']
          : ['rgba(246, 212, 200, 0.75)'],
      };
    case 'ete':
      return {
        primary: ['rgba(232, 182, 86, 0.78)', 'rgba(245, 212, 128, 0.72)'],
        accent: ['rgba(214, 134, 68, 0.62)', 'rgba(255, 236, 170, 0.82)'],
      };
    case 'automne':
      return {
        primary: ['rgba(196, 94, 48, 0.58)', 'rgba(182, 126, 58, 0.56)', 'rgba(156, 68, 52, 0.52)'],
        accent: ['rgba(214, 158, 72, 0.58)'],
      };
  }
}

function createParticle(
  season: SeasonKey,
  width: number,
  height: number,
  isDarkZone: boolean,
  randomY = true
): Particle {
  const palette = getPalette(season, isDarkZone);
  const isAccent =
    season === 'decembre'
      ? Math.random() < 0.34
      : Math.random() < 0.25;
  const colors = isAccent ? palette.accent : palette.primary;
  const color = colors[Math.floor(Math.random() * colors.length)];

  const isRising = season === 'ete';
  const y = randomY
    ? Math.random() * height
    : isRising
      ? height + randomBetween(6, 30)
      : -randomBetween(8, 32);

  let size = randomBetween(2.2, 5.2);
  let vy = randomBetween(0.28, 0.72);
  let vx = randomBetween(-0.22, 0.28);

  if (season === 'decembre') {
    size = isAccent ? randomBetween(2.4, 4.4) : randomBetween(1.8, 4.2);
    vy = isAccent ? randomBetween(0.16, 0.42) : randomBetween(0.26, 0.68);
  } else if (season === 'printemps') {
    size = randomBetween(4.5, 8.2);
    vy = randomBetween(0.32, 0.75);
    vx = randomBetween(0.12, 0.55);
  } else if (season === 'ete') {
    size = randomBetween(1.8, 3.8);
    vy = -randomBetween(0.18, 0.48);
    vx = randomBetween(-0.22, 0.22);
  } else if (season === 'automne') {
    size = randomBetween(5.5, 9.5);
    vy = randomBetween(0.38, 0.85);
    vx = randomBetween(-0.1, 0.52);
  }

  const baseAlpha = randomBetween(0.45, 0.92);

  return {
    x: Math.random() * width,
    y,
    vx,
    vy,
    size,
    alpha: baseAlpha,
    baseAlpha,
    angle: Math.random() * Math.PI * 2,
    spin: randomBetween(-0.022, 0.022),
    phase: Math.random() * Math.PI * 2,
    kind: isAccent ? 'accent' : 'primary',
    color,
  };
}

function drawFourPointStar(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const rad = i % 2 === 0 ? r : r * 0.34;
    const a = (i * Math.PI) / 4;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawPetal(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.bezierCurveTo(r * 0.85, -r * 0.65, r * 0.9, r * 0.55, 0, r);
  ctx.bezierCurveTo(-r * 0.9, r * 0.55, -r * 0.85, -r * 0.65, 0, -r);
  ctx.closePath();
  ctx.fill();
}

function drawLeaf(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, -r * 1.15);
  ctx.quadraticCurveTo(r * 0.95, -r * 0.2, 0, r * 1.15);
  ctx.quadraticCurveTo(-r * 0.95, -r * 0.2, 0, -r * 1.15);
  ctx.closePath();
  ctx.fill();
}

function drawParticle(ctx: CanvasRenderingContext2D, season: SeasonKey, p: Particle, t: number) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.fillStyle = p.color;

  if (season === 'decembre') {
    if (p.kind === 'accent') {
      const twinkle = 0.55 + 0.45 * Math.sin(t * 0.0028 + p.phase);
      ctx.globalAlpha = p.baseAlpha * twinkle;
      ctx.rotate(p.angle);
      drawFourPointStar(ctx, p.size);
    } else {
      ctx.globalAlpha = p.baseAlpha;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.72, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (season === 'hiver') {
    ctx.globalAlpha = p.baseAlpha;
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.75, 0, Math.PI * 2);
    ctx.fill();
  } else if (season === 'printemps') {
    ctx.globalAlpha = p.baseAlpha;
    ctx.rotate(p.angle);
    drawPetal(ctx, p.size);
  } else if (season === 'ete') {
    const glow = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 0.0024 + p.phase));
    ctx.globalAlpha = p.baseAlpha * glow;
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 1.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (season === 'automne') {
    ctx.globalAlpha = p.baseAlpha;
    ctx.rotate(p.angle);
    drawLeaf(ctx, p.size);
  }

  ctx.restore();
}

class SeasonalCanvasController {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private season: SeasonKey;
  private zone: 'hero' | 'stage';
  private particles: Particle[] = [];
  private width = 0;
  private height = 0;
  private visible = false;
  private enabled = false;
  private rafId: number | null = null;

  constructor(canvas: HTMLCanvasElement, season: SeasonKey) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.season = season;
    this.zone = canvas.dataset.seasonalZone === 'stage' ? 'stage' : 'hero';

    this.resize();
    new ResizeObserver(() => this.resize()).observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        this.visible = Boolean(entries[0]?.isIntersecting);
        this.syncLoop();
      },
      { rootMargin: '80px 0px' }
    );
    io.observe(canvas);
  }

  private isDarkZone(): boolean {
    if (this.zone === 'stage') return true;
    return document.documentElement.dataset.theme === 'dark';
  }

  public refreshPalette(): void {
    const palette = getPalette(this.season, this.isDarkZone());
    this.particles.forEach((p) => {
      const colors = p.kind === 'accent' ? palette.accent : palette.primary;
      p.color = colors[Math.floor(Math.random() * colors.length)];
    });
  }

  public resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.max(12, Math.min(26, Math.round((this.width * this.height) / 38000)));
    if (this.particles.length === 0) {
      for (let i = 0; i < targetCount; i += 1) {
        this.particles.push(createParticle(this.season, this.width, this.height, this.isDarkZone(), true));
      }
    }
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    this.canvas.hidden = !enabled;
    if (!enabled && this.ctx) {
      this.ctx.clearRect(0, 0, this.width, this.height);
    }
    this.syncLoop();
  }

  public syncLoop(): void {
    const shouldRun = this.enabled && this.visible && !document.hidden;
    if (shouldRun && this.rafId === null) {
      this.rafId = requestAnimationFrame((t) => this.tick(t));
    } else if (!shouldRun && this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private tick(t: number): void {
    if (!this.enabled || !this.visible || document.hidden || !this.ctx) {
      this.rafId = null;
      return;
    }
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const isRising = this.season === 'ete';
    for (let i = 0; i < this.particles.length; i += 1) {
      const p = this.particles[i];
      const sway = Math.sin(t * 0.0011 + p.phase) * (this.season === 'automne' ? 0.55 : 0.28);
      p.x += p.vx + sway;
      p.y += p.vy;
      p.angle += p.spin;

      if (p.x < -20) p.x = this.width + 16;
      if (p.x > this.width + 20) p.x = -16;

      if (!isRising && p.y > this.height + 20) {
        this.particles[i] = createParticle(this.season, this.width, this.height, this.isDarkZone(), false);
      } else if (isRising && p.y < -20) {
        this.particles[i] = createParticle(this.season, this.width, this.height, this.isDarkZone(), false);
      } else {
        drawParticle(ctx, this.season, p, t);
      }
    }

    this.rafId = requestAnimationFrame((nextT) => this.tick(nextT));
  }
}

export function initSeasonalAnimations(announce?: (msg: string) => void): void {
  const canvases = Array.from(document.querySelectorAll<HTMLCanvasElement>('.seasonal-canvas'));
  const toggleBtn = document.getElementById('seasonal-toggle');
  if (canvases.length === 0) {
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }

  const season = detectSeason();
  const meta = SEASONS[season];
  document.documentElement.dataset.season = season;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const saved = localStorage.getItem(STORAGE_KEY);
  let isEnabled = saved === 'off' ? false : saved === 'on' ? true : !reducedMotion.matches;

  let controllers: SeasonalCanvasController[] = [];

  const updateToggleUi = () => {
    if (!toggleBtn) return;
    toggleBtn.hidden = false;
    toggleBtn.setAttribute('aria-pressed', String(isEnabled));
    toggleBtn.classList.toggle('is-muted', !isEnabled);
    const symbolEl = toggleBtn.querySelector<HTMLElement>('.seasonal-symbol');
    if (symbolEl) symbolEl.textContent = meta.symbol;
    const label = isEnabled
      ? `Ambiance saisonnière (${meta.label}) active — cliquer pour désactiver`
      : `Ambiance saisonnière (${meta.label}) désactivée — cliquer pour activer`;
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.title = isEnabled ? `Ambiance ${meta.label} (désactiver)` : `Activer l’ambiance ${meta.label}`;
  };

  const ensureControllers = () => {
    if (controllers.length === 0) {
      controllers = canvases.map((c) => new SeasonalCanvasController(c, season));
    }
  };

  const applyState = () => {
    if (isEnabled) ensureControllers();
    controllers.forEach((ctrl) => ctrl.setEnabled(isEnabled));
    updateToggleUi();
  };

  // Afficher le bouton tout de suite, mais démarrer le canvas après le chargement initial
  updateToggleUi();
  const scheduleStart = () => {
    setTimeout(() => {
      if (isEnabled) applyState();
    }, 1200);
  };
  if (document.readyState === 'complete') {
    scheduleStart();
  } else {
    window.addEventListener('load', scheduleStart, { once: true });
  }

  toggleBtn?.addEventListener('click', () => {
    isEnabled = !isEnabled;
    localStorage.setItem(STORAGE_KEY, isEnabled ? 'on' : 'off');
    applyState();
    announce?.(
      isEnabled
        ? `Ambiance saisonnière ${meta.label} activée.`
        : `Ambiance saisonnière ${meta.label} désactivée.`
    );
  });

  document.addEventListener('visibilitychange', () => {
    controllers.forEach((ctrl) => ctrl.syncLoop());
  });

  // Mettre à jour la palette si l'utilisateur bascule entre Papier et Nuit
  const themeObserver = new MutationObserver(() => {
    controllers.forEach((ctrl) => ctrl.refreshPalette());
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
}
