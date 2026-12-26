/* ==========================================================================
   Zeitreise-Jukebox · Interaktive 1950–2026 Vergleichs-Engine (v1.0.0)
   ========================================================================== */

(() => {
  'use strict';

  const APP_VERSION = window.JUKEBOX_VERSION || '1.0.0';
  const YEARS = window.JUKEBOX_YEARS || [];
  const DM_TO_EUR = window.DM_TO_EUR || (1 / 1.95583);
  const MIN_YEAR = YEARS[0]?.y || 1950;
  const MAX_YEAR = YEARS[YEARS.length - 1]?.y || 2026;
  const STORAGE_BIRTH = 'jukebox_birth_year_v1';
  const STORAGE_YEAR = 'jukebox_last_year_v1';

  const yearMap = new Map(YEARS.map((item) => [item.y, item]));

  const state = {
    yearA: clampYear(Number(localStorage.getItem(STORAGE_YEAR)) || 1974),
    yearB: MAX_YEAR,
    birthYear: Number(localStorage.getItem(STORAGE_BIRTH)) || null,
    soundOn: false,
    calcAmount: 100
  };

  /* ---- DOM Refs ---- */
  const el = {
    headerVersion: document.getElementById('headerVersion'),
    footerVersion: document.getElementById('footerVersion'),
    btnSoundToggle: document.getElementById('btnSoundToggle'),
    soundIcon: document.getElementById('soundIcon'),
    soundLabel: document.getElementById('soundLabel'),
    btnMyYear: document.getElementById('btnMyYear'),
    myYearLabel: document.getElementById('myYearLabel'),
    btnRandomYear: document.getElementById('btnRandomYear'),
    btnShareYear: document.getElementById('btnShareYear'),

    btnPrevYear: document.getElementById('btnPrevYear'),
    btnNextYear: document.getElementById('btnNextYear'),
    yearDisplay: document.getElementById('yearDisplay'),
    ageBadge: document.getElementById('ageBadge'),
    compareYearSelect: document.getElementById('compareYearSelect'),
    btnCompareToday: document.getElementById('btnCompareToday'),
    compareSpanHint: document.getElementById('compareSpanHint'),

    dialTicks: document.getElementById('dialTicks'),
    dialNeedle: document.getElementById('dialNeedle'),
    compareNeedle: document.getElementById('compareNeedle'),
    yearSlider: document.getElementById('yearSlider'),
    decadeBar: document.getElementById('decadeBar'),

    vinylDisc: document.getElementById('vinylDisc'),
    vinylYearLbl: document.getElementById('vinylYearLbl'),
    hitYearTag: document.getElementById('hitYearTag'),
    hitTitle: document.getElementById('hitTitle'),
    hitArtist: document.getElementById('hitArtist'),
    btnListenYT: document.getElementById('btnListenYT'),
    btnListenAM: document.getElementById('btnListenAM'),
    btnListenSP: document.getElementById('btnListenSP'),
    cmpSongYear: document.getElementById('cmpSongYear'),
    cmpSongText: document.getElementById('cmpSongText'),

    factYearTag: document.getElementById('factYearTag'),
    factText: document.getElementById('factText'),
    chancellorText: document.getElementById('chancellorText'),
    cmpChancellorText: document.getElementById('cmpChancellorText'),

    cmpHeadA: document.getElementById('cmpHeadA'),
    cmpHeadB: document.getElementById('cmpHeadB'),
    vpiBadge: document.getElementById('vpiBadge'),
    compareGrid: document.getElementById('compareGrid'),

    calcAmount: document.getElementById('calcAmount'),
    calcCurA: document.getElementById('calcCurA'),
    calcYearA: document.getElementById('calcYearA'),
    calcResultVal: document.getElementById('calcResultVal'),
    calcResultSub: document.getElementById('calcResultSub'),
    calcBasket: document.getElementById('calcBasket'),

    capHeadA: document.getElementById('capHeadA'),
    capHeadB: document.getElementById('capHeadB'),
    capWorldYrA: document.getElementById('capWorldYrA'),
    capWorldA: document.getElementById('capWorldA'),
    capWorldYrB: document.getElementById('capWorldYrB'),
    capWorldB: document.getElementById('capWorldB'),
    capCinemaYrA: document.getElementById('capCinemaYrA'),
    capCinemaA: document.getElementById('capCinemaA'),
    capCinemaYrB: document.getElementById('capCinemaYrB'),
    capCinemaB: document.getElementById('capCinemaB'),
    capSportYrA: document.getElementById('capSportYrA'),
    capSportA: document.getElementById('capSportA'),
    capSportYrB: document.getElementById('capSportYrB'),
    capSportB: document.getElementById('capSportB'),

    myYearModal: document.getElementById('myYearModal'),
    btnCloseMyYear: document.getElementById('btnCloseMyYear'),
    myYearForm: document.getElementById('myYearForm'),
    inputBirthYear: document.getElementById('inputBirthYear'),
    btnClearBirthYear: document.getElementById('btnClearBirthYear'),
    toast: document.getElementById('toast')
  };

  /* ---- Helpers ---- */
  function clampYear(y) {
    return Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(y)));
  }

  function toEur(amount, cur) {
    return cur === 'DM' ? amount * DM_TO_EUR : amount;
  }

  function fmtMoney(amount, cur, decimals = 2) {
    return `${amount.toLocaleString('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })} ${cur}`;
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

  /* ---- Subtle Analog Radio Tuner Click via Web Audio API ---- */
  let audioCtx = null;
  function playTunerClick() {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520 + (state.yearA - MIN_YEAR) * 4, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.035);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {}
  }

  /* ---- Build Static Scale & Compare Select ---- */
  function initControls() {
    // Analog scale ticks every 5 years (major every 10)
    const ticksHtml = [];
    for (let y = 1950; y <= 2025; y += 5) {
      const major = y % 10 === 0;
      ticksHtml.push(`<span class="dial-tick${major ? '' : ' minor'}">${major ? `<span>${y}</span>` : ''}<i></i></span>`);
    }
    el.dialTicks.innerHTML = ticksHtml.join('');

    // Compare year dropdown (newest first)
    const opts = [];
    for (let y = MAX_YEAR; y >= MIN_YEAR; y--) {
      opts.push(`<option value="${y}">${y === MAX_YEAR ? `${y} (Heute)` : y}</option>`);
    }
    el.compareYearSelect.innerHTML = opts.join('');
    el.compareYearSelect.value = String(state.yearB);
  }

  /* ---- Render Main Comparison View ---- */
  function render() {
    const a = yearMap.get(state.yearA) || YEARS[0];
    const b = yearMap.get(state.yearB) || YEARS[YEARS.length - 1];
    localStorage.setItem(STORAGE_YEAR, String(a.y));

    // Tuner Display & Needles
    el.yearDisplay.textContent = String(a.y);
    el.yearSlider.value = String(a.y);
    const pctA = ((a.y - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
    const pctB = ((b.y - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
    el.dialNeedle.style.left = `calc(12px + (100% - 24px) * ${(pctA / 100).toFixed(4)})`;
    el.compareNeedle.style.left = `calc(12px + (100% - 24px) * ${(pctB / 100).toFixed(4)})`;

    // Age Badge (if personal birth year saved)
    if (state.birthYear) {
      const diff = a.y - state.birthYear;
      el.ageBadge.hidden = false;
      if (diff === 0) el.ageBadge.textContent = `🎂 Dein Geburtsjahr (${state.birthYear})!`;
      else if (diff > 0) el.ageBadge.textContent = `🎂 Da warst du ${diff} Jahre alt`;
      else el.ageBadge.textContent = `⏳ ${Math.abs(diff)} Jahre vor deiner Geburt`;
      el.myYearLabel.textContent = `Mein Jahr (${state.birthYear})`;
    } else {
      el.ageBadge.hidden = true;
      el.myYearLabel.textContent = 'Mein Jahr';
    }

    const span = Math.abs(b.y - a.y);
    el.compareSpanHint.textContent = span === 0
      ? 'Gleiches Jahr gewählt'
      : `${span} Jahre Abstand (${Math.min(a.y, b.y)} → ${Math.max(a.y, b.y)})`;

    // Active Decade Highlight
    const dec = Math.floor(a.y / 10) * 10;
    el.decadeBar.querySelectorAll('.decade-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.decade) === dec);
    });

    // Vinyl & Song of the Year
    el.vinylYearLbl.textContent = String(a.y);
    el.hitYearTag.textContent = String(a.y);
    el.hitTitle.textContent = a.hit;
    el.hitArtist.textContent = a.artist;
    const query = encodeURIComponent(`${a.artist} ${a.hit}`);
    el.btnListenYT.href = `https://www.youtube.com/results?search_query=${query}`;
    el.btnListenAM.href = `https://music.apple.com/de/search?term=${query}`;
    el.btnListenSP.href = `https://open.spotify.com/search/${query}`;

    el.cmpSongYear.textContent = String(b.y);
    el.cmpSongText.textContent = `${b.artist} – „${b.hit}“`;

    // Fun Fact & Chancellor
    el.factYearTag.textContent = String(a.y);
    el.factText.textContent = a.fact;
    el.chancellorText.textContent = `${a.chancellor} (${a.y})`;
    el.cmpChancellorText.textContent = `${b.y}: ${b.chancellor}`;

    // Comparison Grid (Prices & Work-Time Purchasing Power)
    el.cmpHeadA.textContent = String(a.y);
    el.cmpHeadB.textContent = String(b.y);
    const vpiRatio = b.vpi / a.vpi;
    el.vpiBadge.textContent = `Allgemeine Teuerung: ×${vpiRatio.toFixed(2).replace('.', ',')}`;

    // Hourly gross wage estimate (avg 173 working hours/month)
    const hourlyA = a.wage / 173;
    const hourlyB = b.wage / 173;

    const metrics = [
      {
        icon: '⛽',
        label: '1 Liter Benzin',
        valA: a.gas,
        valB: b.gas,
        decimals: 2,
        workUnit: 'min'
      },
      {
        icon: '🍺',
        label: '1 Maß auf der Wiesn',
        valA: a.mass,
        valB: b.mass,
        decimals: 2,
        workUnit: 'min'
      },
      {
        icon: '🍞',
        label: '1 kg Mischbrot',
        valA: a.bread,
        valB: b.bread,
        decimals: 2,
        workUnit: 'min'
      },
      {
        icon: '✉️',
        label: 'Standardbrief-Porto',
        valA: a.stamp,
        valB: b.stamp,
        decimals: 2,
        workUnit: 'min'
      },
      {
        icon: '🚗',
        label: a.y <= 1973 && b.y >= 1974 ? 'VW Käfer vs. VW Golf' : a.y <= 1973 ? 'VW Käfer (Basis)' : 'VW Golf (Basis)',
        valA: a.vw,
        valB: b.vw,
        decimals: 0,
        workUnit: 'months'
      },
      {
        icon: '💼',
        label: 'Ø Monatslohn (Brutto)',
        valA: a.wage,
        valB: b.wage,
        decimals: 0,
        workUnit: 'wage'
      }
    ];

    el.compareGrid.innerHTML = metrics.map((m) => {
      const eurA = toEur(m.valA, a.cur);
      const eurB = toEur(m.valB, b.cur);
      const factor = eurA > 0 ? eurB / eurA : 1;
      const factorStr = `×${factor.toFixed(factor >= 10 ? 1 : 2).replace('.', ',')}`;

      let workText = '';
      let harder = false;
      if (m.workUnit === 'min') {
        const minA = Math.max(1, Math.round((m.valA / hourlyA) * 60));
        const minB = Math.max(1, Math.round((m.valB / hourlyB) * 60));
        harder = minB > minA;
        const verdict = minB < minA
          ? `→ in ${b.y} leichter erarbeitet!`
          : minB > minA
          ? `→ in ${b.y} teurer in Arbeitszeit`
          : '→ exakt gleiche Arbeitszeit';
        workText = `⏱️ Arbeitszeit: <strong>${minA} Min.</strong> (${a.y}) vs. <strong>${minB} Min.</strong> (${b.y}) ${verdict}`;
      } else if (m.workUnit === 'months') {
        const moA = (m.valA / a.wage);
        const moB = (m.valB / b.wage);
        harder = moB > moA;
        workText = `⏱️ <strong>${moA.toFixed(1).replace('.', ',')} Monatslöhne</strong> (${a.y}) vs. <strong>${moB.toFixed(1).replace('.', ',')}</strong> (${b.y})`;
      } else {
        const realFactor = (eurB / eurA) / vpiRatio;
        harder = realFactor < 1;
        workText = `📈 Reale Kaufkraft des Lohns: <strong>×${realFactor.toFixed(2).replace('.', ',')}</strong> (${realFactor >= 1 ? 'höher' : 'niedriger'} als ${a.y})`;
      }

      return `
        <article class="cmp-card">
          <div class="cmp-head">
            <span class="cmp-label">${m.icon} ${escapeHtml(m.label)}</span>
            <span class="cmp-factor">${factorStr}</span>
          </div>
          <div class="cmp-vals">
            <div class="cmp-col year-a">
              <div class="cmp-col-yr">${a.y}</div>
              <div class="cmp-col-price">${fmtMoney(m.valA, a.cur, m.decimals)}</div>
              ${a.cur === 'DM' ? `<div class="cmp-col-eur">≈ ${fmtMoney(eurA, '€', m.decimals)}</div>` : ''}
            </div>
            <div class="cmp-col year-b">
              <div class="cmp-col-yr">${b.y}</div>
              <div class="cmp-col-price">${fmtMoney(m.valB, b.cur, m.decimals)}</div>
              ${b.cur === 'DM' ? `<div class="cmp-col-eur">≈ ${fmtMoney(eurB, '€', m.decimals)}</div>` : ''}
            </div>
          </div>
          <div class="cmp-worktime${harder ? ' harder' : ''}">${workText}</div>
        </article>
      `;
    }).join('');

    // Purchasing Power Calculator
    renderCalculator(a, b);

    // Time Capsule
    el.capHeadA.textContent = String(a.y);
    el.capHeadB.textContent = String(b.y);
    el.capWorldYrA.textContent = String(a.y);
    el.capWorldA.textContent = a.world;
    el.capWorldYrB.textContent = String(b.y);
    el.capWorldB.textContent = b.world;

    el.capCinemaYrA.textContent = String(a.y);
    el.capCinemaA.textContent = a.cinema;
    el.capCinemaYrB.textContent = String(b.y);
    el.capCinemaB.textContent = b.cinema;

    el.capSportYrA.textContent = String(a.y);
    el.capSportA.textContent = a.sport;
    el.capSportYrB.textContent = String(b.y);
    el.capSportB.textContent = b.sport;
  }

  function renderCalculator(a, b) {
    const amt = Math.max(0.01, Number(el.calcAmount.value) || 100);
    el.calcCurA.textContent = a.cur;
    el.calcYearA.textContent = String(a.y);

    // Convert amount in year A into EUR equivalent, then scale by VPI ratio, then express in year B's currency
    const eurA = toEur(amt, a.cur);
    const eurEquivInB = eurA * (b.vpi / a.vpi);
    const valInCurB = b.cur === 'DM' ? eurEquivInB / DM_TO_EUR : eurEquivInB;

    el.calcResultVal.textContent = fmtMoney(valInCurB, b.cur, 2);
    el.calcResultSub.textContent = `entspricht derselben Kaufkraft im Jahr ${b.y}`;

    const liters = Math.floor(amt / a.gas);
    const mass = Math.floor(amt / a.mass);
    const breads = Math.floor(amt / a.bread);
    el.calcBasket.innerHTML =
      `🛒 Dafür bekamst du <strong>${a.y}</strong> direkt: <strong>${liters.toLocaleString('de-DE')} L Benzin</strong> oder <strong>${mass.toLocaleString('de-DE')} Maß Wiesn-Bier</strong> oder <strong>${breads.toLocaleString('de-DE')} kg Brot</strong>.`;
  }

  /* ---- Force Reload on Version Badge ---- */
  async function forceReloadNewestVersion() {
    showToast('🔄 Lade neueste Jukebox-Version…');
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.update().catch(() => {})));
      }
    } catch {}
    const u = new URL(window.location.href);
    u.searchParams.set('reload', String(Date.now()));
    window.location.replace(u.toString());
  }

  /* ---- Event Listeners ---- */
  function bindEvents() {
    el.headerVersion.textContent = `v${APP_VERSION}`;
    el.footerVersion.textContent = `v${APP_VERSION}`;
    el.headerVersion.addEventListener('click', forceReloadNewestVersion);
    el.footerVersion.addEventListener('click', forceReloadNewestVersion);

    const handleBackWelt = (ev) => {
      if (window.self !== window.top) {
        ev.preventDefault();
        try { window.parent.postMessage({ type: 'cockpit-close' }, '*'); } catch {}
      }
    };
    document.getElementById('btnBackWelt')?.addEventListener('click', handleBackWelt);
    document.getElementById('footerBackWelt')?.addEventListener('click', handleBackWelt);

    el.yearSlider.addEventListener('input', () => {
      const next = clampYear(Number(el.yearSlider.value));
      if (next !== state.yearA) {
        state.yearA = next;
        playTunerClick();
        render();
      }
    });

    el.btnPrevYear.addEventListener('click', () => {
      state.yearA = clampYear(state.yearA - 1);
      playTunerClick();
      render();
    });

    el.btnNextYear.addEventListener('click', () => {
      state.yearA = clampYear(state.yearA + 1);
      playTunerClick();
      render();
    });

    el.decadeBar.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-decade]');
      if (!btn) return;
      state.yearA = clampYear(Number(btn.dataset.decade));
      playTunerClick();
      render();
    });

    el.compareYearSelect.addEventListener('change', () => {
      state.yearB = clampYear(Number(el.compareYearSelect.value));
      render();
    });

    el.btnCompareToday.addEventListener('click', () => {
      state.yearB = MAX_YEAR;
      el.compareYearSelect.value = String(MAX_YEAR);
      render();
    });

    el.btnRandomYear.addEventListener('click', () => {
      let pick = state.yearA;
      while (pick === state.yearA) {
        pick = MIN_YEAR + Math.floor(Math.random() * (MAX_YEAR - MIN_YEAR));
      }
      state.yearA = pick;
      playTunerClick();
      render();
      showToast(`🎲 Zeitsprung ins Jahr ${pick}!`);
    });

    el.btnSoundToggle.addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      el.btnSoundToggle.classList.toggle('active', state.soundOn);
      el.soundIcon.textContent = state.soundOn ? '🔊' : '🔇';
      el.soundLabel.textContent = state.soundOn ? 'Ton an' : 'Ton aus';
      if (state.soundOn) playTunerClick();
    });

    el.vinylDisc.addEventListener('click', () => {
      el.vinylDisc.classList.toggle('spinning');
    });

    // Calculator
    el.calcAmount.addEventListener('input', () => {
      const a = yearMap.get(state.yearA);
      const b = yearMap.get(state.yearB);
      if (a && b) renderCalculator(a, b);
    });
    document.querySelectorAll('[data-calc-amt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        el.calcAmount.value = btn.dataset.calcAmt;
        const a = yearMap.get(state.yearA);
        const b = yearMap.get(state.yearB);
        if (a && b) renderCalculator(a, b);
      });
    });

    // Personal Birth Year Modal
    el.btnMyYear.addEventListener('click', () => {
      el.inputBirthYear.value = state.birthYear ? String(state.birthYear) : '';
      el.myYearModal.hidden = false;
      setTimeout(() => el.inputBirthYear.focus(), 50);
    });
    el.btnCloseMyYear.addEventListener('click', () => (el.myYearModal.hidden = true));
    el.myYearForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const y = Number(el.inputBirthYear.value);
      if (!Number.isFinite(y) || y < 1920 || y > 2025) return;
      state.birthYear = y;
      localStorage.setItem(STORAGE_BIRTH, String(y));
      el.myYearModal.hidden = true;
      state.yearA = clampYear(y);
      render();
      showToast(`🎂 Geburtsjahr ${y} gespeichert!`);
    });
    el.btnClearBirthYear.addEventListener('click', () => {
      state.birthYear = null;
      localStorage.removeItem(STORAGE_BIRTH);
      el.myYearModal.hidden = true;
      render();
      showToast('Geburtsjahr entfernt');
    });

    // Share / Copy Comparison Text
    el.btnShareYear.addEventListener('click', async () => {
      const a = yearMap.get(state.yearA);
      const b = yearMap.get(state.yearB);
      if (!a || !b) return;
      const text = [
        `📻 Zeitreise ${a.y} vs. ${b.y}`,
        `🎵 Hit ${a.y}: ${a.artist} – „${a.hit}“`,
        `⛽ Benzin: ${fmtMoney(a.gas, a.cur)} vs. ${fmtMoney(b.gas, b.cur)}`,
        `🍺 Wiesn-Maß: ${fmtMoney(a.mass, a.cur)} vs. ${fmtMoney(b.mass, b.cur)}`,
        `🚗 VW: ${fmtMoney(a.vw, a.cur, 0)} vs. ${fmtMoney(b.vw, b.cur, 0)}`,
        `💡 ${a.fact}`,
        `→ welt.vjbackhaus.de/jukebox`
      ].join('\n');
      try {
        await navigator.clipboard.writeText(text);
        showToast('📋 Zeitreise-Vergleich kopiert (bereit für WhatsApp!)');
      } catch {
        showToast('Kopieren nicht unterstützt');
      }
    });

    // Keyboard Left/Right arrows on Mac
    window.addEventListener('keydown', (ev) => {
      if (ev.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(ev.target.tagName)) return;
      if (ev.key === 'ArrowLeft') {
        state.yearA = clampYear(state.yearA - 1);
        playTunerClick();
        render();
      } else if (ev.key === 'ArrowRight') {
        state.yearA = clampYear(state.yearA + 1);
        playTunerClick();
        render();
      } else if (ev.key === 'Escape' && !el.myYearModal.hidden) {
        el.myYearModal.hidden = true;
      }
    });
  }

  function init() {
    if (window.self !== window.top) {
      document.body.classList.add('in-cockpit');
    }
    initControls();
    bindEvents();
    render();
  }

  init();
})();
