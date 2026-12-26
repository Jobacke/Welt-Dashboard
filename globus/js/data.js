/* ==========================================================================
   Live-3D-Globus · Persönliche Stamm-Reiseziele (v1.1.0)
   45 Dienstreisen (Cyan) + 19 Privatreisen (Gold, inkl. Moppedtagebuch 2025/26)
   ========================================================================== */

window.GLOBUS_VERSION = '1.1.0';
window.GLOBUS_DATA_SCHEMA = 2;

window.GLOBUS_HOME = {
  name: 'München / Neubiberg',
  country: 'Deutschland',
  lat: 48.076,
  lon: 11.671
};

window.GLOBUS_DEFAULT_TRIPS = [
  /* ========================================================================
     💼 DIENSTREISEN (45 Ziele · Cyan)
     ======================================================================== */
  /* Deutschland */
  { id: 'biz-regensburg', name: 'Regensburg', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 49.0134, lon: 12.1016, notes: 'Dienstreise Bayern.' },
  { id: 'biz-nuernberg', name: 'Nürnberg', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 49.4521, lon: 11.0767, notes: 'Dienstreise Franken.' },
  { id: 'biz-stuttgart', name: 'Stuttgart', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 48.7758, lon: 9.1829, notes: 'Dienstreise Baden-Württemberg.' },
  { id: 'biz-baden-baden', name: 'Baden-Baden', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 48.7606, lon: 8.2398, notes: 'Dienstreise Schwarzwald / SWR.' },
  { id: 'biz-saarbruecken', name: 'Saarbrücken', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 49.2402, lon: 6.9969, notes: 'Dienstreise Saarland.' },
  { id: 'biz-mainz', name: 'Mainz', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 49.9929, lon: 8.2473, notes: 'Dienstreise Rhein-Main.' },
  { id: 'biz-frankfurt-main', name: 'Frankfurt am Main', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 50.1109, lon: 8.6821, notes: 'Dienstreise Hessen / Rhein-Main.' },
  { id: 'biz-frankfurt-oder', name: 'Frankfurt (Oder)', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 52.3471, lon: 14.5506, notes: 'Dienstreise Brandenburg / Oder.' },
  { id: 'biz-dresden', name: 'Dresden', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 51.0504, lon: 13.7373, notes: 'Dienstreise Sachsen.' },
  { id: 'biz-leipzig', name: 'Leipzig', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 51.3397, lon: 12.3731, notes: 'Dienstreise Sachsen.' },
  { id: 'biz-koeln', name: 'Köln', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 50.9375, lon: 6.9603, notes: 'Dienstreise Rheinland.' },
  { id: 'biz-essen', name: 'Essen', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 51.4556, lon: 7.0116, notes: 'Dienstreise Ruhrgebiet.' },
  { id: 'biz-dortmund', name: 'Dortmund', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 51.5136, lon: 7.4653, notes: 'Dienstreise Ruhrgebiet.' },
  { id: 'biz-bremen', name: 'Bremen', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 53.0793, lon: 8.8017, notes: 'Dienstreise Hansestadt Bremen.' },
  { id: 'biz-hamburg', name: 'Hamburg', country: 'Deutschland', category: 'dienst', year: 'Dienst', lat: 53.5511, lon: 9.9937, notes: 'Dienstreise Hansestadt Hamburg.' },

  /* Österreich & Schweiz */
  { id: 'biz-salzburg', name: 'Salzburg', country: 'Österreich', category: 'dienst', year: 'Dienst', lat: 47.8095, lon: 13.0550, notes: 'Dienstreise Österreich.' },
  { id: 'biz-linz', name: 'Linz', country: 'Österreich', category: 'dienst', year: 'Dienst', lat: 48.3069, lon: 14.2858, notes: 'Dienstreise Oberösterreich.' },
  { id: 'biz-wien', name: 'Wien', country: 'Österreich', category: 'dienst', year: 'Dienst', lat: 48.2082, lon: 16.3738, notes: 'Dienstreise Österreich.' },
  { id: 'biz-luzern', name: 'Luzern', country: 'Schweiz', category: 'dienst', year: 'Dienst', lat: 47.0502, lon: 8.3093, notes: 'Dienstreise Zentralschweiz.' },
  { id: 'biz-gstaad', name: 'Gstaad', country: 'Schweiz', category: 'dienst', year: 'Dienst', lat: 46.4727, lon: 7.2869, notes: 'Dienstreise Berner Oberland.' },

  /* Mittel- & Osteuropa */
  { id: 'biz-bratislava', name: 'Bratislava', country: 'Slowakei', category: 'dienst', year: 'Dienst', lat: 48.1486, lon: 17.1077, notes: 'Dienstreise Slowakei.' },
  { id: 'biz-prag', name: 'Prag', country: 'Tschechien', category: 'dienst', year: 'Dienst', lat: 50.0755, lon: 14.4378, notes: 'Dienstreise Tschechien.' },
  { id: 'biz-budapest', name: 'Budapest', country: 'Ungarn', category: 'dienst', year: 'Dienst', lat: 47.4979, lon: 19.0402, notes: 'Dienstreise Ungarn.' },
  { id: 'biz-bukarest', name: 'Bukarest', country: 'Rumänien', category: 'dienst', year: 'Dienst', lat: 44.4268, lon: 26.1025, notes: 'Dienstreise Rumänien.' },
  { id: 'biz-st-petersburg', name: 'St. Petersburg', country: 'Russland', category: 'dienst', year: 'Dienst', lat: 59.9343, lon: 30.3351, notes: 'Dienstreise Russland.' },
  { id: 'biz-moskau', name: 'Moskau', country: 'Russland', category: 'dienst', year: 'Dienst', lat: 55.7558, lon: 37.6173, notes: 'Dienstreise Russland.' },

  /* Südeuropa */
  { id: 'biz-turin', name: 'Turin', country: 'Italien', category: 'dienst', year: 'Dienst', lat: 45.0703, lon: 7.6869, notes: 'Dienstreise Piemont.' },
  { id: 'biz-mailand', name: 'Mailand', country: 'Italien', category: 'dienst', year: 'Dienst', lat: 45.4642, lon: 9.1900, notes: 'Dienstreise Lombardei.' },
  { id: 'biz-rimini', name: 'Rimini', country: 'Italien', category: 'dienst', year: 'Dienst', lat: 44.0678, lon: 12.5695, notes: 'Dienstreise Adria.' },
  { id: 'biz-florenz', name: 'Florenz', country: 'Italien', category: 'dienst', year: 'Dienst', lat: 43.7696, lon: 11.2558, notes: 'Dienstreise Toskana.' },
  { id: 'biz-palermo', name: 'Palermo', country: 'Italien', category: 'dienst', year: 'Dienst', lat: 38.1157, lon: 13.3615, notes: 'Dienstreise Sizilien.' },
  { id: 'biz-barcelona', name: 'Barcelona', country: 'Spanien', category: 'dienst', year: 'Dienst', lat: 41.3874, lon: 2.1686, notes: 'Dienstreise Katalonien.' },
  { id: 'biz-saragossa', name: 'Saragossa', country: 'Spanien', category: 'dienst', year: 'Dienst', lat: 41.6488, lon: -0.8891, notes: 'Dienstreise Aragonien.' },
  { id: 'biz-madrid', name: 'Madrid', country: 'Spanien', category: 'dienst', year: 'Dienst', lat: 40.4168, lon: -3.7038, notes: 'Dienstreise Spanien.' },
  { id: 'biz-lissabon', name: 'Lissabon', country: 'Portugal', category: 'dienst', year: 'Dienst', lat: 38.7223, lon: -9.1393, notes: 'Dienstreise Portugal.' },

  /* West- & Nordwesteuropa */
  { id: 'biz-amsterdam', name: 'Amsterdam', country: 'Niederlande', category: 'dienst', year: 'Dienst', lat: 52.3676, lon: 4.9041, notes: 'Dienstreise Niederlande.' },
  { id: 'biz-bruessel', name: 'Brüssel', country: 'Belgien', category: 'dienst', year: 'Dienst', lat: 50.8503, lon: 4.3517, notes: 'Dienstreise Belgien.' },
  { id: 'biz-paris', name: 'Paris', country: 'Frankreich', category: 'dienst', year: 'Dienst', lat: 48.8566, lon: 2.3522, notes: 'Dienstreise Frankreich.' },
  { id: 'biz-london', name: 'London', country: 'Vereinigtes Königreich', category: 'dienst', year: 'Dienst', lat: 51.5074, lon: -0.1278, notes: 'Dienstreise England.' },
  { id: 'biz-birmingham', name: 'Birmingham', country: 'Vereinigtes Königreich', category: 'dienst', year: 'Dienst', lat: 52.4862, lon: -1.8904, notes: 'Dienstreise England.' },
  { id: 'biz-edinburgh', name: 'Edinburgh', country: 'Vereinigtes Königreich', category: 'dienst', year: 'Dienst', lat: 55.9533, lon: -3.1883, notes: 'Dienstreise Schottland.' },
  { id: 'biz-dublin', name: 'Dublin', country: 'Irland', category: 'dienst', year: 'Dienst', lat: 53.3498, lon: -6.2603, notes: 'Dienstreise Irland.' },

  /* Fernreisen / Übersee */
  { id: 'biz-new-york', name: 'New York', country: 'USA', category: 'dienst', year: 'Dienst', lat: 40.7128, lon: -74.0060, notes: 'Dienstreise Nordamerika.' },
  { id: 'biz-rio', name: 'Rio de Janeiro', country: 'Brasilien', category: 'dienst', year: 'Dienst', lat: -22.9068, lon: -43.1729, notes: 'Dienstreise Südamerika.' },
  { id: 'biz-buenos-aires', name: 'Buenos Aires', country: 'Argentinien', category: 'dienst', year: 'Dienst', lat: -34.6037, lon: -58.3816, notes: 'Dienstreise Südamerika — südlichstes Ziel.' },

  /* ========================================================================
     🌴 PRIVATREISEN (19 Ziele · Gold · inkl. Moppedtagebuch 2025–2026)
     ======================================================================== */
  { id: 'priv-ramsau', name: 'Ramsau am Dachstein', country: 'Österreich', category: 'privat', year: 'Privat', lat: 47.4214, lon: 13.6547, notes: 'Privatreise in der Steiermark am Dachstein.' },

  /* Gardasee & Südtirol (Mopped-Tour Sep 2026) */
  { id: 'priv-gardasee', name: 'Gardasee (Malcesine)', country: 'Italien', category: 'privat', year: '2026', lat: 45.7647, lon: 10.8104, notes: '🏍️ Moppedtagebuch: Gardasee-Tour (09.–15.09.2026, Nago-Torbole & Malcesine).' },
  { id: 'priv-trient', name: 'Trient / Südtirol', country: 'Italien', category: 'privat', year: '2026', lat: 46.0748, lon: 11.1217, notes: '🏍️ Moppedtagebuch: Südtirol- & Trentino-Etappen (Barbian, Salurn, Trient, Sep 2026).' },
  { id: 'priv-seefeld', name: 'Seefeld / Achensee', country: 'Österreich', category: 'privat', year: '2026', lat: 47.3297, lon: 11.1886, notes: '🏍️ Moppedtagebuch: Tirol-Etappen über Seefeld, Brenner & Achensee (Sep 2026).' },

  /* Schweden & Gotland (Mopped-Touren Sep 2025 & Aug/Sep 2026) */
  { id: 'priv-stockholm', name: 'Stockholm', country: 'Schweden', category: 'privat', year: '2026', lat: 59.3293, lon: 18.0686, notes: '🏍️ Moppedtagebuch: Schweden-Tour (Aug/Sep 2026, bis Södertälje & Stockholm).' },
  { id: 'priv-vaestervik', name: 'Västervik', country: 'Schweden', category: 'privat', year: '2026', lat: 57.7584, lon: 16.6373, notes: '🏍️ Moppedtagebuch: Schweden-Ostküste & Söderköping (Sep 2026).' },
  { id: 'priv-gotland', name: 'Gotland (Visby & Fårö)', country: 'Schweden', category: 'privat', year: '2025', lat: 57.6348, lon: 18.2948, notes: '🏍️ Moppedtagebuch: Insel Gotland — Fähre ab Oskarshamn nach Visby, Slite & Fårö (Sep 2025).' },
  { id: 'priv-smaaland', name: 'Småland (Värnamo)', country: 'Schweden', category: 'privat', year: '2025–2026', lat: 57.1860, lon: 14.0408, notes: '🏍️ Moppedtagebuch: Basis-Region beider Schweden-Touren (Rydaholm, Värnamo, Växjö, Ljungby).' },
  { id: 'priv-malmoe', name: 'Malmö', country: 'Schweden', category: 'privat', year: '2025', lat: 55.6050, lon: 13.0038, notes: '🏍️ Moppedtagebuch: Schweden-Tour Südküste (Sep 2025).' },
  { id: 'priv-trelleborg', name: 'Trelleborg', country: 'Schweden', category: 'privat', year: '2025–2026', lat: 55.3751, lon: 13.1569, notes: '🏍️ Moppedtagebuch: Fährhafen der Schweden-Touren 2025 & 2026.' },
  { id: 'priv-rostock', name: 'Rostock', country: 'Deutschland', category: 'privat', year: '2025–2026', lat: 54.0924, lon: 12.0991, notes: '🏍️ Moppedtagebuch: Ostsee-Fährhafen nach Schweden (2025 & 2026).' },

  /* Norddeutschland (Mopped-Tour Mai/Jun 2026) */
  { id: 'priv-hannover', name: 'Hannover / Heide', country: 'Deutschland', category: 'privat', year: '2026', lat: 52.3759, lon: 9.7320, notes: '🏍️ Moppedtagebuch: Norddeutschland-Tour über Soltau, Hamburg & Hannover (Mai/Jun 2026).' },

  /* Kroatien, Bosnien & Slowenien (Mopped-Tour Sep 2025) */
  { id: 'priv-postojna', name: 'Postojna / Bled', country: 'Slowenien', category: 'privat', year: '2025', lat: 45.7744, lon: 14.2153, notes: '🏍️ Moppedtagebuch: Slowenien-Etappen über Jesenice, Radovljica & Postojna (Sep 2025).' },
  { id: 'priv-opatija', name: 'Opatija / Ika', country: 'Kroatien', category: 'privat', year: '2025', lat: 45.3063, lon: 14.2813, notes: '🏍️ Moppedtagebuch: Kroatien-Tour Kvarner Bucht (09.–10.09.2025).' },
  { id: 'priv-bihac', name: 'Bihać', country: 'Bosnien und Herzegowina', category: 'privat', year: '2025', lat: 44.8120, lon: 15.8686, notes: '🏍️ Moppedtagebuch: Abstecher nach Bosnien-Herzegowina (10.–11.09.2025).' },
  { id: 'priv-plitvice', name: 'Plitvicer Seen', country: 'Kroatien', category: 'privat', year: '2025', lat: 44.8654, lon: 15.5820, notes: '🏍️ Moppedtagebuch: Nationalpark Plitvička Jezera (11.09.2025).' },
  { id: 'priv-zadar', name: 'Zadar', country: 'Kroatien', category: 'privat', year: '2025', lat: 44.1194, lon: 15.2314, notes: '🏍️ Moppedtagebuch: Dalmatien-Küste Kožino & Zadar (11.–12.09.2025).' },
  { id: 'priv-split', name: 'Split', country: 'Kroatien', category: 'privat', year: '2025', lat: 43.5081, lon: 16.4402, notes: '🏍️ Moppedtagebuch: Adria-Tour bis Split (12.–13.09.2025).' },
  { id: 'priv-pag', name: 'Insel Pag (Novalja)', country: 'Kroatien', category: 'privat', year: '2025', lat: 44.5573, lon: 14.8820, notes: '🏍️ Moppedtagebuch: Insel Pag / Kolan / Novalja (13.–15.09.2025).' }
];
