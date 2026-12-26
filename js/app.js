/* ==========================================================================
   Welt-Board · App-Dashboard III (welt.vjbackhaus.de · v1.0.0)
   ========================================================================== */

(() => {
  'use strict';

  const APP_VERSION = '1.2.0';
  const APP_BUILD_DATE = '26.12.2026';

  const STORAGE = {
    theme: 'welt_board_theme',
    launchMode: 'welt_board_launch_mode',
    order: 'welt_board_order_v1',
    notes: 'welt_board_notes_v1',
    customApps: 'welt_board_custom_apps_v1'
  };

  const HOME_COORDS = { lat: 48.076, lon: 11.671 }; // Neubiberg

  const BUILTIN_APPS = [
    {
      id: 'himmel-radar',
      title: 'Himmel-Radar',
      domain: 'radar.vjbackhaus.de',
      url: 'https://radar.vjbackhaus.de/',
      iconImg: 'icons/radar.png',
      iconEmoji: '✈️',
      category: 'himmel',
      categoryLabel: 'Himmel · Live-Radar',
      accent: '#10b981',
      status: 'live',
      description: 'Live-Flugzeuge, Münchner Luftrettung (Christoph 1 Harlaching & München 1 Großhadern), ISS-Tracker & Polarlicht für jeden beliebigen Ort.',
      quickActions: [
        { label: '✈️ Live öffnen', url: 'https://radar.vjbackhaus.de/' }
      ]
    },
    {
      id: 'projekt-atlas',
      title: 'Projekt-Atlas',
      domain: 'atlas.vjbackhaus.de',
      url: 'https://atlas.vjbackhaus.de/',
      iconImg: 'icons/atlas.svg',
      iconEmoji: '🗺️',
      category: 'studio',
      categoryLabel: 'Ökosystem · Landkarte',
      accent: '#a78bfa',
      status: 'live',
      desktopOnly: true,
      description: 'Interaktive Dark-Cockpit Informations-Landkarte für alle Web-Apps, Mac-Hintergrunddienste, Apple-Kurzbefehle & neuen Ideen.',
      quickActions: [
        { label: '🗺️ Whiteboard', url: 'https://atlas.vjbackhaus.de/' }
      ]
    },
    {
      id: 'live-globus',
      title: 'Live-3D-Globus',
      domain: 'welt.vjbackhaus.de/globus',
      url: './globus/',
      iconImg: 'icons/icon-192.png',
      iconEmoji: '🌍',
      category: 'himmel',
      categoryLabel: 'Erde · 3D-Echtzeit',
      accent: '#38bdf8',
      status: 'live',
      description: 'Interaktive 3D-Erde im Weltraum mit echter Tag/Nacht-Grenze, Nachtlichtern, getrennt geführten Dienstreisen & Privatreisen mit 3D-Flugbögen, Live-ISS & Erdbeben.',
      quickActions: [
        { label: '🌍 3D-Globus starten', url: './globus/' }
      ]
    },
    {
      id: 'zeitreise-jukebox',
      title: 'Zeitreise-Jukebox',
      domain: 'In Vorbereitung',
      url: '',
      iconEmoji: '📻',
      category: 'zeit',
      categoryLabel: 'Musik · Nostalgie',
      accent: '#f5b82e',
      status: 'planned',
      description: 'Retro-Radio mit Jahres-Drehregler (1950–heute): Nr.-1-Hits, historische Preise, Kuriositäten & Geburtstags-Zeitreise.',
      quickActions: []
    },
    {
      id: 'zeitreise-lupe',
      title: 'Zeitreise-Lupe',
      domain: 'In Vorbereitung',
      url: '',
      iconEmoji: '🕰️',
      category: 'zeit',
      categoryLabel: 'Karten · Damals & Heute',
      accent: '#fb923c',
      status: 'planned',
      description: 'Historische bayerische Karten (1850) vs. heutige Satellitenbilder per magischem Vorhang-Schieber & Röntgen-Lupe.',
      quickActions: []
    },
    {
      id: 'klang-cockpit',
      title: 'Analoges Klang-Cockpit',
      domain: 'In Vorbereitung',
      url: '',
      iconEmoji: '🎛️',
      category: 'zeit',
      categoryLabel: 'Audio · Atmosphäre',
      accent: '#f472b6',
      status: 'planned',
      description: 'Haptisches Retro-Mischpult mit VU-Metern: Kaminfeuer, Regen, Alpenbach, Nachtzug & Fokus-Klänge live gemischt.',
      quickActions: []
    },
    {
      id: 'werkbank-3d',
      title: 'Hologramm-3D-Werkbank',
      domain: 'In Vorbereitung',
      url: '',
      iconEmoji: '🔬',
      category: 'studio',
      categoryLabel: 'Studio · 3D-Modelle',
      accent: '#22d3ee',
      status: 'planned',
      description: 'Interaktiver 3D-Schaukasten für .stl/.glb-Modelle mit Live-Schnitt-Ebene, Maß-Telemetrie & Carbon/Alu/Hologramm-Look.',
      quickActions: []
    }
  ];

  /* ---- State ---- */
  const defaultLaunch = localStorage.getItem(STORAGE.launchMode) ||
    ((/iPhone|iPod/i.test(navigator.userAgent || '') || window.navigator.standalone === true) ? 'cockpit' : 'tab');

  const state = {
    launchMode: defaultLaunch,
    activeCat: 'all',
    sortMode: false,
    customApps: loadCustomApps(),
    order: []
  };
  state.order = loadOrder();

  /* ---- DOM Refs ---- */
  const el = {
    versionBadge: document.getElementById('app-version-badge'),
    footerVersion: document.getElementById('footer-version'),
    footerDate: document.getElementById('footer-date'),
    liveDate: document.getElementById('live-date'),
    kwBadge: document.getElementById('kw-badge'),
    liveTime: document.getElementById('live-time'),
    liveSeconds: document.getElementById('live-seconds'),
    segBtns: document.querySelectorAll('[data-launch-mode]'),
    themeToggle: document.getElementById('theme-toggle'),

    wIssDist: document.getElementById('w-iss-dist'),
    wIssSub: document.getElementById('w-iss-sub'),
    wKpVal: document.getElementById('w-kp-val'),
    wKpSub: document.getElementById('w-kp-sub'),
    wWorldNy: document.getElementById('w-world-ny'),
    wWorldTyo: document.getElementById('w-world-tyo'),

    notes: document.getElementById('welt-notes'),
    notesStatus: document.getElementById('notes-status'),

    catTabs: document.getElementById('cat-tabs'),
    btnAddApp: document.getElementById('btn-add-app'),
    sortBtn: document.getElementById('toggle-reorder-btn'),
    appsGrid: document.getElementById('apps-grid'),
    dockInner: document.getElementById('dock-inner'),

    cockpitDrawer: document.getElementById('cockpit-drawer'),
    cockpitBackBtn: document.getElementById('cockpit-back-btn'),
    cockpitTitle: document.getElementById('cockpit-title'),
    cockpitExtBtn: document.getElementById('cockpit-ext-btn'),
    cockpitFrame: document.getElementById('cockpit-frame'),

    addModal: document.getElementById('add-app-modal'),
    btnCloseAddModal: document.getElementById('btn-close-add-modal'),
    btnCancelAdd: document.getElementById('btn-cancel-add'),
    addForm: document.getElementById('add-app-form'),
    newAppIcon: document.getElementById('new-app-icon'),
    newAppCat: document.getElementById('new-app-cat'),
    newAppTitle: document.getElementById('new-app-title'),
    newAppUrl: document.getElementById('new-app-url'),
    newAppDesc: document.getElementById('new-app-desc'),
    toast: document.getElementById('toast')
  };

  /* ---- Helpers ---- */
  function getAllApps() {
    return [...BUILTIN_APPS, ...state.customApps];
  }

  function loadCustomApps() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE.customApps) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function loadOrder() {
    const allIds = getAllApps().map((a) => a.id);
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE.order) || 'null');
      if (Array.isArray(saved) && saved.length > 0) {
        const valid = saved.filter((id) => allIds.includes(id));
        allIds.forEach((id) => {
          if (!valid.includes(id)) valid.push(id);
        });
        return valid;
      }
    } catch {}
    return allIds;
  }

  function saveOrder() {
    localStorage.setItem(STORAGE.order, JSON.stringify(state.order));
  }

  function isPhoneDevice() {
    const isIPhoneUA = /iPhone|iPod/i.test(navigator.userAgent || '');
    const isNarrowTouch = window.matchMedia && window.matchMedia('(max-width: 768px) and (pointer: coarse)').matches;
    return isIPhoneUA || isNarrowTouch;
  }

  function isStandalonePWA() {
    return window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  }

  function isLockedOnPhone(app) {
    return Boolean(app && app.desktopOnly && isPhoneDevice());
  }

  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.toast.hidden = true), 2600);
  }

  function getOrderedApps() {
    const all = getAllApps();
    return state.order.map((id) => all.find((a) => a.id === id)).filter(Boolean);
  }

  /* ---- Live Clock & World Times ---- */
  function getIsoWeek(date) {
    const tmp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    tmp.setUTCDate(tmp.getUTCDate() + 4 - (tmp.getUTCDay() || 7));
    const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
    return Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
  }

  function updateClock() {
    const now = new Date();
    el.liveDate.textContent = now.toLocaleDateString('de-DE', {
      weekday: 'long',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    el.kwBadge.textContent = `KW ${getIsoWeek(now)}`;
    el.liveTime.textContent = now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    el.liveSeconds.textContent = `:${String(now.getSeconds()).padStart(2, '0')}`;

    try {
      const ny = now.toLocaleTimeString('de-DE', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit' });
      const tyo = now.toLocaleTimeString('de-DE', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit' });
      el.wWorldNy.textContent = `${ny} NYC`;
      el.wWorldTyo.textContent = `Tokio ${tyo} Uhr`;
    } catch {}
  }

  /* ---- Live Kosmos Feeds (ISS + NOAA Kp) ---- */
  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  async function refreshKosmos() {
    try {
      const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544', { cache: 'no-store' });
      if (res.ok) {
        const d = await res.json();
        const dist = Math.round(haversineKm(HOME_COORDS.lat, HOME_COORDS.lon, d.latitude, d.longitude));
        el.wIssDist.textContent = `${dist.toLocaleString('de-DE')} km`;
        el.wIssSub.textContent = `${d.visibility === 'daylight' ? '☀️ Sonnenlicht' : '🌑 Erdschatten'} · ${Math.round(d.altitude)} km hoch`;
      }
    } catch {}

    try {
      const res = await fetch('https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json', { cache: 'no-store' });
      if (res.ok) {
        const arr = await res.json();
        const latest = Array.isArray(arr) ? arr[arr.length - 1] : null;
        const kp = latest ? Number(latest.Kp ?? latest[1]) : NaN;
        if (Number.isFinite(kp)) {
          el.wKpVal.textContent = `Kp ${kp.toFixed(1)}`;
          el.wKpSub.textContent = kp >= 6 ? 'Polarlicht-Chance!' : kp >= 4.5 ? 'Erhöhte Aktivität' : 'Ruhiges Magnetfeld';
        }
      }
    } catch {}
  }

  /* ---- Render Apps & Dock ---- */
  function launchApp(app, customUrl = null) {
    if (!app) return;
    if (isLockedOnPhone(app)) {
      showToast(`${app.title} ist für den Mac optimiert 🖥️`);
      return;
    }
    const target = customUrl || app.url;
    if (!target) {
      showToast(`${app.title} ist als Nächstes geplant ✨`);
      return;
    }
    if (state.launchMode === 'cockpit' || isStandalonePWA() || isPhoneDevice()) {
      el.cockpitTitle.textContent = app.title;
      el.cockpitExtBtn.href = target;
      el.cockpitFrame.src = target;
      el.cockpitDrawer.hidden = false;
      document.body.style.overflow = 'hidden';
    } else {
      window.open(target, '_blank', 'noopener');
    }
  }

  function moveVisibleApp(appId, dir) {
    const visible = getOrderedApps().filter((a) => state.activeCat === 'all' || a.category === state.activeCat);
    const idx = visible.findIndex((a) => a.id === appId);
    const targetIdx = idx + dir;
    if (idx < 0 || targetIdx < 0 || targetIdx >= visible.length) return;
    const swapId = visible[targetIdx].id;
    const fromPos = state.order.indexOf(appId);
    const toPos = state.order.indexOf(swapId);
    const copy = [...state.order];
    const [moved] = copy.splice(fromPos, 1);
    copy.splice(toPos, 0, moved);
    state.order = copy;
    saveOrder();
    renderAll();
  }

  function renderApps() {
    const ordered = getOrderedApps();
    const filtered = ordered.filter((a) => state.activeCat === 'all' || a.category === state.activeCat);
    el.appsGrid.classList.toggle('is-sorting', state.sortMode);

    el.appsGrid.innerHTML = filtered
      .map((app, idx) => {
        const locked = isLockedOnPhone(app);
        const planned = app.status === 'planned' || !app.url;
        const badgeHtml = locked
          ? '<span class="status-badge status-mac">🖥️ Nur am Mac</span>'
          : planned
          ? '<span class="status-badge status-planned">✨ Geplant</span>'
          : '<span class="status-badge status-live">● Live</span>';

        const iconHtml = app.iconImg
          ? `<img src="${escapeHtml(app.iconImg)}" alt="${escapeHtml(app.title)}" />`
          : `<span>${escapeHtml(app.iconEmoji || '✨')}</span>`;

        const chipsHtml = locked
          ? '<span class="quick-chip">🖥️ Am Mac öffnen</span>'
          : (app.quickActions || [])
              .map((qa) => `<a href="${escapeHtml(qa.url)}" target="_blank" rel="noopener" class="quick-chip" data-quick-url="${escapeHtml(qa.url)}" data-quick-app="${app.id}">${escapeHtml(qa.label)}</a>`)
              .join('');

        return `
          <article class="app-card ${planned ? 'is-planned' : ''} ${locked ? 'desktop-only-locked' : ''}" data-app-id="${app.id}" style="--app-accent:${app.accent || '#38bdf8'}">
            <div class="card-top">
              <div class="app-identity">
                <div class="app-icon-box">${iconHtml}</div>
                <div>
                  <div class="app-cat-tag">${escapeHtml(app.categoryLabel || 'Welt')}</div>
                  <h2 class="app-title">${escapeHtml(app.title)}</h2>
                  <div class="app-domain">${escapeHtml(app.domain || 'In Vorbereitung')}</div>
                </div>
              </div>
              <div class="card-right-badge">${badgeHtml}</div>
              <div class="move-controls">
                <button type="button" class="move-btn" data-move-prev="${app.id}" ${idx === 0 ? 'disabled' : ''} aria-label="Vor">◀</button>
                <button type="button" class="move-btn" data-move-next="${app.id}" ${idx === filtered.length - 1 ? 'disabled' : ''} aria-label="Zurück">▶</button>
              </div>
            </div>
            <p class="card-desc">${escapeHtml(app.description || '')}</p>
            ${chipsHtml ? `<div class="card-chips">${chipsHtml}</div>` : ''}
          </article>
        `;
      })
      .join('');
  }

  function renderDock() {
    const ordered = getOrderedApps();
    el.dockInner.innerHTML = ordered
      .map((app) => {
        const planned = app.status === 'planned' || !app.url;
        const inner = app.iconImg
          ? `<img src="${escapeHtml(app.iconImg)}" alt="${escapeHtml(app.title)}" />`
          : `<span>${escapeHtml(app.iconEmoji || '✨')}</span>`;
        return `<button type="button" class="dock-item ${planned ? 'is-planned' : ''}" data-dock-app="${app.id}" title="${escapeHtml(app.title)}">${inner}</button>`;
      })
      .join('');
  }

  function renderAll() {
    renderApps();
    renderDock();
    el.sortBtn.classList.toggle('active', state.sortMode);
    el.sortBtn.setAttribute('aria-pressed', String(state.sortMode));
    const lbl = el.sortBtn.querySelector('.sort-label');
    if (lbl) lbl.textContent = state.sortMode ? 'Fertig ✓' : 'Sortieren';
  }

  /* ---- Events ---- */
  el.appsGrid.addEventListener('click', (ev) => {
    const prev = ev.target.closest('[data-move-prev]');
    if (prev) {
      ev.stopPropagation();
      moveVisibleApp(prev.dataset.movePrev, -1);
      return;
    }
    const next = ev.target.closest('[data-move-next]');
    if (next) {
      ev.stopPropagation();
      moveVisibleApp(next.dataset.moveNext, 1);
      return;
    }
    if (state.sortMode) return;

    const quick = ev.target.closest('[data-quick-app]');
    if (quick) {
      ev.preventDefault();
      ev.stopPropagation();
      const app = getAllApps().find((a) => a.id === quick.dataset.quickApp);
      launchApp(app, quick.dataset.quickUrl);
      return;
    }

    const card = ev.target.closest('[data-app-id]');
    if (card) {
      const app = getAllApps().find((a) => a.id === card.dataset.appId);
      launchApp(app);
    }
  });

  el.dockInner.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-dock-app]');
    if (!btn) return;
    const app = getAllApps().find((a) => a.id === btn.dataset.dockApp);
    launchApp(app);
  });

  el.catTabs.addEventListener('click', (ev) => {
    const tab = ev.target.closest('[data-cat]');
    if (!tab) return;
    state.activeCat = tab.dataset.cat;
    el.catTabs.querySelectorAll('[data-cat]').forEach((t) => t.classList.toggle('active', t === tab));
    renderAll();
  });

  el.sortBtn.addEventListener('click', () => {
    state.sortMode = !state.sortMode;
    renderAll();
    showToast(state.sortMode ? 'Sortiermodus aktiv – App-Start gesperrt' : 'Reihenfolge gespeichert ✓');
  });

  el.segBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.launchMode === state.launchMode);
    btn.addEventListener('click', () => {
      state.launchMode = btn.dataset.launchMode;
      localStorage.setItem(STORAGE.launchMode, state.launchMode);
      el.segBtns.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  el.themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    localStorage.setItem(STORAGE.theme, next);
    document.getElementById('meta-theme-color')?.setAttribute('content', next === 'light' ? '#f2f5fb' : '#060913');
  });

  function closeCockpit() {
    el.cockpitDrawer.hidden = true;
    el.cockpitFrame.src = 'about:blank';
    document.body.style.overflow = '';
  }

  el.cockpitBackBtn.addEventListener('click', closeCockpit);

  window.addEventListener('message', (ev) => {
    if (ev.data && (ev.data.type === 'cockpit-close' || ev.data.type === 'board-switch-close')) {
      closeCockpit();
    }
  });

  // Top Kosmos-Lage CTA öffnet Himmel-Radar ebenfalls direkt im nativen Web-App-Cockpit
  document.getElementById('cta-open-radar')?.addEventListener('click', (ev) => {
    ev.preventDefault();
    const radar = getAllApps().find((a) => a.id === 'himmel-radar');
    launchApp(radar);
  });

  // Im iOS Standalone PWA-Modus auch Board-Wechsel (Aufgaben / Freizeit) ohne Safari-Sheet öffnen
  if (isStandalonePWA()) {
    document.querySelectorAll('.board-switcher a.switch-pill').forEach((link) => {
      link.addEventListener('click', (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
        ev.preventDefault();
        if (window.self !== window.top) {
          try { window.parent.postMessage({ type: 'board-switch-close' }, '*'); } catch {}
          return;
        }
        el.cockpitTitle.textContent = link.textContent.trim();
        el.cockpitExtBtn.href = link.href;
        el.cockpitFrame.src = link.href;
        el.cockpitDrawer.hidden = false;
      });
    });
  }

  // Notes persistence
  el.notes.value = localStorage.getItem(STORAGE.notes) || '';
  let noteTimer = null;
  el.notes.addEventListener('input', () => {
    el.notesStatus.textContent = 'Tippt…';
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => {
      localStorage.setItem(STORAGE.notes, el.notes.value);
      el.notesStatus.textContent = 'Gespeichert ✓';
    }, 350);
  });

  // Add Custom App Modal
  el.btnAddApp.addEventListener('click', () => (el.addModal.hidden = false));
  el.btnCloseAddModal.addEventListener('click', () => (el.addModal.hidden = true));
  el.btnCancelAdd.addEventListener('click', () => (el.addModal.hidden = true));
  el.addForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const url = el.newAppUrl.value.trim();
    const app = {
      id: 'custom-' + Date.now().toString(36),
      title: el.newAppTitle.value.trim(),
      domain: url ? url.replace(/^https?:\/\//, '').replace(/\/.*$/, '') : 'In Vorbereitung',
      url,
      iconEmoji: el.newAppIcon.value.trim() || '✨',
      category: el.newAppCat.value,
      categoryLabel: 'Welt · Eigene App',
      accent: '#38bdf8',
      status: url ? 'live' : 'planned',
      description: el.newAppDesc.value.trim() || 'Eigene Kachel im Welt-Board.',
      quickActions: url ? [{ label: '↗ Öffnen', url }] : []
    };
    state.customApps.push(app);
    localStorage.setItem(STORAGE.customApps, JSON.stringify(state.customApps));
    state.order.push(app.id);
    saveOrder();
    el.addForm.reset();
    el.addModal.hidden = true;
    renderAll();
    showToast(`„${app.title}“ zum Welt-Board hinzugefügt ✓`);
  });

  async function forceReloadNewestVersion() {
    showToast('🔄 Prüfe & lade neueste Version…');
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.update().catch(() => {})));
        await Promise.all(regs.map((r) => r.unregister().catch(() => {})));
      }
    } catch {}
    const u = new URL(window.location.href);
    u.searchParams.set('reload', String(Date.now()));
    window.location.replace(u.toString());
  }

  async function checkForUpdateQuietly() {
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const v = await res.json();
      if (v && v.version && v.version !== APP_VERSION) {
        const banner = document.getElementById('update-banner');
        const txt = document.getElementById('update-version-text');
        if (txt) txt.textContent = `v${v.version}`;
        if (banner) banner.hidden = false;
      }
    } catch {}
  }

  el.versionBadge?.addEventListener('click', forceReloadNewestVersion);
  el.footerVersion?.addEventListener('click', forceReloadNewestVersion);
  if (el.footerVersion) el.footerVersion.style.cursor = 'pointer';
  document.getElementById('update-banner')?.addEventListener('click', forceReloadNewestVersion);

  /* ---- Bootstrap ---- */
  function init() {
    el.versionBadge.textContent = `v${APP_VERSION}`;
    el.footerVersion.textContent = `v${APP_VERSION}`;
    el.footerDate.textContent = `Stand ${APP_BUILD_DATE}`;

    updateClock();
    setInterval(updateClock, 1000);

    refreshKosmos();
    setInterval(() => {
      if (!document.hidden) refreshKosmos();
    }, 60000);

    renderAll();
    checkForUpdateQuietly();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  init();
})();
