'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const logic = require('../js/student-logic.js');
const rootDir = path.resolve(__dirname, '..');
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');
const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const loginHtml = fs.readFileSync(path.join(rootDir, 'login.html'), 'utf8');
const docenteHtml = fs.readFileSync(path.join(rootDir, 'docente.html'), 'utf8');

describe('Full Course Sync — getCourseBundle para poo, fisica y mate', () => {
  it('devuelve paquetes completos sin fugas de POO dentro de Física II ni Matemática', () => {
    const fisica = logic.getCourseBundle('fisica');
    const mate = logic.getCourseBundle('mate');
    const poo = logic.getCourseBundle('poo');

    for (const bundle of [poo, fisica, mate]) {
      assert.ok(bundle.audio && bundle.audio.title && bundle.audio.quote);
      assert.ok(bundle.video && bundle.video.title && bundle.video.crumb);
      assert.ok(bundle.mindmap && bundle.mindmap.title && bundle.mindmap.nodes.length === 5);
      assert.ok(bundle.chat && bundle.chat.initialMessages.length === 3 && bundle.chat.reply);
      assert.ok(bundle.summary && bundle.summary.title && bundle.summary.bullets.length === 3);
      assert.ok(Array.isArray(bundle.seniors) && bundle.seniors.length === 3);
      assert.ok(Array.isArray(bundle.poll) && bundle.poll.length === 3);
      assert.ok(Array.isArray(bundle.doubts) && bundle.doubts.length === 3);
      assert.ok(bundle.quiz && bundle.quiz.question && bundle.quiz.options.length === 3);
    }

    const fisicaBlob = JSON.stringify(fisica);
    assert.doesNotMatch(fisicaBlob, /polimorfismo|herencia|vehículo|poo/i, 'Física II no debe contener textos de POO');

    const mateBlob = JSON.stringify(mate);
    assert.doesNotMatch(mateBlob, /polimorfismo|herencia|vehículo/i, 'Matemática no debe contener textos de POO');
  });
});

describe('Full Space Sync — distribución de grupo coherente con participantes', () => {
  it('calcula distribución que suma exactamente space.participants para NX4821 y NX7392', () => {
    const pooSpace = logic.lookupSpaceByCode('NX4821');
    const fisSpace = logic.lookupSpaceByCode('NX7392');

    const distPoo = logic.getSpaceDistribution(pooSpace);
    assert.equal(distPoo.total, 24);
    assert.equal(distPoo.mastered + distPoo.partial + distPoo.needsHelp, 24);

    const distFis = logic.getSpaceDistribution(fisSpace);
    assert.equal(distFis.total, 12);
    assert.equal(distFis.mastered + distFis.partial + distFis.needsHelp, 12);
  });
});

describe('Cache busting y anti-caché en todos los HTML', () => {
  it('incluye meta Cache-Control y query versionado ?v= en CSS/JS en los 4 HTML', () => {
    for (const [name, html] of [
      ['index.html', indexHtml],
      ['login.html', loginHtml],
      ['app.html', appHtml],
      ['docente.html', docenteHtml]
    ]) {
      assert.match(html, /http-equiv="Cache-Control"/i, `${name} debe tener meta Cache-Control`);
      assert.match(html, /\.css\?v=/, `${name} debe versionar sus CSS con ?v=`);
      assert.match(html, /\.js\?v=/, `${name} debe versionar sus JS con ?v=`);
    }
  });
});

describe('Contrato UI — todos los sub-paneles de Lección y Espacios sincronizados', () => {
  it('conecta Audio, Video, Mapa mental, Síntesis IA, Movilidad y Autoevaluación al curso activo', () => {
    for (const id of [
      'audioPanelTitle',
      'audioTrackTitle',
      'audioQuoteText',
      'videoPanelTitle',
      'videoCrumb',
      'videoFrameTitle',
      'videoDiagramParent',
      'videoDiagramChildren',
      'videoFrameCaption',
      'mindmapTitle',
      'aiSummaryTitle',
      'aiSummaryList',
      'mobilityTrackLabel',
      'quizQuestion',
      'quizHintText',
      'resultsSubtitle',
      'resultsStrengthsList',
      'resultsReinforceList',
      'resultsRecommendText'
    ]) {
      assert.match(appHtml, new RegExp(`id="${id}"`), `app.html debe tener id="${id}"`);
      assert.match(appJs, new RegExp(`['"]${id}['"]`), `js/app.js debe referenciar "${id}"`);
    }
  });

  it('conecta Distribución del grupo y pantalla completada de Espacios al espacio activo', () => {
    for (const id of [
      'analysisDistTotal',
      'analysisDistFoot',
      'analysisDistLegend',
      'spaceDoneSub',
      'spaceDoneTopic',
      'spaceDoneChip',
      'spaceDoneTotalQ',
      'spaceDoneAnsweredQ',
      'spaceDoneTime'
    ]) {
      assert.match(appHtml, new RegExp(`id="${id}"`), `app.html debe tener id="${id}"`);
      assert.match(appJs, new RegExp(`['"]${id}['"]`), `js/app.js debe referenciar "${id}"`);
    }
  });
});
