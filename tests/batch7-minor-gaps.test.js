'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');
const docenteHtml = fs.readFileSync(path.join(rootDir, 'docente.html'), 'utf8');
const docenteJs = fs.readFileSync(path.join(rootDir, 'js/docente.js'), 'utf8');

describe('Batch 7 — Cierre de 3 brechas menores (HU-014, HU-034, HU-003)', () => {
  it('HU-014 CA01: #aiSummaryCard inicia oculto y se muestra al completar la última tarjeta', () => {
    assert.match(appHtml, /id="aiSummaryCard"[^>]*hidden/, '#aiSummaryCard debe iniciar oculto hasta completar la última tarjeta');
    assert.match(appJs, /aiSummaryCard\.hidden\s*=\s*!prog\.isComplete/, 'js/app.js debe mostrar #aiSummaryCard al llegar al 100 % de la lectura');
  });

  it('HU-034 CA03: Mis Apuntes ofrece descarga en PDF (#exportNotesPdfBtn) además de TXT', () => {
    assert.match(appHtml, /id="exportNotesPdfBtn"/, 'app.html debe incluir #exportNotesPdfBtn en Mis Apuntes');
    assert.match(appJs, /exportNotesPdfBtn/, 'js/app.js debe conectar #exportNotesPdfBtn');
    assert.match(appJs, /%PDF-1\.4/, 'js/app.js debe generar un PDF válido (%PDF-1.4) para Mis Apuntes');
  });

  it('HU-003 Gherkin (< 10%): Docente muestra aviso "Muestra aún insuficiente" cuando participación < 10%', () => {
    assert.match(docenteHtml, /id="lowParticipationAlert"/, 'docente.html debe incluir #lowParticipationAlert');
    assert.match(docenteJs, /lowParticipationAlert/, 'js/docente.js debe controlar #lowParticipationAlert en renderModule');
    assert.match(docenteJs, /muestra a[uú]n insuficiente/i, 'El aviso debe indicar "Muestra aún insuficiente" cuando participación < 10%');
  });
});
