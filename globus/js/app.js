/* ==========================================================================
   Live-3D-Globus · Three.js 3D Engine, Tag/Nacht-Shader, Reisen & Live-Daten
   v1.0.0 · Integriert im Welt-Board (welt.vjbackhaus.de/globus)
   ========================================================================== */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const APP_VERSION = window.GLOBUS_VERSION || '1.3.0';
const DATA_SCHEMA = window.GLOBUS_DATA_SCHEMA || 2;
const STORAGE_KEY = 'globus_trips_v1';
const SCHEMA_KEY = 'globus_trips_schema';
const UPDATED_AT_KEY = 'globus_trips_updated_at_v1';
const CLOUD_URL_KEY = 'globus_cloud_url_v1';
const CLOUD_LAST_SYNC_KEY = 'globus_cloud_last_sync_v1';
const DEFAULT_CLOUD_URL = 'https://script.google.com/macros/s/AKfycbzNPs9uJq9KajHDEhX6TD54aLCliXKajoCb5EI1ieDLMIsMzjDVBRvPeaGSProAhSOQ/exec';
const CLOUD_SYNC_TOKEN = 'GLOBUS-2026-VJBACKHAUS';
const HOME = window.GLOBUS_HOME || {
  name: 'München / Neubiberg',
  country: 'Deutschland',
  lat: 48.076,
  lon: 11.671
};

const DEG2RAD = Math.PI / 180;
const EARTH_RADIUS_KM = 6371;

const TEX_DAY = 'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg';
const TEX_NIGHT = 'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg';

const COLORS = {
  dienst: 0x38bdf8,
  privat: 0xf5b82e,
  home: 0x10b981,
  iss: 0xa78bfa,
  quake: 0xff2a5c
};

/* ---- DOM References ---- */
const el = {
  appShell: document.getElementById('appShell'),
  headerVersion: document.getElementById('headerVersion'),
  footerVersion: document.getElementById('footerVersion'),
  statsLine: document.getElementById('statsLine'),
  btnOpenList: document.getElementById('btnOpenList'),
  btnAddTrip: document.getElementById('btnAddTrip'),
  btnTogglePanel: document.getElementById('btnTogglePanel'),
  btnCinemaMode: document.getElementById('btnCinemaMode'),
  btnCloudSync: document.getElementById('btnCloudSync'),
  cloudSyncIcon: document.getElementById('cloudSyncIcon'),
  cloudSyncLabel: document.getElementById('cloudSyncLabel'),
  btnBackup: document.getElementById('btnBackup'),

  tripFilterGroup: document.getElementById('tripFilterGroup'),
  cntAll: document.getElementById('cntAll'),
  cntBiz: document.getElementById('cntBiz'),
  cntPriv: document.getElementById('cntPriv'),

  btnToggleArcs: document.getElementById('btnToggleArcs'),
  btnToggleLabels: document.getElementById('btnToggleLabels'),
  btnToggleIss: document.getElementById('btnToggleIss'),
  btnToggleQuakes: document.getElementById('btnToggleQuakes'),
  btnToggleRotate: document.getElementById('btnToggleRotate'),

  globeStage: document.getElementById('globeStage'),
  canvasMount: document.getElementById('globeCanvasMount'),
  labelsLayer: document.getElementById('labelsLayer'),
  globeLoader: document.getElementById('globeLoader'),

  wcMuc: document.getElementById('wcMuc'),
  wcNyc: document.getElementById('wcNyc'),
  wcTyo: document.getElementById('wcTyo'),
  wcSyd: document.getElementById('wcSyd'),

  sunTimeLabel: document.getElementById('sunTimeLabel'),
  sunSlider: document.getElementById('sunSlider'),
  btnSunLive: document.getElementById('btnSunLive'),
  btnFlyHome: document.getElementById('btnFlyHome'),
  btnFlyIss: document.getElementById('btnFlyIss'),

  cinemaHud: document.getElementById('cinemaHud'),
  cinemaClock: document.getElementById('cinemaClock'),
  cinemaDate: document.getElementById('cinemaDate'),
  btnExitCinema: document.getElementById('btnExitCinema'),

  sidePanel: document.getElementById('sidePanel'),
  btnPanelBackGlobe: document.getElementById('btnPanelBackGlobe'),
  btnClosePanel: document.getElementById('btnClosePanel'),

  travelListView: document.getElementById('travelListView'),
  btnListBackGlobe: document.getElementById('btnListBackGlobe'),
  btnListAddTrip: document.getElementById('btnListAddTrip'),
  tlvSubtitle: document.getElementById('tlvSubtitle'),
  tlvCatTabs: document.getElementById('tlvCatTabs'),
  tlvCntAll: document.getElementById('tlvCntAll'),
  tlvCntBiz: document.getElementById('tlvCntBiz'),
  tlvCntPriv: document.getElementById('tlvCntPriv'),
  tlvSearchInput: document.getElementById('tlvSearchInput'),
  tlvSortSelect: document.getElementById('tlvSortSelect'),
  tlvStatsStrip: document.getElementById('tlvStatsStrip'),
  tlvBody: document.getElementById('tlvBody'),
  statBizCount: document.getElementById('statBizCount'),
  statBizKm: document.getElementById('statBizKm'),
  statPrivCount: document.getElementById('statPrivCount'),
  statPrivKm: document.getElementById('statPrivKm'),
  statCountriesLabel: document.getElementById('statCountriesLabel'),
  statCountries: document.getElementById('statCountries'),
  statFarthest: document.getElementById('statFarthest'),

  issChip: document.getElementById('issChip'),
  issCoordsText: document.getElementById('issCoordsText'),
  quakeChip: document.getElementById('quakeChip'),
  quakeCountText: document.getElementById('quakeCountText'),

  detailCard: document.getElementById('detailCard'),
  detCat: document.getElementById('detCat'),
  detTitle: document.getElementById('detTitle'),
  detCountry: document.getElementById('detCountry'),
  btnCloseDetail: document.getElementById('btnCloseDetail'),
  detMetrics: document.getElementById('detMetrics'),
  detNotes: document.getElementById('detNotes'),
  btnEditTrip: document.getElementById('btnEditTrip'),
  btnDeleteTrip: document.getElementById('btnDeleteTrip'),

  tripSearchInput: document.getElementById('tripSearchInput'),
  tripList: document.getElementById('tripList'),
  sunMetaText: document.getElementById('sunMetaText'),

  quickAddForm: document.getElementById('quickAddForm'),
  quickCatSwitch: document.getElementById('quickCatSwitch'),
  quickAddInput: document.getElementById('quickAddInput'),
  btnQuickAdd: document.getElementById('btnQuickAdd'),
  quickAddHint: document.getElementById('quickAddHint'),

  tripModal: document.getElementById('tripModal'),
  tripModalTitle: document.getElementById('tripModalTitle'),
  btnCloseTripModal: document.getElementById('btnCloseTripModal'),
  geoQueryInput: document.getElementById('geoQueryInput'),
  btnGeoSearch: document.getElementById('btnGeoSearch'),
  geoResults: document.getElementById('geoResults'),
  tripForm: document.getElementById('tripForm'),
  fId: document.getElementById('fId'),
  fName: document.getElementById('fName'),
  fCountry: document.getElementById('fCountry'),
  fYear: document.getElementById('fYear'),
  fLat: document.getElementById('fLat'),
  fLon: document.getElementById('fLon'),
  fNotes: document.getElementById('fNotes'),
  btnCancelTrip: document.getElementById('btnCancelTrip'),

  backupModal: document.getElementById('backupModal'),
  btnCloseBackup: document.getElementById('btnCloseBackup'),
  cloudModalStatus: document.getElementById('cloudModalStatus'),
  cloudConfigForm: document.getElementById('cloudConfigForm'),
  cloudUrlInput: document.getElementById('cloudUrlInput'),
  btnCopyGasCode: document.getElementById('btnCopyGasCode'),
  btnExportTrips: document.getElementById('btnExportTrips'),
  inputImportTrips: document.getElementById('inputImportTrips'),
  btnClearExamples: document.getElementById('btnClearExamples'),
  btnRestoreExamples: document.getElementById('btnRestoreExamples'),

  toast: document.getElementById('toast')
};

/* ---- State ---- */
const state = {
  trips: loadTrips(),
  activeFilter: 'all', // 'all' | 'dienst' | 'privat'
  quickAddCat: 'dienst',
  searchQuery: '',
  listViewOpen: false,
  tlvCat: 'all',
  tlvSort: 'alpha',
  tlvQuery: '',
  selectedTripId: null,
  showArcs: true,
  showLabels: true,
  showIss: true,
  showQuakes: false,
  autoRotate: true,
  cinemaMode: false,
  sunLive: true,
  sunMinutesUtc: getNowUtcMinutes(),
  iss: null,
  issTrail: [],
  quakes: []
};

/* ---- Storage & Geo Utilities ---- */
function loadTrips() {
  const defaults = structuredClone(window.GLOBUS_DEFAULT_TRIPS || []);
  try {
    const savedSchema = Number(localStorage.getItem(SCHEMA_KEY) || '0');
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        if (savedSchema >= DATA_SCHEMA) {
          return parsed;
        }
        // Migrate from v1.0.0 example trips to v1.1.0 real baseline while keeping custom user additions
        const userCustom = parsed.filter((t) => t && !t.isExample && !String(t.id || '').startsWith('ex-'));
        const existingKeys = new Set(defaults.map((t) => `${t.category}:${t.name.toLowerCase()}`));
        const merged = [...defaults];
        userCustom.forEach((t) => {
          const key = `${t.category}:${String(t.name || '').toLowerCase()}`;
          if (!existingKeys.has(key)) merged.unshift(t);
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        localStorage.setItem(SCHEMA_KEY, String(DATA_SCHEMA));
        return merged;
      }
    }
    localStorage.setItem(SCHEMA_KEY, String(DATA_SCHEMA));
  } catch {}
  return defaults;
}

function saveTrips({ pushCloud = true, updatedAt = Date.now() } = {}) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.trips));
    localStorage.setItem(UPDATED_AT_KEY, String(updatedAt));
  } catch {}
  if (pushCloud && getCloudUrl()) {
    pushTripsToCloud(updatedAt);
  }
}

/* ==========================================================================
   Automatic 2-Way Cloud Sync (Mac <-> iPhone via Google Apps Script / Drive)
   ========================================================================== */
let cloudStatus = 'local'; // 'local' | 'syncing' | 'synced' | 'error'
let cloudSyncBusy = false;

function getCloudUrl() {
  return (localStorage.getItem(CLOUD_URL_KEY) || DEFAULT_CLOUD_URL || '').trim();
}

function updateCloudSyncUI(status, detailText = '') {
  cloudStatus = status;
  if (el.btnCloudSync) {
    el.btnCloudSync.classList.remove('synced', 'syncing', 'error');
    if (status === 'synced') {
      el.btnCloudSync.classList.add('synced');
      if (el.cloudSyncIcon) el.cloudSyncIcon.textContent = '☁️';
      if (el.cloudSyncLabel) el.cloudSyncLabel.textContent = 'Sync ✓';
    } else if (status === 'syncing') {
      el.btnCloudSync.classList.add('syncing');
      if (el.cloudSyncIcon) el.cloudSyncIcon.textContent = '⏳';
      if (el.cloudSyncLabel) el.cloudSyncLabel.textContent = 'Synct…';
    } else if (status === 'error') {
      el.btnCloudSync.classList.add('error');
      if (el.cloudSyncIcon) el.cloudSyncIcon.textContent = '⚠️';
      if (el.cloudSyncLabel) el.cloudSyncLabel.textContent = 'Sync';
    } else {
      if (el.cloudSyncIcon) el.cloudSyncIcon.textContent = '☁️';
      if (el.cloudSyncLabel) el.cloudSyncLabel.textContent = getCloudUrl() ? 'Sync' : 'Sync einrichten';
    }
  }
  if (el.cloudModalStatus) {
    el.cloudModalStatus.classList.toggle('synced', status === 'synced');
    el.cloudModalStatus.textContent = detailText || (
      status === 'synced' ? 'Aktiv ✓'
      : status === 'syncing' ? 'Synchronisiert…'
      : status === 'error' ? 'Verbindungsfehler'
      : 'Noch nicht verbunden'
    );
  }
}

function cloudJsonp(url, timeoutMs = 12000) {
  return new Promise((resolve, reject) => {
    const cb = `__globusSyncCb_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement('script');
    const cleanup = () => {
      clearTimeout(timer);
      delete window[cb];
      if (script.parentNode) script.parentNode.removeChild(script);
    };
    const timer = setTimeout(() => { cleanup(); reject(new Error('timeout')); }, timeoutMs);
    window[cb] = (data) => { cleanup(); resolve(data); };
    script.onerror = () => { cleanup(); reject(new Error('jsonp_error')); };
    script.src = `${url}&callback=${encodeURIComponent(cb)}`;
    document.head.appendChild(script);
  });
}

function buildCloudEndpoint(base) {
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}token=${encodeURIComponent(CLOUD_SYNC_TOKEN)}&t=${Date.now()}`;
}

function mergeTripListsLossless(cloudTrips, localTrips) {
  const map = new Map();
  const keyOf = (t) => `${t.category}:${String(t.name || '').trim().toLowerCase()}`;
  (cloudTrips || []).forEach((t) => {
    if (t && t.name && Number.isFinite(Number(t.lat)) && Number.isFinite(Number(t.lon))) {
      map.set(keyOf(t), t);
    }
  });
  (localTrips || []).forEach((t) => {
    if (t && t.name && Number.isFinite(Number(t.lat)) && Number.isFinite(Number(t.lon))) {
      const k = keyOf(t);
      if (!map.has(k)) {
        map.set(k, t);
      }
    }
  });
  return Array.from(map.values());
}

async function pushTripsToCloud(ts = Date.now()) {
  const base = getCloudUrl();
  if (!base) return false;
  updateCloudSyncUI('syncing');
  try {
    const res = await fetch(buildCloudEndpoint(base), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ updatedAt: ts, trips: state.trips })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (!json || !json.ok) throw new Error(json?.error || 'Push fehlgeschlagen');
    const finalTs = Number(json.updatedAt || ts);
    localStorage.setItem(UPDATED_AT_KEY, String(finalTs));
    localStorage.setItem(CLOUD_LAST_SYNC_KEY, String(finalTs));
    const timeStr = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    updateCloudSyncUI('synced', `Sync ${timeStr} Uhr`);
    return true;
  } catch {
    updateCloudSyncUI('error', 'Sync fehlgeschlagen');
    return false;
  }
}

async function syncTripsFromCloud(manual = false, silent = false) {
  const base = getCloudUrl();
  if (!base) {
    updateCloudSyncUI('local');
    return;
  }
  if (cloudSyncBusy) return;
  cloudSyncBusy = true;
  if (!silent) updateCloudSyncUI('syncing');

  try {
    const url = buildCloudEndpoint(base);
    let data = null;
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (res.ok) data = await res.json();
    } catch {}
    if (!data) {
      try { data = await cloudJsonp(url); } catch {}
    }

    if (!data || !data.ok || !Array.isArray(data.trips)) {
      updateCloudSyncUI('error', 'Antwort ungültig');
      if (manual) showToast('⚠️ Cloud-Sync momentan nicht erreichbar');
      return;
    }

    const cloudTs = Number(data.updatedAt || 0);
    const localTs = Number(localStorage.getItem(UPDATED_AT_KEY) || 0);
    const lastSyncTs = Number(localStorage.getItem(CLOUD_LAST_SYNC_KEY) || 0);
    const timeStr = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });

    // Case 1: Cloud is empty -> upload our local trips (e.g. 82 trips from iPhone!)
    if ((cloudTs === 0 || data.trips.length === 0) && state.trips.length > 0) {
      const ok = await pushTripsToCloud(Math.max(localTs, Date.now()));
      if (ok && manual) showToast(`☁️ ${state.trips.length} Reiseziele in die Cloud geladen ✓`);
      return;
    }

    // Case 2: First-ever sync on this device while cloud already has trips -> lossless union merge!
    if (lastSyncTs === 0 && state.trips.length > 0 && data.trips.length > 0) {
      const merged = mergeTripListsLossless(data.trips, state.trips);
      const changedVsCloud = merged.length !== data.trips.length;
      const changedVsLocal = merged.length !== state.trips.length;
      state.trips = merged;
      const nextTs = Math.max(cloudTs, localTs, Date.now());
      saveTrips({ pushCloud: false, updatedAt: nextTs });
      localStorage.setItem(CLOUD_LAST_SYNC_KEY, String(nextTs));
      if (changedVsLocal) refreshAllUI();
      if (changedVsCloud) {
        await pushTripsToCloud(nextTs);
      } else {
        updateCloudSyncUI('synced', `Sync ${timeStr} Uhr`);
      }
      if (manual) showToast(`☁️ Abgeglichen: ${state.trips.length} Reiseziele synchronisiert ✓`);
      return;
    }

    // Case 3: Normal 2-way timestamp sync
    if (cloudTs > localTs) {
      state.trips = data.trips;
      saveTrips({ pushCloud: false, updatedAt: cloudTs });
      localStorage.setItem(CLOUD_LAST_SYNC_KEY, String(cloudTs));
      refreshAllUI();
      updateCloudSyncUI('synced', `Sync ${timeStr} Uhr`);
      if (manual) showToast(`☁️ ${state.trips.length} Reiseziele aus der Cloud geladen ✓`);
    } else if (localTs > cloudTs) {
      const ok = await pushTripsToCloud(localTs);
      if (ok && manual) showToast(`☁️ Lokale Änderungen gesichert (${state.trips.length} Ziele) ✓`);
    } else {
      localStorage.setItem(CLOUD_LAST_SYNC_KEY, String(Math.max(cloudTs, lastSyncTs)));
      updateCloudSyncUI('synced', `Sync ${timeStr} Uhr`);
      if (manual) showToast(`☁️ Alles aktuell (${state.trips.length} Reiseziele) ✓`);
    }
  } finally {
    cloudSyncBusy = false;
  }
}

function getNowUtcMinutes() {
  const now = new Date();
  return now.getUTCHours() * 60 + now.getUTCMinutes();
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const dLat = (lat2 - lat1) * DEG2RAD;
  const dLon = (lon2 - lon1) * DEG2RAD;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * DEG2RAD) * Math.cos(lat2 * DEG2RAD) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Matches Three.js SphereGeometry UV mapping:
 * u=0 (-180°), u=0.5 (0° Greenwich -> +X), u=0.75 (+90°E -> -Z), v=1 (+90°N -> +Y).
 */
function latLonToVec3(lat, lon, r = 1) {
  const polar = (90 - lat) * DEG2RAD;
  const azim = (lon + 180) * DEG2RAD;
  return new THREE.Vector3(
    -r * Math.sin(polar) * Math.cos(azim),
    r * Math.cos(polar),
    r * Math.sin(polar) * Math.sin(azim)
  );
}

function computeSunDirection(utcMinutes, dateRef = new Date()) {
  const startOfYear = Date.UTC(dateRef.getUTCFullYear(), 0, 0);
  const dayOfYear = Math.floor((dateRef.getTime() - startOfYear) / 86400000);
  const decl = -23.44 * Math.cos((2 * Math.PI / 365) * (dayOfYear + 10));
  const utcHours = utcMinutes / 60;
  let subSolarLon = (12 - utcHours) * 15;
  while (subSolarLon > 180) subSolarLon -= 360;
  while (subSolarLon < -180) subSolarLon += 360;
  return {
    vec: latLonToVec3(decl, subSolarLon, 1).normalize(),
    decl,
    subSolarLon
  };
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
  toastTimer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2800);
}

function formatKm(km) {
  return `${Math.round(km).toLocaleString('de-DE')} km`;
}

/* ==========================================================================
   Three.js 3D Globe Scene
   ========================================================================== */
let scene, camera, renderer, controls;
let earthUniforms, atmoUniforms;
let tripsGroup, arcsGroup, issGroup, quakesGroup;
let pinHitMeshes = [];
let homeRingMesh = null;
let issPulseMesh = null;
let animFrameId = null;
let flyAnim = null;
let labelPool = new Map(); // id -> DOM element

function createFallbackTexture(isNight) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 32;
  const ctx = c.getContext('2d');
  ctx.fillStyle = isNight ? '#040814' : '#0b254a';
  ctx.fillRect(0, 0, 64, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function initThreeScene() {
  const width = el.canvasMount.clientWidth || window.innerWidth;
  const height = el.canvasMount.clientHeight || window.innerHeight;

  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  // Start focused nicely over Europe / Munich
  const startPos = latLonToVec3(38, 12, 2.75);
  camera.position.copy(startPos);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  el.canvasMount.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 1.38;
  controls.maxDistance = 5.4;
  controls.rotateSpeed = 0.65;
  controls.zoomSpeed = 0.85;
  controls.autoRotate = state.autoRotate;
  controls.autoRotateSpeed = 0.35;

  // Cancel smooth camera flight if user starts dragging
  controls.addEventListener('start', () => {
    flyAnim = null;
  });

  // Starfield background
  buildStarfield();

  // Earth with real-time Day/Night + Twilight + Specular GLSL Shader
  const fallbackDay = createFallbackTexture(false);
  const fallbackNight = createFallbackTexture(true);
  const initSun = computeSunDirection(state.sunMinutesUtc);

  earthUniforms = {
    uDayMap: { value: fallbackDay },
    uNightMap: { value: fallbackNight },
    uSunDir: { value: initSun.vec.clone() }
  };

  const earthMat = new THREE.ShaderMaterial({
    uniforms: earthUniforms,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vPosW = worldPos.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D uDayMap;
      uniform sampler2D uNightMap;
      uniform vec3 uSunDir;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vPosW;

      void main() {
        vec3 N = normalize(vNormalW);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vPosW);

        vec3 dayTex = texture2D(uDayMap, vUv).rgb;
        vec3 nightTex = texture2D(uNightMap, vUv).rgb;

        float ndotl = dot(N, L);
        float dayFactor = smoothstep(-0.14, 0.22, ndotl);

        // Diffuse daylight + soft ambient
        float diffuse = max(ndotl, 0.0);
        vec3 dayColor = dayTex * (0.24 + 0.92 * diffuse);

        // Subtle ocean specular highlight
        float oceanMask = smoothstep(0.02, 0.14, dayTex.b - max(dayTex.r, dayTex.g) * 0.92);
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 28.0) * oceanMask * diffuse * 0.34;
        dayColor += vec3(0.75, 0.88, 1.0) * spec;

        // Night half with sparkling golden city lights
        vec3 nightBase = dayTex * 0.055 + vec3(0.01, 0.018, 0.04);
        vec3 cityGlow = nightTex * vec3(1.22, 0.95, 0.65) * 1.65;
        vec3 nightColor = nightBase + cityGlow;

        vec3 color = mix(nightColor, dayColor, dayFactor);

        // Golden-orange twilight terminator band
        float twilight = exp(-pow((ndotl + 0.015) * 7.8, 2.0));
        color += vec3(0.95, 0.42, 0.14) * twilight * 0.26;

        // Atmospheric Fresnel rim scattering
        float rim = pow(1.0 - max(dot(N, V), 0.0), 3.1);
        color += vec3(0.22, 0.62, 1.0) * rim * (0.18 + 0.42 * dayFactor);

        gl_FragColor = vec4(color, 1.0);
      }
    `
  });

  const earthMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 64), earthMat);
  scene.add(earthMesh);

  // Outer Atmospheric Halo
  atmoUniforms = {
    uSunDir: { value: initSun.vec.clone() }
  };
  const atmoMat = new THREE.ShaderMaterial({
    uniforms: atmoUniforms,
    side: THREE.BackSide,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    vertexShader: `
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vPosW = worldPos.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(cameraPosition - vPosW);
        float intensity = pow(0.66 - dot(N, V), 3.4);
        float sunSide = smoothstep(-0.45, 0.6, dot(N, normalize(uSunDir)));
        vec3 glowCol = mix(vec3(0.10, 0.28, 0.65), vec3(0.28, 0.72, 1.0), sunSide);
        gl_FragColor = vec4(glowCol, clamp(intensity * (0.45 + 0.55 * sunSide), 0.0, 0.85));
      }
    `
  });
  const atmoMesh = new THREE.Mesh(new THREE.SphereGeometry(1.055, 48, 48), atmoMat);
  scene.add(atmoMesh);

  // Subtle coordinate graticule (equator + meridians)
  buildGraticule();

  // Dynamic overlay groups
  tripsGroup = new THREE.Group();
  arcsGroup = new THREE.Group();
  issGroup = new THREE.Group();
  quakesGroup = new THREE.Group();
  scene.add(tripsGroup, arcsGroup, issGroup, quakesGroup);

  // Load high-res NASA textures
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin('anonymous');
  let loadedCount = 0;
  const onTexDone = () => {
    loadedCount += 1;
    if (loadedCount >= 2 && el.globeLoader) {
      el.globeLoader.hidden = true;
    }
  };

  loader.load(
    TEX_DAY,
    (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      earthUniforms.uDayMap.value = tex;
      onTexDone();
    },
    undefined,
    onTexDone
  );

  loader.load(
    TEX_NIGHT,
    (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      earthUniforms.uNightMap.value = tex;
      onTexDone();
    },
    undefined,
    onTexDone
  );

  // Safety timeout so loader never stays stuck
  setTimeout(() => {
    if (el.globeLoader) el.globeLoader.hidden = true;
  }, 4500);

  // Pointer click raycasting on 3D pins
  setupPointerPicking();

  // Responsive resizing
  const ro = new ResizeObserver(() => resizeRenderer());
  ro.observe(el.globeStage);
  window.addEventListener('resize', resizeRenderer);
}

function buildStarfield() {
  const starCount = 1500;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2 * Math.PI;
    const phi = Math.acos(2 * v - 1);
    const r = 18 + Math.random() * 24;

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = 0.78 + Math.random() * 0.22;
    colors[i * 3] = tint;
    colors[i * 3 + 1] = tint * (0.94 + Math.random() * 0.06);
    colors[i * 3 + 2] = 1.0;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.09,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true
  });
  scene.add(new THREE.Points(geo, mat));
}

function buildGraticule() {
  const mat = new THREE.LineBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.08
  });
  const group = new THREE.Group();

  // Equator & +/-30°, +/-60°
  [-60, -30, 0, 30, 60].forEach((lat) => {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 5) {
      pts.push(latLonToVec3(lat, lon, 1.002));
    }
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
  });

  // Meridians every 45°
  for (let lon = -180; lon < 180; lon += 45) {
    const pts = [];
    for (let lat = -85; lat <= 85; lat += 5) {
      pts.push(latLonToVec3(lat, lon, 1.002));
    }
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
  }
  scene.add(group);
}

function resizeRenderer() {
  if (!renderer || !camera) return;
  const w = el.canvasMount.clientWidth || el.globeStage.clientWidth || window.innerWidth;
  const h = el.canvasMount.clientHeight || el.globeStage.clientHeight || window.innerHeight;
  if (w <= 0 || h <= 0) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

function setupPointerPicking() {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downX = 0;
  let downY = 0;

  renderer.domElement.addEventListener('pointerdown', (ev) => {
    downX = ev.clientX;
    downY = ev.clientY;
  });

  renderer.domElement.addEventListener('pointerup', (ev) => {
    const moved = Math.hypot(ev.clientX - downX, ev.clientY - downY);
    if (moved > 6) return;

    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(pinHitMeshes, false);
    if (hits.length > 0) {
      const { tripId, isHome } = hits[0].object.userData;
      if (isHome) {
        flyToLatLon(HOME.lat, HOME.lon, 2.2);
        showToast(`🏠 Heimatbasis: ${HOME.name}`);
      } else if (tripId) {
        selectTrip(tripId, true);
      }
    }
  });
}

/* ---- Smooth Camera Fly-To ---- */
function flyToLatLon(lat, lon, targetDist = 2.25) {
  const startDir = camera.position.clone().normalize();
  const startDist = camera.position.length();
  const endDir = latLonToVec3(lat, lon, 1).normalize();

  flyAnim = {
    startTime: performance.now(),
    duration: 800,
    startDir,
    endDir,
    startDist,
    endDist: Math.max(controls.minDistance + 0.1, Math.min(controls.maxDistance - 0.1, targetDist))
  };
}

function stepCameraFlight(now) {
  if (!flyAnim) return;
  const raw = Math.min(1, (now - flyAnim.startTime) / flyAnim.duration);
  const t = 1 - Math.pow(1 - raw, 3); // easeOutCubic

  const dir = new THREE.Vector3().lerpVectors(flyAnim.startDir, flyAnim.endDir, t).normalize();
  const dist = flyAnim.startDist + (flyAnim.endDist - flyAnim.startDist) * t;
  camera.position.copy(dir.multiplyScalar(dist));
  camera.lookAt(0, 0, 0);

  if (raw >= 1) {
    flyAnim = null;
  }
}

/* ==========================================================================
   3D Travel Pins, Geodesic Flight Arcs & Projected Labels
   ========================================================================== */
function disposeGroup(group) {
  while (group.children.length > 0) {
    const child = group.children.pop();
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
      else child.material.dispose();
    }
  }
}

function getFilteredTrips() {
  const q = state.searchQuery.trim().toLowerCase();
  return state.trips.filter((t) => {
    if (state.activeFilter !== 'all' && t.category !== state.activeFilter) return false;
    if (!q) return true;
    const hay = `${t.name} ${t.country} ${t.year || ''} ${t.notes || ''}`.toLowerCase();
    return hay.includes(q);
  });
}

function createGeodesicArcPoints(lat1, lon1, lat2, lon2, segments = 48) {
  const v0 = latLonToVec3(lat1, lon1, 1).normalize();
  const v1 = latLonToVec3(lat2, lon2, 1).normalize();
  const dot = Math.max(-1, Math.min(1, v0.dot(v1)));
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);

  const distKm = haversineKm(lat1, lon1, lat2, lon2);
  const lift = Math.min(0.42, 0.045 + (distKm / 18000) * 0.36);

  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    let p;
    if (sinOmega < 0.0001) {
      p = v0.clone().lerp(v1, t).normalize();
    } else {
      const s0 = Math.sin((1 - t) * omega) / sinOmega;
      const s1 = Math.sin(t * omega) / sinOmega;
      p = v0.clone().multiplyScalar(s0).add(v1.clone().multiplyScalar(s1)).normalize();
    }
    const r = 1.004 + Math.sin(Math.PI * t) * lift;
    pts.push(p.multiplyScalar(r));
  }
  return pts;
}

function buildSurfacePin({ lat, lon, color, radius = 0.017, stemHeight = 0.036, isSelected = false, userData = {} }) {
  const group = new THREE.Group();
  const normal = latLonToVec3(lat, lon, 1).normalize();
  const basePos = normal.clone().multiplyScalar(1.003);
  const tipPos = normal.clone().multiplyScalar(1.003 + (isSelected ? stemHeight * 1.45 : stemHeight));

  // Stem line
  const stemGeo = new THREE.BufferGeometry().setFromPoints([basePos, tipPos]);
  const stemMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: isSelected ? 1 : 0.85 });
  group.add(new THREE.Line(stemGeo, stemMat));

  // Glowing pin head
  const headRadius = isSelected ? radius * 1.45 : radius;
  const headMesh = new THREE.Mesh(
    new THREE.SphereGeometry(headRadius, 16, 16),
    new THREE.MeshBasicMaterial({ color })
  );
  headMesh.position.copy(tipPos);
  headMesh.userData = userData;
  pinHitMeshes.push(headMesh);
  group.add(headMesh);

  // Invisible larger hit target for effortless touch/click
  const hitMesh = new THREE.Mesh(
    new THREE.SphereGeometry(headRadius * 2.4, 8, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.copy(tipPos);
  hitMesh.userData = userData;
  pinHitMeshes.push(hitMesh);
  group.add(hitMesh);

  // Flat halo ring flush with globe surface
  const ringGeo = new THREE.RingGeometry(headRadius * 1.05, headRadius * 1.65, 24);
  const ringMat = new THREE.MeshBasicMaterial({
    color,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: isSelected ? 0.95 : 0.6
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.position.copy(basePos);
  ringMesh.lookAt(normal.clone().multiplyScalar(2));
  group.add(ringMesh);

  return { group, ringMesh };
}

function rebuildTrips3D() {
  disposeGroup(tripsGroup);
  disposeGroup(arcsGroup);
  pinHitMeshes = [];

  // 1. Always render Home Base (München / Neubiberg)
  const homePin = buildSurfacePin({
    lat: HOME.lat,
    lon: HOME.lon,
    color: COLORS.home,
    radius: 0.019,
    stemHeight: 0.032,
    isSelected: false,
    userData: { isHome: true }
  });
  homeRingMesh = homePin.ringMesh;
  tripsGroup.add(homePin.group);

  // 2. Render visible trips
  const visibleTrips = getFilteredTrips();
  visibleTrips.forEach((trip) => {
    const color = trip.category === 'privat' ? COLORS.privat : COLORS.dienst;
    const isSel = trip.id === state.selectedTripId;

    const pin = buildSurfacePin({
      lat: Number(trip.lat),
      lon: Number(trip.lon),
      color,
      radius: 0.016,
      stemHeight: 0.038,
      isSelected: isSel,
      userData: { tripId: trip.id }
    });
    tripsGroup.add(pin.group);

    if (state.showArcs) {
      const pts = createGeodesicArcPoints(HOME.lat, HOME.lon, Number(trip.lat), Number(trip.lon), 48);
      if (isSel) {
        const curve = new THREE.CatmullRomCurve3(pts);
        const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.0055, 8, false);
        const tubeMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 });
        arcsGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
      } else {
        const arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const arcMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.62 });
        arcsGroup.add(new THREE.Line(arcGeo, arcMat));
      }
    }
  });

  syncLabelPool();
}

function syncLabelPool() {
  const desired = new Map();

  // Home label
  desired.set('__home__', {
    text: '🏠 München',
    cls: 'globe-label home',
    lat: HOME.lat,
    lon: HOME.lon,
    r: 1.045,
    prio: 800,
    onClick: () => {
      flyToLatLon(HOME.lat, HOME.lon, 2.2);
      showToast(`🏠 Heimatbasis: ${HOME.name}`);
    }
  });

  // Visible trip labels (prioritize selected & distant landmarks so dense clusters de-clutter cleanly)
  getFilteredTrips().forEach((trip) => {
    const isPriv = trip.category === 'privat';
    const isSel = trip.id === state.selectedTripId;
    const distKm = haversineKm(HOME.lat, HOME.lon, Number(trip.lat), Number(trip.lon));
    desired.set(trip.id, {
      text: `${isPriv ? '🌴' : '💼'} ${trip.name}`,
      cls: `globe-label ${isPriv ? 'priv' : 'biz'}${isSel ? ' selected' : ''}`,
      lat: Number(trip.lat),
      lon: Number(trip.lon),
      r: isSel ? 1.068 : 1.048,
      prio: isSel ? 1000 : Math.min(750, Math.round(distKm / 15) + (isPriv ? 45 : 0)),
      onClick: () => selectTrip(trip.id, true)
    });
  });

  // Live ISS label
  if (state.showIss && state.iss) {
    desired.set('__iss__', {
      text: '🛰️ ISS',
      cls: 'globe-label iss',
      lat: state.iss.latitude,
      lon: state.iss.longitude,
      r: 1.09,
      prio: 900,
      onClick: () => {
        flyToLatLon(state.iss.latitude, state.iss.longitude, 2.35);
        showToast(`🛰️ ISS · ${Math.round(state.iss.altitude)} km Höhe · ${Math.round(state.iss.velocity).toLocaleString('de-DE')} km/h`);
      }
    });
  }

  // Remove stale DOM elements
  for (const [key, entry] of labelPool.entries()) {
    if (!desired.has(key)) {
      entry.node.remove();
      labelPool.delete(key);
    }
  }

  // Create or update
  for (const [key, cfg] of desired.entries()) {
    let entry = labelPool.get(key);
    if (!entry) {
      const node = document.createElement('button');
      node.type = 'button';
      node.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const latest = labelPool.get(key);
        if (latest?.onClick) latest.onClick();
      });
      el.labelsLayer.appendChild(node);
      entry = { node };
      labelPool.set(key, entry);
    }
    entry.node.className = cfg.cls;
    entry.node.textContent = cfg.text;
    entry.worldPos = latLonToVec3(cfg.lat, cfg.lon, cfg.r);
    entry.unitPos = entry.worldPos.clone().normalize();
    entry.prio = cfg.prio || 100;
    entry.onClick = cfg.onClick;
  }
}

const _projVec = new THREE.Vector3();
const _camDir = new THREE.Vector3();
function updateProjectedLabels() {
  if (!state.showLabels || state.cinemaMode) {
    el.labelsLayer.style.display = 'none';
    return;
  }
  el.labelsLayer.style.display = 'block';

  const w = el.globeStage.clientWidth;
  const h = el.globeStage.clientHeight;
  _camDir.copy(camera.position).normalize();

  // Gather visible candidates and sort by priority so dense European pins never pile up
  const candidates = [];
  for (const entry of labelPool.values()) {
    const facing = entry.unitPos.dot(_camDir);
    if (facing < 0.14) {
      entry.node.style.display = 'none';
      continue;
    }
    _projVec.copy(entry.worldPos).project(camera);
    if (_projVec.z > 1) {
      entry.node.style.display = 'none';
      continue;
    }
    const sx = (_projVec.x * 0.5 + 0.5) * w;
    const sy = (-_projVec.y * 0.5 + 0.5) * h;
    if (sx < -40 || sx > w + 40 || sy < -30 || sy > h + 30) {
      entry.node.style.display = 'none';
      continue;
    }
    candidates.push({ entry, sx, sy, facing, prio: entry.prio || 100 });
  }

  candidates.sort((a, b) => b.prio - a.prio);

  const placed = [];
  const minDx = 76;
  const minDy = 22;

  for (const item of candidates) {
    const mustShow = item.prio >= 900;
    let collides = false;
    if (!mustShow) {
      for (let i = 0; i < placed.length; i++) {
        if (Math.abs(item.sx - placed[i].sx) < minDx && Math.abs(item.sy - placed[i].sy) < minDy) {
          collides = true;
          break;
        }
      }
    }
    if (collides) {
      item.entry.node.style.display = 'none';
      continue;
    }
    placed.push(item);
    item.entry.node.style.display = 'block';
    item.entry.node.style.left = `${item.sx.toFixed(1)}px`;
    item.entry.node.style.top = `${item.sy.toFixed(1)}px`;
    item.entry.node.style.opacity = Math.min(1, (item.facing - 0.14) * 4.5).toFixed(2);
  }
}

/* ==========================================================================
   Live ISS & USGS Earthquakes 3D Layers
   ========================================================================== */
function rebuildIss3D() {
  disposeGroup(issGroup);
  issPulseMesh = null;
  if (!state.showIss || !state.iss) {
    syncLabelPool();
    return;
  }

  const { latitude, longitude } = state.iss;
  const surfacePos = latLonToVec3(latitude, longitude, 1.003);
  const orbitPos = latLonToVec3(latitude, longitude, 1.072);

  // Nadir tether line to Earth surface
  const lineGeo = new THREE.BufferGeometry().setFromPoints([surfacePos, orbitPos]);
  issGroup.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: COLORS.iss, transparent: true, opacity: 0.7 })));

  // ISS core beacon
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.022, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xe9d5ff })
  );
  core.position.copy(orbitPos);
  issGroup.add(core);

  // Pulsing violet halo
  issPulseMesh = new THREE.Mesh(
    new THREE.RingGeometry(0.028, 0.044, 24),
    new THREE.MeshBasicMaterial({ color: COLORS.iss, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  issPulseMesh.position.copy(orbitPos);
  issPulseMesh.lookAt(orbitPos.clone().multiplyScalar(2));
  issGroup.add(issPulseMesh);

  // Ground footprint ring
  const groundRing = new THREE.Mesh(
    new THREE.RingGeometry(0.022, 0.028, 24),
    new THREE.MeshBasicMaterial({ color: COLORS.iss, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
  );
  groundRing.position.copy(surfacePos);
  groundRing.lookAt(surfacePos.clone().multiplyScalar(2));
  issGroup.add(groundRing);

  // Recent trail if we have >1 points
  if (state.issTrail.length > 1) {
    const trailPts = state.issTrail.map((p) => latLonToVec3(p.lat, p.lon, 1.072));
    const trailGeo = new THREE.BufferGeometry().setFromPoints(trailPts);
    issGroup.add(new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: COLORS.iss, transparent: true, opacity: 0.55 })));
  }

  syncLabelPool();
}

function rebuildQuakes3D() {
  disposeGroup(quakesGroup);
  if (!state.showQuakes || !state.quakes.length) return;

  state.quakes.forEach((q) => {
    const pos = latLonToVec3(q.lat, q.lon, 1.005);
    const scale = Math.max(0.016, (q.mag - 3.6) * 0.018);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(scale * 0.55, scale, 20),
      new THREE.MeshBasicMaterial({
        color: COLORS.quake,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.82
      })
    );
    ring.position.copy(pos);
    ring.lookAt(pos.clone().multiplyScalar(2));
    quakesGroup.add(ring);

    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(scale * 0.35, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xff8fab })
    );
    dot.position.copy(pos);
    quakesGroup.add(dot);
  });
}

async function fetchIssLive() {
  try {
    const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544', { cache: 'no-store' });
    if (!res.ok) return;
    const d = await res.json();
    if (typeof d.latitude !== 'number' || typeof d.longitude !== 'number') return;

    state.iss = d;
    state.issTrail.push({ lat: d.latitude, lon: d.longitude });
    if (state.issTrail.length > 40) state.issTrail.shift();

    const dist = haversineKm(HOME.lat, HOME.lon, d.latitude, d.longitude);
    el.issCoordsText.textContent = `${Math.round(dist).toLocaleString('de-DE')} km`;
    rebuildIss3D();
  } catch {
    if (!state.iss) el.issCoordsText.textContent = 'Offline';
  }
}

async function fetchQuakesLive() {
  try {
    const res = await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson', { cache: 'no-store' });
    if (!res.ok) return;
    const json = await res.json();
    const feats = Array.isArray(json.features) ? json.features : [];
    state.quakes = feats
      .map((f) => {
        const coords = f.geometry?.coordinates || [];
        return {
          lon: coords[0],
          lat: coords[1],
          depth: coords[2],
          mag: Number(f.properties?.mag || 4.5),
          place: f.properties?.place || 'Unbekannt'
        };
      })
      .filter((q) => Number.isFinite(q.lat) && Number.isFinite(q.lon))
      .sort((a, b) => b.mag - a.mag);

    const strongest = state.quakes[0];
    el.quakeCountText.textContent = strongest
      ? `${state.quakes.length} (M ${strongest.mag.toFixed(1)})`
      : `${state.quakes.length}`;
    rebuildQuakes3D();
  } catch {
    el.quakeCountText.textContent = '—';
  }
}

/* ==========================================================================
   Travel Cockpit UI (Separated Business vs Private)
   ========================================================================== */
function updateStatsAndCounts() {
  const biz = state.trips.filter((t) => t.category === 'dienst');
  const priv = state.trips.filter((t) => t.category === 'privat');

  const bizKm = biz.reduce((acc, t) => acc + haversineKm(HOME.lat, HOME.lon, Number(t.lat), Number(t.lon)), 0);
  const privKm = priv.reduce((acc, t) => acc + haversineKm(HOME.lat, HOME.lon, Number(t.lat), Number(t.lon)), 0);

  // Country count & farthest destination strictly reflect the active category filter!
  const activeSet = state.activeFilter === 'dienst'
    ? biz
    : state.activeFilter === 'privat'
    ? priv
    : state.trips;

  const countries = new Set(activeSet.map((t) => (t.country || '').trim().toLowerCase()).filter(Boolean));
  let farthest = null;
  let farthestKm = 0;
  activeSet.forEach((t) => {
    const d = haversineKm(HOME.lat, HOME.lon, Number(t.lat), Number(t.lon));
    if (d > farthestKm) {
      farthestKm = d;
      farthest = t;
    }
  });

  el.cntAll.textContent = String(state.trips.length);
  el.cntBiz.textContent = String(biz.length);
  el.cntPriv.textContent = String(priv.length);

  el.statBizCount.textContent = String(biz.length);
  el.statBizKm.textContent = formatKm(bizKm);
  el.statPrivCount.textContent = String(priv.length);
  el.statPrivKm.textContent = formatKm(privKm);

  if (el.statCountriesLabel) {
    el.statCountriesLabel.textContent = state.activeFilter === 'dienst'
      ? '💼 Länder (Dienst)'
      : state.activeFilter === 'privat'
      ? '🌴 Länder (Privat)'
      : '🌍 Länder';
  }
  el.statCountries.textContent = String(countries.size);
  el.statFarthest.textContent = farthest ? `${farthest.name} (${formatKm(farthestKm)})` : '—';

  if (state.activeFilter === 'dienst') {
    el.statsLine.textContent = `${biz.length} Dienstreisen · ${countries.size} Länder`;
  } else if (state.activeFilter === 'privat') {
    el.statsLine.textContent = `${priv.length} Privatreisen · ${countries.size} Länder`;
  } else {
    el.statsLine.textContent = `${biz.length} Dienstreisen · ${priv.length} Privatreisen · ${countries.size} Länder`;
  }
}

function renderTripList() {
  const filtered = getFilteredTrips();
  const biz = filtered.filter((t) => t.category === 'dienst');
  const priv = filtered.filter((t) => t.category === 'privat');

  const renderSection = (title, items) => {
    if (!items.length) return '';
    const rows = items
      .map((t) => {
        const dist = haversineKm(HOME.lat, HOME.lon, Number(t.lat), Number(t.lon));
        const isPriv = t.category === 'privat';
        const isSel = t.id === state.selectedTripId;
        return `
          <div class="trip-row ${isPriv ? 'priv' : 'biz'}${isSel ? ' selected' : ''}" data-trip-id="${escapeHtml(t.id)}">
            <div>
              <div class="trip-name">${escapeHtml(t.name)}</div>
              <div class="trip-sub">${escapeHtml(t.country)}</div>
            </div>
            <div class="trip-right">
              <div class="trip-dist">${formatKm(dist)}</div>
              <div class="trip-year">${escapeHtml(t.year || '—')}</div>
            </div>
          </div>
        `;
      })
      .join('');
    return `<div class="trip-group-head">${title} (${items.length})</div>${rows}`;
  };

  let html = '';
  if (state.activeFilter === 'all' || state.activeFilter === 'dienst') {
    html += renderSection('💼 Dienstreisen', biz);
  }
  if (state.activeFilter === 'all' || state.activeFilter === 'privat') {
    html += renderSection('🌴 Privatreisen', priv);
  }

  if (!html) {
    html = `<div class="trip-group-head" style="text-align:center; padding:18px 8px;">Keine Reiseziele gefunden — tippe oben auf „＋ Reiseziel“.</div>`;
  }
  el.tripList.innerHTML = html;
}

function renderDetailCard() {
  const trip = state.trips.find((t) => t.id === state.selectedTripId);
  if (!trip) {
    el.detailCard.hidden = true;
    return;
  }

  const isPriv = trip.category === 'privat';
  const distKm = haversineKm(HOME.lat, HOME.lon, Number(trip.lat), Number(trip.lon));
  const flightHrs = distKm / 820;
  const flightStr = flightHrs < 1
    ? `${Math.max(15, Math.round(flightHrs * 60))} Min. Flug`
    : `${flightHrs.toFixed(1).replace('.', ',')} Std. Flug`;

  el.detailCard.hidden = false;
  el.detailCard.classList.toggle('priv', isPriv);
  el.detCat.textContent = isPriv ? '🌴 Privatreise' : '💼 Dienstreise';
  el.detCat.style.color = isPriv ? '#f5b82e' : '#38bdf8';
  el.detTitle.textContent = trip.name;
  el.detCountry.textContent = trip.country;

  const metrics = [
    `📏 ${formatKm(distKm)} ab München`,
    `✈️ ca. ${flightStr}`,
    trip.year ? `📅 ${trip.year}` : null,
    `📍 ${Number(trip.lat).toFixed(2)}°, ${Number(trip.lon).toFixed(2)}°`
  ].filter(Boolean);

  el.detMetrics.innerHTML = metrics.map((m) => `<span class="detail-pill">${escapeHtml(m)}</span>`).join('');
  el.detNotes.textContent = trip.notes || 'Keine Notiz hinterlegt.';
  el.detNotes.hidden = !trip.notes;
}

function selectTrip(tripId, fly = true, { closeOverlaysOnMobile = false } = {}) {
  const trip = state.trips.find((t) => t.id === tripId);
  if (!trip) return;
  state.selectedTripId = tripId;

  if (state.listViewOpen) {
    setTravelListOpen(false);
  }
  if (closeOverlaysOnMobile && window.innerWidth <= 960 && !el.sidePanel.hidden) {
    el.sidePanel.hidden = true;
    syncViewButtons();
    setTimeout(resizeRenderer, 40);
  }

  renderTripList();
  renderDetailCard();
  rebuildTrips3D();

  if (fly) {
    const distKm = haversineKm(HOME.lat, HOME.lon, Number(trip.lat), Number(trip.lon));
    const camDist = distKm > 4000 ? 2.45 : 1.95;
    flyToLatLon(Number(trip.lat), Number(trip.lon), camDist);
    if (window.innerWidth <= 960 && el.sidePanel.hidden) {
      const icon = trip.category === 'privat' ? '🌴' : '💼';
      showToast(`${icon} ${trip.name} (${trip.country}) · ${formatKm(distKm)}`);
    }
  }
}

function syncViewButtons() {
  el.btnOpenList?.classList.toggle('active', state.listViewOpen);
  el.btnTogglePanel?.classList.toggle('panel-active', !el.sidePanel.hidden && !state.listViewOpen);
}

function setTravelListOpen(open) {
  state.listViewOpen = Boolean(open);
  if (el.travelListView) el.travelListView.hidden = !state.listViewOpen;
  if (state.listViewOpen) {
    renderTravelListView();
  } else {
    setTimeout(resizeRenderer, 40);
  }
  syncViewButtons();
}

function sortTripsArray(items, sortKey) {
  const arr = [...items];
  if (sortKey === 'recent') return arr;
  if (sortKey === 'alpha') {
    return arr.sort((a, b) => a.name.localeCompare(b.name, 'de'));
  }
  if (sortKey === 'country') {
    return arr.sort((a, b) =>
      (a.country || '').localeCompare(b.country || '', 'de') ||
      a.name.localeCompare(b.name, 'de')
    );
  }
  if (sortKey === 'dist-desc') {
    return arr.sort((a, b) =>
      haversineKm(HOME.lat, HOME.lon, Number(b.lat), Number(b.lon)) -
      haversineKm(HOME.lat, HOME.lon, Number(a.lat), Number(a.lon))
    );
  }
  if (sortKey === 'dist-asc') {
    return arr.sort((a, b) =>
      haversineKm(HOME.lat, HOME.lon, Number(a.lat), Number(a.lon)) -
      haversineKm(HOME.lat, HOME.lon, Number(b.lat), Number(b.lon))
    );
  }
  return arr;
}

function renderTravelListView() {
  if (!el.travelListView) return;

  const allBiz = state.trips.filter((t) => t.category === 'dienst');
  const allPriv = state.trips.filter((t) => t.category === 'privat');
  const bizKm = allBiz.reduce((acc, t) => acc + haversineKm(HOME.lat, HOME.lon, Number(t.lat), Number(t.lon)), 0);
  const privKm = allPriv.reduce((acc, t) => acc + haversineKm(HOME.lat, HOME.lon, Number(t.lat), Number(t.lon)), 0);
  const activeListSet = state.tlvCat === 'dienst' ? allBiz : state.tlvCat === 'privat' ? allPriv : state.trips;
  const countries = new Set(activeListSet.map((t) => (t.country || '').trim().toLowerCase()).filter(Boolean));
  const countryLabel = state.tlvCat === 'dienst'
    ? 'Länder (Dienst)'
    : state.tlvCat === 'privat'
    ? 'Länder (Privat)'
    : 'Länder';

  el.tlvCntAll.textContent = String(state.trips.length);
  el.tlvCntBiz.textContent = String(allBiz.length);
  el.tlvCntPriv.textContent = String(allPriv.length);
  el.tlvSubtitle.textContent = `${activeListSet.length} Reiseziele · ${countries.size} ${countryLabel}`;

  el.tlvStatsStrip.innerHTML = `
    <span class="tlv-stat-chip biz">💼 Dienstreisen: <strong>${allBiz.length}</strong> (${formatKm(bizKm)})</span>
    <span class="tlv-stat-chip priv">🌴 Privatreisen: <strong>${allPriv.length}</strong> (${formatKm(privKm)})</span>
    <span class="tlv-stat-chip total">🌍 ${countryLabel}: <strong>${countries.size}</strong></span>
  `;

  const q = state.tlvQuery.trim().toLowerCase();
  const matchQuery = (t) => {
    if (!q) return true;
    return `${t.name} ${t.country} ${t.year || ''} ${t.notes || ''}`.toLowerCase().includes(q);
  };

  const biz = sortTripsArray(allBiz.filter(matchQuery), state.tlvSort);
  const priv = sortTripsArray(allPriv.filter(matchQuery), state.tlvSort);

  const renderCards = (items, isPriv) => {
    if (!items.length) {
      return '<div class="trip-group-head" style="padding:12px;">Keine Einträge für diesen Filter.</div>';
    }
    return items
      .map((t) => {
        const dist = haversineKm(HOME.lat, HOME.lon, Number(t.lat), Number(t.lon));
        const flightHrs = dist / 820;
        const flightStr = flightHrs < 1
          ? `${Math.max(15, Math.round(flightHrs * 60))} Min.`
          : `${flightHrs.toFixed(1).replace('.', ',')} Std.`;
        return `
          <article class="tlv-card ${isPriv ? 'priv' : 'biz'}">
            <div class="tlv-card-main" data-tlv-fly="${escapeHtml(t.id)}">
              <div class="tlv-card-title">${escapeHtml(t.name)}</div>
              <div class="tlv-card-meta">
                <span>${escapeHtml(t.country)}</span>
                <span>·</span>
                <span>📏 ${formatKm(dist)}</span>
                <span>·</span>
                <span>✈️ ~${flightStr}</span>
                ${t.year ? `<span>·</span><span>📅 ${escapeHtml(t.year)}</span>` : ''}
              </div>
              ${t.notes ? `<div class="tlv-card-note">${escapeHtml(t.notes)}</div>` : ''}
            </div>
            <div class="tlv-card-actions">
              <button type="button" class="tlv-mini-btn fly" data-tlv-fly="${escapeHtml(t.id)}" title="Auf dem 3D-Globus anfliegen">🌍 Zeigen</button>
              <button type="button" class="tlv-mini-btn" data-tlv-edit="${escapeHtml(t.id)}" title="Bearbeiten">✏️</button>
              <button type="button" class="tlv-mini-btn del" data-tlv-del="${escapeHtml(t.id)}" title="Löschen">🗑️</button>
            </div>
          </article>
        `;
      })
      .join('');
  };

  const showBiz = state.tlvCat === 'all' || state.tlvCat === 'dienst';
  const showPriv = state.tlvCat === 'all' || state.tlvCat === 'privat';
  const singleCol = !(showBiz && showPriv);

  let html = `<div class="tlv-columns${singleCol ? ' single-col' : ''}">`;
  if (showBiz) {
    html += `
      <section class="tlv-section">
        <div class="tlv-section-head">💼 Dienstreisen <span>${biz.length} Ziele</span></div>
        ${renderCards(biz, false)}
      </section>
    `;
  }
  if (showPriv) {
    html += `
      <section class="tlv-section">
        <div class="tlv-section-head priv">🌴 Privatreisen <span>${priv.length} Ziele</span></div>
        ${renderCards(priv, true)}
      </section>
    `;
  }
  html += '</div>';
  el.tlvBody.innerHTML = html;
}

function refreshAllUI() {
  updateStatsAndCounts();
  renderTripList();
  renderDetailCard();
  rebuildTrips3D();
  if (state.listViewOpen) {
    renderTravelListView();
  }
}

/* ==========================================================================
   Add / Edit Trip Modal & Worldwide Geocoding (Nominatim)
   ========================================================================== */
function openTripModal(editTrip = null) {
  el.tripForm.reset();
  el.geoResults.innerHTML = '';
  el.geoResults.hidden = true;
  el.geoQueryInput.value = '';

  if (editTrip) {
    el.tripModalTitle.textContent = '✏️ Reiseziel bearbeiten';
    el.fId.value = editTrip.id;
    el.fName.value = editTrip.name || '';
    el.fCountry.value = editTrip.country || '';
    el.fYear.value = editTrip.year || '';
    el.fLat.value = editTrip.lat;
    el.fLon.value = editTrip.lon;
    el.fNotes.value = editTrip.notes || '';
    const radio = el.tripForm.querySelector(`input[name="fCategory"][value="${editTrip.category}"]`);
    if (radio) radio.checked = true;
  } else {
    el.tripModalTitle.textContent = '＋ Neues Reiseziel eintragen';
    el.fId.value = '';
    const defaultCat = state.activeFilter === 'privat' ? 'privat' : 'dienst';
    const radio = el.tripForm.querySelector(`input[name="fCategory"][value="${defaultCat}"]`);
    if (radio) radio.checked = true;
  }

  el.tripModal.hidden = false;
  setTimeout(() => el.geoQueryInput.focus(), 60);
}

async function runGeoSearch() {
  const q = el.geoQueryInput.value.trim();
  if (!q) return;
  el.btnGeoSearch.disabled = true;
  el.btnGeoSearch.textContent = '…';
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&addressdetails=1&accept-language=de&q=${encodeURIComponent(q)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const hits = await res.json();
    if (!Array.isArray(hits) || hits.length === 0) {
      el.geoResults.innerHTML = '<div class="modal-desc">Keinen Ort gefunden — bitte genauer eingeben.</div>';
      el.geoResults.hidden = false;
      return;
    }
    el.geoResults.innerHTML = hits
      .map((h, i) => `<button type="button" class="geo-hit" data-geo-idx="${i}">📍 ${escapeHtml(h.display_name)}</button>`)
      .join('');
    el.geoResults.hidden = false;

    el.geoResults.querySelectorAll('.geo-hit').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hit = hits[Number(btn.dataset.geoIdx)];
        const addr = hit.address || {};
        const shortName = addr.city || addr.town || addr.village || addr.municipality || addr.island || addr.state || hit.display_name.split(',')[0].trim();
        const country = addr.country || hit.display_name.split(',').slice(-1)[0].trim();
        el.fName.value = shortName;
        el.fCountry.value = country;
        el.fLat.value = Number(hit.lat).toFixed(4);
        el.fLon.value = Number(hit.lon).toFixed(4);
        el.geoResults.hidden = true;
        showToast(`📍 ${shortName} (${country}) übernommen`);
      });
    });
  } catch {
    showToast('Ortssuche momentan nicht erreichbar');
  } finally {
    el.btnGeoSearch.disabled = false;
    el.btnGeoSearch.textContent = '🔍 Suchen';
  }
}

async function lookupPlaceNominatim(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&addressdetails=1&accept-language=de&q=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const hits = await res.json();
  if (!Array.isArray(hits) || hits.length === 0) return null;
  const hit = hits[0];
  const addr = hit.address || {};
  const shortName = addr.city || addr.town || addr.village || addr.municipality || addr.island || addr.state || hit.display_name.split(',')[0].trim();
  const country = addr.country || hit.display_name.split(',').slice(-1)[0].trim();
  return {
    name: shortName,
    country,
    lat: Number(hit.lat),
    lon: Number(hit.lon)
  };
}

async function runQuickAdd(ev) {
  ev.preventDefault();
  const raw = el.quickAddInput.value.trim();
  if (!raw) return;

  const queries = raw.split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
  if (!queries.length) return;

  const cat = state.quickAddCat;
  el.btnQuickAdd.disabled = true;
  el.quickAddInput.disabled = true;

  const added = [];
  const skipped = [];
  const failed = [];
  let lastAddedId = null;

  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    el.quickAddHint.textContent = `🔍 Suche „${q}“ (${i + 1}/${queries.length})…`;
    try {
      const place = await lookupPlaceNominatim(q);
      if (!place || !Number.isFinite(place.lat) || !Number.isFinite(place.lon)) {
        failed.push(q);
        continue;
      }
      const dup = state.trips.find(
        (t) => t.category === cat && t.name.toLowerCase() === place.name.toLowerCase()
      );
      if (dup) {
        skipped.push(place.name);
        lastAddedId = dup.id;
        continue;
      }
      const id = `trip-${Date.now().toString(36)}-${i}`;
      state.trips.unshift({
        id,
        name: place.name,
        country: place.country,
        category: cat,
        year: cat === 'privat' ? 'Privat' : 'Dienst',
        lat: Number(place.lat.toFixed(4)),
        lon: Number(place.lon.toFixed(4)),
        notes: `Schnell nachgetragen (${cat === 'privat' ? 'Privatreise' : 'Dienstreise'}).`,
        isExample: false
      });
      added.push(place.name);
      lastAddedId = id;
    } catch {
      failed.push(q);
    }
    if (i < queries.length - 1) {
      await new Promise((r) => setTimeout(r, 380));
    }
  }

  el.btnQuickAdd.disabled = false;
  el.quickAddInput.disabled = false;
  el.quickAddHint.textContent = 'Enter = sofort pinnen · Mehrere Orte mit Komma trennen';

  if (added.length > 0) {
    saveTrips();
    el.quickAddInput.value = '';
    if (state.activeFilter !== 'all' && state.activeFilter !== cat) {
      state.activeFilter = 'all';
      el.tripFilterGroup.querySelectorAll('[data-filter]').forEach((b) =>
        b.classList.toggle('active', b.dataset.filter === 'all')
      );
    }
    updateStatsAndCounts();
    selectTrip(lastAddedId, true);
    const icon = cat === 'privat' ? '🌴' : '💼';
    showToast(`${icon} ${added.length === 1 ? `„${added[0]}“ gepinnt ✓` : `${added.length} Orte gepinnt: ${added.join(', ')}`}`);
  } else if (skipped.length > 0) {
    if (lastAddedId) selectTrip(lastAddedId, true);
    showToast(`ℹ️ Bereits eingetragen: ${skipped.join(', ')}`);
  } else if (failed.length > 0) {
    showToast(`⚠️ Ort nicht gefunden: ${failed.join(', ')}`);
  }
}

/* ==========================================================================
   World Clocks, Sun Scrubber & Cinema Mode
   ========================================================================== */
function updateClocks() {
  const now = new Date();
  try {
    el.wcMuc.textContent = now.toLocaleTimeString('de-DE', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit' });
    el.wcNyc.textContent = now.toLocaleTimeString('de-DE', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit' });
    el.wcTyo.textContent = now.toLocaleTimeString('de-DE', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit' });
    el.wcSyd.textContent = now.toLocaleTimeString('de-DE', { timeZone: 'Australia/Sydney', hour: '2-digit', minute: '2-digit' });
  } catch {}

  el.cinemaClock.textContent = now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  el.cinemaDate.textContent = now.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });

  if (state.sunLive) {
    state.sunMinutesUtc = getNowUtcMinutes();
    el.sunSlider.value = String(state.sunMinutesUtc);
    applySunDirection();
  }
}

function applySunDirection() {
  if (!earthUniforms) return;
  const sun = computeSunDirection(state.sunMinutesUtc);
  earthUniforms.uSunDir.value.copy(sun.vec);
  atmoUniforms.uSunDir.value.copy(sun.vec);

  const hh = String(Math.floor(state.sunMinutesUtc / 60)).padStart(2, '0');
  const mm = String(state.sunMinutesUtc % 60).padStart(2, '0');
  if (state.sunLive) {
    el.sunTimeLabel.textContent = '☀️ Sonne: Live';
    el.sunMetaText.textContent = `Echte Tag/Nacht-Grenze · ${hh}:${mm} UTC`;
  } else {
    el.sunTimeLabel.textContent = `☀️ ${hh}:${mm} UTC`;
    el.sunMetaText.textContent = `Simulierte Sonne · ${hh}:${mm} UTC`;
  }
}

function setCinemaMode(enabled) {
  state.cinemaMode = enabled;
  el.appShell.classList.toggle('cinema-mode', enabled);
  el.cinemaHud.hidden = !enabled;
  if (enabled) {
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;
  } else {
    controls.autoRotate = state.autoRotate;
    controls.autoRotateSpeed = 0.35;
  }
  setTimeout(resizeRenderer, 40);
}

/* ==========================================================================
   1-Tap Version Force Reload
   ========================================================================== */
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
    }
  } catch {}
  const u = new URL(window.location.href);
  u.searchParams.set('reload', String(Date.now()));
  window.location.replace(u.toString());
}

/* ==========================================================================
   Animation Loop (Paused automatically when Tab Hidden -> 8 GB Mac friendly)
   ========================================================================== */
function animate(now) {
  animFrameId = requestAnimationFrame(animate);
  if (document.hidden) return;

  stepCameraFlight(now);
  controls.update();

  // Gentle pulse for Home & ISS rings
  const pulse = 1 + Math.sin(now * 0.004) * 0.16;
  if (homeRingMesh) homeRingMesh.scale.set(pulse, pulse, 1);
  if (issPulseMesh) issPulseMesh.scale.set(pulse, pulse, 1);

  renderer.render(scene, camera);
  updateProjectedLabels();
}

/* ==========================================================================
   Event Wiring & Bootstrap
   ========================================================================== */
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

  // Filter Pills (Alle / Dienstreisen / Privatreisen)
  el.tripFilterGroup.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-filter]');
    if (!btn) return;
    state.activeFilter = btn.dataset.filter;
    el.tripFilterGroup.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
    if (state.selectedTripId) {
      const sel = state.trips.find((t) => t.id === state.selectedTripId);
      if (sel && state.activeFilter !== 'all' && sel.category !== state.activeFilter) {
        state.selectedTripId = null;
      }
    }
    refreshAllUI();
  });

  // 3D Layer Toggles
  el.btnToggleArcs.addEventListener('click', () => {
    state.showArcs = !state.showArcs;
    el.btnToggleArcs.classList.toggle('active', state.showArcs);
    rebuildTrips3D();
  });

  el.btnToggleLabels.addEventListener('click', () => {
    state.showLabels = !state.showLabels;
    el.btnToggleLabels.classList.toggle('active', state.showLabels);
  });

  el.btnToggleIss.addEventListener('click', () => {
    state.showIss = !state.showIss;
    el.btnToggleIss.classList.toggle('active', state.showIss);
    rebuildIss3D();
  });

  el.btnToggleQuakes.addEventListener('click', () => {
    state.showQuakes = !state.showQuakes;
    el.btnToggleQuakes.classList.toggle('active', state.showQuakes);
    rebuildQuakes3D();
    if (state.showQuakes && state.quakes.length > 0) {
      showToast(`🌋 ${state.quakes.length} Erdbeben (24h, M 4.5+) eingeblendet`);
    }
  });

  el.btnToggleRotate.addEventListener('click', () => {
    state.autoRotate = !state.autoRotate;
    el.btnToggleRotate.classList.toggle('active', state.autoRotate);
    controls.autoRotate = state.autoRotate;
  });

  // Dedicated Separate Travel List View (📋 Liste)
  el.btnOpenList?.addEventListener('click', () => setTravelListOpen(!state.listViewOpen));
  el.btnListBackGlobe?.addEventListener('click', () => setTravelListOpen(false));
  el.btnListAddTrip?.addEventListener('click', () => openTripModal(null));

  el.tlvCatTabs?.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-tlv-cat]');
    if (!btn) return;
    state.tlvCat = btn.dataset.tlvCat;
    el.tlvCatTabs.querySelectorAll('[data-tlv-cat]').forEach((b) => b.classList.toggle('active', b === btn));
    renderTravelListView();
  });

  el.tlvSearchInput?.addEventListener('input', () => {
    state.tlvQuery = el.tlvSearchInput.value;
    renderTravelListView();
  });

  el.tlvSortSelect?.addEventListener('change', () => {
    state.tlvSort = el.tlvSortSelect.value;
    renderTravelListView();
  });

  el.tlvBody?.addEventListener('click', (ev) => {
    const flyBtn = ev.target.closest('[data-tlv-fly]');
    if (flyBtn) {
      selectTrip(flyBtn.dataset.tlvFly, true, { closeOverlaysOnMobile: true });
      return;
    }
    const editBtn = ev.target.closest('[data-tlv-edit]');
    if (editBtn) {
      const trip = state.trips.find((t) => t.id === editBtn.dataset.tlvEdit);
      if (trip) openTripModal(trip);
      return;
    }
    const delBtn = ev.target.closest('[data-tlv-del]');
    if (delBtn) {
      const trip = state.trips.find((t) => t.id === delBtn.dataset.tlvDel);
      if (!trip) return;
      state.trips = state.trips.filter((t) => t.id !== trip.id);
      if (state.selectedTripId === trip.id) state.selectedTripId = null;
      saveTrips();
      refreshAllUI();
      showToast(`🗑️ „${trip.name}“ entfernt`);
    }
  });

  // Panel Toggle (especially helpful on iPhone)
  const closeSidePanel = () => {
    el.sidePanel.hidden = true;
    syncViewButtons();
    setTimeout(resizeRenderer, 40);
  };
  el.btnTogglePanel.addEventListener('click', () => {
    if (state.listViewOpen) setTravelListOpen(false);
    el.sidePanel.hidden = !el.sidePanel.hidden;
    syncViewButtons();
    setTimeout(resizeRenderer, 40);
  });
  el.btnClosePanel.addEventListener('click', closeSidePanel);
  el.btnPanelBackGlobe?.addEventListener('click', closeSidePanel);

  // Cinema Mode
  el.btnCinemaMode.addEventListener('click', () => {
    if (state.listViewOpen) setTravelListOpen(false);
    setCinemaMode(true);
  });
  el.btnExitCinema.addEventListener('click', () => setCinemaMode(false));
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      if (state.cinemaMode) setCinemaMode(false);
      if (!el.tripModal.hidden) el.tripModal.hidden = true;
      else if (!el.backupModal.hidden) el.backupModal.hidden = true;
      else if (state.listViewOpen) setTravelListOpen(false);
    }
  });

  // Sun Time Scrubber
  el.sunSlider.addEventListener('input', () => {
    state.sunLive = false;
    state.sunMinutesUtc = Number(el.sunSlider.value);
    el.btnSunLive.classList.remove('active');
    applySunDirection();
  });
  el.btnSunLive.addEventListener('click', () => {
    state.sunLive = true;
    state.sunMinutesUtc = getNowUtcMinutes();
    el.sunSlider.value = String(state.sunMinutesUtc);
    el.btnSunLive.classList.add('active');
    applySunDirection();
    showToast('☀️ Echte Live-Sonnenposition aktiv');
  });

  // Camera Quick Buttons
  el.btnFlyHome.addEventListener('click', () => flyToLatLon(HOME.lat, HOME.lon, 2.35));
  const flyToIssAction = () => {
    if (!state.iss) {
      showToast('🛰️ ISS-Position wird geladen…');
      return;
    }
    if (!state.showIss) {
      state.showIss = true;
      el.btnToggleIss.classList.add('active');
      rebuildIss3D();
    }
    flyToLatLon(state.iss.latitude, state.iss.longitude, 2.35);
    showToast(`🛰️ ISS über ${state.iss.latitude.toFixed(1)}°, ${state.iss.longitude.toFixed(1)}°`);
  };
  el.btnFlyIss.addEventListener('click', flyToIssAction);
  el.issChip.addEventListener('click', flyToIssAction);

  el.quakeChip.addEventListener('click', () => {
    if (!state.showQuakes) {
      state.showQuakes = true;
      el.btnToggleQuakes.classList.add('active');
      rebuildQuakes3D();
    }
    const top = state.quakes[0];
    if (top) {
      flyToLatLon(top.lat, top.lon, 2.25);
      showToast(`🌋 Stärkstes Beben (24h): M ${top.mag.toFixed(1)} · ${top.place}`);
    } else {
      showToast('🌋 Keine Beben M 4.5+ in den letzten 24h');
    }
  });

  // Quick-Add Bar (Instant 1-line & multi-city destination entry)
  el.quickCatSwitch?.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-quick-cat]');
    if (!btn) return;
    state.quickAddCat = btn.dataset.quickCat;
    el.quickCatSwitch.querySelectorAll('[data-quick-cat]').forEach((b) => b.classList.toggle('active', b === btn));
    el.quickAddForm?.classList.toggle('is-priv', state.quickAddCat === 'privat');
  });
  el.quickAddForm?.addEventListener('submit', runQuickAdd);

  // Search & Trip List Selection
  el.tripSearchInput.addEventListener('input', () => {
    state.searchQuery = el.tripSearchInput.value;
    renderTripList();
    rebuildTrips3D();
  });

  el.tripList.addEventListener('click', (ev) => {
    const row = ev.target.closest('[data-trip-id]');
    if (!row) return;
    selectTrip(row.dataset.tripId, true, { closeOverlaysOnMobile: true });
  });

  el.btnCloseDetail.addEventListener('click', () => {
    state.selectedTripId = null;
    refreshAllUI();
  });

  el.btnEditTrip.addEventListener('click', () => {
    const trip = state.trips.find((t) => t.id === state.selectedTripId);
    if (trip) openTripModal(trip);
  });

  el.btnDeleteTrip.addEventListener('click', () => {
    const trip = state.trips.find((t) => t.id === state.selectedTripId);
    if (!trip) return;
    state.trips = state.trips.filter((t) => t.id !== trip.id);
    state.selectedTripId = null;
    saveTrips();
    refreshAllUI();
    showToast(`🗑️ „${trip.name}“ entfernt`);
  });

  // Add / Edit Modal
  el.btnAddTrip.addEventListener('click', () => openTripModal(null));
  el.btnCloseTripModal.addEventListener('click', () => (el.tripModal.hidden = true));
  el.btnCancelTrip.addEventListener('click', () => (el.tripModal.hidden = true));
  el.btnGeoSearch.addEventListener('click', runGeoSearch);
  el.geoQueryInput.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      runGeoSearch();
    }
  });

  el.tripForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const category = el.tripForm.querySelector('input[name="fCategory"]:checked')?.value || 'dienst';
    const lat = Number(el.fLat.value);
    const lon = Number(el.fLon.value);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      showToast('Bitte gültige Koordinaten eingeben');
      return;
    }

    const id = el.fId.value || `trip-${Date.now().toString(36)}`;
    const payload = {
      id,
      name: el.fName.value.trim(),
      country: el.fCountry.value.trim(),
      category,
      year: el.fYear.value.trim(),
      lat,
      lon,
      notes: el.fNotes.value.trim(),
      isExample: false
    };

    const existingIdx = state.trips.findIndex((t) => t.id === id);
    if (existingIdx >= 0) {
      state.trips[existingIdx] = payload;
    } else {
      state.trips.unshift(payload);
    }

    saveTrips();
    el.tripModal.hidden = true;

    // If current filter hides the newly saved category, switch to All
    if (state.activeFilter !== 'all' && state.activeFilter !== category) {
      state.activeFilter = 'all';
      el.tripFilterGroup.querySelectorAll('[data-filter]').forEach((b) =>
        b.classList.toggle('active', b.dataset.filter === 'all')
      );
    }

    updateStatsAndCounts();
    if (state.listViewOpen) {
      renderTravelListView();
      renderTripList();
      rebuildTrips3D();
    } else {
      selectTrip(id, true, { closeOverlaysOnMobile: true });
    }
    showToast(`${category === 'privat' ? '🌴' : '💼'} „${payload.name}“ auf dem Globus gespeichert ✓`);
  });

  // Backup / Cloud-Sync / Export / Import Modal
  const openBackupModal = () => {
    if (el.cloudUrlInput) el.cloudUrlInput.value = getCloudUrl();
    updateCloudSyncUI(cloudStatus);
    el.backupModal.hidden = false;
  };
  el.btnBackup.addEventListener('click', openBackupModal);
  el.btnCloseBackup.addEventListener('click', () => (el.backupModal.hidden = true));

  el.btnCloudSync?.addEventListener('click', () => {
    if (getCloudUrl()) {
      syncTripsFromCloud(true, false);
    } else {
      openBackupModal();
      setTimeout(() => el.cloudUrlInput?.focus(), 60);
    }
  });

  el.cloudConfigForm?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const url = (el.cloudUrlInput?.value || '').trim();
    if (!url) {
      localStorage.removeItem(CLOUD_URL_KEY);
      localStorage.removeItem(CLOUD_LAST_SYNC_KEY);
      updateCloudSyncUI('local', 'Deaktiviert');
      showToast('Cloud-Sync deaktiviert');
      return;
    }
    if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/i.test(url)) {
      showToast('Bitte vollständige Google-Apps-Script Web-App-URL (…/exec) einfügen');
      return;
    }
    localStorage.setItem(CLOUD_URL_KEY, url);
    await syncTripsFromCloud(true, false);
  });

  el.btnCopyGasCode?.addEventListener('click', async () => {
    try {
      const res = await fetch(`./cloud/google-apps-script.gs?v=${Date.now()}`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const code = await res.text();
      await navigator.clipboard.writeText(code);
      showToast('📋 Script-Code kopiert → auf script.google.com einfügen & bereitstellen!');
    } catch {
      showToast('Script-Datei liegt unter globus/cloud/google-apps-script.gs');
    }
  });

  el.btnExportTrips.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ version: APP_VERSION, exportedAt: new Date().toISOString(), trips: state.trips }, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `live-3d-globus-reisen-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('⬇️ JSON-Sicherung heruntergeladen');
  });

  el.inputImportTrips.addEventListener('change', async (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed.trips) ? parsed.trips : null;
      if (!list) throw new Error('Ungültiges Format');
      state.trips = list.filter((t) => t && t.name && Number.isFinite(Number(t.lat)) && Number.isFinite(Number(t.lon)));
      state.selectedTripId = null;
      saveTrips();
      el.backupModal.hidden = true;
      refreshAllUI();
      showToast(`⬆️ ${state.trips.length} Reiseziele importiert ✓`);
    } catch {
      showToast('Import fehlgeschlagen — ungültige JSON-Datei');
    }
    ev.target.value = '';
  });

  el.btnClearExamples.addEventListener('click', () => {
    state.trips = [];
    state.selectedTripId = null;
    saveTrips();
    el.backupModal.hidden = true;
    refreshAllUI();
    showToast('🧹 Liste geleert — über „Stamm-Reisen wiederherstellen“ jederzeit rückgängig');
  });

  el.btnRestoreExamples.addEventListener('click', () => {
    const existingKeys = new Set(state.trips.map((t) => `${t.category}:${t.name.toLowerCase()}`));
    const defaults = structuredClone(window.GLOBUS_DEFAULT_TRIPS || []);
    let addedCount = 0;
    defaults.forEach((d) => {
      const k = `${d.category}:${d.name.toLowerCase()}`;
      if (!existingKeys.has(k)) {
        state.trips.push(d);
        addedCount += 1;
      }
    });
    saveTrips();
    el.backupModal.hidden = true;
    refreshAllUI();
    showToast(`↺ ${addedCount > 0 ? `${addedCount} Stamm-Reisen ergänzt ✓` : 'Alle 64 Stamm-Reisen sind bereits vorhanden ✓'}`);
  });
}

function init() {
  if (window.self !== window.top) {
    document.body.classList.add('in-cockpit');
  }

  // On mobile, start with full-screen 3D globe and side drawer closed
  if (window.innerWidth <= 960) {
    el.sidePanel.hidden = true;
  }

  initThreeScene();
  bindEvents();
  refreshAllUI();
  syncViewButtons();

  updateCloudSyncUI(getCloudUrl() ? 'syncing' : 'local');
  if (getCloudUrl()) {
    syncTripsFromCloud(false, false);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && getCloudUrl()) syncTripsFromCloud(false, true);
  });
  window.addEventListener('focus', () => {
    if (getCloudUrl()) syncTripsFromCloud(false, true);
  });
  window.addEventListener('online', () => {
    if (getCloudUrl()) syncTripsFromCloud(false, true);
  });
  setInterval(() => {
    if (!document.hidden && navigator.onLine !== false && getCloudUrl()) {
      syncTripsFromCloud(false, true);
    }
  }, 20000);

  updateClocks();
  setInterval(updateClocks, 1000);

  fetchIssLive();
  setInterval(() => {
    if (!document.hidden) fetchIssLive();
  }, 15000);

  fetchQuakesLive();
  setInterval(() => {
    if (!document.hidden) fetchQuakesLive();
  }, 300000);

  animFrameId = requestAnimationFrame(animate);
}

init();
