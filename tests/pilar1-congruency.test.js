'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const logic = require('../js/student-logic.js');
const rootDir = path.resolve(__dirname, '..');
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');

describe('Pilar 1 — Lección multi-curso (POO, Física II, Matemática)', () => {
  it('expone cursos separados para poo, fisica y mate con conceptos propios', () => {
    const poo = logic.getCourseConceptStep('poo', 0, 0);
    const fisica = logic.getCourseConceptStep('fisica', 0, 0);
    const mate = logic.getCourseConceptStep('mate', 0, 0);

    assert.equal(poo.courseTitle, 'Programación orientada a objetos');
    assert.equal(fisica.courseTitle, 'Física II');
    assert.equal(mate.courseTitle, 'Matemática computacional');

    assert.match(fisica.concept.title, /Campo magnético/i);
    assert.match(mate.concept.title, /Ecuaciones en diferencia/i);
    assert.notEqual(poo.concept.title, fisica.concept.title);
  });

  it('navega conceptos dentro de Física II respetando sus propios límites', () => {
    const first = logic.getCourseConceptStep('fisica', 0, -1);
    assert.equal(first.index, 0);
    assert.equal(first.canPrev, false);
    assert.equal(first.canNext, true);

    const next = logic.getCourseConceptStep('fisica', 0, 1);
    assert.equal(next.index, 1);
    assert.equal(next.canPrev, true);
  });
});

describe('Pilar 1 — Espacios compartidos dinámicos (NX4821, NX7392 y nuevos)', () => {
  it('devuelve métricas y ejercicio propios para NX7392 (Circuitos eléctricos)', () => {
    const space = logic.lookupSpaceByCode('NX7392');
    assert.ok(space);
    assert.equal(space.title, 'Circuitos eléctricos');
    assert.equal(space.participants, 12);
    assert.ok(space.exercise && /ohm|circuito|corriente|resistencia/i.test(space.exercise.question));
    assert.ok(Array.isArray(space.topicBars) && space.topicBars.length >= 3);
    assert.ok(space.recommendation && space.recommendation.title);
  });

  it('registra un nuevo espacio compartido y lo hace buscable por su código único', () => {
    const created = logic.registerSharedSpace({
      title: 'Estructuras de datos',
      course: 'Algoritmos',
      questions: 5
    });

    assert.ok(created.code && /^NX\d{4}$/.test(created.code));
    assert.notEqual(created.code, 'NX4821');
    assert.equal(created.title, 'Estructuras de datos');
    assert.equal(created.questions, 5);

    const found = logic.lookupSpaceByCode(created.code);
    assert.ok(found);
    assert.equal(found.title, 'Estructuras de datos');
  });
});

describe('Pilar 1 — Repaso diferenciado (Herencia, Polimorfismo, Matemática)', () => {
  it('devuelve ejercicios distintos para herencia, polimorfismo y mate', () => {
    const herencia = logic.getPracticeExercise('herencia');
    const poli = logic.getPracticeExercise('polimorfismo');
    const mate = logic.getPracticeExercise('mate');

    assert.match(herencia.subtitle, /Herencia/i);
    assert.match(poli.subtitle, /Polimorfismo/i);
    assert.match(mate.subtitle, /Ecuaciones en diferencia/i);

    assert.notEqual(herencia.question, poli.question);
    assert.notEqual(poli.question, mate.question);
    assert.ok(Array.isArray(poli.options) && poli.options.length === 3);
  });
});

describe('Pilar 1 — Contrato UI de congruencia en app.html y js/app.js', () => {
  it('conecta Física II a la lección de física desde Inicio, Mis temas y Mis guardados', () => {
    const fisicaMatches = appHtml.match(/data-course="fisica"/g) || [];
    assert.ok(fisicaMatches.length >= 3, 'Física II debe tener data-course="fisica" en Inicio, Mis temas y Mis guardados');
    assert.match(appHtml, /id="lessonCourseTitle"/);
    assert.match(appJs, /lessonCourseTitle/);
  });

  it('conecta los 4 temas de Documento listo a índices de concepto específicos', () => {
    assert.match(appHtml, /data-concept-index="0"/);
    assert.match(appHtml, /data-concept-index="1"/);
    assert.match(appHtml, /data-concept-index="2"/);
    assert.match(appHtml, /data-concept-index="3"/);
  });

  it('conecta Repaso diferenciado para herencia, polimorfismo y mate', () => {
    assert.match(appHtml, /data-practice-topic="herencia"/);
    assert.match(appHtml, /data-practice-topic="polimorfismo"/);
    assert.match(appHtml, /data-practice-topic="mate"/);
    assert.match(appHtml, /id="practiceSubtitle"/);
    assert.match(appHtml, /id="practiceQuestion"/);
  });

  it('conecta espacios dinámicos en Mis espacios, Ejercicio y Análisis IA', () => {
    assert.match(appHtml, /data-space-code="NX4821"/);
    assert.match(appHtml, /data-space-code="NX7392"/);
    assert.match(appHtml, /id="spacesListContainer"/);
    assert.match(appHtml, /id="analysisTitle"/);
    assert.match(appHtml, /id="spaceExerciseTitle"/);
    assert.match(appHtml, /id="createdSpaceCodeText"/);
  });
});
