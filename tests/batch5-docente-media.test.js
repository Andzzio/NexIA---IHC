'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const docenteHtml = fs.readFileSync(path.join(rootDir, 'docente.html'), 'utf8');
const docenteJs = fs.readFileSync(path.join(rootDir, 'js/docente.js'), 'utf8');

describe('Batch 5 — HU-027 CA03: Analítica de recursos multimedia externos en Docente', () => {
  it('muestra el conteo de clics/reproducciones de recursos multimedia externos en la pestaña Analítica y lo restaura al recargar', () => {
    assert.match(docenteHtml, /id="docMediaAnalyticsSummary"/, 'docente.html debe mostrar #docMediaAnalyticsSummary en Analítica');
    assert.match(docenteJs, /function loadMediaState\s*\(/, 'js/docente.js debe definir loadMediaState() para restaurar nexia_media_resource');
    assert.match(docenteJs, /docMediaAnalyticsSummary/, 'js/docente.js debe actualizar #docMediaAnalyticsSummary con los clics trackeados');
  });
});
