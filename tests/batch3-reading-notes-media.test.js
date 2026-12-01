'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const studentLogic = require(path.join(rootDir, 'js/student-logic.js'));
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');

function createMockStorage(initial = {}) {
  const store = { ...initial };
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); },
    removeItem(k) { delete store[k]; }
  };
}

describe('Batch 3 — Lectura, Búsqueda, Favoritos, Apuntes y Multimedia', () => {
  it('HU-001 CA03: guarda progreso de lectura por tarjeta en localStorage y marca 100% al finalizar', () => {
    assert.equal(typeof studentLogic.recordLessonCardProgress, 'function');
    const storage = createMockStorage();

    let prog = studentLogic.recordLessonCardProgress('poo', 0, 5, storage);
    assert.equal(prog.percent, 20);
    assert.equal(prog.isComplete, false);

    prog = studentLogic.recordLessonCardProgress('poo', 4, 5, storage);
    assert.equal(prog.percent, 100);
    assert.equal(prog.isComplete, true);

    assert.match(appHtml, /id="lessonCompletionChip"/, 'app.html debe mostrar indicador #lessonCompletionChip al completar lectura');
    assert.match(appJs, /recordLessonCardProgress/, 'js/app.js debe llamar recordLessonCardProgress');
  });

  it('HU-005 CA03: permite desmarcar tarjetas favoritas directamente desde Mis guardados', () => {
    assert.match(appHtml, /class="saved-bookmark-btn"/, 'app.html debe tener botones clickeables .saved-bookmark-btn en Mis guardados');
    assert.match(appJs, /saved-bookmark-btn/, 'js/app.js debe manejar el clic en .saved-bookmark-btn para eliminar del glosario');
  });

  it('HU-017 CA02: busca términos clave dentro de tarjetas/conceptos individuales de COURSES_CATALOG', () => {
    assert.equal(typeof studentLogic.searchCourseConcepts, 'function');
    const encResults = studentLogic.searchCourseConcepts('Encapsulamiento');
    assert.ok(encResults.length >= 1, 'Debe encontrar "Encapsulamiento" dentro de las tarjetas de POO');
    assert.equal(encResults[0].courseId, 'poo');

    const lorentzResults = studentLogic.searchCourseConcepts('Lorentz');
    assert.ok(lorentzResults.length >= 1, 'Debe encontrar "Lorentz" dentro de las tarjetas de Física II');
    assert.equal(lorentzResults[0].courseId, 'fisica');

    assert.equal(studentLogic.searchCourseConcepts('xyzinexistente123').length, 0);
    assert.match(appHtml, /id="conceptSearchResults"/, 'app.html debe tener #conceptSearchResults en Mis temas');
    assert.match(appJs, /searchCourseConcepts/, 'js/app.js debe usar searchCourseConcepts al filtrar');
  });

  it('HU-034: agrupación de subrayados en bloc "Mis Apuntes" con botones copiar y exportar TXT', () => {
    assert.match(appHtml, /id="myNotesBloc"/, 'app.html debe tener el bloc "Mis Apuntes" (#myNotesBloc)');
    assert.match(appHtml, /id="copyNotesBtn"/, 'app.html debe tener #copyNotesBtn');
    assert.match(appHtml, /id="exportNotesTxtBtn"/, 'app.html debe tener #exportNotesTxtBtn');
    assert.match(appHtml, /id="highlightSelectionBtn"/, 'app.html debe tener botón flotante #highlightSelectionBtn para selección de texto');
    assert.match(appJs, /nexia_my_notes/, 'js/app.js debe persistir citas subrayadas en nexia_my_notes');
  });

  it('HU-036: botón flotante de tutor en línea (#tutorFloatingBtn) y 3 sugerencias de prompts rápidos', () => {
    assert.match(appHtml, /id="tutorFloatingBtn"/, 'app.html debe tener botón flotante de asistente #tutorFloatingBtn');
    assert.match(appHtml, /id="tutorQuickPrompts"/, 'app.html debe tener #tutorQuickPrompts en el chat del tutor');
    const promptBtns = appHtml.match(/class="[^"]*tutor-prompt-btn[^"]*"/g) || [];
    assert.equal(promptBtns.length, 3, 'El chat del tutor debe ofrecer exactamente 3 sugerencias de preguntas rápidas');
  });

  it('HU-037 CA02 y CA03: incluye velocidad 0.75x y sincroniza Audio/Video con el concepto activo', () => {
    assert.equal(typeof studentLogic.getSupportedPlaybackSpeeds, 'function');
    const speeds = studentLogic.getSupportedPlaybackSpeeds();
    for (const s of [0.75, 1, 1.25, 1.5]) {
      assert.ok(speeds.includes(s), `Velocidades soportadas deben incluir ${s}x`);
    }
    assert.match(appHtml, /data-audio-speed="0\.75"/, 'El reproductor de audio debe ofrecer control para 0.75x');
    assert.match(appJs, /audioPanelTitle\.textContent\s*=\s*`\$\{concept\.title\}/, 'Audio debe sincronizarse con el título del concepto activo');
    assert.match(appJs, /videoPanelTitle\.textContent\s*=\s*`\$\{concept\.title\}/, 'Video debe sincronizarse con el título del concepto activo');
  });
});
