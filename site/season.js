(() => {
  const PRESETS = {
    christmas: { accent: '#c81e32', secondary: '#1f7a4c', effect: 'snow', greeting: 'Merry Christmas', badge: '🎄' },
    winter: { accent: '#2563eb', secondary: '#38bdf8', effect: 'snow', greeting: 'Winter Vibes', badge: '❄️' },
    newyear: { accent: '#b48318', secondary: '#e0a938', effect: 'sparkle', greeting: 'Happy New Year', badge: '✨' },
    spring: { accent: '#d63b78', secondary: '#f9a8d4', effect: 'petals', greeting: 'Spring Bloom', badge: '🌸' },
    summer: { accent: '#d97706', secondary: '#fb923c', effect: 'glow', greeting: 'Summer Mix', badge: '☀️' },
    autumn: { accent: '#c2410c', secondary: '#d97706', effect: 'leaves', greeting: 'Autumn Mood', badge: '🍂' },
    halloween: { accent: '#ff7518', secondary: '#9333ea', effect: 'embers', greeting: 'Spooky Season', badge: '🎃' },
    diwali: { accent: '#c2640c', secondary: '#ec4899', effect: 'sparkle', greeting: 'Happy Diwali', badge: '🪔' },
    valentine: { accent: '#be185d', secondary: '#f43f5e', effect: 'hearts', greeting: 'Love Season', badge: '❤️' },
  };
  const hexRe = /^#[0-9a-fA-F]{6}$/;

  function resolve(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const id = String(raw.active || 'none').trim().toLowerCase();
    if (!id || id === 'none' || id === 'off') return null;
    const now = Date.now();
    if (raw.startsAt && !Number.isNaN(Date.parse(raw.startsAt)) && now < Date.parse(raw.startsAt)) return null;
    if (raw.endsAt && !Number.isNaN(Date.parse(raw.endsAt)) && now > Date.parse(raw.endsAt)) return null;
    const p = PRESETS[id] || {};
    const accent = (raw.palette && hexRe.test(raw.palette.accent || '')) ? raw.palette.accent : (hexRe.test(raw.accent || '') ? raw.accent : (p.accent || '#E5483A'));
    const secondary = (raw.palette && hexRe.test(raw.palette.secondary || '')) ? raw.palette.secondary : (hexRe.test(raw.secondary || '') ? raw.secondary : (p.secondary || p.accent || '#E5483A'));
    return {
      id,
      accent,
      secondary,
      effect: raw.effect || p.effect || 'none',
      greeting: typeof raw.greeting === 'string' && raw.greeting.trim()
        ? raw.greeting.trim()
        : (typeof raw.headline === 'string' && raw.headline.trim() ? raw.headline.trim() : (p.greeting || '')),
      badge: typeof raw.badge === 'string' ? raw.badge.trim() : (p.badge || ''),
    };
  }

  function apply(season) {
    if (!season) return;
    document.documentElement.dataset.season = season.id;
    document.documentElement.style.setProperty('--tint', season.accent);
    const meta = document.getElementById('metaThemeColor');
    if (meta) meta.setAttribute('content', season.accent);

    if (season.badge || season.greeting) {
      const pill = document.createElement('div');
      pill.textContent = `${season.badge ? season.badge + ' ' : ''}${season.greeting}`.trim();
      pill.setAttribute('aria-label', pill.textContent);
      Object.assign(pill.style, {
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        zIndex: '90',
        padding: '6px 12px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: '700',
        letterSpacing: '0.01em',
        color: '#fff',
        background: 'rgba(18,18,22,0.82)',
        backdropFilter: 'blur(10px)',
        border: `1px solid ${season.accent}`,
        boxShadow: '0 6px 20px rgba(0,0,0,0.28)',
        pointerEvents: 'none',
      });
      document.body.appendChild(pill);
    }

    if (season.effect === 'none' || season.effect === 'glow') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, {
      position: 'fixed',
      inset: '0',
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: '80',
    });
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, raf = 0, t = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const rising = season.effect === 'embers';
    const parts = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: season.effect === 'snow' ? 1.5 + Math.random() * 2.5 : 3 + Math.random() * 3.5,
      vy: rising ? -(0.3 + Math.random() * 0.5) : (0.35 + Math.random() * 0.65),
      vx: (Math.random() - 0.5) * 0.3,
      p: Math.random() * Math.PI * 2,
      a: 0.32 + Math.random() * 0.4,
    }));

    const draw = () => {
      if (document.hidden) return;
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      parts.forEach((p, i) => {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t + p.p) * 0.25;
        if (rising && p.y < -12) p.y = h + 12;
        if (!rising && p.y > h + 12) p.y = -12;
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;
        ctx.save();
        ctx.globalAlpha = p.a;
        ctx.fillStyle = season.effect === 'snow' ? '#dbeafe' : (i % 2 === 0 ? season.accent : season.secondary);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    });
    raf = requestAnimationFrame(draw);
  }

  fetch('./season.json?t=' + Math.floor(Date.now() / 60000), { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => apply(resolve(data)))
    .catch(() => {});
})();
