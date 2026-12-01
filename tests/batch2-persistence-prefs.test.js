'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const studentLogic = require(path.join(rootDir, 'js/student-logic.js'));
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');

describe('Batch 2 — Persistencia, Preferencias, Rutina y Modo Oscuro', () => {
  it('HU-016: botón de modo oscuro accesible en lectura (#lessonDarkModeToggleBtn) y persistencia en localStorage', () => {
    assert.match(appHtml, /id="lessonDarkModeToggleBtn"/, 'app.html debe tener #lessonDarkModeToggleBtn en la interfaz de lectura');
    assert.match(appJs, /nexia_dark_mode/, 'js/app.js debe persistir y restaurar nexia_dark_mode en localStorage');
    assert.match(appJs, /lessonDarkModeToggleBtn/, 'js/app.js debe conectar #lessonDarkModeToggleBtn');
  });

  it('HU-035: onboarding de primer acceso (#onboardingModal), persistencia nexia_study_pref y formato automático en lección', () => {
    assert.match(appHtml, /id="onboardingModal"/, 'app.html debe tener #onboardingModal para primer acceso');
    assert.match(appHtml, /data-onboard-pref="lectura"/);
    assert.match(appHtml, /data-onboard-pref="audio"/);
    assert.match(appHtml, /data-onboard-pref="video"/);
    assert.match(appJs, /nexia_study_pref/, 'js/app.js debe persistir nexia_study_pref');
    assert.match(appJs, /applyPreferredLessonFormat/, 'js/app.js debe aplicar el formato preferido en lección');
  });

  it('HU-015: calendario semanal Lun-Dom en Perfil, silencio fuera de horario y aviso 5 min antes', () => {
    assert.match(appHtml, /id="weeklyRoutineGrid"/, 'app.html debe tener calendario semanal #weeklyRoutineGrid en Perfil');
    assert.match(appHtml, /data-routine-day="mar"/, 'Debe incluir días de la semana (Lun-Dom)');
    assert.equal(typeof studentLogic.evaluateRoutineNotificationPolicy, 'function');

    const routine = { days: ['mar', 'jue'], startTime: '16:00', endTime: '18:00', silenceOutside: true };
    // Martes 15:55 -> 5 minutos antes del bloque (debe avisar si no completó al 100%)
    const fiveMinBefore = new Date(2026, 10, 24, 15, 55); // martes
    const resBefore = studentLogic.evaluateRoutineNotificationPolicy(routine, fiveMinBefore, 60);
    assert.equal(resBefore.shouldSendFiveMinReminder, true);
    assert.equal(resBefore.isSilenced, true);

    // Martes 16:30 -> dentro del bloque (no silenciado)
    const inside = new Date(2026, 10, 24, 16, 30);
    assert.equal(studentLogic.evaluateRoutineNotificationPolicy(routine, inside, 60).isSilenced, false);

    // Martes 15:55 pero ya completó 100% -> omite alerta
    assert.equal(studentLogic.evaluateRoutineNotificationPolicy(routine, fiveMinBefore, 100).shouldSendFiveMinReminder, false);
  });

  it('HU-007: notificaciones dinámicas según progreso real, alertas 24h/2h y redirección a tarjeta exacta', () => {
    assert.equal(typeof studentLogic.buildProcrastinationNotifications, 'function');

    const alerts2h = studentLogic.buildProcrastinationNotifications(40, 2, { courseId: 'poo', conceptIndex: 2, title: 'Polimorfismo' });
    assert.ok(alerts2h.length >= 1);
    assert.match(alerts2h[0].text, /2 h|2 horas/i);
    assert.equal(alerts2h[0].courseId, 'poo');
    assert.equal(alerts2h[0].conceptIndex, 2);

    const alerts24h = studentLogic.buildProcrastinationNotifications(0, 24, { courseId: 'fisica', conceptIndex: 1, title: 'Ley de Lorentz' });
    assert.ok(alerts24h.length >= 1);
    assert.match(alerts24h[0].text, /24 h|24 horas/i);

    const completed = studentLogic.buildProcrastinationNotifications(100, 2, { courseId: 'poo', conceptIndex: 4 });
    assert.equal(completed.length, 0, 'Si progreso es 100%, no debe enviar alertas de procrastinación');

    assert.match(appJs, /buildProcrastinationNotifications/, 'js/app.js debe usar buildProcrastinationNotifications');
    assert.match(appJs, /nexia_last_reading_card/, 'js/app.js debe guardar la última tarjeta exacta leída');
  });
});
