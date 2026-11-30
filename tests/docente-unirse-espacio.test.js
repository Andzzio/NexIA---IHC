'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const docenteHtml = fs.readFileSync(path.join(rootDir, 'docente.html'), 'utf8');
const docenteJs = fs.readFileSync(path.join(rootDir, 'js/docente.js'), 'utf8');

function sliceBetween(source, startMarker, endMarker, { includeEnd = false } = {}) {
  const start = source.indexOf(startMarker);
  assert.ok(start > -1, `No se encontró el marcador de inicio: ${startMarker}`);
  const end = source.indexOf(endMarker, start);
  assert.ok(end > -1, `No se encontró el marcador de fin: ${endMarker}`);
  return source.slice(start, includeEnd ? end + endMarker.length : end);
}

function toText(html) {
  return html
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function ids(html) {
  return [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
}

function classTokens(html) {
  const tokens = new Set();
  for (const m of html.matchAll(/\sclass="([^"]+)"/g)) {
    m[1].split(/\s+/).filter(Boolean).forEach((t) => tokens.add(t));
  }
  return tokens;
}

// Sección "Unirse" del estudiante: grid de tarjetas + nota al pie (sin el encabezado de la vista).
const studentSection = sliceBetween(
  appHtml,
  '<div class="spaces-grid">',
  '</section>'
);
const studentUnirse = sliceBetween(
  appHtml.slice(appHtml.indexOf('data-view="espacios-unirse"')),
  '<div class="spaces-grid">',
  '</section>'
);

// Panel "Unirse con código" del docente.
const docentePanel = sliceBetween(
  docenteHtml,
  'id="contentTabUnirse"',
  '</section>'
);

describe('Docente — Espacios compartidos > Unirse igual al del estudiante', () => {
  it('sanity: se pudo extraer la sección del estudiante', () => {
    assert.ok(studentSection.length > 0);
    assert.match(studentUnirse, /Unirse a un espacio/);
  });

  it('elimina el marcador de posición "próximamente" del panel Unirse del docente', () => {
    assert.doesNotMatch(docentePanel, /empty-sync-card/, 'ya no debe usar empty-sync-card');
    assert.doesNotMatch(docentePanel, /pr[oó]ximamente/i, 'ya no debe decir "próximamente"');
  });

  it('muestra exactamente el mismo texto visible que el estudiante', () => {
    const studentText = toText(studentUnirse);
    const docenteText = toText(docentePanel.slice(docentePanel.indexOf('>') + 1));
    assert.equal(
      docenteText,
      studentText,
      'El texto visible del panel Unirse del docente debe ser idéntico al del estudiante'
    );
  });

  it('usa los mismos IDs que el estudiante (para compartir la misma lógica)', () => {
    const docenteIds = new Set(ids(docentePanel));
    for (const id of ids(studentUnirse)) {
      assert.ok(docenteIds.has(id), `El panel docente debe contener id="${id}"`);
    }
  });

  it('usa las mismas clases de estilo que el estudiante (mismo diseño)', () => {
    const docenteClasses = classTokens(docentePanel);
    for (const token of classTokens(studentUnirse)) {
      assert.ok(docenteClasses.has(token), `El panel docente debe usar la clase "${token}"`);
    }
  });

  it('define el sprite de la ilustración #illus-team usada por la tarjeta lateral', () => {
    assert.match(
      docenteHtml,
      /<symbol id="illus-team"/,
      'docente.html debe definir <symbol id="illus-team"> para que la ilustración se vea'
    );
    const studentSymbol = sliceBetween(appHtml, '<symbol id="illus-team"', '</symbol>', {
      includeEnd: true
    });
    const docenteSymbol = sliceBetween(docenteHtml, '<symbol id="illus-team"', '</symbol>', {
      includeEnd: true
    });
    assert.equal(
      docenteSymbol.replace(/\s+/g, ' '),
      studentSymbol.replace(/\s+/g, ' '),
      'La ilustración del docente debe ser idéntica a la del estudiante'
    );
  });

  it('no navega a una vista inexistente en docente (espacios-ejercicio)', () => {
    assert.doesNotMatch(
      docentePanel,
      /data-nav-target="espacios-ejercicio"/,
      'docente.html no tiene la vista espacios-ejercicio; el botón Unirse no debe apuntar a ella'
    );
  });

  it('carga js/student-logic.js (versionado) antes de js/docente.js', () => {
    const logicPos = docenteHtml.indexOf('src="js/student-logic.js?v=');
    const docPos = docenteHtml.indexOf('src="js/docente.js');
    assert.ok(logicPos > -1, 'docente.html debe cargar js/student-logic.js con ?v=');
    assert.ok(logicPos < docPos, 'student-logic.js debe cargarse antes de docente.js');
  });

  it('conecta la búsqueda por código en js/docente.js con la misma lógica del estudiante', () => {
    for (const id of [
      'spaceCodeInput',
      'spaceJoinContinueBtn',
      'spaceFoundCard',
      'spaceCodeNotFound',
      'spaceFoundTitle',
      'spaceFoundCourse',
      'spaceFoundMeta'
    ]) {
      assert.match(docenteJs, new RegExp(`['"]${id}['"]`), `js/docente.js debe referenciar "${id}"`);
    }
    assert.match(
      docenteJs,
      /lookupSpaceByCode/,
      'js/docente.js debe usar NexiaStudentLogic.lookupSpaceByCode'
    );
  });
});
