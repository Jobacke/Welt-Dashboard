/**
 * Live-3D-Globus — Automatischer 2-Wege Cloud-Sync (Mac ↔ iPhone)
 * Speichert deine Reiseziele als JSON-Datei direkt in deinem eigenen Google Drive
 * (kein 9-KB-Limit, kein Login auf Mac/iPhone nötig, 100 % privat).
 *
 * Einrichtung (60 Sekunden):
 * 1. Öffne https://script.google.com -> "Neues Projekt" (Name z. B. "Globus-Sync")
 * 2. Diesen kompletten Code einfügen & speichern
 * 3. Rechts oben: "Bereitstellen" -> "Neue Bereitstellung" -> Typ "Web-App"
 *    - Ausführen als: "Ich"
 *    - Zugriff: "Jeder"
 * 4. Web-App-URL (.../exec) kopieren und im Live-3D-Globus unter ☁️ Sync eintragen
 *    (oder direkt an den Assistenten schicken, dann wird sie fest eingebaut).
 */

const SYNC_TOKEN = 'GLOBUS-2026-VJBACKHAUS';
const FILE_NAME = 'live-3d-globus-reisen.json';

function _output(obj, callback) {
  const json = JSON.stringify(obj);
  if (callback && /^[a-zA-Z0-9_$.]+$/.test(callback)) {
    return ContentService
      .createTextOutput(callback + '(' + json + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService
    .createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

function _checkToken(e) {
  const token = (e && e.parameter && e.parameter.token) ? String(e.parameter.token).trim() : '';
  return token === SYNC_TOKEN;
}

function _getDataFile() {
  const files = DriveApp.getFilesByName(FILE_NAME);
  if (files.hasNext()) return files.next();
  return null;
}

function _readStore() {
  const file = _getDataFile();
  if (!file) return { updatedAt: 0, trips: [] };
  try {
    const parsed = JSON.parse(file.getBlob().getDataAsString('UTF-8') || '{}');
    return {
      updatedAt: Number(parsed.updatedAt) || 0,
      trips: Array.isArray(parsed.trips) ? parsed.trips : []
    };
  } catch (err) {
    return { updatedAt: 0, trips: [] };
  }
}

function _writeStore(updatedAt, trips) {
  const payload = JSON.stringify({ updatedAt: updatedAt, trips: trips }, null, 2);
  const existing = _getDataFile();
  if (existing) {
    existing.setContent(payload);
  } else {
    DriveApp.createFile(FILE_NAME, payload, MimeType.PLAIN_TEXT);
  }
}

function doGet(e) {
  const cb = (e && e.parameter && e.parameter.callback) ? String(e.parameter.callback) : '';
  if (!_checkToken(e)) {
    return _output({ ok: false, error: 'Unauthorized' }, cb);
  }
  const store = _readStore();
  return _output({
    ok: true,
    updatedAt: store.updatedAt,
    count: store.trips.length,
    trips: store.trips
  }, cb);
}

function doPost(e) {
  if (!_checkToken(e)) {
    return _output({ ok: false, error: 'Unauthorized' });
  }
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
    if (!Array.isArray(body.trips)) {
      return _output({ ok: false, error: 'Missing trips array' });
    }
    const updatedAt = Number(body.updatedAt) || Date.now();
    _writeStore(updatedAt, body.trips);
    return _output({
      ok: true,
      updatedAt: updatedAt,
      count: body.trips.length
    });
  } catch (err) {
    return _output({ ok: false, error: String(err) });
  }
}
