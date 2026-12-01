'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');

describe('Autoevaluación — Flujo multi-pregunta sin bucle, temporizador visible y subtotal', () => {
  it('declara quizQuestionIdx, renderQuizQuestion y el listener de quizNextBtn fuera de quizCheckBtn', () => {
    const checkBtnIdx = appJs.indexOf("quizCheckBtn.addEventListener('click'");
    const renderFnIdx = appJs.indexOf('function renderQuizQuestion(');
    const nextBtnIdx = appJs.indexOf("quizNextBtn.addEventListener('click'");

    assert.ok(checkBtnIdx > -1, 'Debe existir listener de quizCheckBtn');
    assert.ok(renderFnIdx > -1, 'Debe existir function renderQuizQuestion');
    assert.ok(nextBtnIdx > -1, 'Debe existir listener de quizNextBtn');
    assert.ok(
      renderFnIdx < checkBtnIdx,
      'renderQuizQuestion debe definirse a nivel superior antes de quizCheckBtn (no anidado dentro del click)'
    );
    assert.ok(
      nextBtnIdx < checkBtnIdx || nextBtnIdx > appJs.indexOf('if (quizResetBtn)'),
      'quizNextBtn.addEventListener no debe estar anidado dentro de quizCheckBtn.addEventListener'
    );
    assert.match(appJs, /event\.stopPropagation\(\)/, 'quizNextBtn debe llamar event.stopPropagation() para no saltar a resultados antes de la última pregunta');
  });

  it('incluye temporizador visible (#quizTimerBadge), aviso de tiempo cumplido (#quizTimerStatus) y subtotal (#quizSubtotalBadge, #quizQuestionPoints) en app.html', () => {
    assert.match(appHtml, /id="quizTimerBadge"/, 'app.html debe tener #quizTimerBadge');
    assert.match(appHtml, /id="quizTimerStatus"/, 'app.html debe tener #quizTimerStatus');
    assert.match(appHtml, /id="quizSubtotalBadge"/, 'app.html debe tener #quizSubtotalBadge');
    assert.match(appHtml, /id="quizQuestionPoints"/, 'app.html debe tener #quizQuestionPoints');
  });

  it('actualiza el temporizador en vivo, muestra aviso al pasar 3s y acumula subtotal en quizPointsHistory', () => {
    assert.match(appJs, /quizTimerInterval/, 'js/app.js debe gestionar el temporizador visible con quizTimerInterval');
    assert.match(appJs, /quizPointsHistory/, 'js/app.js debe acumular puntaje por pregunta en quizPointsHistory');
    assert.match(appJs, /Tiempo mínimo de reflexión cumplido/i, 'js/app.js debe mostrar aviso cuando el tiempo mínimo ya pasó');
    assert.match(appJs, /Subtotal:\s*\$\{/, 'js/app.js debe actualizar el subtotal acumulado en pantalla');
  });

  it('corrige contraste y armonía de colores en modo oscuro (sidebar, previews, chips y filtros)', () => {
    const appCss = fs.readFileSync(path.join(rootDir, 'css/app.css'), 'utf8');
    assert.match(appCss, /body\.dark-mode\s*\{[\s\S]*--color-primary-soft\s*:/, 'body.dark-mode debe sobreescribir --color-primary-soft para evitar fondos blancos');
    assert.match(appCss, /body\.dark-mode\s*\{[\s\S]*--color-mint-bg\s*:/, 'body.dark-mode debe sobreescribir --color-mint-bg para evitar cajas menta brillantes');
    assert.match(appCss, /body\.dark-mode\s+\.app-sidebar\b/, 'body.dark-mode debe armonizar el sidebar en modo oscuro');
    assert.match(appCss, /body\.dark-mode\s+\.saved-preview\b/, 'body.dark-mode debe corregir contraste de .saved-preview');
    assert.match(appCss, /body\.dark-mode\s+\.saved-filter-chip\b/, 'body.dark-mode debe estilizar .saved-filter-chip en modo oscuro');
  });
});
