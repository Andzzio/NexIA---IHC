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

describe('Batch 8 — Precisión final de los 10 CAs observados', () => {
  it('HU-002 CA01/CA03: autoevaluación multi-pregunta en UI y resultados reales sin arreglo fijo', () => {
    assert.match(appJs, /renderQuizQuestion/, 'js/app.js debe renderizar dinámicamente múltiples preguntas con renderQuizQuestion');
    assert.match(appJs, /quizAnswersHistory/, 'js/app.js debe acumular respuestas reales en quizAnswersHistory');
    assert.doesNotMatch(appJs, /evaluateQuizResults\(courseId,\s*\[isCorrect,\s*true,\s*isCorrect\]\)/, 'No debe usar arreglo fijo [isCorrect, true, isCorrect]');
    assert.match(appJs, /resultsStrengthsList\.innerHTML/, 'js/app.js debe actualizar #resultsStrengthsList con logros reales');
    assert.match(appJs, /resultsReinforceList\.innerHTML/, 'js/app.js debe actualizar #resultsReinforceList con refuerzos reales');
  });

  it('HU-007 CA02: calcula horas reales hasta la hora límite en lugar de pasar 2 fijo', () => {
    assert.equal(typeof studentLogic.computeHoursToDeadline, 'function');
    const storage = createMockStorage({
      nexia_preclase_lock: JSON.stringify({ deadlineIso: new Date(Date.now() + 2 * 3600 * 1000).toISOString() })
    });
    const hrs = studentLogic.computeHoursToDeadline(storage, new Date());
    assert.ok(hrs >= 1.9 && hrs <= 2.1, `Horas calculadas deben rondar 2h, obtenido: ${hrs}`);
    assert.match(appJs, /computeHoursToDeadline/, 'js/app.js debe usar computeHoursToDeadline en renderDynamicNotifications');
  });

  it('HU-017 CA01: barra de búsqueda visible dentro de la cabecera de lectura (leccion)', () => {
    assert.match(appHtml, /id="lessonConceptSearch"/, 'app.html debe incluir #lessonConceptSearch en la cabecera de leccion');
    assert.match(appHtml, /id="lessonSearchResults"/, 'app.html debe incluir #lessonSearchResults en leccion');
    assert.match(appJs, /lessonConceptSearch/, 'js/app.js debe conectar #lessonConceptSearch');
  });

  it('HU-018 CA02/CA03: hidrata racha al cargar, valida plazo antes de incrementar y llama miss_deadline', () => {
    assert.match(appJs, /updateWeeklyStreak\(['"]get['"]/, 'js/app.js debe hidratar la racha al cargar');
    assert.match(appJs, /updateWeeklyStreak\(['"]miss_deadline['"]/, 'js/app.js debe invocar miss_deadline cuando se incumple el plazo');
  });

  it('HU-025 CA01: reproductor de video HTML5 nativo (<video>) en el panel de video', () => {
    assert.match(appHtml, /<video[^>]*id="lessonVideoElement"/, 'app.html debe incluir un elemento <video id="lessonVideoElement"> nativo');
  });

  it('HU-027 CA03: estudiante registra clics en recurso multimedia externo y docente lo muestra en #docMediaAnalyticsSummary', () => {
    assert.match(docenteHtml, /id="docMediaAnalyticsSummary"/, 'docente.html debe tener #docMediaAnalyticsSummary');
    assert.match(appHtml, /id="studentExternalMediaCard"/, 'app.html debe renderizar recurso multimedia externo del docente');
    assert.match(appJs, /nexia_media_resource/, 'js/app.js debe leer y trackear clics en nexia_media_resource');
  });

  it('HU-037 CA01: conmutador en cabecera de lectura con 3 íconos (Texto, Audio, Esquema)', () => {
    const lessonHeader = appHtml.slice(
      appHtml.indexOf('data-view="leccion"'),
      appHtml.indexOf('class="concept-nav"')
    );
    assert.match(lessonHeader, /Texto/, 'Conmutador debe mostrar Texto');
    assert.match(lessonHeader, /Audio/, 'Conmutador debe mostrar Audio');
    assert.match(lessonHeader, /Esquema/, 'Conmutador debe mostrar Esquema');
    assert.match(lessonHeader, /<svg[^>]*>/, 'Cada botón del conmutador debe incluir su ícono SVG');
  });

  it('HU-039 CA01/CA02/CA03: Postclase se desbloquea al finalizar clase, tiene desafío dedicado con calificación e insignia', () => {
    const lockedByClass = studentLogic.isPostclassUnlocked(
      createMockStorage({ nexia_preclase_lock: JSON.stringify({ isLocked: true, classEnded: false }) })
    );
    assert.equal(lockedByClass, false, 'Mientras la clase presencial está en curso sin finalizar, Postclase debe estar bloqueado');

    const unlockedAfterClass = studentLogic.isPostclassUnlocked(
      createMockStorage({ nexia_postclass_unlocked: 'true' })
    );
    assert.equal(unlockedAfterClass, true);

    assert.match(docenteHtml, /id="endClassSessionBtn"/, 'docente.html debe tener botón para finalizar clase presencial y habilitar Postclase');
    assert.match(docenteJs, /nexia_postclass_unlocked/, 'js/docente.js debe escribir nexia_postclass_unlocked');
    assert.match(appHtml, /id="postclassChallengeCard"/, 'app.html debe incluir desafío postclase dedicado #postclassChallengeCard');
    assert.match(appHtml, /id="consolidationBadge"/, 'app.html debe incluir #consolidationBadge');
  });

  it('HU-041 CA02: evaluaciones y postclase actualizan nexia_quiz_scores en localStorage para recalcular el radar', () => {
    assert.match(appJs, /nexia_quiz_scores/, 'js/app.js debe actualizar nexia_quiz_scores al completar autoevaluación/postclase');
  });

  it('HU-043 CA02: renderCalendarMonth fusiona sesiones espaciadas de nexia_spaced_sessions (+3, +7, +14 días)', () => {
    assert.match(appJs, /nexia_spaced_sessions/, 'renderCalendarMonth en js/app.js debe leer y mostrar nexia_spaced_sessions');
  });
});
