'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const logic = require('../js/student-logic.js');

describe('Bloque 1 — Lección: navegación de conceptos', () => {
  it('expone 5 conceptos de POO con estructura completa', () => {
    assert.equal(logic.LESSON_CONCEPTS.length, 5);
    for (const concept of logic.LESSON_CONCEPTS) {
      assert.ok(concept.id, 'id requerido');
      assert.ok(concept.title, 'title requerido');
      assert.ok(concept.lead, 'lead requerido');
      assert.ok(concept.text, 'text requerido');
      assert.ok(concept.readingTime, 'readingTime requerido');
      assert.ok(Array.isArray(concept.codeLines) && concept.codeLines.length > 0);
      assert.ok(concept.diagramParent);
      assert.ok(Array.isArray(concept.diagramChildren) && concept.diagramChildren.length >= 2);
    }
  });

  it('navega hacia atrás y adelante respetando límites [0, 4]', () => {
    const start = logic.getConceptStep(1, 0);
    assert.equal(start.index, 1);
    assert.equal(start.label, 'Concepto 2 de 5');
    assert.equal(start.canPrev, true);
    assert.equal(start.canNext, true);

    const first = logic.getConceptStep(0, -1);
    assert.equal(first.index, 0);
    assert.equal(first.label, 'Concepto 1 de 5');
    assert.equal(first.canPrev, false);
    assert.equal(first.canNext, true);

    const last = logic.getConceptStep(4, +1);
    assert.equal(last.index, 4);
    assert.equal(last.label, 'Concepto 5 de 5');
    assert.equal(last.canPrev, true);
    assert.equal(last.canNext, false);
  });
});

describe('Bloque 1 — Lección: favoritos y subrayado por concepto', () => {
  it('alterna favorito agregando y quitando el concepto del conjunto', () => {
    const bookmarks = new Set();
    const firstToggle = logic.toggleConceptState(bookmarks, 'herencia');
    assert.equal(firstToggle, true);
    assert.equal(bookmarks.has('herencia'), true);

    const secondToggle = logic.toggleConceptState(bookmarks, 'herencia');
    assert.equal(secondToggle, false);
    assert.equal(bookmarks.has('herencia'), false);
  });

  it('mantiene estados independientes por concepto para subrayado', () => {
    const highlights = new Set();
    logic.toggleConceptState(highlights, 'herencia');
    assert.equal(highlights.has('herencia'), true);
    assert.equal(highlights.has('polimorfismo'), false);
  });
});

describe('Bloque 1 — Calendario de repaso', () => {
  it('permite navegar entre Octubre, Noviembre y Diciembre 2026 con límites', () => {
    const nov = logic.navigateCalendarMonth(1, 0);
    assert.equal(nov.title, 'Noviembre 2026');
    assert.equal(nov.canPrev, true);
    assert.equal(nov.canNext, true);

    const oct = logic.navigateCalendarMonth(1, -1);
    assert.equal(oct.title, 'Octubre 2026');
    assert.equal(oct.canPrev, false);

    const octClamped = logic.navigateCalendarMonth(0, -1);
    assert.equal(octClamped.index, 0);

    const dec = logic.navigateCalendarMonth(1, +1);
    assert.equal(dec.title, 'Diciembre 2026');
    assert.equal(dec.canNext, false);

    const decClamped = logic.navigateCalendarMonth(2, +1);
    assert.equal(decClamped.index, 2);
  });

  it('devuelve el detalle de una sesión programada al seleccionar un día', () => {
    const session = logic.getScheduledSession(1, 24);
    assert.ok(session);
    assert.equal(session.topic, 'Herencia');
    assert.equal(session.day, 24);
    assert.equal(session.monthShort, 'NOV');

    const empty = logic.getScheduledSession(1, 15);
    assert.equal(empty, null);
  });
});

describe('Bloque 1 — Análisis del espacio: exportar reporte CSV', () => {
  it('genera un CSV válido con encabezado, resumen y desempeño por tema', () => {
    const csv = logic.buildSpaceReportCsv({
      title: 'Herencia y polimorfismo',
      code: 'NX4821',
      participants: 24,
      accuracy: '68%',
      topics: [
        { name: 'Herencia', score: '80%' },
        { name: 'Polimorfismo', score: '40%' }
      ]
    });

    assert.match(csv, /Espacio,Herencia y polimorfismo/);
    assert.match(csv, /Código,NX4821/);
    assert.match(csv, /Participantes,24/);
    assert.match(csv, /Acierto general,68%/);
    assert.match(csv, /Tema,Porcentaje de acierto/);
    assert.match(csv, /Herencia,80%/);
    assert.match(csv, /Polimorfismo,40%/);
  });
});

describe('Bloque 2 — Perfil: edición y seguridad', () => {
  it('valida actualización de nombre y horario de estudio', () => {
    const invalid = logic.validateProfileUpdate('   ', '19:00 – 21:00');
    assert.equal(invalid.ok, false);
    assert.ok(invalid.error);

    const valid = logic.validateProfileUpdate('  Andrea López  ', '20:00 – 22:00');
    assert.equal(valid.ok, true);
    assert.equal(valid.name, 'Andrea López');
    assert.equal(valid.schedule, '20:00 – 22:00');
  });

  it('valida cambio de contraseña (longitud mínima y coincidencia)', () => {
    assert.equal(logic.validatePasswordChange('', '123456', '123456').ok, false);
    assert.equal(logic.validatePasswordChange('actual1', '123', '123').ok, false);
    assert.equal(logic.validatePasswordChange('actual1', 'nueva123', 'otra1234').ok, false);
    assert.equal(logic.validatePasswordChange('actual1', 'nueva123', 'nueva123').ok, true);
  });
});

describe('Bloque 2 — Mi progreso: filtro de periodo', () => {
  it('cicla y retorna métricas distintas para semana, mes y ciclo', () => {
    const semana = logic.getProgressByPeriod('semana');
    const mes = logic.getProgressByPeriod('mes');
    const ciclo = logic.getProgressByPeriod('ciclo');

    assert.equal(semana.label, 'Esta semana');
    assert.equal(mes.label, 'Este mes');
    assert.equal(ciclo.label, 'Todo el ciclo');
    assert.notEqual(semana.completedTopics, ciclo.completedTopics);

    assert.equal(logic.getNextPeriodKey('mes'), 'ciclo');
    assert.equal(logic.getNextPeriodKey('ciclo'), 'semana');
    assert.equal(logic.getNextPeriodKey('semana'), 'mes');
  });
});

describe('Bloque 2 — Espacios compartidos: búsqueda por código y validación de archivo', () => {
  it('busca espacios por código ignorando mayúsculas y espacios', () => {
    const poo = logic.lookupSpaceByCode('  nx4821 ');
    assert.ok(poo);
    assert.equal(poo.code, 'NX4821');
    assert.equal(poo.title, 'Herencia y polimorfismo');

    const fis = logic.lookupSpaceByCode('NX7392');
    assert.ok(fis);
    assert.equal(fis.title, 'Circuitos eléctricos');

    assert.equal(logic.lookupSpaceByCode('NX9999'), null);
  });

  it('valida extensión permitida (PDF/DOC/DOCX) y tamaño máximo de 20 MB', () => {
    const MAX = 20 * 1024 * 1024;
    assert.equal(logic.validateUploadedFile({ name: 'guia.pdf', size: 1024 }, MAX).ok, true);
    assert.equal(logic.validateUploadedFile({ name: 'apuntes.docx', size: 5000 }, MAX).ok, true);
    assert.equal(logic.validateUploadedFile({ name: 'foto.png', size: 1024 }, MAX).ok, false);
    assert.equal(logic.validateUploadedFile({ name: 'pesado.pdf', size: MAX + 1 }, MAX).ok, false);
  });
});

describe('Bloque 3 — Reproductor multimedia y dictado del Tutor IA', () => {
  it('cicla velocidades de reproducción 1× -> 1.25× -> 1.5× -> 2× -> 1×', () => {
    assert.equal(logic.cyclePlaybackSpeed(1), 1.25);
    assert.equal(logic.cyclePlaybackSpeed(1.25), 1.5);
    assert.equal(logic.cyclePlaybackSpeed(1.5), 2);
    assert.equal(logic.cyclePlaybackSpeed(2), 1);
  });

  it('adelanta y retrocede segundos respetando [0, duration]', () => {
    assert.equal(logic.seekMediaTime(84, 10, 228), 94);
    assert.equal(logic.seekMediaTime(5, -10, 228), 0);
    assert.equal(logic.seekMediaTime(225, 10, 228), 228);
  });

  it('formatea segundos en formato mm:ss', () => {
    assert.equal(logic.formatMediaTime(0), '00:00');
    assert.equal(logic.formatMediaTime(84), '01:24');
    assert.equal(logic.formatMediaTime(228), '03:48');
  });

  it('genera una pregunta contextual para dictado por voz según el concepto activo', () => {
    const prompt0 = logic.getVoicePromptSample(0);
    const prompt1 = logic.getVoicePromptSample(1);
    assert.ok(typeof prompt0 === 'string' && prompt0.length > 10);
    assert.ok(typeof prompt1 === 'string' && prompt1.length > 10);
    assert.notEqual(prompt0, prompt1);
  });
});
