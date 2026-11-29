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
const mainJs = fs.readFileSync(path.join(rootDir, 'js/main.js'), 'utf8');

describe('Pilar 3 — Resolución de nombre de sesión y validación de simulación', () => {
  it('resuelve el nombre desde nexia_user (nombre explícito, correo o fallback)', () => {
    assert.equal(
      logic.resolveStudentDisplayName(JSON.stringify({ name: 'Andrea López', email: 'andrea@upc.edu.pe' })),
      'Andrea López'
    );
    assert.equal(
      logic.resolveStudentDisplayName(JSON.stringify({ name: 'Usuario', email: 'carlos.ruiz@gmail.com' })),
      'Carlos Ruiz'
    );
    assert.equal(logic.resolveStudentDisplayName(null), 'Estudiante NexIA');
    assert.equal(logic.resolveStudentDisplayName('{invalido'), 'Estudiante NexIA');
  });

  it('valida que la propuesta de simulación no esté vacía ni sea demasiado corta', () => {
    assert.equal(logic.validateSimulationProposal('').ok, false);
    assert.equal(logic.validateSimulationProposal('   hola  ').ok, false);
    assert.equal(
      logic.validateSimulationProposal('Usaría una clase base Vehiculo con subclases Auto y Moto.').ok,
      true
    );
  });

  it('interpreta el parámetro ?role= para contextualizar el login', () => {
    const doc = logic.parseLoginRoleParam('?role=docente');
    assert.equal(doc.role, 'docente');
    assert.equal(doc.defaultEmail, 'docente@gmail.com');
    assert.match(doc.subtitle, /docente/i);

    const est = logic.parseLoginRoleParam('?role=estudiante');
    assert.equal(est.role, 'estudiante');
    assert.equal(est.defaultEmail, '');
    assert.match(est.subtitle, /estudiante/i);

    assert.equal(logic.parseLoginRoleParam(''), null);
  });
});

describe('Pilar 3 — Contrato UI de estado y UX en app.html, index.html, login.html y JS', () => {
  it('diferencia Soy estudiante y Soy docente en index.html y los lee en login.html/main.js', () => {
    assert.match(indexHtml, /href="login\.html\?role=estudiante"/);
    assert.match(indexHtml, /href="login\.html\?role=docente"/);
    assert.match(loginHtml, /id="loginSubtitle"/);
    assert.match(loginHtml, /id="loginHelpBtn"/);
    assert.match(mainJs, /URLSearchParams/);
    assert.match(mainJs, /loginHelpBtn/);
  });

  it('sincroniza sesión y limpia localStorage al cerrar sesión en app.html/app.js', () => {
    assert.match(appHtml, /id="logoutStudentBtn"/);
    assert.match(appJs, /logoutStudentBtn/);
    assert.match(appJs, /localStorage\.removeItem\(['"]nexia_user['"]\)/);
    assert.match(appJs, /resolveStudentDisplayName/);
  });

  it('cierra modales con Escape/backdrop, pausa multimedia al salir y valida simulación', () => {
    assert.match(appJs, /event\.key === ['"]Escape['"]/);
    assert.match(appJs, /stopVideoTimer/);
    assert.match(appHtml, /id="simSubmitBtn"/);
    assert.match(appJs, /simSubmitBtn/);
    assert.match(appJs, /validateSimulationProposal/);
  });
});
