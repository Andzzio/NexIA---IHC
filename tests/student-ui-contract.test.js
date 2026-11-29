'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');

function assertIdWired(id) {
  assert.match(appHtml, new RegExp(`id="${id}"`), `app.html debe contener id="${id}"`);
  assert.match(appJs, new RegExp(`['"]${id}['"]`), `js/app.js debe referenciar "${id}"`);
}

describe('Contrato UI Estudiante — app.html y js/app.js', () => {
  it('carga js/student-logic.js antes de js/app.js', () => {
    const logicPos = appHtml.indexOf('src="js/student-logic.js"');
    const appPos = appHtml.indexOf('src="js/app.js"');
    assert.ok(logicPos > -1, 'app.html debe cargar js/student-logic.js');
    assert.ok(logicPos < appPos, 'js/student-logic.js debe cargarse antes de js/app.js');
  });

  it('conecta navegación de conceptos, favorito y subrayado en Lección', () => {
    for (const id of [
      'conceptPrevBtn',
      'conceptNextBtn',
      'conceptNavLabel',
      'lessonSubtitle',
      'lessonTitle',
      'lessonReadingTime',
      'lessonLead',
      'lessonText',
      'lessonCodeLang',
      'lessonCodePre',
      'lessonDiagramParent',
      'lessonDiagramChildren',
      'lessonCaption',
      'lessonFavoriteBtn',
      'lessonHighlightBtn'
    ]) {
      assertIdWired(id);
    }
  });

  it('conecta controles de audio, video y micrófono del Tutor IA', () => {
    for (const id of [
      'audioSpeedBtn',
      'audioPrevBtn',
      'audioPlayBtn',
      'audioNextBtn',
      'audioCurrentTime',
      'videoPlayBtn',
      'videoCurrentTime',
      'videoProgressFill',
      'chatMicBtn'
    ]) {
      assertIdWired(id);
    }
  });

  it('conecta navegación de meses y sesiones en Calendario de repaso', () => {
    for (const id of [
      'calendarMonthTitle',
      'calendarPrevBtn',
      'calendarNextBtn',
      'calendarGrid',
      'scheduledDayNum',
      'scheduledMonthShort',
      'scheduledWeekday',
      'scheduledTime',
      'scheduledTopicTitle',
      'scheduledTopicDesc',
      'scheduledDuration'
    ]) {
      assertIdWired(id);
    }
  });

  it('conecta selector de periodo en Mi progreso', () => {
    for (const id of [
      'progressPeriodBtn',
      'progressPeriodLabel',
      'progressPeriodNote',
      'progressCompletedVal',
      'progressAccuracyVal',
      'progressWeeksVal'
    ]) {
      assertIdWired(id);
    }
  });

  it('conecta edición de perfil, seguridad, preferencias y toast de feedback', () => {
    for (const id of [
      'editProfileBtn',
      'securitySettingsBtn',
      'profileModal',
      'profileNameInput',
      'profileScheduleInput',
      'saveProfileBtn',
      'securityModal',
      'savePasswordBtn',
      'studentToast',
      'profileNameDisplay',
      'profileScheduleDisplay',
      'silenceRemindersToggle',
      'studyRemindersToggle'
    ]) {
      assertIdWired(id);
    }
  });

  it('conecta espacios compartidos (dropzone, código y exportar reporte)', () => {
    for (const id of [
      'spaceDropzone',
      'spaceSelectedFileHint',
      'spaceCodeInput',
      'spaceFoundCard',
      'spaceCodeNotFound',
      'spaceFoundTitle',
      'spaceFoundCourse',
      'spaceFoundMeta',
      'spaceJoinContinueBtn',
      'exportSpaceReportBtn'
    ]) {
      assertIdWired(id);
    }
  });
});
