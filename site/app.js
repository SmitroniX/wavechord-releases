/* WaveChord v1.15.2 Showcase Runtime — Audify-Matched Motion & Interactions */

(function () {
  "use strict";

  const DATA = window.WAVECHORD_DATA;
  if (!DATA) return;

  const state = {
    trackIndex: 0,
    isPlaying: true,
    elapsed: DATA.tracks[0].startAt,
    useLayerA: true,
    lyricMode: "karaoke",
    demoLyricIdx: 0,
    eqBands: DATA.eqPresets.bass.slice(),
    driftMs: 0,
    driftRate: 1,
    activeCrate: 0
  };

  function $(id) { return document.getElementById(id); }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + (r < 10 ? "0" + r : r);
  }

  function currentTrack() {
    return DATA.tracks[state.trackIndex] || DATA.tracks[0];
  }

  /* ── Cover Theme & Hero Phone ─────────────────────────────── */
  function coverBackground(pal) {
    return `radial-gradient(circle at 25% 25%, ${pal[1]} 0%, transparent 55%), radial-gradient(circle at 80% 75%, ${pal[2]} 0%, ${pal[0]} 75%), linear-gradient(135deg, ${pal[3]}, ${pal[0]})`;
  }

  function applyTint(track, swapText) {
    document.documentElement.style.setProperty("--tint", track.tint);
    if ($("metaThemeColor")) $("metaThemeColor").setAttribute("content", track.tint);
    if ($("heroColorCode")) $("heroColorCode").textContent = track.tint;

    const layerA = $("coverLayerA");
    const layerB = $("coverLayerB");
    if (layerA && layerB) {
      const target = state.useLayerA ? layerB : layerA;
      const prev = state.useLayerA ? layerA : layerB;
      target.style.background = coverBackground(track.palette);
      target.style.opacity = "1";
      prev.style.opacity = "0";
      state.useLayerA = !state.useLayerA;
    }

    const names = $("heroNames");
    const updateMeta = () => {
      if ($("heroTrackName")) $("heroTrackName").textContent = track.title;
      if ($("heroArtistName")) $("heroArtistName").textContent = `${track.artist} · ${track.album}`;
      if ($("heroSourcePill")) $("heroSourcePill").textContent = track.source;
      if ($("heroQualityPill")) $("heroQualityPill").textContent = track.format;
      if ($("heroTotal")) $("heroTotal").textContent = formatTime(track.duration);
    };

    if (swapText && names) {
      names.classList.add("swap");
      setTimeout(() => {
        updateMeta();
        names.classList.remove("swap");
      }, 150);
    } else {
      updateMeta();
    }

    renderHeroTimeAndWave();
  }

  function buildWaveform() {
    const wave = $("heroWave");
    if (!wave) return;
    const count = Math.max(24, Math.floor((wave.clientWidth || 900) / 7));
    const bars = [];
    for (let i = 0; i < count; i++) {
      const h = 24 + Math.round(Math.abs(Math.sin(i * 0.42) * 0.65 + Math.cos(i * 0.19) * 0.35) * 76);
      bars.push(`<i style="height:${h}%"></i>`);
    }
    wave.innerHTML = bars.join("");
    wave.addEventListener("click", (e) => {
      const rect = wave.getBoundingClientRect();
      const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
      state.elapsed = Math.round(frac * currentTrack().duration);
      renderHeroTimeAndWave();
    });
  }

  function renderHeroTimeAndWave() {
    const track = currentTrack();
    const frac = Math.min(1, Math.max(0, state.elapsed / track.duration));
    if ($("heroElapsed")) $("heroElapsed").textContent = formatTime(state.elapsed);
    if ($("heroProgressBar")) $("heroProgressBar").style.width = (frac * 100) + "%";

    const wave = $("heroWave");
    if (wave) {
      const bars = wave.children;
      const litCount = Math.round(frac * bars.length);
      for (let i = 0; i < bars.length; i++) {
        bars[i].classList.toggle("lit", i <= litCount);
      }
    }

    const lyricEl = $("heroMiniLyric");
    if (lyricEl) {
      const words = track.lyric.split(" ");
      const litWords = Math.max(1, Math.min(words.length, Math.floor((state.elapsed * 2.2) % (words.length + 2))));
      lyricEl.innerHTML = words.map((w, idx) => `<span class="w ${idx < litWords ? "lit" : ""}">${w}</span>`).join(" ");
    }

    if ($("heroPlayPath")) {
      $("heroPlayPath").setAttribute("d", state.isPlaying
        ? "M6 19h4V5H6v14zm8-14v14h4V5h-4z"
        : "M8 5v14l11-7z");
    }
  }

  /* ── Hero Phone Mouse Tilt + Scroll Parallax ───────────────── */
  function initPhonePhysics() {
    const phone = $("heroPhone");
    const hero = $("hero");
    if (!phone || !hero) return;

    let targetX = 0, targetY = 0, curX = 0, curY = 0;

    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      targetY = nx * 12;
      targetX = -ny * 10;
    });

    hero.addEventListener("mouseleave", () => {
      targetX = 0;
      targetY = 0;
    });

    function tickPhysics() {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      const heroRect = hero.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -heroRect.top / Math.max(1, heroRect.height)));
      const scrollYOffset = -56 * p;
      const scrollRot = -1.5 + 3.5 * p;
      phone.style.transform = `translateY(${scrollYOffset.toFixed(1)}px) rotate(${scrollRot.toFixed(2)}deg) rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg)`;
      requestAnimationFrame(tickPhysics);
    }
    requestAnimationFrame(tickPhysics);
  }

  /* ── Interactive Feature Demos (#live) ────────────────────── */
  function renderLyricsDemo() {
    const box = $("lyricsLines");
    if (!box) return;
    box.className = "lyr-lines " + state.lyricMode;
    box.innerHTML = DATA.demoLyrics.map((line, i) => `
      <div class="lyr-line ${i === state.demoLyricIdx ? "on" : ""}" data-lidx="${i}">
        ${line.words.map((w, wi) => `<span class="w ${i === state.demoLyricIdx && wi < 4 ? "lit" : ""}">${w}</span>`).join("")}
      </div>
    `).join("");

    box.querySelectorAll("[data-lidx]").forEach(row => {
      row.addEventListener("click", () => {
        state.demoLyricIdx = Number(row.dataset.lidx);
        renderLyricsDemo();
      });
    });
  }

  function renderLocalSources(srcId) {
    const container = $("sourceList");
    if (!container) return;
    const group = DATA.localSources.find(s => s.id === srcId) || DATA.localSources[0];
    container.innerHTML = group.items.map(item => `
      <div class="track">
        <div>
          <strong>${item.title}</strong>
          <span>${item.sub}</span>
        </div>
        <span class="hi mono">${item.badge}</span>
      </div>
    `).join("");
  }

  function runQualityCycle() {
    const bad = $("qualBadBar");
    const ok = $("qualOkBar");
    const rebuf = $("qualRebuf");
    if (!bad || !ok) return;
    const start = performance.now();
    const duration = 6500;

    function step(now) {
      const t = ((now - start) % duration) / duration;
      const badPct = t < 0.46 ? t * 100 : (t < 0.62 ? 46 : Math.min(100, (t - 0.16) * 119));
      const okPct = Math.min(100, t * 115);
      bad.style.width = badPct + "%";
      ok.style.width = okPct + "%";
      if (rebuf) rebuf.style.opacity = (t >= 0.44 && t <= 0.64) ? "1" : "0.28";
      if (now - start < duration * 3) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function renderEqBands() {
    const el = $("eqBands");
    if (!el) return;
    el.innerHTML = DATA.eqFreqs.map((freq, idx) => {
      const db = state.eqBands[idx] || 0;
      const pct = Math.min(92, Math.max(8, ((db + 12) / 24) * 100));
      return `
        <div class="band" data-band="${idx}">
          <div class="rail-col">
            <div class="spec" style="height:${pct}%"></div>
            <div class="knob" style="bottom:${pct}%"></div>
          </div>
          <span class="mono">${freq}</span>
        </div>`;
    }).join("");

    el.querySelectorAll(".band").forEach(band => {
      const idx = Number(band.dataset.band);
      const updateFromPointer = (clientY) => {
        const rail = band.querySelector(".rail-col");
        const rect = rail.getBoundingClientRect();
        const frac = 1 - Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)));
        state.eqBands[idx] = Math.round((frac * 24 - 12) * 2) / 2;
        const pct = Math.min(92, Math.max(8, frac * 100));
        rail.querySelector(".spec").style.height = pct + "%";
        rail.querySelector(".knob").style.bottom = pct + "%";
      };

      band.addEventListener("pointerdown", (e) => {
        band.setPointerCapture(e.pointerId);
        updateFromPointer(e.clientY);
        const onMove = (ev) => updateFromPointer(ev.clientY);
        const onUp = () => {
          band.removeEventListener("pointermove", onMove);
          band.removeEventListener("pointerup", onUp);
        };
        band.addEventListener("pointermove", onMove);
        band.addEventListener("pointerup", onUp);
      });
    });
  }

  function drawCrossfadeCurve(sec) {
    const canvas = $("xfCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const tint = getComputedStyle(document.documentElement).getPropertyValue("--tint").trim() || "#E5483A";

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath();
    for (let x = 0; x <= w; x++) {
      const t = x / w;
      const y = h - 8 - Math.cos(t * Math.PI * 0.5) * (h - 18);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = tint;
    ctx.beginPath();
    for (let x = 0; x <= w; x++) {
      const t = x / w;
      const y = h - 8 - Math.sin(t * Math.PI * 0.5) * (h - 18);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    if ($("xfVal")) $("xfVal").textContent = Number(sec).toFixed(1) + " s";
  }

  function initButtonDesigns() {
    const pills = $("btnDesignPills");
    const demo = $("btnDemo");
    const hint = $("btnDesignHint");
    if (!pills || !demo) return;

    pills.innerHTML = DATA.buttonDesigns.map(b => `
      <button class="pill ${b.id === "squircle" ? "on" : ""}" data-bstyle="${b.id}">${b.label}</button>
    `).join("");

    pills.querySelectorAll("[data-bstyle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.bstyle;
        pills.querySelectorAll(".pill").forEach(p => p.classList.toggle("on", p === btn));
        demo.className = "btn-demo " + id;
        if (hint) hint.textContent = `${btn.textContent} · Customise Studio`;
      });
    });

    [$("demoPrevBtn"), $("demoNextBtn")].forEach(skip => {
      if (!skip) return;
      skip.addEventListener("click", () => {
        skip.style.transform = skip === $("demoPrevBtn") ? "translateX(-6px) rotate(-18deg)" : "translateX(6px) rotate(18deg)";
        setTimeout(() => { skip.style.transform = ""; }, 260);
      });
    });
  }

  /* ── Section 4: Sticky 300svh Cover Crate ─────────────────── */
  function buildColourCrate() {
    const stepsEl = $("crateSteps");
    const stackEl = $("crateStack");
    if (!stepsEl || !stackEl) return;

    stepsEl.innerHTML = DATA.tracks.map((t, i) => `
      <li class="crate-step ${i === 0 ? "active" : ""}" data-cidx="${i}">
        <span class="crate-swatch" style="background:${t.tint}"></span>
        <strong>${t.title}</strong>
        <code>${t.tint}</code>
      </li>
    `).join("");

    stackEl.innerHTML = DATA.tracks.map((t, i) => `
      <div class="crate-card" data-card="${i}" style="background:${coverBackground(t.palette)};z-index:${DATA.tracks.length - i}">
        <h3>${t.title}</h3>
        <span>${t.artist} · ${t.format}</span>
      </div>
    `).join("");

    stepsEl.querySelectorAll("[data-cidx]").forEach(step => {
      step.addEventListener("click", () => {
        const idx = Number(step.dataset.cidx);
        state.trackIndex = idx;
        state.elapsed = currentTrack().startAt;
        applyTint(currentTrack(), true);
        updateCrateCards(idx);
      });
    });
  }

  function updateCrateCards(activeFloat) {
    const crate = $("colour");
    const steps = document.querySelectorAll(".crate-step");
    const cards = document.querySelectorAll(".crate-card");
    if (!cards.length) return;

    const activeIdx = Math.min(DATA.tracks.length - 1, Math.max(0, Math.round(activeFloat)));
    if (crate) crate.style.setProperty("--wash", DATA.tracks[activeIdx].tint);
    steps.forEach((s, i) => s.classList.toggle("active", i === activeIdx));

    cards.forEach((card, i) => {
      const diff = i - activeFloat;
      if (diff < 0) {
        const out = Math.min(1, -diff);
        const eased = 1 - Math.pow(1 - out, 3);
        card.style.transform = `translateX(${-118 * eased}%) translateY(${6 * eased}%) rotate(${-16 * eased}deg)`;
        card.style.opacity = String(Math.max(0, 1 - eased));
      } else {
        const k = Math.min(3, diff);
        const rot = (i % 2 === 0 ? 1 : -1) * k * 3.5;
        card.style.transform = `scale(${1 - k * 0.075}) translateY(${-k * 6}%) rotate(${rot}deg)`;
        card.style.opacity = "1";
      }
    });
  }

  /* ── Section 5: Screens Rail + Perspectives ───────────────── */
  function buildScreensRail() {
    const rail = $("screensRail");
    if (!rail) return;
    rail.innerHTML = DATA.screens.map(s => `
      <figure class="screen-card">
        <img src="${s.src}" alt="${s.title}" loading="lazy" />
        <figcaption class="screen-meta">
          <strong>${s.title}</strong>
          <span>${s.sub}</span>
        </figcaption>
      </figure>
    `).join("");
    sizeScreensPin();
  }

  function sizeScreensPin() {
    const pin = $("screensPin");
    const rail = $("screensRail");
    if (!pin || !rail) return;
    if (window.innerWidth <= 900) {
      pin.style.height = "";
      rail.style.transform = "";
      Array.from(rail.children).forEach(c => { c.style.transform = ""; });
      return;
    }
    const maxScrollX = Math.max(0, rail.scrollWidth - window.innerWidth + 112);
    pin.style.height = (maxScrollX + window.innerHeight) + "px";
  }

  function updateScrollChoreography() {
    const nav = $("nav");
    const hero = $("hero");
    const readline = $("readline");
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (nav && hero) {
      const heroBottom = hero.offsetTop + hero.offsetHeight;
      nav.classList.toggle("raised", scrollY > 4 && scrollY < heroBottom - 70);
      nav.classList.toggle("solid", scrollY >= heroBottom - 70);
    }

    if (readline) {
      readline.style.transform = `scaleX(${Math.min(1, scrollY / maxScroll)})`;
    }

    // Crate scroll-driven wash
    const crate = $("colour");
    if (crate && window.innerWidth > 900) {
      const rect = crate.getBoundingClientRect();
      const span = Math.max(1, crate.offsetHeight - window.innerHeight);
      const frac = Math.min(1, Math.max(0, -rect.top / span));
      updateCrateCards(frac * (DATA.tracks.length - 1));
    }

    // Horizontal pinned screen rail with 3D perspective
    const pin = $("screensPin");
    const rail = $("screensRail");
    if (pin && rail && window.innerWidth > 900) {
      const rect = pin.getBoundingClientRect();
      const span = Math.max(1, pin.offsetHeight - window.innerHeight);
      const frac = Math.min(1, Math.max(0, (64 - rect.top) / span));
      const maxX = Math.max(0, rail.scrollWidth - window.innerWidth + 112);
      const tx = -frac * maxX;
      rail.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;

      const cx = window.innerWidth * 0.5;
      Array.from(rail.children).forEach(card => {
        const cr = card.getBoundingClientRect();
        const cardCenter = cr.left + cr.width * 0.5;
        const n = Math.max(-1, Math.min(1, (cardCenter - cx) / (window.innerWidth * 0.5)));
        const rotY = n * -14;
        const lift = Math.abs(n) * 22;
        const sc = 1 - Math.abs(n) * 0.055;
        card.style.transform = `perspective(1000px) rotateY(${rotY.toFixed(2)}deg) translateY(${lift.toFixed(1)}px) scale(${sc.toFixed(3)})`;
      });
    }

    // Outro per-letter scroll rise
    const outro = $("outro");
    const word = $("outroWord");
    if (outro && word) {
      const r = outro.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.72)));
      Array.from(word.children).forEach((span, idx) => {
        const lp = Math.min(1, Math.max(0, (p - idx * 0.055) / 0.55));
        const ease = 1 - Math.pow(1 - lp, 3);
        span.style.transform = `translateY(${(1 - ease) * 90}%) rotate(${(1 - ease) * 6}deg)`;
      });
    }

    // Highlight active section in nav
    document.querySelectorAll(".nav-links a[href^='#']").forEach(link => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const active = rect.top <= 160 && rect.bottom > 160;
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  /* ── Section 6, 7, 8, 11 Builders ─────────────────────────── */
  function platformDownloadCount(platformId, assets) {
    if (!Array.isArray(assets)) return null;
    const match = (name) => {
      const n = name.toLowerCase();
      if (platformId === "android") return n.endsWith(".apk") && !n.includes("tv-") && !n.includes("wear-");
      if (platformId === "ios") return n.endsWith(".ipa");
      if (platformId === "mac") return n.endsWith(".dmg");
      if (platformId === "windows") return n.endsWith(".exe") || n.endsWith(".zip");
      if (platformId === "linux") return n.endsWith(".appimage") || n.endsWith(".deb");
      if (platformId === "tizen") return n.endsWith(".wgt");
      if (platformId === "tv") return n.endsWith(".apk") && n.includes("tv-");
      if (platformId === "wear") return n.endsWith(".apk") && n.includes("wear-");
      return false;
    };
    return assets.reduce((sum, a) => sum + (match(a.name || "") ? (a.download_count || 0) : 0), 0);
  }

  const PLATFORM_ICONS = {
    android: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.4395 5.5586c-.675 1.1664-1.352 2.3318-2.0274 3.498-.0366-.0155-.0742-.0286-.1113-.043-1.8249-.6957-3.484-.8-4.42-.787-1.8551.0185-3.3544.4643-4.2597.8203-.084-.1494-1.7526-3.021-2.0215-3.4864a1.1451 1.1451 0 0 0-.1406-.1914c-.3312-.364-.9054-.4859-1.379-.203-.475.282-.7136.9361-.3886 1.5019 1.9466 3.3696-.0966-.2158 1.9473 3.3593.0172.031-.4946.2642-1.3926 1.0177C2.8987 12.176.452 14.772 0 18.9902h24c-.119-1.1108-.3686-2.099-.7461-3.0683-.7438-1.9118-1.8435-3.2928-2.7402-4.1836a12.1048 12.1048 0 0 0-2.1309-1.6875c.6594-1.122 1.312-2.2559 1.9649-3.3848.2077-.3615.1886-.7956-.0079-1.1191a1.1001 1.1001 0 0 0-.8515-.5332c-.5225-.0536-.9392.3128-1.0488.5449zm-.0391 8.461c.3944.5926.324 1.3306-.1563 1.6503-.4799.3197-1.188.0985-1.582-.4941-.3944-.5927-.324-1.3307.1563-1.6504.4727-.315 1.1812-.1086 1.582.4941zM7.207 13.5273c.4803.3197.5506 1.0577.1563 1.6504-.394.5926-1.1038.8138-1.584.4941-.48-.3197-.5503-1.0577-.1563-1.6504.4008-.6021 1.1087-.8106 1.584-.4941z"/></svg>`,
    ios: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M1.1 6.05C.486 6.05 0 6.53 0 7.13A1.08 1.08 0 0 0 1.1 8.21C1.72 8.21 2.21 7.73 2.21 7.13C2.21 6.53 1.72 6.05 1.1 6.05M8.71 6.07C5.35 6.07 3.25 8.36 3.25 12C3.25 15.67 5.35 17.95 8.71 17.95C12.05 17.95 14.16 15.67 14.16 12C14.16 8.36 12.05 6.07 8.71 6.07M19.55 6.07C17.05 6.07 15.27 7.45 15.27 9.5C15.27 11.13 16.28 12.15 18.4 12.64L19.89 13C21.34 13.33 21.93 13.81 21.93 14.64C21.93 15.6 20.96 16.28 19.58 16.28C18.17 16.28 17.11 15.59 17 14.53H15C15.08 16.65 16.82 17.95 19.46 17.95C22.25 17.95 24 16.58 24 14.4C24 12.69 23 11.72 20.68 11.19L19.35 10.89C17.94 10.55 17.36 10.1 17.36 9.34C17.36 8.38 18.24 7.74 19.54 7.74C20.85 7.74 21.75 8.39 21.85 9.46H23.81C23.76 7.44 22.09 6.07 19.55 6.07M8.71 7.82C10.75 7.82 12.06 9.45 12.06 12C12.06 14.57 10.75 16.2 8.71 16.2C6.65 16.2 5.35 14.57 5.35 12C5.35 9.45 6.65 7.82 8.71 7.82M.111 9.31V17.76H2.1V9.31H.11Z"/></svg>`,
    mac: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>`,
    windows: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M0,0H11.377V11.372H0ZM12.623,0H24V11.372H12.623ZM0,12.623H11.377V24H0Zm12.623,0H24V24H12.623"/></svg>`,
    linux: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z"/></svg>`,
    tizen: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 18v3"/></svg>`,
    tv: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.11 3.245A3.117 3.117 0 0 0 0 6.355V13.7a1.87 1.87 0 0 0 1.878 1.878h2.588V5.124c0-.73.313-1.399.814-1.879zm3.944 0a1.87 1.87 0 0 0-1.879 1.879V7.71h16.947v.021c.73 0 1.398.313 1.878.814v-2.19a3.117 3.117 0 0 0-3.11-3.11zm12.48 5.176v10.455c0 .73-.313 1.399-.814 1.879h2.17a3.117 3.117 0 0 0 3.11-3.11V10.3a1.87 1.87 0 0 0-1.878-1.878zM0 15.475v2.17a3.117 3.117 0 0 0 3.11 3.11h13.836a1.87 1.87 0 0 0 1.878-1.879V16.29H1.878c-.73 0-1.398-.314-1.878-.814"/></svg>`,
    wear: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.416 21.1346c-.9687 0-1.8938-.56-2.3135-1.5015L.2193 6.4198C-.3488 5.1432.2248 3.6472 1.5014 3.079c1.2767-.5681 2.7727.0055 3.3408 1.2821l5.8832 13.2133c.5681 1.2767-.0055 2.7727-1.2821 3.3408a2.5254 2.5254 0 01-1.0273.2194zm7.1952.0368c-.891 0-1.7412-.515-2.1268-1.3816L7.39 6.1024C6.867 4.9279 7.3955 3.5532 8.5686 3.03c1.173-.5218 2.5492.0054 3.0724 1.1785l6.0943 13.6888c.5232 1.1745-.0054 2.5492-1.1785 3.0724a2.3111 2.3111 0 01-.9456.2017zM24 5.195a2.3271 2.3271 0 01-2.3271 2.327 2.3271 2.3271 0 01-2.3271-2.327 2.3271 2.3271 0 012.327-2.3271A2.3271 2.3271 0 0124 5.1949zm-2.6119 5.116a2.4892 2.4892 0 01-2.4892 2.4893 2.4892 2.4892 0 01-2.4893-2.4892 2.4892 2.4892 0 012.4893-2.4893 2.4892 2.4892 0 012.4892 2.4893Z"/></svg>`,
    web: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  };

  const DL_REDIRECT_MAP = {
    android: "https://wavechord-api.smitronix.tech/dl/android-arm64",
    tv: "https://wavechord-api.smitronix.tech/dl/tv",
    wear: "https://wavechord-api.smitronix.tech/dl/wear",
    ios: "https://wavechord-api.smitronix.tech/dl/ios",
    mac: "https://wavechord-api.smitronix.tech/dl/mac-arm64",
    windows: "https://wavechord-api.smitronix.tech/dl/windows",
    linux: "https://wavechord-api.smitronix.tech/dl/linux",
    tizen: "https://wavechord-api.smitronix.tech/dl/tizen",
  };

  function buildPlatforms(platformAssets, allAssets) {
    const grid = $("platformsGrid");
    if (!grid) return;
    grid.innerHTML = DATA.platforms.map((p, idx) => {
      const resolved = platformAssets && platformAssets[p.id];
      // Route downloadable platforms through our bot-filtered /dl/{target} redirector.
      const href = DL_REDIRECT_MAP[p.id] || (resolved ? resolved.url : ((p.releaseBase || DATA.releaseBase) + p.file));
      const badge = resolved ? `${resolved.tag} · ${p.badge.split(" · ").slice(1).join(" · ") || p.badge}` : p.badge;
      const count = allAssets ? platformDownloadCount(p.id, allAssets) : undefined;
      const countLabel = typeof count === "number" ? ` · ${count.toLocaleString()} dl` : "";
      const ico = PLATFORM_ICONS[p.id] || `0${idx + 1}`;
      const btnIco = ico.replace("<svg ", '<svg class="btn-ico" width="16" height="16" ');
      return `
        <article class="platform">
          <div>
            <div class="platform-head">
              <div class="p-ico" aria-hidden="true">${ico}</div>
              <span class="platform-badge mono">${badge}${countLabel}</span>
            </div>
            <h3 style="margin:14px 0 8px">${p.name}</h3>
            <p>${p.desc}</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
            <a href="${href}" class="btn btn-small btn-tint" download>${btnIco}<span>${p.cta}</span></a>
            <span class="mono" style="font-size:12px;color:var(--muted)">${resolved ? resolved.name : p.meta}</span>
          </div>
        </article>`;
    }).join("");
  }

  const LIVE_STATS_URL = "https://wavechord-api.smitronix.tech/api/stats/live";
  const LIVE_STREAM_URL = "https://wavechord-api.smitronix.tech/api/stats/live/stream";
  const ANALYTICS_URL = "https://wavechord-api.smitronix.tech/api/stats/analytics";
  let liveStream = null;

  function formatPlatformBreakdown(map) {
    const src = map || {};
    const android = Number(src.android || 0);
    const ios = Number(src.ios || 0);
    const pc = Number(src.pc || 0);
    const tv = Number(src.tv || 0);
    const tizen = Number(src.tizen || 0);
    const web = Number(src.browser || 0);
    return [
      `Android ${android.toLocaleString()}`,
      `iOS ${ios.toLocaleString()}`,
      `PC ${pc.toLocaleString()}`,
      `TV ${tv.toLocaleString()}`,
      `Tizen ${tizen.toLocaleString()}`,
      `Web ${web.toLocaleString()}`,
    ].join(" · ");
  }

  function renderLivePresenceData(d) {
    if (!d || typeof d.online !== "number") return;
    const total = d.online.toLocaleString();
    if ($("heroLiveBadge")) $("heroLiveBadge").textContent = `${total} listening now`;
    if ($("statLiveTotal")) $("statLiveTotal").textContent = total;
    if ($("statLiveBreakdown")) $("statLiveBreakdown").textContent = formatPlatformBreakdown(d);
    if ($("statLiveMeta")) {
      const ago = d.updatedAt ? new Date(d.updatedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "just now";
      $("statLiveMeta").textContent = `Real-time listeners · SSE updated ${ago}`;
    }
  }

  async function refreshAnalyticsSummary() {
    try {
      const res = await fetch(ANALYTICS_URL, { cache: "no-store" });
      if (!res.ok) return;
      const a = await res.json();
      if (!a || typeof a.mauTotal !== "number") return;
      if ($("statMonthlyTotal")) $("statMonthlyTotal").textContent = Number(a.mauTotal || 0).toLocaleString();
      if ($("statMonthlyBreakdown")) $("statMonthlyBreakdown").textContent = formatPlatformBreakdown(a.mau);
      if ($("statMonthlyMeta")) {
        const dau = Number(a.dauTotal || 0).toLocaleString();
        const wau = Number(a.wauTotal || 0).toLocaleString();
        const filterTag = a.botFilterActive ? " · bots filtered" : "";
        $("statMonthlyMeta").textContent = `${dau} today · ${wau} this week${filterTag}`;
      }
      if (typeof a.totalListenMinutes === "number") {
        const mins = Number(a.totalListenMinutes || 0);
        if ($("statMinutesTotal")) $("statMinutesTotal").textContent = `${mins.toLocaleString()} min`;
        if ($("statMinutesBreakdown")) $("statMinutesBreakdown").textContent = formatPlatformBreakdown(a.listenMinutesByPlatform);
        if ($("statMinutesMeta")) {
          const hrs = (mins / 60).toFixed(mins >= 600 ? 0 : 1);
          $("statMinutesMeta").textContent = `${hrs} hrs total · active sessions only · bots filtered`;
        }
      }
      if (a.online && typeof a.online.online === "number") renderLivePresenceData(a.online);
    } catch (_) {
      /* optional enrichment */
    }
  }

  function renderPlatformStatsBars(allAssets) {
    const host = $("platformStatsBars");
    if (!host) return;
    const rows = DATA.platforms.map((p) => ({
      id: p.id,
      name: p.name,
      count: platformDownloadCount(p.id, allAssets) || 0,
    }));
    const max = Math.max(1, ...rows.map((r) => r.count));
    host.innerHTML = rows.map((r) => {
      const pct = Math.max(r.count > 0 ? 3 : 0, Math.round((r.count / max) * 100));
      const ico = (PLATFORM_ICONS[r.id] || "").replace(/width="\d+" height="\d+"/, 'width="15" height="15"').replace("<svg ", '<svg aria-hidden="true" ');
      return `
        <div class="plat-stat-row">
          <div class="plat-stat-name">${ico}<span>${r.name}</span></div>
          <div class="plat-stat-track"><div class="plat-stat-fill" style="width:${pct}%"></div></div>
          <div class="plat-stat-val mono">${r.count.toLocaleString()}</div>
        </div>`;
    }).join("");
  }

  async function hydrateLivePresence() {
    try {
      const res = await fetch(LIVE_STATS_URL, { cache: "no-store" });
      if (res.ok) {
        const d = await res.json();
        renderLivePresenceData(d);
      }
    } catch (_) {
      /* Keep last good count or placeholder */
    }
    void refreshAnalyticsSummary();

    if (typeof EventSource !== "undefined" && !liveStream) {
      try {
        liveStream = new EventSource(LIVE_STREAM_URL);
        liveStream.onmessage = (ev) => {
          try {
            renderLivePresenceData(JSON.parse(ev.data));
          } catch (_) {}
        };
        liveStream.onerror = () => {
          if (liveStream) {
            liveStream.close();
            liveStream = null;
          }
        };
      } catch (_) {
        liveStream = null;
      }
    }
  }

  function renderReleases(items) {
    const list = $("releasesList");
    if (!list) return;
    list.innerHTML = items.map(r => `
      <div class="rel">
        <div class="ver">
          <span class="mono">${r.tag}</span>
          ${r.latest ? '<span class="new mono">Latest</span>' : ""}
          ${typeof r.downloads === "number" ? `<span class="mono" style="font-size:11px;color:var(--muted)">${r.downloads.toLocaleString()} dl</span>` : ""}
        </div>
        <div>
          <strong>${r.name}</strong>
          <p>${r.notes}</p>
        </div>
        <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="btn btn-small btn-soft">Notes →</a>
      </div>
    `).join("");
  }

  function splitOutroWord() {
    const word = $("outroWord");
    if (!word) return;
    const text = word.textContent.trim();
    word.innerHTML = text.split("").map(ch => `<span>${ch}</span>`).join("");
  }

  async function hydrateGitHub() {
    try {
      const repoRes = await fetch(`https://api.github.com/repos/${DATA.repo}`);
      if (repoRes.ok) {
        const repo = await repoRes.json();
        if (typeof repo.stargazers_count === "number") {
          const stars = repo.stargazers_count.toLocaleString();
          if ($("navStarCount")) $("navStarCount").textContent = stars;
          if ($("statStars")) $("statStars").textContent = stars;
        }
      }

      const relRes = await fetch(`https://api.github.com/repos/${DATA.repo}/releases?per_page=100`);
      if (relRes.ok) {
        const rels = await relRes.json();
        if (Array.isArray(rels) && rels.length) {
          const allAssets = rels.flatMap((r) => r.assets || []);
          const totalDownloads = allAssets.reduce((sum, a) => sum + (a.download_count || 0), 0);
          const formattedTotal = totalDownloads.toLocaleString();
          if ($("heroDownloadsBadge")) {
            $("heroDownloadsBadge").textContent = `${formattedTotal} download${totalDownloads === 1 ? "" : "s"}`;
          }
          if ($("calCount")) $("calCount").textContent = formattedTotal;
          if ($("statDownloadsTotal")) $("statDownloadsTotal").textContent = formattedTotal;
          if ($("statReleasesCount")) $("statReleasesCount").textContent = rels.length.toLocaleString();
          if ($("calNote")) $("calNote").textContent = `All-time downloads across ${rels.length} release${rels.length === 1 ? "" : "s"} · ${DATA.repo}`;

          const published = rels.filter(r => !r.draft && !r.prerelease && (r.assets || []).length > 0);
          const latest = published[0] || rels[0];
          const latestAssets = latest.assets || [];
          const latestDownloads = latestAssets.reduce((s, a) => s + (a.download_count || 0), 0);
          if ($("statLatestTag")) $("statLatestTag").textContent = `Latest: ${latest.tag_name}`;
          if ($("statDownloadsLatest")) $("statDownloadsLatest").textContent = `${latest.tag_name}: ${latestDownloads.toLocaleString()} dl`;
          if ($("heroVerBadge")) $("heroVerBadge").textContent = latest.tag_name;

          // Resolve the newest uploaded matching asset per platform across all published releases
          const findLatestAsset = (pred) => {
            for (const rel of published) {
              const hit = (rel.assets || []).find(a => a.state === "uploaded" && pred((a.name || "").toLowerCase()));
              if (hit) return { tag: rel.tag_name, name: hit.name, url: hit.browser_download_url };
            }
            return null;
          };
          const platformAssets = {
            android: findLatestAsset(n => n.endsWith("_arm64-v8a.apk") && !n.includes("tv-") && !n.includes("wear-"))
              || findLatestAsset(n => n.endsWith(".apk") && !n.includes("tv-") && !n.includes("wear-")),
            ios: findLatestAsset(n => n.endsWith(".ipa")),
            mac: findLatestAsset(n => n.endsWith("-mac-arm64.dmg")) || findLatestAsset(n => n.endsWith(".dmg")),
            windows: findLatestAsset(n => n.endsWith("-win-x64.exe")) || findLatestAsset(n => n.endsWith(".exe")),
            linux: findLatestAsset(n => n.endsWith(".appimage")) || findLatestAsset(n => n.endsWith(".deb")),
            tizen: findLatestAsset(n => n.endsWith(".wgt")),
            tv: findLatestAsset(n => n.endsWith(".apk") && n.includes("tv-")),
            wear: findLatestAsset(n => n.endsWith(".apk") && n.includes("wear-")),
          };

          renderPlatformStatsBars(allAssets);

          document.querySelectorAll("a[download]").forEach(el => {
            const href = (el.getAttribute("href") || "").toLowerCase();
            if (href.includes("arm64-v8a.apk") && platformAssets.android) el.setAttribute("href", platformAssets.android.url);
            else if (href.endsWith(".ipa") && platformAssets.ios) el.setAttribute("href", platformAssets.ios.url);
            else if (href.includes("mac-arm64.dmg") && platformAssets.mac) el.setAttribute("href", platformAssets.mac.url);
            else if (href.endsWith(".exe") && platformAssets.windows) el.setAttribute("href", platformAssets.windows.url);
            else if (href.endsWith(".appimage") && platformAssets.linux) el.setAttribute("href", platformAssets.linux.url);
            else if (href.endsWith(".wgt") && platformAssets.tizen) el.setAttribute("href", platformAssets.tizen.url);
          });

          buildPlatforms(platformAssets, allAssets);
          renderReleases(rels.slice(0, 6).map((r, i) => ({
            tag: r.tag_name,
            name: r.name || r.tag_name,
            downloads: (r.assets || []).reduce((s, a) => s + (a.download_count || 0), 0),
            notes: (r.body || "View release changelog on GitHub.").replace(/[#*`]/g, "").slice(0, 150) + "…",
            url: r.html_url,
            latest: i === 0
          })));
          if ($("relIntro")) {
            $("relIntro").textContent = `${rels.length} published release${rels.length === 1 ? "" : "s"} · ${formattedTotal} total downloads from GitHub Releases.`;
          }
        }
      }
    } catch (_) {
      /* Fallback already rendered cleanly */
    }
  }

  /* ── Events & Loops ───────────────────────────────────────── */
  function bindEvents() {
    const toggle = $("navToggle");
    const mobileNav = $("mobileNav");
    if (toggle && mobileNav) {
      toggle.addEventListener("click", () => {
        const open = !mobileNav.hidden;
        mobileNav.hidden = open;
        toggle.setAttribute("aria-expanded", String(!open));
      });
      mobileNav.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
          mobileNav.hidden = true;
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    if ($("heroPrev")) {
      $("heroPrev").addEventListener("click", () => {
        state.trackIndex = (state.trackIndex + DATA.tracks.length - 1) % DATA.tracks.length;
        state.elapsed = currentTrack().startAt;
        applyTint(currentTrack(), true);
        updateCrateCards(state.trackIndex);
      });
    }
    if ($("heroNext")) {
      $("heroNext").addEventListener("click", () => {
        state.trackIndex = (state.trackIndex + 1) % DATA.tracks.length;
        state.elapsed = currentTrack().startAt;
        applyTint(currentTrack(), true);
        updateCrateCards(state.trackIndex);
      });
    }
    if ($("heroPlay")) {
      $("heroPlay").addEventListener("click", () => {
        state.isPlaying = !state.isPlaying;
        renderHeroTimeAndWave();
      });
    }

    document.querySelectorAll("#lyricModePills [data-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.lyricMode = btn.dataset.mode;
        document.querySelectorAll("#lyricModePills .pill").forEach(p => p.classList.toggle("on", p === btn));
        renderLyricsDemo();
      });
    });

    document.querySelectorAll("#sourcePills [data-src]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#sourcePills .pill").forEach(p => p.classList.toggle("on", p === btn));
        renderLocalSources(btn.dataset.src);
      });
    });

    if ($("qualAgainBtn")) $("qualAgainBtn").addEventListener("click", runQualityCycle);

    if ($("knockDriftBtn")) {
      $("knockDriftBtn").addEventListener("click", () => {
        state.driftMs = 300;
        const dot = $("driftDot");
        const readout = $("driftReadout");
        const step = () => {
          state.driftMs *= 0.90;
          if (Math.abs(state.driftMs) < 12) state.driftMs = 0;
          if (dot) dot.style.left = (50 + (state.driftMs / 300) * 38) + "%";
          if (readout) readout.textContent = state.driftMs === 0 ? "Drift: +0 ms · Locked" : `Drift: +${Math.round(state.driftMs)} ms · Catching up`;
          if (state.driftMs > 0) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }

    document.querySelectorAll("#eqPresetPills [data-eq]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.eq;
        if (DATA.eqPresets[key]) {
          state.eqBands = DATA.eqPresets[key].slice();
          document.querySelectorAll("#eqPresetPills .pill").forEach(p => p.classList.toggle("on", p === btn));
          renderEqBands();
        }
      });
    });

    if ($("xfSlider")) {
      $("xfSlider").addEventListener("input", (e) => drawCrossfadeCurve(e.target.value));
    }

    window.addEventListener("scroll", updateScrollChoreography, { passive: true });
    window.addEventListener("resize", () => {
      sizeScreensPin();
      updateScrollChoreography();
    });

    setInterval(() => {
      if (!state.isPlaying) return;
      state.elapsed += 1;
      if (state.elapsed >= currentTrack().duration) {
        state.trackIndex = (state.trackIndex + 1) % DATA.tracks.length;
        state.elapsed = currentTrack().startAt;
        applyTint(currentTrack(), true);
      } else {
        renderHeroTimeAndWave();
      }
    }, 1000);
  }

  function init() {
    buildWaveform();
    applyTint(currentTrack(), false);
    initPhonePhysics();
    renderLyricsDemo();
    renderLocalSources("monochrome");
    runQualityCycle();
    renderEqBands();
    drawCrossfadeCurve(6);
    initButtonDesigns();
    buildColourCrate();
    updateCrateCards(0);
    buildScreensRail();
    buildPlatforms(null, null);
    renderPlatformStatsBars([]);
    renderReleases(DATA.fallbackReleases);
    splitOutroWord();
    updateScrollChoreography();
    bindEvents();
    hydrateGitHub();
    hydrateLivePresence();
    setInterval(() => {
      if (!document.hidden) hydrateLivePresence();
    }, 30000);
  }

  init();
})();
