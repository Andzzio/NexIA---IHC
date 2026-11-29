'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const logic = require('../js/student-logic.js');
const rootDir = path.resolve(__dirname, '..');
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');

describe('Pilar 2 — Pila de historial de navegación (createViewHistory)', () => {
  it('registra vistas y permite regresar exactamente a la vista anterior', () => {
    const hist = logic.createViewHistory('inicio-dashboard');
    assert.equal(hist.current(), 'inicio-dashboard');
    assert.equal(hist.canGoBack(), false);

    hist.push('mis-temas');
    hist.push('explorar-tema');
    assert.equal(hist.current(), 'explorar-tema');
    assert.equal(hist.canGoBack(), true);

    assert.equal(hist.back(), 'mis-temas');
    assert.equal(hist.current(), 'mis-temas');
    assert.equal(hist.back(), 'inicio-dashboard');
    assert.equal(hist.canGoBack(), false);
    assert.equal(hist.back(), null);
  });

  it('no duplica entradas consecutivas iguales en la pila', () => {
    const hist = logic.createViewHistory('inicio-dashboard');
    hist.push('inicio-dashboard');
    assert.equal(hist.canGoBack(), false);

    hist.push('leccion');
    hist.push('leccion');
    assert.equal(hist.back(), 'inicio-dashboard');
    assert.equal(hist.canGoBack(), false);
  });
});

describe('Pilar 2 — Ejercicio multi-pregunta en Espacios compartidos', () => {
  it('recorre 3 preguntas reales por espacio y solo marca finished al pasar la última', () => {
    const poo = logic.lookupSpaceByCode('NX4821');
    const q1 = logic.getSpaceExerciseStep(poo, 0, 0);
    assert.equal(q1.index, 0);
    assert.equal(q1.total, 3);
    assert.equal(q1.canPrev, false);
    assert.equal(q1.isLast, false);
    assert.equal(q1.finished, false);

    const q2 = logic.getSpaceExerciseStep(poo, 0, 1);
    assert.equal(q2.index, 1);
    assert.equal(q2.canPrev, true);
    assert.equal(q2.isLast, false);
    assert.notEqual(q1.question.question, q2.question.question);

    const q3 = logic.getSpaceExerciseStep(poo, 1, 1);
    assert.equal(q3.index, 2);
    assert.equal(q3.isLast, true);
    assert.equal(q3.finished, false);

    const done = logic.getSpaceExerciseStep(poo, 2, 1);
    assert.equal(done.finished, true);
  });

  it('funciona también para Circuitos eléctricos (NX7392)', () => {
    const fis = logic.lookupSpaceByCode('NX7392');
    const q1 = logic.getSpaceExerciseStep(fis, 0, 0);
    const q2 = logic.getSpaceExerciseStep(fis, 0, 1);
    assert.equal(q1.total, 3);
    assert.notEqual(q1.question.question, q2.question.question);
  });
});

describe('Pilar 2 — Contrato UI de navegación y etiquetas en app.html / js/app.js', () => {
  it('incluye botón Volver en topbar, breadcrumb clicable y popstate en js/app.js', () => {
    assert.match(appHtml, /id="appBackBtn"/);
    assert.match(appHtml, /id="breadcrumbRootBtn"/);
    assert.match(appHtml, /id="uploadCancelBtn"/);
    assert.match(appJs, /popstate/);
    assert.match(appJs, /pushState/);
    assert.match(appJs, /appBackBtn/);
    assert.match(appJs, /uploadCancelBtn/);
  });

  it('reemplaza la navegación rota de espacios-ejercicio por controles reales de pregunta', () => {
    assert.match(appHtml, /id="spaceExercisePrevBtn"/);
    assert.match(appHtml, /id="spaceExerciseNextBtn"/);
    assert.match(appHtml, /id="spaceExerciseCounter"/);
    assert.match(appHtml, /id="spaceExercisePercent"/);
    assert.match(appHtml, /id="spaceExerciseProgressFill"/);
    assert.doesNotMatch(appHtml, /data-nav-target="espacios-unirse">← Anterior/);
  });

  it('corrige etiquetas engañosas en Mis espacios, Autoevaluación y Practiquemos', () => {
    assert.match(appHtml, /id="spacesCreateShortcutBtn"[^>]*>\+ Crear espacio</);
    assert.match(appHtml, /id="quizNextBtn"[^>]*>Ver resultados →</);
    assert.match(appHtml, /id="practiceNextBtn"[^>]*>Continuar a flashcards →</);
  });
});
