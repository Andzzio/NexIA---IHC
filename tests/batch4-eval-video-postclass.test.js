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

describe('Batch 4 — Evaluación, Racha, Micro-videos, Práctica y Postclase', () => {
  it('HU-002: cuestionario multi-pregunta por curso y cálculo real de puntaje y habilidades', () => {
    assert.equal(typeof studentLogic.getCourseQuizQuestions, 'function');
    assert.equal(typeof studentLogic.evaluateQuizResults, 'function');

    const qs = studentLogic.getCourseQuizQuestions('poo');
    assert.ok(qs.length >= 3, 'Cada curso debe tener múltiples preguntas en autoevaluacion');

    const res = studentLogic.evaluateQuizResults('poo', [true, false, true]);
    assert.equal(res.correct, 2);
    assert.equal(res.total, 3);
    assert.equal(res.percent, 67);
    assert.ok(res.achievedSkills.length >= 1);
    assert.ok(res.reinforceSkills.length >= 1);
    assert.match(appJs, /evaluateQuizResults/, 'js/app.js debe calcular resultados reales en resultados');
  });

  it('HU-018: racha semanal dinámica incrementa al completar a tiempo y reinicia a 0 por inactividad', () => {
    assert.equal(typeof studentLogic.updateWeeklyStreak, 'function');
    const storage = createMockStorage({ nexia_weekly_streak: JSON.stringify({ weeks: 3 }) });

    const inc = studentLogic.updateWeeklyStreak('complete_preclass', storage);
    assert.equal(inc.weeks, 4);
    assert.equal(inc.celebrate, true);

    const reset = studentLogic.updateWeeklyStreak('miss_deadline', storage);
    assert.equal(reset.weeks, 0);
    assert.match(appHtml, /id="streakWeeksCount"/, 'app.html debe tener #streakWeeksCount dinámico');
    assert.match(appJs, /updateWeeklyStreak/, 'js/app.js debe actualizar la racha al completar evaluación');
  });

  it('HU-019: botón "Generar ejercicio de práctica" separado de autoevaluación con validación guiada', () => {
    assert.match(appHtml, /id="generatePracticeBtn"[^>]*data-nav-target="practiquemos"/, 'El botón de práctica en lectura debe ir a practiquemos, no a autoevaluacion');
    assert.match(appHtml, /id="practiceCheckBtn"/, 'practiquemos debe tener #practiceCheckBtn');
    assert.match(appHtml, /id="practiceFeedback"/, 'practiquemos debe tener #practiceFeedback');
    assert.match(appJs, /practiceCheckBtn/, 'js/app.js debe validar respuestas en practiquemos sin afectar autoevaluacion');
  });

  it('HU-025: micro-video con pausa interactiva (pop-up), bloqueo de adelanto y registro condicional', () => {
    assert.equal(typeof studentLogic.checkVideoCheckpoint, 'function');
    const blocked = studentLogic.checkVideoCheckpoint(25, new Set());
    assert.equal(blocked.shouldPause, true);
    assert.equal(blocked.seekBlocked, true);

    const allowed = studentLogic.checkVideoCheckpoint(100, new Set(['cp1']));
    assert.equal(allowed.isVideoCompleted, true);

    assert.match(appHtml, /id="videoCheckpointModal"/, 'app.html debe tener pop-up interactivo #videoCheckpointModal');
    assert.match(appHtml, /id="videoCompletedBadge"/, 'app.html debe mostrar #videoCompletedBadge solo tras responder');
    assert.match(appJs, /checkVideoCheckpoint/, 'js/app.js debe usar checkVideoCheckpoint');
  });

  it('HU-039 y HU-040: simulación con 3 opciones de decisión ramificadas, consecuencias y reintento con pista', () => {
    assert.equal(typeof studentLogic.evaluateSimulationDecision, 'function');

    const optimal = studentLogic.evaluateSimulationDecision('a');
    assert.equal(optimal.isOptimal, true);
    assert.ok(optimal.consequence.length > 10);

    const sub = studentLogic.evaluateSimulationDecision('b');
    assert.equal(sub.isOptimal, false);
    assert.ok(sub.hint.length > 5);

    assert.match(appHtml, /id="simDecisionOptions"/, 'repaso-simulacion debe incluir opciones ramificadas #simDecisionOptions');
    assert.match(appHtml, /id="simDecisionOutcome"/, 'repaso-simulacion debe incluir #simDecisionOutcome');
    assert.match(appHtml, /id="simRetryHintBtn"/, 'repaso-simulacion debe incluir #simRetryHintBtn');
  });

  it('HU-041: radar dinámico con umbral mínimo docente y actualización por actividad', () => {
    assert.equal(typeof studentLogic.computeCompetencyRadar, 'function');
    const storage = createMockStorage({
      nexia_cognitive_thresholds: JSON.stringify({ comprension: 70, aplicacion: 65, analisis: 60, recuerdo: 60 })
    });
    const radar = studentLogic.computeCompetencyRadar(storage);
    assert.ok(radar.studentPoints.length > 10);
    assert.ok(radar.thresholdPoints.length > 10);
    assert.match(appHtml, /id="radarThresholdPolygon"/, 'El radar SVG debe dibujar el umbral mínimo docente (#radarThresholdPolygon)');
    assert.match(appHtml, /id="radarStudentPolygon"/, 'El radar SVG debe tener #radarStudentPolygon dinámico');
  });

  it('HU-043: programación automática de repasos espaciados en intervalos de 3, 7 y 14 días', () => {
    assert.equal(typeof studentLogic.scheduleSpacedRepetitionSessions, 'function');
    const storage = createMockStorage();
    const sessions = studentLogic.scheduleSpacedRepetitionSessions('Polimorfismo', 5, storage);
    assert.equal(sessions.length, 3);
    assert.deepEqual(sessions.map((s) => s.offsetDays), [3, 7, 14]);
    assert.deepEqual(sessions.map((s) => s.day), [8, 12, 19]);
    assert.match(appJs, /scheduleSpacedRepetitionSessions/, 'js/app.js debe programar repasos espaciados de 3, 7 y 14 días');
  });
});
