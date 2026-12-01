'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const studentLogic = require(path.join(rootDir, 'js/student-logic.js'));
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');
const docenteHtml = fs.readFileSync(path.join(rootDir, 'docente.html'), 'utf8');
const docenteJs = fs.readFileSync(path.join(rootDir, 'js/docente.js'), 'utf8');

function createMockStorage(initial = {}) {
  const store = { ...initial };
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); },
    removeItem(k) { delete store[k]; }
  };
}

describe('Batch 1 — Puente Cross-Panel Docente ↔ Estudiante', () => {
  it('HU-013 CA02: lee nexia_eval_submit_disabled / nexia_preclase_lock y bloquea #quizCheckBtn en estudiante', () => {
    assert.equal(typeof studentLogic.getPreclaseLockState, 'function');
    const lockedStorage = createMockStorage({
      nexia_eval_submit_disabled: 'true',
      nexia_preclase_lock: JSON.stringify({ isLocked: true, extraMinutes: 0 })
    });
    const locked = studentLogic.getPreclaseLockState(lockedStorage);
    assert.equal(locked.isLocked, true);
    assert.match(locked.message, /concluido|bloqueado/i);

    const unlockedStorage = createMockStorage({ nexia_eval_submit_disabled: 'false' });
    assert.equal(studentLogic.getPreclaseLockState(unlockedStorage).isLocked, false);

    assert.match(appHtml, /id="quizLockBanner"/, 'app.html debe tener #quizLockBanner en autoevaluacion');
    assert.match(appJs, /getPreclaseLockState/, 'js/app.js debe consultar getPreclaseLockState');
  });

  it('HU-022 CA02: destaca tarjetas críticas en el panel estudiante cuando el puntaje está bajo el umbral docente', () => {
    assert.equal(typeof studentLogic.getCriticalCardReviewState, 'function');
    const storage = createMockStorage({
      nexia_cognitive_thresholds: JSON.stringify({ comprension: 70, aplicacion: 65, analisis: 60, recuerdo: 60 })
    });

    const critical = studentLogic.getCriticalCardReviewState('herencia', { comprension: 45 }, storage);
    assert.equal(critical.isCritical, true);
    assert.equal(critical.minThreshold, 70);

    const ok = studentLogic.getCriticalCardReviewState('herencia', { comprension: 85 }, storage);
    assert.equal(ok.isCritical, false);

    assert.match(appHtml, /id="lessonCriticalBadge"/, 'app.html debe incluir #lessonCriticalBadge en la lectura');
    assert.match(appJs, /getCriticalCardReviewState/, 'js/app.js debe consultar getCriticalCardReviewState');
  });

  it('HU-044 CA03: aplica inmediatamente nexia_tutor_style (Socrático, Directo, Minerva) al Tutor IA del estudiante', () => {
    const step = studentLogic.getCourseConceptStep('poo', 1, 0);

    const socratic = studentLogic.generateContextualTutorReply('poo', step.concept, '¿Qué es la herencia?', 'socratico');
    assert.equal(socratic.status, 'answered');
    assert.match(socratic.reply, /\?/, 'El estilo socrático debe responder con preguntas orientadoras');
    assert.match(socratic.reply, /Socrático|pista|piensas|qué pasaría/i);

    const minerva = studentLogic.generateContextualTutorReply('poo', step.concept, '¿Qué es la herencia?', 'minerva');
    assert.equal(minerva.status, 'answered');
    assert.match(minerva.reply, /Minerva|caso|escenario|aplicar/i);

    assert.match(appJs, /nexia_tutor_style/, 'js/app.js debe leer nexia_tutor_style para el Tutor IA');
  });

  it('HU-011 CA03: persiste la dificultad percibida y la promedia en el reporte de analítica docente', () => {
    assert.equal(typeof studentLogic.recordModuleDifficulty, 'function');
    assert.equal(typeof studentLogic.getModuleDifficultySummary, 'function');
    const storage = createMockStorage();

    studentLogic.recordModuleDifficulty('poo', 'Difícil', 'Muy denso', storage);
    studentLogic.recordModuleDifficulty('poo', 'Regular', '', storage);
    const summary = studentLogic.getModuleDifficultySummary('poo', storage);

    assert.equal(summary.count, 2);
    assert.equal(summary.averageLabel, 'Regular–Difícil');
    assert.match(docenteHtml, /id="docDifficultySummary"/, 'docente.html debe mostrar #docDifficultySummary');
    assert.match(docenteJs, /nexia_module_difficulty/, 'js/docente.js debe leer nexia_module_difficulty');
  });

  it('HU-049 (Docente y Estudiante): sincroniza códigos publicados, lista espacios unidos y muestra áreas cognitivas al finalizar', () => {
    const storage = createMockStorage({
      nexia_shared_spaces: JSON.stringify([
        { code: 'NX-9901', title: 'Patrones de Diseño', course: 'POO', questions: 4 }
      ])
    });

    const found = studentLogic.lookupSpaceByCode('nx-9901', storage);
    assert.ok(found, 'lookupSpaceByCode debe encontrar espacios publicados por el docente en localStorage');
    assert.equal(found.title, 'Patrones de Diseño');

    assert.equal(typeof studentLogic.recordJoinedSpace, 'function');
    assert.equal(typeof studentLogic.getJoinedSpaces, 'function');
    studentLogic.recordJoinedSpace(found, storage);
    assert.equal(studentLogic.getJoinedSpaces(storage).length, 1);

    assert.equal(typeof studentLogic.evaluateSpaceResults, 'function');
    const evalResult = studentLogic.evaluateSpaceResults('NX4821', [0, 1, 2]);
    assert.ok(Array.isArray(evalResult.weakAreas), 'evaluateSpaceResults debe devolver weakAreas cognitivas');
    assert.ok(evalResult.weakAreas.length > 0);

    assert.match(appHtml, /id="spaceCompletedReinforceList"/, 'app.html debe mostrar áreas cognitivas a reforzar en espacios-completado');
    assert.match(docenteHtml, /id="docJoinedQuizPanel"/, 'docente.html debe incluir flujo para responder preguntas del espacio unido');
    assert.match(docenteJs, /nexia_joined_spaces/, 'js/docente.js debe persistir y listar espacios unidos en Mis espacios');
  });
});
