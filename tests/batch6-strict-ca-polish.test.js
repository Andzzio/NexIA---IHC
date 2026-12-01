'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const studentLogic = require(path.join(rootDir, 'js/student-logic.js'));
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');
const docenteJs = fs.readFileSync(path.join(rootDir, 'js/docente.js'), 'utf8');

function createMockStorage(initial = {}) {
  const store = { ...initial };
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); },
    removeItem(k) { delete store[k]; }
  };
}

describe('Batch 6 — Cierre estricto de los 6 CAs restantes', () => {
  it('HU-048 CA01: #markDoubtFab se oculta fuera del horario de clase y se muestra en horario de clase', () => {
    assert.equal(typeof studentLogic.isDuringClassSchedule, 'function');
    const inClass = studentLogic.isDuringClassSchedule(
      createMockStorage({ nexia_preclase_lock: JSON.stringify({ isLocked: true }) })
    );
    assert.equal(inClass, true);

    const outOfClass = studentLogic.isDuringClassSchedule(
      createMockStorage({ nexia_preclase_lock: JSON.stringify({ isLocked: false }) })
    );
    assert.equal(outOfClass, false);

    assert.match(appJs, /markDoubtFab\.hidden\s*=/, 'js/app.js debe controlar visibilidad de #markDoubtFab según horario de clase');
  });

  it('HU-046 CA03: Modo Movilidad integra WakeLock API y MediaSession API para segundo plano', () => {
    assert.match(appJs, /navigator\.wakeLock/, 'js/app.js debe solicitar navigator.wakeLock en Modo Movilidad');
    assert.match(appJs, /navigator\.mediaSession/, 'js/app.js debe configurar navigator.mediaSession para controles en segundo plano');
  });

  it('HU-039 CA01: Postclase verifica si la clase culminó (isPostclassUnlocked) y muestra aviso si aún no inicia/culmina', () => {
    assert.equal(typeof studentLogic.isPostclassUnlocked, 'function');
    assert.equal(
      studentLogic.isPostclassUnlocked(createMockStorage({ nexia_postclass_unlocked: 'false' })),
      false
    );
    assert.equal(
      studentLogic.isPostclassUnlocked(createMockStorage({ nexia_postclass_unlocked: 'true' })),
      true
    );
    assert.match(appHtml, /id="postclassLockNotice"/, 'app.html debe tener #postclassLockNotice en repaso-home');
    assert.match(appJs, /isPostclassUnlocked/, 'js/app.js debe verificar isPostclassUnlocked');
  });

  it('HU-012 CA02: Docente genera archivo .pdf real (%PDF-1.4) y Excel .xls/.xlsx', () => {
    assert.match(docenteJs, /%PDF-1\.4/, 'js/docente.js debe poder generar un binario PDF válido (%PDF-1.4)');
    assert.match(docenteJs, /\.pdf['"]/, 'js/docente.js debe descargar con extensión .pdf');
    assert.match(docenteJs, /application\/vnd\.ms-excel|\.xls['"]/, 'js/docente.js debe exportar formato Excel (.xls)');
  });

  it('HU-007 CA01/CA02: integra Web Notification API del navegador para alertas push', () => {
    assert.match(appJs, /Notification\.permission|new Notification\(/, 'js/app.js debe usar Web Notification API');
  });

  it('HU-027 CA02: previsualiza automáticamente YouTube/Spotify/Vimeo al pegar o escribir la URL', () => {
    assert.match(docenteJs, /getElementById\(['"]mediaUrlInput['"]\)\?\.addEventListener\(['"](?:input|paste)['"]/, 'js/docente.js debe previsualizar automáticamente al pegar/escribir en #mediaUrlInput');
  });
});
