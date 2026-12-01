'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const studentLogic = require(path.join(rootDir, 'js/student-logic.js'));
const appHtml = fs.readFileSync(path.join(rootDir, 'app.html'), 'utf8');
const appJs = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');
const appCss = fs.readFileSync(path.join(rootDir, 'css/app.css'), 'utf8');

describe('HU-032 — Repaso activo mediante Flashcards giratorias', () => {
  it('CA01: soporta giro al hacer clic/tap en la tarjeta y tiene animación CSS 3D de giro', () => {
    assert.match(appHtml, /id="flashcardCard"/, 'app.html debe tener #flashcardCard');
    assert.match(appHtml, /id="flashcardFlipBtn"/, 'app.html debe tener #flashcardFlipBtn');
    assert.match(appJs, /flashcardCard\.addEventListener\(['"]click['"]/, 'js/app.js debe girar la tarjeta al hacer clic/tap en #flashcardCard');
    assert.match(appCss, /\.flashcard\.is-flipped/, 'css/app.css debe definir .flashcard.is-flipped');
    assert.match(appCss, /@keyframes\s+flashcardFlip|transform:\s*rotateY|perspective:/i, 'css/app.css debe incluir animación/transformación 3D de giro');
  });

  it('CA02: muestra botones de clasificación ("Lo sabía", "Dudé", "No lo sabía") tras girar la tarjeta', () => {
    assert.match(appHtml, /id="flashcardRatingGroup"/, 'app.html debe incluir el contenedor #flashcardRatingGroup');
    assert.match(appHtml, /id="flashcardRateKnewBtn"[^>]*>\s*Lo sabía\s*</, 'Debe existir botón "Lo sabía"');
    assert.match(appHtml, /id="flashcardRateDoubtedBtn"[^>]*>\s*Dudé\s*</, 'Debe existir botón "Dudé"');
    assert.match(appHtml, /id="flashcardRateForgotBtn"[^>]*>\s*No lo sabía\s*</, 'Debe existir botón "No lo sabía"');
    assert.match(appJs, /flashcardRatingGroup\.hidden\s*=\s*!flashcardFlipped/, 'js/app.js debe mostrar los botones de clasificación solo cuando la tarjeta está girada');
  });

  it('CA03 (lógica): las tarjetas marcadas como "No lo sabía" se repiten al final del mazo hasta dominarlas', () => {
    assert.equal(typeof studentLogic.createFlashcardDeck, 'function', 'student-logic.js debe exportar createFlashcardDeck');

    const deck = studentLogic.createFlashcardDeck([
      { id: 'c1', question: 'P1', answer: 'R1' },
      { id: 'c2', question: 'P2', answer: 'R2' },
      { id: 'c3', question: 'P3', answer: 'R3' }
    ]);

    assert.equal(deck.getCurrent().card.id, 'c1');
    assert.equal(deck.getState().totalRemaining, 3);

    // Marca c1 como "No lo sabía" -> debe reencolarse al final del mazo
    let state = deck.rateCurrent('forgot');
    assert.equal(state.isComplete, false);
    assert.equal(deck.getCurrent().card.id, 'c2');
    assert.equal(state.pendingRetryCount, 1);

    // Marca c2 como "Lo sabía" y c3 como "Dudé"
    deck.rateCurrent('knew');
    assert.equal(deck.getCurrent().card.id, 'c3');
    deck.rateCurrent('doubted');

    // Ahora debe reaparecer c1 al final del mazo marcada como repetición
    const retryItem = deck.getCurrent();
    assert.equal(retryItem.card.id, 'c1');
    assert.equal(retryItem.isRetry, true);

    // Si vuelve a marcar "No lo sabía", se vuelve a repetir hasta dominarla
    deck.rateCurrent('forgot');
    assert.equal(deck.getCurrent().card.id, 'c1');
    assert.equal(deck.getCurrent().isRetry, true);

    // Al marcar "Lo sabía", el mazo queda dominado y completo
    state = deck.rateCurrent('knew');
    assert.equal(state.isComplete, true);
    assert.equal(state.masteredCount, 3);
  });

  it('CA03 (UI): js/app.js conecta createFlashcardDeck y los botones de clasificación', () => {
    assert.match(appJs, /createFlashcardDeck/, 'js/app.js debe usar studentLogic.createFlashcardDeck');
    assert.match(appJs, /flashcardRateKnewBtn/, 'js/app.js debe conectar #flashcardRateKnewBtn');
    assert.match(appJs, /flashcardRateDoubtedBtn/, 'js/app.js debe conectar #flashcardRateDoubtedBtn');
    assert.match(appJs, /flashcardRateForgotBtn/, 'js/app.js debe conectar #flashcardRateForgotBtn');
  });
});

describe('HU-006 — Consulta contextual al tutor de IA sobre una tarjeta', () => {
  it('CA01: cada tarjeta de lectura cuenta con botón "Explicar más" que despliega el chat breve con la IA', () => {
    assert.match(appHtml, /id="lessonExplainMoreBtn"[^>]*>[\s\S]*Explicar más[\s\S]*<\/button>/, 'app.html debe tener el botón "Explicar más" (#lessonExplainMoreBtn) en la tarjeta de lectura');
    assert.match(appHtml, /id="tutorCard"[^>]*hidden/, '#tutorCard debe iniciar cerrado (hidden) hasta pulsar "Explicar más"');
    assert.match(appJs, /lessonExplainMoreBtn/, 'js/app.js debe conectar #lessonExplainMoreBtn');
  });

  it('CA02 (lógica): limita las respuestas al contexto de la tarjeta leída y rechaza tareas o temas ajenos', () => {
    assert.equal(
      typeof studentLogic.generateContextualTutorReply,
      'function',
      'student-logic.js debe exportar generateContextualTutorReply'
    );

    const step = studentLogic.getCourseConceptStep('poo', 1, 0); // Herencia y polimorfismo

    const onTopic = studentLogic.generateContextualTutorReply('poo', step.concept, '¿Por qué Auto reutiliza métodos de Vehículo?');
    assert.equal(onTopic.status, 'answered');
    assert.match(onTopic.reply, /Herencia|Vehículo|reutiliza/i, 'Debe responder usando el contexto de la tarjeta activa');

    const homework = studentLogic.generateContextualTutorReply('poo', step.concept, 'Redáctame un ensayo para otro curso y hazme la tarea completa');
    assert.equal(homework.status, 'blocked_homework');
    assert.match(homework.reply, /no puedo resolver tareas|solo puedo guiarte/i, 'Debe rechazar resolver tareas, ensayos o exámenes');

    const offTopic = studentLogic.generateContextualTutorReply('poo', step.concept, 'Dame una receta de ceviche peruano y el clima de hoy');
    assert.equal(offTopic.status, 'blocked_offtopic');
    assert.match(offTopic.reply, /Herencia y polimorfismo/i, 'Debe rechazar temas ajenos y redirigir al concepto de la tarjeta actual');
  });

  it('CA02 y CA03 (UI): js/app.js usa generateContextualTutorReply, cierra el chat al cambiar tarjeta y guarda historial por tarjeta', () => {
    assert.match(appJs, /generateContextualTutorReply/, 'js/app.js debe usar studentLogic.generateContextualTutorReply');
    assert.match(appJs, /cardChatHistories/, 'js/app.js debe mantener historial de chat independiente por tarjeta (cardChatHistories)');
    assert.match(appJs, /setTutorCardOpen\(false\)/, 'js/app.js debe cerrar el chat al avanzar o retroceder de tarjeta');
  });
});
