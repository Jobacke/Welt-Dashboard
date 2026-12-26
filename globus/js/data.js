/* ==========================================================================
   Live-3D-Globus · Heimatbasis & Starter-Reiseziele (v1.0.0)
   Jedes Ziel ist jederzeit bearbeitbar, löschbar oder per Suche ergänzbar.
   ========================================================================== */

window.GLOBUS_VERSION = '1.0.0';

window.GLOBUS_HOME = {
  name: 'München / Neubiberg',
  country: 'Deutschland',
  lat: 48.076,
  lon: 11.671
};

window.GLOBUS_DEFAULT_TRIPS = [
  /* ---- Beispiel-Dienstreisen (Cyan · jederzeit bearbeitbar/löschbar) ---- */
  {
    id: 'ex-biz-berlin',
    name: 'Berlin',
    country: 'Deutschland',
    category: 'dienst',
    year: 'Beispiel',
    lat: 52.5200,
    lon: 13.4050,
    notes: 'Beispiel-Dienstreise — tippe auf „Bearbeiten“ oder „Löschen“ und trage deine echten Ziele per „＋ Reiseziel“ ein.',
    isExample: true
  },
  {
    id: 'ex-biz-hamburg',
    name: 'Hamburg',
    country: 'Deutschland',
    category: 'dienst',
    year: 'Beispiel',
    lat: 53.5511,
    lon: 9.9937,
    notes: 'Beispiel-Dienstreise in den Norden.',
    isExample: true
  },
  {
    id: 'ex-biz-london',
    name: 'London',
    country: 'Vereinigtes Königreich',
    category: 'dienst',
    year: 'Beispiel',
    lat: 51.5074,
    lon: -0.1278,
    notes: 'Beispiel-Dienstreise Europa.',
    isExample: true
  },
  {
    id: 'ex-biz-wien',
    name: 'Wien',
    country: 'Österreich',
    category: 'dienst',
    year: 'Beispiel',
    lat: 48.2082,
    lon: 16.3738,
    notes: 'Beispiel-Dienstreise Österreich.',
    isExample: true
  },

  /* ---- Beispiel-Privatreisen (Gold · jederzeit bearbeitbar/löschbar) ---- */
  {
    id: 'ex-priv-gardasee',
    name: 'Gardasee',
    country: 'Italien',
    category: 'privat',
    year: 'Beispiel',
    lat: 45.8858,
    lon: 10.8412,
    notes: 'Beispiel-Privatreise — klassisches Ziel über die Alpen.',
    isExample: true
  },
  {
    id: 'ex-priv-mallorca',
    name: 'Palma de Mallorca',
    country: 'Spanien',
    category: 'privat',
    year: 'Beispiel',
    lat: 39.5696,
    lon: 2.6502,
    notes: 'Beispiel-Privatreise Mittelmeer.',
    isExample: true
  },
  {
    id: 'ex-priv-nyc',
    name: 'New York',
    country: 'USA',
    category: 'privat',
    year: 'Beispiel',
    lat: 40.7128,
    lon: -74.0060,
    notes: 'Beispiel-Fernreise — zeigt die 3D-Transatlantik-Flugkurve!',
    isExample: true
  }
];
