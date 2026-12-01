const views = document.querySelectorAll('.app-view');
const sidebarButtons = document.querySelectorAll('.sidebar-nav__btn');
const bottomNavButtons = document.querySelectorAll('.bottom-nav__btn');
const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
const appBackBtn = document.getElementById('appBackBtn');
const uploadCancelBtn = document.getElementById('uploadCancelBtn');
const appSidebar = document.getElementById('appSidebar');
const appSidebarToggle = document.getElementById('appSidebarToggle');
const desktopSidebarToggle = document.getElementById('desktopSidebarToggle');

const ROOT_VIEWS = new Set([
  'inicio-dashboard',
  'mis-temas',
  'repaso-home',
  'mis-guardados',
  'mi-progreso',
  'espacios-crear',
  'perfil'
]);

const viewHistory = window.NexiaStudentLogic
  ? window.NexiaStudentLogic.createViewHistory('inicio-dashboard')
  : null;
let lastActiveGroup = 'inicio';

if (window.history && window.history.replaceState) {
  window.history.replaceState({ viewId: 'inicio-dashboard' }, '', '#inicio-dashboard');
}

function updateBackButtonVisibility(currentViewId) {
  if (!appBackBtn) return;
  const isSubView = !ROOT_VIEWS.has(currentViewId);
  appBackBtn.hidden = !(isSubView && viewHistory && viewHistory.canGoBack());
}

function navigateToView(targetViewId, options = {}) {
  let activeView = null;

  views.forEach((view) => {
    if (view.dataset.view === targetViewId) {
      view.classList.add('is-active');
      activeView = view;
    } else {
      view.classList.remove('is-active');
    }
  });

  if (!activeView) return;

  if (!options.fromHistory && viewHistory) {
    viewHistory.push(targetViewId);
    if (window.history && window.history.pushState) {
      window.history.pushState({ viewId: targetViewId }, '', `#${targetViewId}`);
    }
  }

  if (targetViewId !== 'leccion') {
    if (typeof stopAudioTimer === 'function') stopAudioTimer();
    if (typeof stopVideoTimer === 'function') stopVideoTimer();
  }

  if (targetViewId === 'autoevaluacion' && typeof quizStartTime !== 'undefined') {
    quizStartTime = Date.now();
    quizClickTimestamps = [];
  }

  const preserveGroup = targetViewId === 'explorar-tema' && lastActiveGroup === 'temas';
  const activeGroup = preserveGroup ? 'temas' : (activeView.dataset.group || 'inicio');
  const activeTitle = preserveGroup ? 'Mis temas' : (activeView.dataset.title || 'Inicio');
  lastActiveGroup = activeGroup;

  if (breadcrumbCurrent) {
    breadcrumbCurrent.textContent = activeTitle;
  }

  sidebarButtons.forEach((btn) => {
    const isActive = btn.dataset.navGroup === activeGroup;
    btn.classList.toggle('is-active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  bottomNavButtons.forEach((btn) => {
    const isActive = btn.dataset.navGroup === activeGroup;
    btn.classList.toggle('is-active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  if (appSidebar) {
    appSidebar.classList.remove('is-open');
  }

  updateBackButtonVisibility(targetViewId);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBackView() {
  if (viewHistory && viewHistory.canGoBack()) {
    const prev = viewHistory.back();
    if (prev) {
      navigateToView(prev, { fromHistory: true });
      return;
    }
  }
  navigateToView('inicio-dashboard');
}

if (appBackBtn) {
  appBackBtn.addEventListener('click', goBackView);
}
if (uploadCancelBtn) {
  uploadCancelBtn.addEventListener('click', goBackView);
}

window.addEventListener('popstate', (event) => {
  const target = event.state?.viewId || (window.location.hash ? window.location.hash.slice(1) : 'inicio-dashboard');
  if (viewHistory) viewHistory.back();
  navigateToView(target || 'inicio-dashboard', { fromHistory: true });
});

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-nav-target]');
  if (!trigger) return;

  const targetViewId = trigger.dataset.navTarget;
  if (targetViewId) {
    navigateToView(targetViewId);
  }
});

if (appSidebarToggle && appSidebar) {
  appSidebarToggle.addEventListener('click', () => {
    appSidebar.classList.toggle('is-open');
  });
}

if (desktopSidebarToggle && appSidebar) {
  desktopSidebarToggle.addEventListener('click', () => {
    appSidebar.classList.toggle('is-collapsed');
  });
}

const selectFileBtn = document.getElementById('selectFileBtn');
const fileUploadInput = document.getElementById('fileUploadInput');
const selectedFileHint = document.getElementById('selectedFileHint');
const docBannerTitle = document.getElementById('docBannerTitle');
const uploadErrorMessage = document.getElementById('uploadErrorMessage');
const uploadProcessing = document.getElementById('uploadProcessing');
const analyzeDocBtn = document.getElementById('analyzeDocBtn');
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;
let uploadValid = true;

function triggerDocumentAnalysis(fileName) {
  if (uploadErrorMessage) uploadErrorMessage.hidden = true;
  if (docBannerTitle && fileName) {
    docBannerTitle.textContent = fileName;
  }
  if (uploadProcessing) {
    uploadProcessing.hidden = false;
  }
  if (analyzeDocBtn) {
    analyzeDocBtn.disabled = true;
  }
  window.setTimeout(() => {
    if (uploadProcessing) uploadProcessing.hidden = true;
    if (analyzeDocBtn) analyzeDocBtn.disabled = false;
    navigateToView('documento-listo');
  }, 850);
}

if (selectFileBtn && fileUploadInput) {
  selectFileBtn.addEventListener('click', () => {
    fileUploadInput.click();
  });

  fileUploadInput.addEventListener('change', () => {
    if (fileUploadInput.files && fileUploadInput.files.length > 0) {
      const file = fileUploadInput.files[0];
      if (file.size > MAX_UPLOAD_BYTES) {
        uploadValid = false;
        if (uploadProcessing) uploadProcessing.hidden = true;
        if (uploadErrorMessage) {
          uploadErrorMessage.textContent = 'El archivo supera el límite permitido de 20 MB.';
          uploadErrorMessage.hidden = false;
        }
        if (selectedFileHint) {
          selectedFileHint.textContent = `Archivo rechazado: ${file.name} supera 20 MB.`;
        }
        return;
      }
      uploadValid = true;
      if (selectedFileHint) {
        selectedFileHint.textContent = `Documento seleccionado: ${file.name}`;
      }
      triggerDocumentAnalysis(file.name);
    }
  });
}

if (analyzeDocBtn) {
  analyzeDocBtn.addEventListener('click', () => {
    if (!uploadValid) {
      if (uploadErrorMessage) {
        uploadErrorMessage.textContent = 'El archivo supera el límite permitido de 20 MB.';
        uploadErrorMessage.hidden = false;
      }
      return;
    }
    const chosenName = fileUploadInput && fileUploadInput.files && fileUploadInput.files[0]
      ? fileUploadInput.files[0].name
      : 'Guia_POO_Herencia.pdf';
    triggerDocumentAnalysis(chosenName);
  });
}

const librarySearch = document.getElementById('librarySearch');
const filterChips = document.querySelectorAll('.filter-chip');
const materialCards = document.querySelectorAll('.material-card');
const materialEmpty = document.getElementById('materialEmpty');
let currentFilter = 'todos';

const conceptSearchResults = document.getElementById('conceptSearchResults');

function applyLibraryFilters() {
  const query = librarySearch ? librarySearch.value.trim().toLowerCase() : '';
  let visibleCount = 0;

  materialCards.forEach((card) => {
    const status = card.dataset.status || '';
    const searchable = card.dataset.search || '';
    const matchesStatus = currentFilter === 'todos' || status === currentFilter;
    const matchesQuery = !query || searchable.includes(query);
    const shouldShow = matchesStatus && matchesQuery;
    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });

  let conceptMatches = [];
  if (query && conceptSearchResults && window.NexiaStudentLogic && typeof window.NexiaStudentLogic.searchCourseConcepts === 'function') {
    conceptMatches = window.NexiaStudentLogic.searchCourseConcepts(query);
    if (conceptMatches.length > 0) {
      conceptSearchResults.hidden = false;
      conceptSearchResults.innerHTML = conceptMatches
        .map((m) => `
          <article class="saved-card">
            <div class="saved-card__head">
              <span class="status-chip status-chip--purple">${m.courseTitle}</span>
              <span class="space-code-text">Tarjeta ${m.conceptIndex + 1}</span>
            </div>
            <h3 class="saved-card__title">${m.title}</h3>
            <p class="card__sub">${m.lead}</p>
            <button type="button" class="app-btn app-btn--primary app-btn--sm" data-nav-target="leccion" data-course="${m.courseId}" data-concept-index="${m.conceptIndex}">Ir a tarjeta</button>
          </article>
        `)
        .join('');
    } else {
      conceptSearchResults.hidden = true;
      conceptSearchResults.innerHTML = '';
    }
  } else if (conceptSearchResults) {
    conceptSearchResults.hidden = true;
    conceptSearchResults.innerHTML = '';
  }

  if (materialEmpty) {
    materialEmpty.hidden = visibleCount > 0 || conceptMatches.length > 0;
  }
}

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    filterChips.forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    currentFilter = chip.dataset.filter || 'todos';
    applyLibraryFilters();
  });
});

if (librarySearch) {
  librarySearch.addEventListener('input', applyLibraryFilters);
}

const lessonTabs = document.querySelectorAll('[data-lesson-tab]');
const lessonPanels = document.querySelectorAll('[data-lesson-panel]');

lessonTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.lessonTab;
    document.querySelectorAll('.segmented-tab').forEach((btn) => {
      const active = btn.dataset.lessonTab === target;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    lessonPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.lessonPanel === target);
    });
  });
});

const audioWaveform = document.getElementById('audioWaveform');
if (audioWaveform) {
  const heights = [28, 62, 40, 80, 50, 35, 70, 88, 45, 30, 66, 95, 72, 48, 82, 55, 40, 74, 92, 60, 44, 78, 52, 34, 68, 86, 42, 36, 72, 58, 46, 84, 62, 38, 70, 50, 32, 66, 80, 48, 36, 60, 76, 44, 30, 58, 72, 40, 34, 52, 64, 38, 48, 32];
  heights.forEach((h, index) => {
    const bar = document.createElement('span');
    bar.className = index < 21 ? 'wave-bar wave-bar--played' : 'wave-bar';
    bar.style.height = `${h}%`;
    audioWaveform.appendChild(bar);
  });
}

document.querySelectorAll('[data-play-toggle]:not(#audioPlayBtn):not(#videoPlayBtn)').forEach((btn) => {
  btn.addEventListener('click', () => {
    const paused = btn.classList.toggle('is-paused');
    btn.setAttribute('aria-label', paused ? 'Reproducir' : 'Pausar');
  });
});

document.querySelectorAll('.toggle-btn:not(#lessonFavoriteBtn):not(#lessonHighlightBtn)').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(next));
  });
});

const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatLog = document.getElementById('chatLog');
const tutorCard = document.getElementById('tutorCard');
const tutorCardContext = document.getElementById('tutorCardContext');
const tutorCloseBtn = document.getElementById('tutorCloseBtn');
const lessonExplainMoreBtn = document.getElementById('lessonExplainMoreBtn');
const cardChatHistories = {};

function getActiveTutorContext() {
  const courseId = typeof currentCourseId !== 'undefined' ? currentCourseId : 'poo';
  const conceptIdx = typeof currentConceptIndex !== 'undefined' ? currentConceptIndex : 1;
  if (window.NexiaStudentLogic && typeof window.NexiaStudentLogic.getCourseConceptStep === 'function') {
    const step = window.NexiaStudentLogic.getCourseConceptStep(courseId, conceptIdx, 0);
    return { courseId: step.courseId, concept: step.concept, key: `${step.courseId}:${step.concept.id}` };
  }
  return { courseId, concept: { id: 'default', title: 'Herencia y polimorfismo', lead: '', text: '' }, key: `${courseId}:default` };
}

function renderCardChatHistory(ctx) {
  if (!chatLog) return;
  const saved = cardChatHistories[ctx.key];
  if (saved && saved.length > 0) {
    chatLog.innerHTML = saved
      .map((m) => `<p class="${m.cls}">${m.text}</p>`)
      .join('');
  } else {
    const intro = `Estoy enfocado en «${ctx.concept.title}». Pregúntame lo que no quede claro de esta tarjeta.`;
    cardChatHistories[ctx.key] = [{ cls: 'chat-bubble chat-bubble--ai', text: intro }];
    chatLog.innerHTML = `<p class="chat-bubble chat-bubble--ai">${intro}</p>`;
  }
  if (tutorCardContext) {
    const activeStyle = typeof localStorage !== 'undefined' ? (localStorage.getItem('nexia_tutor_style') || 'directo') : 'directo';
    tutorCardContext.textContent = `Contexto: ${ctx.concept.title} · Estilo ${activeStyle}`;
  }
  chatLog.scrollTop = chatLog.scrollHeight;
}

function setTutorCardOpen(isOpen) {
  if (tutorCard) tutorCard.hidden = !isOpen;
  if (lessonExplainMoreBtn) lessonExplainMoreBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
  if (isOpen) {
    const ctx = getActiveTutorContext();
    renderCardChatHistory(ctx);
    if (chatInput) chatInput.focus();
  }
}

if (lessonExplainMoreBtn) {
  lessonExplainMoreBtn.addEventListener('click', () => {
    const currentlyOpen = tutorCard ? !tutorCard.hidden : false;
    setTutorCardOpen(!currentlyOpen);
  });
}

if (tutorCloseBtn) {
  tutorCloseBtn.addEventListener('click', () => setTutorCardOpen(false));
}

const tutorFloatingBtn = document.getElementById('tutorFloatingBtn');
if (tutorFloatingBtn) {
  tutorFloatingBtn.addEventListener('click', () => {
    navigateToView('leccion');
    setTutorCardOpen(true);
  });
}

document.querySelectorAll('.tutor-prompt-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!chatInput || !chatForm) return;
    chatInput.value = btn.dataset.tutorPrompt || btn.textContent.trim();
    chatForm.dispatchEvent(new Event('submit', { cancelable: true }));
  });
});

if (chatForm && chatInput && chatLog) {
  chatForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = chatInput.value.trim();
    if (!message) return;

    const ctx = getActiveTutorContext();
    if (!cardChatHistories[ctx.key]) {
      renderCardChatHistory(ctx);
    }

    const userMsg = { cls: 'chat-bubble chat-bubble--user', text: message };
    cardChatHistories[ctx.key].push(userMsg);
    const userBubble = document.createElement('p');
    userBubble.className = userMsg.cls;
    userBubble.textContent = message;
    chatLog.appendChild(userBubble);

    chatInput.value = '';

    let replyText = 'Buena pregunta. En POO, la clase hija hereda los métodos de la clase base.';
    if (window.NexiaStudentLogic && typeof window.NexiaStudentLogic.generateContextualTutorReply === 'function') {
      const tutorStyle = typeof localStorage !== 'undefined' ? localStorage.getItem('nexia_tutor_style') : null;
      const result = window.NexiaStudentLogic.generateContextualTutorReply(ctx.courseId, ctx.concept, message, tutorStyle);
      replyText = result.reply;
    }

    const aiMsg = { cls: 'chat-bubble chat-bubble--ai chat-bubble--mint', text: replyText };
    cardChatHistories[ctx.key].push(aiMsg);
    const replyBubble = document.createElement('p');
    replyBubble.className = aiMsg.cls;
    replyBubble.textContent = replyText;
    chatLog.appendChild(replyBubble);

    chatLog.scrollTop = chatLog.scrollHeight;
  });
}

const quizOptions = document.querySelectorAll('.quiz-option');
const quizCheckBtn = document.getElementById('quizCheckBtn');
const quizResetBtn = document.getElementById('quizResetBtn');
const quizNextBtn = document.getElementById('quizNextBtn');
const quizFeedback = document.getElementById('quizFeedback');
const quizFeedbackTitle = document.getElementById('quizFeedbackTitle');
const quizFeedbackText = document.getElementById('quizFeedbackText');
const quizSubtitle = document.getElementById('quizSubtitle');
const quizNote = document.getElementById('quizNote');
const quizSideTitle = document.getElementById('quizSideTitle');
const quizSideDesc = document.getElementById('quizSideDesc');
const quizSideList = document.getElementById('quizSideList');
const quizHintBtn = document.getElementById('quizHintBtn');
const quizHintBox = document.getElementById('quizHintBox');
const reflectionTitle = document.getElementById('reflectionTitle');
const reflectionBadge = document.getElementById('reflectionBadge');
const reflectionDetail = document.getElementById('reflectionDetail');

let selectedOption = null;
let quizEvaluated = false;
let quizStartTime = Date.now();
let quizClickTimestamps = [];
let quizUsedHint = false;
let quizAttemptCount = 0;

if (quizHintBtn && quizHintBox) {
  quizHintBtn.addEventListener('click', () => {
    quizUsedHint = true;
    quizHintBox.hidden = false;
    quizHintBtn.disabled = true;
    quizHintBtn.textContent = 'Pista activada';
  });
}

function resetQuizState() {
  selectedOption = null;
  quizEvaluated = false;
  quizStartTime = Date.now();
  quizClickTimestamps = [];
  quizAttemptCount += 1;

  quizOptions.forEach((opt) => {
    opt.classList.remove('is-selected', 'is-correct', 'is-wrong');
    opt.setAttribute('aria-checked', 'false');
    const mark = opt.querySelector('.quiz-option__mark');
    if (mark) mark.textContent = '';
  });

  if (quizFeedback) {
    quizFeedback.hidden = true;
    quizFeedback.classList.remove('quiz-feedback--error', 'quiz-feedback--success');
  }
  if (quizCheckBtn) {
    quizCheckBtn.hidden = false;
    quizCheckBtn.disabled = true;
  }
  if (quizResetBtn) quizResetBtn.hidden = true;
  if (quizNextBtn) quizNextBtn.hidden = true;
  if (quizSubtitle) quizSubtitle.textContent = 'Herencia y polimorfismo · Pon a prueba lo que sabes.';
  if (quizNote) quizNote.textContent = 'Tu respuesta te ayudará a encontrar qué conceptos reforzar.';
  if (quizSideTitle) quizSideTitle.textContent = 'Demuéstrate lo que sabes';
  if (quizSideDesc) quizSideDesc.textContent = 'Piensa en cómo se relacionan una clase base y sus clases hijas.';
  if (quizSideList) {
    quizSideList.innerHTML = '<li><span class="check-circle" aria-hidden="true">✓</span><span>Lee cada alternativa con atención</span></li><li><span class="check-circle" aria-hidden="true">✓</span><span>Conecta con lo que acabas de estudiar</span></li><li><span class="check-circle" aria-hidden="true">✓</span><span>No hay límite de tiempo</span></li>';
  }
}

quizOptions.forEach((opt) => {
  opt.addEventListener('click', () => {
    if (quizEvaluated) return;
    const now = Date.now();
    quizClickTimestamps = quizClickTimestamps.filter((ts) => now - ts < 5000);
    quizClickTimestamps.push(now);

    quizOptions.forEach((item) => {
      item.classList.remove('is-selected');
      item.setAttribute('aria-checked', 'false');
    });
    opt.classList.add('is-selected');
    opt.setAttribute('aria-checked', 'true');
    selectedOption = opt;
    if (quizCheckBtn) quizCheckBtn.disabled = false;
  });
});

const quizLockBanner = document.getElementById('quizLockBanner');
const quizTimerBadge = document.getElementById('quizTimerBadge');
const quizTimerStatus = document.getElementById('quizTimerStatus');
const quizSubtotalBadge = document.getElementById('quizSubtotalBadge');
const quizQuestionPoints = document.getElementById('quizQuestionPoints');

let quizQuestionIdx = 0;
let quizAnswersHistory = [];
let quizPointsHistory = [];
let quizTimerInterval = null;

function stopQuizQuestionTimer() {
  if (quizTimerInterval) {
    window.clearInterval(quizTimerInterval);
    quizTimerInterval = null;
  }
}

function renderQuizTimerTick() {
  const sec = Math.max(0, Math.floor((Date.now() - quizStartTime) / 1000));
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  if (quizTimerBadge) {
    quizTimerBadge.textContent = `⏱ ${mm}:${ss}`;
    quizTimerBadge.classList.toggle('status-chip--mint', sec >= 3);
    quizTimerBadge.classList.toggle('status-chip--amber', sec < 3);
  }
  if (quizTimerStatus) {
    quizTimerStatus.textContent = sec >= 3
      ? '✓ Tiempo mínimo de reflexión cumplido (≥ 3 s): ya puedes responder sin penalización.'
      : '⏱ Lee con calma: menos de 3 s activa penalización por clic rápido.';
  }
}

function startQuizQuestionTimer() {
  stopQuizQuestionTimer();
  quizStartTime = Date.now();
  renderQuizTimerTick();
  quizTimerInterval = window.setInterval(renderQuizTimerTick, 1000);
}

function updateQuizSubtotalUI() {
  const totalPts = quizPointsHistory.reduce((acc, n) => acc + (Number(n) || 0), 0);
  if (quizSubtotalBadge) {
    quizSubtotalBadge.textContent = `Subtotal: ${totalPts} pts`;
  }
  return totalPts;
}

function renderQuizQuestion(idx) {
  if (!window.NexiaStudentLogic || typeof window.NexiaStudentLogic.getCourseQuizQuestions !== 'function') return;
  const courseId = typeof currentCourseId !== 'undefined' ? currentCourseId : 'poo';
  const qs = window.NexiaStudentLogic.getCourseQuizQuestions(courseId);
  if (!qs || qs.length === 0) return;

  quizQuestionIdx = Math.max(0, Math.min(qs.length - 1, idx));
  const q = qs[quizQuestionIdx];
  const qTitle = document.querySelector('[data-view="autoevaluacion"] .quiz-card__question');
  const qOptsWrap = document.getElementById('quizOptions');
  const qPill = document.querySelector('[data-view="autoevaluacion"] .quiz-progress__pill');
  const qBars = document.querySelectorAll('[data-view="autoevaluacion"] .quiz-progress__bars span');

  if (qTitle) qTitle.textContent = q.question;
  if (qPill) qPill.textContent = `Pregunta ${quizQuestionIdx + 1} de ${qs.length}`;
  qBars.forEach((b, i) => b.classList.toggle('is-filled', i <= quizQuestionIdx));

  const letters = ['A', 'B', 'C', 'D'];
  if (qOptsWrap) {
    qOptsWrap.innerHTML = q.options
      .map((opt, i) => `
        <button type="button" class="quiz-option" role="radio" aria-checked="false" data-correct="${opt.correct ? 'true' : 'false'}">
          <span class="quiz-option__letter">${letters[i] || i + 1}</span>
          <span class="quiz-option__text">${opt.text}</span>
          <span class="quiz-option__mark" aria-hidden="true"></span>
        </button>
      `)
      .join('');
    qOptsWrap.querySelectorAll('.quiz-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        if (quizEvaluated) return;
        const now = Date.now();
        quizClickTimestamps = quizClickTimestamps.filter((ts) => now - ts < 5000);
        quizClickTimestamps.push(now);
        qOptsWrap.querySelectorAll('.quiz-option').forEach((o) => {
          o.classList.remove('is-selected');
          o.setAttribute('aria-checked', 'false');
        });
        opt.classList.add('is-selected');
        opt.setAttribute('aria-checked', 'true');
        selectedOption = opt;
        syncPreclaseLockUI();
      });
    });
  }

  quizAttemptCount = -1;
  quizUsedHint = false;
  if (quizHintBox) quizHintBox.hidden = true;
  if (quizHintBtn) {
    quizHintBtn.disabled = false;
    quizHintBtn.textContent = 'Ver pista IA';
  }
  if (quizQuestionPoints) quizQuestionPoints.textContent = '';
  resetQuizState();
  startQuizQuestionTimer();
  updateQuizSubtotalUI();
  syncPreclaseLockUI();
}

function syncPreclaseLockUI() {
  if (!window.NexiaStudentLogic || typeof window.NexiaStudentLogic.getPreclaseLockState !== 'function') {
    return { isLocked: false, message: '' };
  }
  const lockState = window.NexiaStudentLogic.getPreclaseLockState(typeof localStorage !== 'undefined' ? localStorage : null);
  if (quizLockBanner) {
    quizLockBanner.hidden = !lockState.isLocked;
    if (lockState.message) quizLockBanner.textContent = lockState.message;
  }
  if (quizCheckBtn) {
    quizCheckBtn.disabled = lockState.isLocked || !selectedOption;
  }
  return lockState;
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', syncPreclaseLockUI);
}

document.addEventListener('click', (event) => {
  const autoTrigger = event.target.closest('[data-nav-target="autoevaluacion"]');
  if (!autoTrigger) return;
  quizAnswersHistory = [];
  quizPointsHistory = [];
  renderQuizQuestion(0);
});

if (quizCheckBtn) {
  quizCheckBtn.addEventListener('click', () => {
    const lockState = syncPreclaseLockUI();
    if (lockState.isLocked) {
      showStudentToast(lockState.message);
      return;
    }
    if (!selectedOption || quizEvaluated) return;
    quizEvaluated = true;
    stopQuizQuestionTimer();

    const elapsedSec = (Date.now() - quizStartTime) / 1000;
    const rapidGuessing = quizClickTimestamps.length >= 3 || elapsedSec < 3;
    const isCorrect = selectedOption.dataset.correct === 'true';

    const liveQuizOptions = document.querySelectorAll('#quizOptions .quiz-option');
    liveQuizOptions.forEach((opt) => {
      opt.classList.remove('is-selected');
      const mark = opt.querySelector('.quiz-option__mark');
      if (opt.dataset.correct === 'true') {
        opt.classList.add('is-correct');
        if (mark) mark.textContent = '✓';
      }
    });

    if (!isCorrect) {
      selectedOption.classList.add('is-wrong');
      const wrongMark = selectedOption.querySelector('.quiz-option__mark');
      if (wrongMark) wrongMark.textContent = '·';

      const activeQuizBundle = window.NexiaStudentLogic
        ? window.NexiaStudentLogic.getCourseBundle(typeof currentCourseId !== 'undefined' ? currentCourseId : 'poo')
        : null;
      const wrongExplain = activeQuizBundle
        ? activeQuizBundle.quiz.wrongExplain
        : 'La herencia no elimina objetos. Permite reutilizar los atributos y métodos de otra clase.';
      const activeCourseLabel = activeQuizBundle ? activeQuizBundle.courseTitle : 'Herencia y polimorfismo';

      if (quizFeedback && quizFeedbackTitle && quizFeedbackText) {
        quizFeedback.hidden = false;
        quizFeedback.classList.add('quiz-feedback--error');
        quizFeedbackTitle.textContent = 'ⓘ Respuesta incorrecta';
        quizFeedbackText.textContent = rapidGuessing
          ? `Respondiste muy rápido. Te recomendamos leer con más calma: ${wrongExplain}`
          : wrongExplain;
      }
      if (quizSubtitle) quizSubtitle.textContent = `${activeCourseLabel} · Cada intento es una oportunidad para aprender.`;
      if (quizNote) quizNote.textContent = `Concepto a reforzar: ${activeCourseLabel}`;
      if (quizSideTitle) quizSideTitle.textContent = 'Equivocarse también es aprender';
      if (quizSideDesc) quizSideDesc.textContent = 'Revisa la explicación, conecta la idea con un ejemplo y vuelve a intentarlo.';
      if (quizSideList) {
        quizSideList.innerHTML = '<li><span class="check-circle" aria-hidden="true">✓</span><span>Comprende el porqué de tu respuesta</span></li><li><span class="check-circle" aria-hidden="true">✓</span><span>Identifica el concepto por reforzar</span></li><li><span class="check-circle" aria-hidden="true">✓</span><span>Continúa con tu siguiente pregunta</span></li>';
      }
    } else if (quizFeedback && quizFeedbackTitle && quizFeedbackText) {
      const activeQuizBundle = window.NexiaStudentLogic
        ? window.NexiaStudentLogic.getCourseBundle(typeof currentCourseId !== 'undefined' ? currentCourseId : 'poo')
        : null;
      const correctExplain = activeQuizBundle
        ? activeQuizBundle.quiz.correctExplain
        : 'Exacto. La herencia permite que una clase hija reutilice atributos y métodos de su clase base.';
      quizFeedback.hidden = false;
      quizFeedback.classList.add('quiz-feedback--success');
      if (rapidGuessing) {
        quizFeedbackTitle.textContent = '✓ Acierto con puntaje mínimo (+5 pts)';
        quizFeedbackText.textContent = 'Detectamos selecciones en pocos segundos. Te recomendamos leer con más calma antes de marcar.';
        if (reflectionTitle) reflectionTitle.textContent = 'Lectura acelerada';
        if (reflectionBadge) reflectionBadge.textContent = 'Puntaje mínimo · +5 pts';
        if (reflectionDetail) reflectionDetail.textContent = 'Se penalizó la selección rápida (< 3 s o múltiples cambios en < 5 s).';
      } else if (quizAttemptCount === 0 && quizUsedHint) {
        quizFeedbackTitle.textContent = '✓ Reflexión activa (+25 pts)';
        quizFeedbackText.textContent = 'Excelente: usaste la pista de IA y respondiste con calma al primer intento.';
        if (reflectionTitle) reflectionTitle.textContent = 'Lectura reflexiva';
        if (reflectionBadge) reflectionBadge.textContent = 'Reflexión activa · +25 pts';
        if (reflectionDetail) reflectionDetail.textContent = 'Bonificación otorgada por usar pista de IA y acertar en el primer intento.';
      } else if (quizAttemptCount === 0) {
        quizFeedbackTitle.textContent = '✓ Respuesta reflexiva (+20 pts)';
        quizFeedbackText.textContent = correctExplain;
        if (reflectionTitle) reflectionTitle.textContent = 'Lectura reflexiva';
        if (reflectionBadge) reflectionBadge.textContent = 'Primer intento · +20 pts';
        if (reflectionDetail) reflectionDetail.textContent = 'Respondiste con calma y precisión en tu primer intento.';
      } else {
        quizFeedbackTitle.textContent = '✓ Respuesta correcta por descarte (+10 pts)';
        quizFeedbackText.textContent = 'Acertaste tras reintentar. Usar una pista de IA en el primer intento otorga mayor bonificación.';
        if (reflectionTitle) reflectionTitle.textContent = 'Acierto por reintento';
        if (reflectionBadge) reflectionBadge.textContent = 'Descarte · +10 pts';
        if (reflectionDetail) reflectionDetail.textContent = 'Usar la pista de IA en el primer intento otorga más puntos que responder por descarte.';
      }
    }

    let earnedPts = 0;
    if (isCorrect) {
      if (rapidGuessing) earnedPts = 5;
      else if (quizAttemptCount === 0 && quizUsedHint) earnedPts = 25;
      else if (quizAttemptCount === 0) earnedPts = 20;
      else earnedPts = 10;
    }
    quizPointsHistory[quizQuestionIdx] = earnedPts;
    const subtotalPts = updateQuizSubtotalUI();
    if (quizQuestionPoints) {
      quizQuestionPoints.textContent = `Puntaje de esta pregunta: +${earnedPts} pts · Subtotal acumulado: ${subtotalPts} pts`;
    }

    quizCheckBtn.hidden = true;
    if (quizResetBtn) quizResetBtn.hidden = false;
    if (quizNextBtn) {
      quizNextBtn.hidden = false;
      const totalQs = window.NexiaStudentLogic && typeof window.NexiaStudentLogic.getCourseQuizQuestions === 'function'
        ? window.NexiaStudentLogic.getCourseQuizQuestions(typeof currentCourseId !== 'undefined' ? currentCourseId : 'poo').length
        : 1;
      quizNextBtn.textContent = quizQuestionIdx < totalQs - 1 ? 'Siguiente pregunta →' : 'Ver resultados →';
    }

    quizAnswersHistory[quizQuestionIdx] = isCorrect;

    if (window.NexiaStudentLogic) {
      const courseId = typeof currentCourseId !== 'undefined' ? currentCourseId : 'poo';
      if (typeof window.NexiaStudentLogic.evaluateQuizResults === 'function') {
        const res = window.NexiaStudentLogic.evaluateQuizResults(courseId, quizAnswersHistory);
        const scoreTitle = document.querySelector('[data-view="resultados"] .results-score-title');
        const scorePct = document.querySelector('[data-view="resultados"] .donut__value');
        const resultsStrengthsList = document.getElementById('resultsStrengthsList');
        const resultsReinforceList = document.getElementById('resultsReinforceList');
        if (scoreTitle) scoreTitle.textContent = `${res.correct} de ${res.total} respuestas correctas`;
        if (scorePct) scorePct.textContent = `${res.percent} %`;
        if (resultsStrengthsList) {
          resultsStrengthsList.innerHTML = res.achievedSkills
            .map((s) => `<li><span class="check-circle" aria-hidden="true">✓</span><span>${s}</span></li>`)
            .join('');
        }
        if (resultsReinforceList) {
          resultsReinforceList.innerHTML = res.reinforceSkills
            .map((s) => `<li><span class="check-circle" aria-hidden="true">!</span><span>${s}</span></li>`)
            .join('');
        }
        if (typeof localStorage !== 'undefined') {
          try {
            localStorage.setItem('nexia_quiz_scores', JSON.stringify({
              comprension: Math.max(40, res.percent),
              aplicacion: Math.max(35, res.percent - 5),
              analisis: Math.max(35, res.percent - 8),
              sintesis: Math.max(45, res.percent + 4),
              razonamiento: Math.max(40, res.percent)
            }));
          } catch (_) {}
        }
      }
      if (typeof window.NexiaStudentLogic.updateWeeklyStreak === 'function') {
        const lockState = typeof window.NexiaStudentLogic.getPreclaseLockState === 'function'
          ? window.NexiaStudentLogic.getPreclaseLockState(typeof localStorage !== 'undefined' ? localStorage : null)
          : { isLocked: false };
        const st = lockState.isLocked
          ? window.NexiaStudentLogic.updateWeeklyStreak('miss_deadline', typeof localStorage !== 'undefined' ? localStorage : null)
          : window.NexiaStudentLogic.updateWeeklyStreak('complete_preclass', typeof localStorage !== 'undefined' ? localStorage : null);
        const streakEl = document.getElementById('streakWeeksCount');
        if (streakEl) {
          streakEl.textContent = `${st.weeks} semanas`;
          streakEl.classList.toggle('is-celebrating', Boolean(st.celebrate));
        }
      }
      if (!isCorrect && typeof window.NexiaStudentLogic.scheduleSpacedRepetitionSessions === 'function') {
        window.NexiaStudentLogic.scheduleSpacedRepetitionSessions('Concepto por reforzar', 5, typeof localStorage !== 'undefined' ? localStorage : null);
      }
      if (typeof window.NexiaStudentLogic.computeCompetencyRadar === 'function') {
        const radar = window.NexiaStudentLogic.computeCompetencyRadar(typeof localStorage !== 'undefined' ? localStorage : null);
        const studentPoly = document.getElementById('radarStudentPolygon');
        const thPoly = document.getElementById('radarThresholdPolygon');
        if (studentPoly) studentPoly.setAttribute('points', radar.studentPoints);
        if (thPoly) thPoly.setAttribute('points', radar.thresholdPoints);
      }
    }
  });
}

if (quizNextBtn) {
  quizNextBtn.addEventListener('click', (event) => {
    if (!window.NexiaStudentLogic || typeof window.NexiaStudentLogic.getCourseQuizQuestions !== 'function') return;
    const courseId = typeof currentCourseId !== 'undefined' ? currentCourseId : 'poo';
    const qs = window.NexiaStudentLogic.getCourseQuizQuestions(courseId);
    if (quizQuestionIdx < qs.length - 1) {
      event.preventDefault();
      event.stopPropagation();
      renderQuizQuestion(quizQuestionIdx + 1);
    } else {
      stopQuizQuestionTimer();
    }
  });
}

if (quizResetBtn) {
  quizResetBtn.addEventListener('click', () => {
    resetQuizState();
    startQuizQuestionTimer();
  });
}

const practiceOptions = document.querySelectorAll('#practiceOptions .quiz-option');
practiceOptions.forEach((opt) => {
  opt.addEventListener('click', () => {
    practiceOptions.forEach((item) => {
      item.classList.remove('is-selected');
      item.setAttribute('aria-checked', 'false');
    });
    opt.classList.add('is-selected');
    opt.setAttribute('aria-checked', 'true');
  });
});

const flashcardsData = [
  {
    question: '¿Qué es la herencia en programación orientada a objetos?',
    hint: 'Piensa en lo que una clase puede recibir de otra.',
    answer: 'Es el mecanismo que permite a una clase hija reutilizar atributos y métodos de una clase base.'
  },
  {
    question: '¿Qué ventaja aporta el polimorfismo?',
    hint: 'Piensa en cómo un mismo método puede responder distinto.',
    answer: 'Permite que distintas clases respondan al mismo método con comportamientos propios.'
  },
  {
    question: '¿Qué relación existe entre Vehículo y Auto?',
    hint: 'Identifica cuál es la clase base y cuál hereda.',
    answer: 'Vehículo es la clase base y Auto es la clase hija que hereda moverse().'
  }
];

let flashcardIndex = 0;
let flashcardFlipped = false;
const flashcardDeck = window.NexiaStudentLogic && typeof window.NexiaStudentLogic.createFlashcardDeck === 'function'
  ? window.NexiaStudentLogic.createFlashcardDeck(flashcardsData)
  : null;

const flashcardCard = document.getElementById('flashcardCard');
const flashcardText = document.getElementById('flashcardText');
const flashcardHint = document.getElementById('flashcardHint');
const flashcardFlipBtn = document.getElementById('flashcardFlipBtn');
const flashcardCaption = document.getElementById('flashcardCaption');
const flashcardCounter = document.getElementById('flashcardCounter');
const flashcardPill = document.getElementById('flashcardPill');
const flashcardBars = document.querySelectorAll('#flashcardBars span');
const flashcardPrevBtn = document.getElementById('flashcardPrevBtn');
const flashcardNextBtn = document.getElementById('flashcardNextBtn');
const flashcardRatingGroup = document.getElementById('flashcardRatingGroup');
const flashcardRetryBadge = document.getElementById('flashcardRetryBadge');
const flashcardRateKnewBtn = document.getElementById('flashcardRateKnewBtn');
const flashcardRateDoubtedBtn = document.getElementById('flashcardRateDoubtedBtn');
const flashcardRateForgotBtn = document.getElementById('flashcardRateForgotBtn');

function renderFlashcard() {
  const deckState = flashcardDeck ? flashcardDeck.getState() : null;
  const currentEntry = flashcardDeck ? flashcardDeck.getCurrent() : null;
  const item = currentEntry ? currentEntry.card : flashcardsData[flashcardIndex];
  if (!item || !flashcardText) return;

  const activePos = deckState ? deckState.position : flashcardIndex;
  const totalQueue = deckState ? deckState.totalInQueue : flashcardsData.length;

  flashcardCard.classList.toggle('is-flipped', flashcardFlipped);
  if (flashcardRetryBadge) {
    flashcardRetryBadge.hidden = !(currentEntry && currentEntry.isRetry);
  }
  if (flashcardRatingGroup) {
    flashcardRatingGroup.hidden = !flashcardFlipped;
  }

  flashcardText.textContent = flashcardFlipped ? item.answer : item.question;
  flashcardHint.textContent = flashcardFlipped ? 'Respuesta clave del concepto.' : item.hint;
  flashcardFlipBtn.textContent = flashcardFlipped ? 'Ver pregunta' : 'Ver respuesta';
  flashcardCaption.textContent = flashcardFlipped ? 'Clasifica tu dominio abajo o toca para volver' : 'Toca la tarjeta para ver la respuesta';

  const pad = (n) => (n < 10 ? `0${n}` : String(n));
  flashcardCounter.textContent = `${pad(activePos + 1)} / ${pad(totalQueue)}`;
  flashcardPill.textContent = currentEntry && currentEntry.isRetry
    ? `Repetición ${activePos + 1} de ${totalQueue}`
    : `Tarjeta ${activePos + 1} de ${totalQueue}`;

  flashcardBars.forEach((bar, i) => {
    bar.classList.toggle('is-filled', i <= Math.min(activePos, flashcardBars.length - 1));
  });
}

function toggleFlashcardFlip() {
  flashcardFlipped = !flashcardFlipped;
  renderFlashcard();
}

if (flashcardFlipBtn) {
  flashcardFlipBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleFlashcardFlip();
  });
}

if (flashcardCard) {
  flashcardCard.addEventListener('click', (event) => {
    if (event.target.closest('button')) return;
    toggleFlashcardFlip();
  });
  flashcardCard.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleFlashcardFlip();
    }
  });
}

function handleFlashcardRating(rating) {
  if (!flashcardDeck) return;
  const state = flashcardDeck.rateCurrent(rating);
  flashcardFlipped = false;
  if (rating === 'forgot') {
    showStudentToast('Tarjeta enviada al final del mazo para repetir hasta dominarla.');
  }
  if (state.isComplete) {
    showStudentToast('¡Dominaste todas las tarjetas del mazo!');
    flashcardDeck.reset();
    renderFlashcard();
    navigateToView('repaso-simulacion');
    return;
  }
  renderFlashcard();
}

if (flashcardRateKnewBtn) {
  flashcardRateKnewBtn.addEventListener('click', () => handleFlashcardRating('knew'));
}
if (flashcardRateDoubtedBtn) {
  flashcardRateDoubtedBtn.addEventListener('click', () => handleFlashcardRating('doubted'));
}
if (flashcardRateForgotBtn) {
  flashcardRateForgotBtn.addEventListener('click', () => handleFlashcardRating('forgot'));
}

if (flashcardPrevBtn) {
  flashcardPrevBtn.addEventListener('click', () => {
    if (flashcardDeck) {
      flashcardDeck.move(-1);
    } else if (flashcardIndex > 0) {
      flashcardIndex -= 1;
    }
    flashcardFlipped = false;
    renderFlashcard();
  });
}

if (flashcardNextBtn) {
  flashcardNextBtn.addEventListener('click', () => {
    const state = flashcardDeck ? flashcardDeck.getState() : null;
    if (flashcardDeck && state) {
      if (state.position < state.totalInQueue - 1) {
        flashcardDeck.move(1);
        flashcardFlipped = false;
        renderFlashcard();
      } else {
        navigateToView('repaso-simulacion');
      }
      return;
    }
    if (flashcardIndex < flashcardsData.length - 1) {
      flashcardIndex += 1;
      flashcardFlipped = false;
      renderFlashcard();
    } else {
      navigateToView('repaso-simulacion');
    }
  });
}

const savedSearch = document.getElementById('savedSearch');
const savedFilterChips = document.querySelectorAll('.saved-filter-chip');
const savedCount = document.getElementById('savedCount');
let currentSavedFilter = 'todos';

function applySavedFilters() {
  const query = savedSearch ? savedSearch.value.trim().toLowerCase() : '';
  const liveSavedCards = document.querySelectorAll('.saved-card');
  let count = 0;

  liveSavedCards.forEach((card) => {
    const type = card.dataset.savedType || '';
    const text = card.dataset.savedSearch || '';
    const matchType = currentSavedFilter === 'todos' || type === currentSavedFilter;
    const matchText = !query || text.includes(query);
    const visible = matchType && matchText;
    card.hidden = !visible;
    if (visible) count += 1;
  });

  if (savedCount) {
    savedCount.textContent = count === 1 ? '1 contenido' : `${count} contenidos`;
  }
}

savedFilterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    savedFilterChips.forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    currentSavedFilter = chip.dataset.savedFilter || 'todos';
    applySavedFilters();
  });
});

if (savedSearch) {
  savedSearch.addEventListener('input', applySavedFilters);
}

const spaceSelectFileBtn = document.getElementById('spaceSelectFileBtn');
const spaceFileInput = document.getElementById('spaceFileInput');
if (spaceSelectFileBtn && spaceFileInput) {
  spaceSelectFileBtn.addEventListener('click', () => {
    spaceFileInput.click();
  });
}

const spaceQtyRadios = document.querySelectorAll('input[name="spaceQty"]');
spaceQtyRadios.forEach((radio) => {
  radio.addEventListener('change', () => {
    document.querySelectorAll('.space-qty-card').forEach((card) => {
      card.classList.remove('is-selected');
    });
    const parent = radio.closest('.space-qty-card');
    if (parent) parent.classList.add('is-selected');
  });
});

const generateSpaceBtn = document.getElementById('generateSpaceBtn');
const spaceTopicInput = document.getElementById('spaceTopicInput');
const createdSpaceTitle = document.getElementById('createdSpaceTitle');
const createdSpaceQty = document.getElementById('createdSpaceQty');

if (generateSpaceBtn) {
  generateSpaceBtn.addEventListener('click', () => {
    const topic = spaceTopicInput ? spaceTopicInput.value.trim() : '';
    if (topic && createdSpaceTitle) {
      createdSpaceTitle.textContent = topic;
    }
    const checkedQty = document.querySelector('input[name="spaceQty"]:checked');
    if (checkedQty && createdSpaceQty) {
      createdSpaceQty.textContent = `${checkedQty.value} preguntas`;
    }
  });
}

const copySpaceCodeBtn = document.getElementById('copySpaceCodeBtn');
const shareSpaceCodeBtn = document.getElementById('shareSpaceCodeBtn');
const copyCodeFeedback = document.getElementById('copyCodeFeedback');

function handleCopySpaceCode() {
  const codeTextEl = document.getElementById('createdSpaceCodeText');
  const code = (codeTextEl ? codeTextEl.textContent : 'NX4821').trim() || 'NX4821';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(code).catch(() => {});
  }
  if (copyCodeFeedback) {
    copyCodeFeedback.textContent = `Código ${code} copiado al portapapeles. Compártelo con tu grupo.`;
  }
}

if (copySpaceCodeBtn) copySpaceCodeBtn.addEventListener('click', handleCopySpaceCode);
if (shareSpaceCodeBtn) shareSpaceCodeBtn.addEventListener('click', handleCopySpaceCode);

const spaceExerciseOptions = document.querySelectorAll('#spaceExerciseOptions .quiz-option');
spaceExerciseOptions.forEach((opt) => {
  opt.addEventListener('click', () => {
    spaceExerciseOptions.forEach((item) => {
      item.classList.remove('is-selected');
      item.setAttribute('aria-checked', 'false');
    });
    opt.classList.add('is-selected');
    opt.setAttribute('aria-checked', 'true');
  });
});

const mindmapDefs = {
  poo: {
    title: 'Programación Orientada a Objetos',
    desc: 'Paradigma que organiza el software en clases y objetos que encapsulan estado y comportamiento.'
  },
  herencia: {
    title: 'Herencia',
    desc: 'Permite crear una clase hija que reutiliza atributos y métodos de una clase base sin duplicar código.'
  },
  polimorfismo: {
    title: 'Polimorfismo',
    desc: 'Capacidad de que un mismo método adopte comportamientos distintos según la subclase que lo ejecute.'
  },
  encapsulamiento: {
    title: 'Encapsulamiento',
    desc: 'Protege el estado interno de un objeto exponiendo únicamente interfaces controladas.'
  },
  abstraccion: {
    title: 'Abstracción',
    desc: 'Modela solo las características esenciales de una entidad ocultando los detalles de implementación.'
  }
};

const mindmapViewport = document.getElementById('mindmapViewport');
const mindmapCanvas = document.getElementById('mindmapCanvas');
const mmZoomIn = document.getElementById('mmZoomIn');
const mmZoomOut = document.getElementById('mmZoomOut');
const mmZoomReset = document.getElementById('mmZoomReset');
const mindmapPopover = document.getElementById('mindmapPopover');
const mindmapPopTitle = document.getElementById('mindmapPopTitle');
const mindmapPopDesc = document.getElementById('mindmapPopDesc');
const mindmapPopClose = document.getElementById('mindmapPopClose');
const mmNodes = document.querySelectorAll('.mm-node');
const mmEdges = document.querySelectorAll('.mm-edge');

let mmScale = 1;
let mmX = 0;
let mmY = 0;
let mmDragging = false;
let mmStartX = 0;
let mmStartY = 0;

function updateMindmapTransform() {
  if (mindmapCanvas) {
    mindmapCanvas.setAttribute('transform', `translate(${mmX} ${mmY}) scale(${mmScale})`);
  }
  if (mmZoomReset) {
    mmZoomReset.textContent = `${Math.round(mmScale * 100)}%`;
  }
}

if (mmZoomIn) {
  mmZoomIn.addEventListener('click', () => {
    mmScale = Math.min(1.8, Number((mmScale + 0.2).toFixed(2)));
    updateMindmapTransform();
  });
}

if (mmZoomOut) {
  mmZoomOut.addEventListener('click', () => {
    mmScale = Math.max(0.6, Number((mmScale - 0.2).toFixed(2)));
    updateMindmapTransform();
  });
}

if (mmZoomReset) {
  mmZoomReset.addEventListener('click', () => {
    mmScale = 1;
    mmX = 0;
    mmY = 0;
    updateMindmapTransform();
  });
}

if (mindmapViewport) {
  mindmapViewport.addEventListener('pointerdown', (event) => {
    if (event.target.closest('.mm-node') || event.target.closest('.mindmap-popover')) return;
    mmDragging = true;
    mmStartX = event.clientX - mmX;
    mmStartY = event.clientY - mmY;
  });

  window.addEventListener('pointermove', (event) => {
    if (!mmDragging) return;
    mmX = event.clientX - mmStartX;
    mmY = event.clientY - mmStartY;
    updateMindmapTransform();
  });

  window.addEventListener('pointerup', () => {
    mmDragging = false;
  });
}

function clearMindmapSelection() {
  mmNodes.forEach((n) => n.classList.remove('is-active', 'is-dimmed'));
  mmEdges.forEach((e) => e.classList.remove('is-dimmed'));
  if (mindmapPopover) mindmapPopover.hidden = true;
}

mmNodes.forEach((node) => {
  const selectNode = () => {
    const key = node.dataset.mmNode;
    const info = key ? mindmapDefs[key] : null;
    if (!info) return;

    mmNodes.forEach((n) => {
      const keep = n.dataset.mmNode === key || n.dataset.mmNode === 'poo';
      n.classList.toggle('is-active', n.dataset.mmNode === key);
      n.classList.toggle('is-dimmed', !keep);
    });
    mmEdges.forEach((e) => {
      e.classList.toggle('is-dimmed', key !== 'poo' && e.dataset.mmEdge !== key);
    });

    if (mindmapPopTitle) mindmapPopTitle.textContent = info.title;
    if (mindmapPopDesc) mindmapPopDesc.textContent = info.desc;
    if (mindmapPopover) mindmapPopover.hidden = false;
  };

  node.addEventListener('click', selectNode);
  node.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectNode();
    }
  });
});

if (mindmapPopClose) {
  mindmapPopClose.addEventListener('click', clearMindmapSelection);
}

const pollOptions = document.querySelectorAll('.poll-option');
const pollVoteBtn = document.getElementById('pollVoteBtn');
const pollResults = document.getElementById('pollResults');
const pollOptionsWrap = document.getElementById('pollOptions');
const pollFooter = document.getElementById('pollFooter');
const pollData = [
  { label: 'Herencia y clases base', votes: 8 },
  { label: 'Polimorfismo en casos reales', votes: 14 },
  { label: 'Diseño de clases abstractas', votes: 5 }
];
let selectedPollIndex = null;

pollOptions.forEach((opt) => {
  opt.addEventListener('click', () => {
    pollOptions.forEach((item) => {
      item.classList.remove('is-selected');
      item.setAttribute('aria-checked', 'false');
    });
    opt.classList.add('is-selected');
    opt.setAttribute('aria-checked', 'true');
    selectedPollIndex = Number(opt.dataset.pollOpt);
    if (pollVoteBtn) pollVoteBtn.disabled = false;
  });
});

if (pollVoteBtn) {
  pollVoteBtn.addEventListener('click', () => {
    if (selectedPollIndex === null) return;
    pollData[selectedPollIndex].votes += 1;
    const total = pollData.reduce((acc, item) => acc + item.votes, 0);

    if (pollResults) {
      pollResults.innerHTML = pollData
        .map((item, idx) => {
          const pct = Math.round((item.votes / total) * 100);
          const cls = idx === selectedPollIndex ? 'poll-bar-row poll-bar-row--mine' : 'poll-bar-row';
          return `<div class="${cls}"><div class="poll-bar-row__head"><span>${item.label}</span><span>${pct}%</span></div><div class="progress-track"><span class="progress-fill" style="width:${pct}%"></span></div></div>`;
        })
        .join('');
      pollResults.hidden = false;
    }
    if (pollOptionsWrap) pollOptionsWrap.hidden = true;
    if (pollFooter) pollFooter.hidden = true;
  });
}

const difficultyBtns = document.querySelectorAll('.difficulty-btn');
const difficultyCommentWrap = document.getElementById('difficultyCommentWrap');
const difficultyComment = document.getElementById('difficultyComment');
const difficultySubmitBtn = document.getElementById('difficultySubmitBtn');
const difficultySkipBtn = document.getElementById('difficultySkipBtn');
const difficultyStatus = document.getElementById('difficultyStatus');
const difficultyScale = document.getElementById('difficultyScale');
let chosenDifficulty = '';

difficultyBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    difficultyBtns.forEach((b) => {
      b.classList.remove('is-selected');
      b.setAttribute('aria-checked', 'false');
    });
    btn.classList.add('is-selected');
    btn.setAttribute('aria-checked', 'true');
    chosenDifficulty = btn.dataset.difficulty || '';
    if (difficultyCommentWrap) difficultyCommentWrap.hidden = false;
  });
});

if (difficultySubmitBtn) {
  difficultySubmitBtn.addEventListener('click', () => {
    if (!chosenDifficulty) return;
    const commentInput = document.getElementById('difficultyComment');
    const comment = commentInput ? commentInput.value : '';
    if (studentLogic && typeof studentLogic.recordModuleDifficulty === 'function') {
      studentLogic.recordModuleDifficulty(
        currentCourseId,
        chosenDifficulty,
        comment,
        typeof localStorage !== 'undefined' ? localStorage : null
      );
    }
    if (difficultyScale) difficultyScale.hidden = true;
    if (difficultyCommentWrap) difficultyCommentWrap.hidden = true;
    if (difficultySkipBtn) difficultySkipBtn.hidden = true;
    if (difficultyStatus) {
      difficultyStatus.textContent = `Valoración «${chosenDifficulty}» registrada. Se actualizó el indicador de dificultad del módulo.`;
      difficultyStatus.hidden = false;
    }
  });
}

if (difficultySkipBtn) {
  difficultySkipBtn.addEventListener('click', () => {
    if (difficultyScale) difficultyScale.hidden = true;
    if (difficultyCommentWrap) difficultyCommentWrap.hidden = true;
    difficultySkipBtn.hidden = true;
    if (difficultyStatus) {
      difficultyStatus.textContent = 'Progreso de lectura guardado al 100 % sin registrar percepción.';
      difficultyStatus.hidden = false;
    }
  });
}

const mobilityToggleBtn = document.getElementById('mobilityToggleBtn');
const mobilityAudioBar = document.getElementById('mobilityAudioBar');
const mobilityPlayBtn = document.getElementById('mobilityPlayBtn');
const mobilityExitBtn = document.getElementById('mobilityExitBtn');
let mobilityAudioPlaying = true;

let mobilityWakeLock = null;

async function syncMobilityBackgroundApis(enabled) {
  if (typeof navigator === 'undefined') return;
  if (enabled) {
    if (navigator.wakeLock && typeof navigator.wakeLock.request === 'function') {
      try {
        mobilityWakeLock = await navigator.wakeLock.request('screen');
      } catch (_) {}
    }
    if ('mediaSession' in navigator && navigator.mediaSession) {
      try {
        if (typeof MediaMetadata === 'function') {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: 'NexIA — Audio en segundo plano',
            artist: 'Modo Movilidad'
          });
        }
        navigator.mediaSession.setActionHandler('play', () => {
          mobilityAudioPlaying = true;
          if (mobilityPlayBtn) mobilityPlayBtn.textContent = 'Pausar audio';
        });
        navigator.mediaSession.setActionHandler('pause', () => {
          mobilityAudioPlaying = false;
          if (mobilityPlayBtn) mobilityPlayBtn.textContent = 'Reanudar audio';
        });
      } catch (_) {}
    }
  } else if (mobilityWakeLock && typeof mobilityWakeLock.release === 'function') {
    try {
      await mobilityWakeLock.release();
    } catch (_) {}
    mobilityWakeLock = null;
  }
}

function setMobilityMode(enabled) {
  document.body.classList.toggle('mobility-mode', enabled);
  if (mobilityToggleBtn) {
    mobilityToggleBtn.setAttribute('aria-pressed', String(enabled));
  }
  if (mobilityAudioBar) {
    mobilityAudioBar.hidden = !enabled;
  }
  syncMobilityBackgroundApis(enabled);
}

if (mobilityToggleBtn) {
  mobilityToggleBtn.addEventListener('click', () => {
    const next = !document.body.classList.contains('mobility-mode');
    setMobilityMode(next);
  });
}

if (mobilityExitBtn) {
  mobilityExitBtn.addEventListener('click', () => setMobilityMode(false));
}

if (mobilityPlayBtn) {
  mobilityPlayBtn.addEventListener('click', () => {
    mobilityAudioPlaying = !mobilityAudioPlaying;
    mobilityPlayBtn.textContent = mobilityAudioPlaying ? 'Pausar audio' : 'Reproducir audio';
  });
}

const seniorsToggleBtn = document.getElementById('seniorsToggleBtn');
const seniorsPanel = document.getElementById('seniorsPanel');
const seniorsList = document.getElementById('seniorsList');

const seniorTipsData = [
  {
    id: 's1',
    author: 'Mateo R. · 8.º ciclo',
    text: 'Piensa en la herencia como un molde de galletas: Vehículo define la forma base y Auto solo agrega sus detalles sin rehacer todo.',
    votes: 14,
    voted: false
  },
  {
    id: 's2',
    author: 'Valeria C. · 7.º ciclo',
    text: 'Si dudas entre heredar o copiar código, pregúntate: ¿un Auto ES UN Vehículo? Si la respuesta es sí, usa herencia.',
    votes: 11,
    voted: false
  },
  {
    id: 's3',
    author: 'Diego M. · 9.º ciclo',
    text: 'En el parcial siempre preguntan sobreescritura: recuerda que la clase hija puede redefinir moverse() sin tocar la clase padre.',
    votes: 9,
    voted: false
  }
];

function renderSeniorTips() {
  if (!seniorsList) return;
  const sorted = [...seniorTipsData].sort((a, b) => b.votes - a.votes);
  seniorsList.innerHTML = sorted
    .map((tip) => `
      <div class="senior-note">
        <div class="senior-note__meta">
          <span class="senior-note__author">${tip.author}</span>
          <span>Validado</span>
        </div>
        <p class="senior-note__text">${tip.text}</p>
        <button type="button" class="senior-upvote-btn ${tip.voted ? 'is-voted' : ''}" data-senior-id="${tip.id}">
          Me sirvió (${tip.votes})
        </button>
      </div>
    `)
    .join('');
}

if (seniorsToggleBtn && seniorsPanel) {
  renderSeniorTips();
  seniorsToggleBtn.addEventListener('click', () => {
    const opening = seniorsPanel.hidden;
    seniorsPanel.hidden = !opening;
    seniorsToggleBtn.setAttribute('aria-expanded', String(opening));
  });
}

if (seniorsList) {
  seniorsList.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-senior-id]');
    if (!btn) return;
    const tip = seniorTipsData.find((item) => item.id === btn.dataset.seniorId);
    if (!tip) return;
    tip.voted = !tip.voted;
    tip.votes += tip.voted ? 1 : -1;
    renderSeniorTips();
  });
}

const notesFileInput = document.getElementById('notesFileInput');
const notesUploadBtn = document.getElementById('notesUploadBtn');
const notesBlurryBtn = document.getElementById('notesBlurryBtn');
const notesFileName = document.getElementById('notesFileName');
const notesTextInput = document.getElementById('notesTextInput');
const analyzeNotesBtn = document.getElementById('analyzeNotesBtn');
const notesErrorMsg = document.getElementById('notesErrorMsg');
const notesResult = document.getElementById('notesResult');
const notesCapturedList = document.getElementById('notesCapturedList');
const notesOmittedList = document.getElementById('notesOmittedList');
let notesHasFile = false;
let notesIsBlurry = false;

if (notesUploadBtn && notesFileInput) {
  notesUploadBtn.addEventListener('click', () => notesFileInput.click());
  notesFileInput.addEventListener('change', () => {
    if (notesFileInput.files && notesFileInput.files.length > 0) {
      const f = notesFileInput.files[0];
      notesHasFile = true;
      notesIsBlurry = /borros|blur/i.test(f.name);
      if (notesFileName) notesFileName.textContent = `Archivo cargado: ${f.name}`;
      if (notesErrorMsg) notesErrorMsg.hidden = true;
    }
  });
}

if (notesBlurryBtn) {
  notesBlurryBtn.addEventListener('click', () => {
    notesHasFile = true;
    notesIsBlurry = true;
    if (notesFileName) notesFileName.textContent = 'Archivo cargado: libreta_borrosa.jpg';
    if (notesResult) notesResult.hidden = true;
    if (notesErrorMsg) {
      notesErrorMsg.textContent = 'No se pudo leer la imagen con claridad, por favor intenta tomar la foto con mejor iluminación.';
      notesErrorMsg.hidden = false;
    }
  });
}

if (analyzeNotesBtn) {
  analyzeNotesBtn.addEventListener('click', () => {
    const textVal = notesTextInput ? notesTextInput.value.trim() : '';
    if (notesIsBlurry) {
      if (notesResult) notesResult.hidden = true;
      if (notesErrorMsg) {
        notesErrorMsg.textContent = 'No se pudo leer la imagen con claridad, por favor intenta tomar la foto con mejor iluminación.';
        notesErrorMsg.hidden = false;
      }
      return;
    }
    if (!notesHasFile && !textVal) {
      if (notesErrorMsg) {
        notesErrorMsg.textContent = 'Sube una fotografía (JPG/PNG) o escribe tus apuntes para analizarlos.';
        notesErrorMsg.hidden = false;
      }
      return;
    }

    if (notesErrorMsg) notesErrorMsg.hidden = true;
    if (notesCapturedList) {
      notesCapturedList.innerHTML = '<li><span class="check-circle" aria-hidden="true">✓</span><span>Herencia entre clase base y subclase</span></li><li><span class="check-circle" aria-hidden="true">✓</span><span>Reutilización del método moverse()</span></li>';
    }
    if (notesOmittedList) {
      notesOmittedList.innerHTML = '<li><span class="check-circle" aria-hidden="true">!</span><span>Sobreescritura de métodos con @override</span></li><li><span class="check-circle" aria-hidden="true">!</span><span>Diferencia entre clase abstracta e interfaz</span></li>';
    }
    if (notesResult) notesResult.hidden = false;
  });
}

const markDoubtFab = document.getElementById('markDoubtFab');
const doubtModal = document.getElementById('doubtModal');
const doubtModalClose = document.getElementById('doubtModalClose');
const doubtTimeNow = document.getElementById('doubtTimeNow');
const doubtTopicBtns = document.querySelectorAll('.doubt-topic-btn');
const confirmDoubtBtn = document.getElementById('confirmDoubtBtn');
const goPostclassBtn = document.getElementById('goPostclassBtn');
const doubtModalFeedback = document.getElementById('doubtModalFeedback');
const postclassDoubtsList = document.getElementById('postclassDoubtsList');
const doubtsEmptyHint = document.getElementById('doubtsEmptyHint');
const doubtsCountTag = document.getElementById('doubtsCountTag');
let selectedDoubtBtn = null;
const recordedDoubts = [];

function getCurrentTimeLabel() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

const postclassLockNotice = document.getElementById('postclassLockNotice');

function syncClassAndPostclassVisibility() {
  if (!window.NexiaStudentLogic) return;
  const store = typeof localStorage !== 'undefined' ? localStorage : null;
  if (markDoubtFab && typeof window.NexiaStudentLogic.isDuringClassSchedule === 'function') {
    markDoubtFab.hidden = !window.NexiaStudentLogic.isDuringClassSchedule(store);
  }
  const unlocked = typeof window.NexiaStudentLogic.isPostclassUnlocked === 'function'
    ? window.NexiaStudentLogic.isPostclassUnlocked(store)
    : true;
  if (postclassLockNotice) {
    postclassLockNotice.hidden = unlocked;
  }
  const postclassChallengeBtn = document.getElementById('postclassChallengeCheckBtn');
  if (postclassChallengeBtn) postclassChallengeBtn.disabled = !unlocked;
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', syncClassAndPostclassVisibility);
}
syncClassAndPostclassVisibility();

function renderRecordedDoubts() {
  if (!postclassDoubtsList) return;
  if (doubtsCountTag) {
    doubtsCountTag.textContent = recordedDoubts.length === 1 ? '1 tema marcado' : `${recordedDoubts.length} temas marcados`;
  }
  if (recordedDoubts.length === 0) return;
  if (doubtsEmptyHint) doubtsEmptyHint.hidden = true;

  postclassDoubtsList.innerHTML = recordedDoubts
    .map((item) => `
      <div class="doubt-card">
        <div class="doubt-card__head">
          <span class="doubt-card__title">${item.topic}</span>
          <span class="doubt-card__time">Marcado ${item.time}</span>
        </div>
        <p class="doubt-card__summary">${item.summary}</p>
        <button type="button" class="app-btn app-btn--primary app-btn--sm" data-nav-target="practiquemos">Practicar mini-ejercicio</button>
      </div>
    `)
    .join('');
}

if (markDoubtFab && doubtModal) {
  markDoubtFab.addEventListener('click', () => {
    if (doubtTimeNow) doubtTimeNow.textContent = getCurrentTimeLabel();
    if (doubtModalFeedback) doubtModalFeedback.hidden = true;
    doubtModal.hidden = false;
  });
}

if (doubtModalClose && doubtModal) {
  doubtModalClose.addEventListener('click', () => {
    doubtModal.hidden = true;
  });
}

doubtTopicBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    doubtTopicBtns.forEach((b) => b.classList.remove('is-selected'));
    btn.classList.add('is-selected');
    selectedDoubtBtn = btn;
    if (confirmDoubtBtn) confirmDoubtBtn.disabled = false;
  });
});

if (confirmDoubtBtn) {
  confirmDoubtBtn.addEventListener('click', () => {
    if (!selectedDoubtBtn) return;
    const topic = selectedDoubtBtn.dataset.doubtTopic || '';
    const summary = selectedDoubtBtn.dataset.doubtSummary || '';
    const time = getCurrentTimeLabel();
    if (!recordedDoubts.some((d) => d.topic === topic)) {
      recordedDoubts.push({ topic, summary, time });
      renderRecordedDoubts();
    }
    if (doubtModalFeedback) {
      doubtModalFeedback.textContent = `«${topic}» registrado a las ${time} y añadido a tu paquete Postclase.`;
      doubtModalFeedback.hidden = false;
    }
  });
}

if (goPostclassBtn && doubtModal) {
  goPostclassBtn.addEventListener('click', () => {
    doubtModal.hidden = true;
    navigateToView('repaso-home');
  });
}

const darkModeToggle = document.getElementById('darkModeToggle');
const lessonDarkModeToggleBtn = document.getElementById('lessonDarkModeToggleBtn');

function applyDarkMode(enabled, persist = true) {
  const isDark = Boolean(enabled);
  document.body.classList.toggle('dark-mode', isDark);
  if (darkModeToggle) darkModeToggle.checked = isDark;
  if (lessonDarkModeToggleBtn) lessonDarkModeToggleBtn.setAttribute('aria-pressed', String(isDark));
  if (persist && typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem('nexia_dark_mode', String(isDark));
    } catch (_) {}
  }
}

if (darkModeToggle) {
  darkModeToggle.addEventListener('change', () => applyDarkMode(darkModeToggle.checked, true));
}
if (lessonDarkModeToggleBtn) {
  lessonDarkModeToggleBtn.addEventListener('click', () => {
    applyDarkMode(!document.body.classList.contains('dark-mode'), true);
  });
}

if (typeof localStorage !== 'undefined' && localStorage.getItem('nexia_dark_mode') === 'true') {
  applyDarkMode(true, false);
}

const notifBtn = document.getElementById('notifBtn');
const notifDot = document.getElementById('notifDot');
const notifPopover = document.getElementById('notifPopover');
const notifMarkReadBtn = document.getElementById('notifMarkReadBtn');

function readWeeklyRoutine() {
  const fallback = { days: ['lun', 'mie', 'vie'], startTime: '19:00', endTime: '21:00', silenceOutside: true };
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('nexia_weekly_routine') : null;
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch (_) {
    return fallback;
  }
}

function renderDynamicNotifications() {
  if (!notifPopover || !window.NexiaStudentLogic || typeof window.NexiaStudentLogic.buildProcrastinationNotifications !== 'function') {
    return;
  }
  let lastCard = { courseId: 'poo', conceptIndex: 1, title: 'Herencia y polimorfismo' };
  try {
    const rawCard = typeof localStorage !== 'undefined' ? localStorage.getItem('nexia_last_reading_card') : null;
    if (rawCard) lastCard = JSON.parse(rawCard);
  } catch (_) {}

  const routine = readWeeklyRoutine();
  const policy = typeof window.NexiaStudentLogic.evaluateRoutineNotificationPolicy === 'function'
    ? window.NexiaStudentLogic.evaluateRoutineNotificationPolicy(routine, new Date(), 40)
    : { isSilenced: false, shouldSendFiveMinReminder: false };
  const hoursRemaining = typeof window.NexiaStudentLogic.computeHoursToDeadline === 'function'
    ? window.NexiaStudentLogic.computeHoursToDeadline(typeof localStorage !== 'undefined' ? localStorage : null, new Date())
    : 18;
  const alerts = window.NexiaStudentLogic.buildProcrastinationNotifications(40, hoursRemaining, lastCard, policy);

  if (policy.shouldSendFiveMinReminder && policy.reminderMessage) {
    alerts.unshift({
      id: 'notif-5min',
      courseId: lastCard.courseId || 'poo',
      conceptIndex: lastCard.conceptIndex || 0,
      title: 'Tu rutina de estudio inicia en breve',
      text: policy.reminderMessage
    });
  }

  const listWrap = notifPopover.querySelector('.notif-list') || notifPopover;
  if (alerts.length === 0) {
    if (notifDot) notifDot.hidden = true;
    notifPopover.querySelectorAll('.notif-item').forEach((el) => el.remove());
    let emptyNote = notifPopover.querySelector('.notif-empty-note');
    if (!emptyNote) {
      emptyNote = document.createElement('p');
      emptyNote.className = 'card__sub notif-empty-note';
      listWrap.appendChild(emptyNote);
    }
    emptyNote.textContent = policy.isSilenced
      ? 'Recordatorios silenciados fuera de tu horario semanal.'
      : 'No tienes pendientes urgentes. ¡Buen ritmo!';
    return;
  }

  const existingEmpty = notifPopover.querySelector('.notif-empty-note');
  if (existingEmpty) existingEmpty.remove();
  notifPopover.querySelectorAll('.notif-item').forEach((el) => el.remove());
  alerts.forEach((al) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'notif-item';
    btn.dataset.navTarget = 'leccion';
    btn.dataset.course = al.courseId;
    btn.dataset.conceptIndex = String(al.conceptIndex);
    btn.innerHTML = `<strong>${al.title}</strong><span>${al.text}</span>`;
    btn.addEventListener('click', () => {
      currentCourseId = al.courseId;
      currentConceptIndex = Number(al.conceptIndex) || 0;
      renderLessonConcept(0);
      navigateToView('leccion');
      notifPopover.hidden = true;
      if (notifBtn) notifBtn.setAttribute('aria-expanded', 'false');
    });
    listWrap.appendChild(btn);
  });
  if (notifDot) notifDot.hidden = false;
  if (typeof Notification !== 'undefined' && Notification.permission === 'granted' && alerts[0]) {
    try {
      new Notification(alerts[0].title, { body: alerts[0].text });
    } catch (_) {}
  }
}

if (notifBtn && notifPopover) {
  renderDynamicNotifications();
  notifBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    if (typeof Notification !== 'undefined' && Notification.permission === 'default' && typeof Notification.requestPermission === 'function') {
      Notification.requestPermission().catch(() => {});
    }
    const opening = notifPopover.hidden;
    if (opening) renderDynamicNotifications();
    notifPopover.hidden = !opening;
    notifBtn.setAttribute('aria-expanded', String(opening));
  });

  document.addEventListener('click', (event) => {
    if (!notifPopover.hidden && !event.target.closest('.notif-wrap')) {
      notifPopover.hidden = true;
      notifBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

if (notifMarkReadBtn) {
  notifMarkReadBtn.addEventListener('click', () => {
    if (notifDot) notifDot.hidden = true;
    notifMarkReadBtn.textContent = 'Todo leído ✓';
    notifMarkReadBtn.disabled = true;
  });
}

const saveSummaryBtn = document.getElementById('saveSummaryBtn');
const savedGrid = document.getElementById('savedGrid');

if (saveSummaryBtn && savedGrid) {
  saveSummaryBtn.addEventListener('click', () => {
    const activeCourse = typeof currentCourseId !== 'undefined' ? currentCourseId : 'poo';
    const bundle = window.NexiaStudentLogic ? window.NexiaStudentLogic.getCourseBundle(activeCourse) : null;
    const summaryTitle = bundle ? bundle.summary.title : 'Síntesis IA: Herencia y polimorfismo';
    const courseTitle = bundle ? bundle.courseTitle : 'Programación Orientada a Objetos';
    const summaryPreview = bundle ? bundle.summary.preview : 'Reutilización de atributos/métodos desde una clase base y especialización de comportamiento en subclases.';

    const newCard = document.createElement('article');
    newCard.className = 'saved-card';
    newCard.dataset.savedType = 'ia';
    newCard.dataset.savedSearch = `${summaryTitle} ${courseTitle} ${summaryPreview}`.toLowerCase();
    newCard.innerHTML = `
      <div class="saved-card__head">
        <span class="status-chip status-chip--purple">Explicaciones IA</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5558F5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>
      <h3 class="saved-card__title">${summaryTitle}</h3>
      <p class="saved-card__course">${courseTitle}</p>
      <div class="saved-preview">
        <p class="saved-preview__text">${summaryPreview}</p>
      </div>
      <div class="saved-card__footer">
        <span class="saved-card__meta">Guardado hoy · Síntesis IA</span>
        <button type="button" class="text-action-btn" data-nav-target="leccion" data-course="${activeCourse}" data-concept-index="0">Abrir lección →</button>
      </div>
    `;
    savedGrid.prepend(newCard);
    applySavedFilters();
    saveSummaryBtn.textContent = 'Guardado en favoritos ✓';
    saveSummaryBtn.disabled = true;
  });
}

const voiceRecordBtn = document.getElementById('voiceRecordBtn');
const voiceRecordLabel = document.getElementById('voiceRecordLabel');
const voiceStatusBar = document.getElementById('voiceStatusBar');
const voiceTimerText = document.getElementById('voiceTimerText');
const voiceFeedbackNote = document.getElementById('voiceFeedbackNote');
const simProposalInput = document.getElementById('simProposalInput');

let voiceInterval = null;
let voiceSeconds = 0;
let isRecordingVoice = false;

function formatVoiceTime(sec) {
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function stopVoiceRecording() {
  isRecordingVoice = false;
  if (voiceInterval) {
    window.clearInterval(voiceInterval);
    voiceInterval = null;
  }
  if (voiceStatusBar) voiceStatusBar.hidden = true;
  if (voiceRecordLabel) voiceRecordLabel.textContent = 'Grabar nota de voz';
  if (simProposalInput) {
    simProposalInput.value = 'Crearía una clase base Vehiculo con atributos comunes y el método moverse(), y subclases como Auto y Bicicleta que hereden esos atributos y sobrescriban moverse() según su comportamiento.';
  }
  if (voiceFeedbackNote) {
    voiceFeedbackNote.textContent = 'Nota de voz transcrita por IA. Puedes editarla antes de enviar.';
  }
}

if (voiceRecordBtn) {
  voiceRecordBtn.addEventListener('click', () => {
    if (isRecordingVoice) {
      stopVoiceRecording();
      return;
    }
    isRecordingVoice = true;
    voiceSeconds = 0;
    if (voiceStatusBar) voiceStatusBar.hidden = false;
    if (voiceRecordLabel) voiceRecordLabel.textContent = 'Detener y transcribir';
    if (voiceTimerText) voiceTimerText.textContent = 'Grabando · 00:00 / 01:00';
    if (voiceFeedbackNote) voiceFeedbackNote.textContent = 'Escuchando tu propuesta... máximo 1 minuto.';

    voiceInterval = window.setInterval(() => {
      voiceSeconds += 1;
      if (voiceTimerText) {
        voiceTimerText.textContent = `Grabando · ${formatVoiceTime(voiceSeconds)} / 01:00`;
      }
      if (voiceSeconds >= 60) {
        stopVoiceRecording();
      }
    }, 1000);
  });
}

const radarLabels = document.querySelectorAll('.radar-label--interactive');
const progressRecTitle = document.getElementById('progressRecTitle');
const progressRecText = document.getElementById('progressRecText');
const progressRecList = document.getElementById('progressRecList');

const competencyFeedback = {
  comprension: {
    title: 'Comprensión · 78%',
    text: 'Dominas los fundamentos teóricos de herencia y clases base. Mantén este nivel repasando tus resúmenes IA.',
    items: ['Repasar Síntesis IA antes del parcial', 'Conectar conceptos en el mapa mental']
  },
  aplicacion: {
    title: 'Aplicación · 54%',
    text: 'Es tu mayor oportunidad de mejora. Te recomendamos practicar escribiendo jerarquías de clases en casos reales.',
    items: ['Ejercicios de aplicación en POO', 'Simulaciones de casos reales']
  },
  analisis: {
    title: 'Análisis · 68%',
    text: 'Identificas bien relaciones entre clases, pero puedes afinar cómo detectar duplicación de código.',
    items: ['Comparar herencia vs composición', 'Revisar errores frecuentes en quizzes']
  },
  sintesis: {
    title: 'Síntesis · 72%',
    text: 'Logras resumir ideas clave con claridad. Usa el módulo Postclase para validar tus apuntes escritos.',
    items: ['Subir apuntes postclase para validación', 'Crear flashcards propias']
  },
  razonamiento: {
    title: 'Razonamiento · 65%',
    text: 'Tu toma de decisiones ante alternativas mejora cuando usas pistas IA con calma antes de responder.',
    items: ['Practicar autoevaluación reflexiva', 'Justificar respuestas con nota de voz']
  }
};

function selectRadarCompetency(labelEl) {
  const key = labelEl.dataset.competency;
  const info = key ? competencyFeedback[key] : null;
  if (!info) return;

  radarLabels.forEach((el) => el.classList.remove('is-active'));
  labelEl.classList.add('is-active');

  if (progressRecTitle) progressRecTitle.textContent = info.title;
  if (progressRecText) progressRecText.textContent = info.text;
  if (progressRecList) {
    progressRecList.innerHTML = info.items
      .map((item) => `<li><span class="check-circle check-circle--white" aria-hidden="true">✓</span><span>${item}</span></li>`)
      .join('');
  }
}

radarLabels.forEach((labelEl) => {
  labelEl.addEventListener('click', () => selectRadarCompetency(labelEl));
  labelEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectRadarCompetency(labelEl);
    }
  });
});

const draftQuestionsList = document.getElementById('draftQuestionsList');
const draftStatusHint = document.getElementById('draftStatusHint');
const approvePublishSpaceBtn = document.getElementById('approvePublishSpaceBtn');

const draftQuestions = [
  {
    id: 'dq1',
    text: '¿Qué permite la herencia en Programación Orientada a Objetos?',
    options: [
      'A. Reutilizar atributos y métodos de una clase base',
      'B. Eliminar objetos automáticamente',
      'C. Evitar el uso de métodos en subclases'
    ],
    editingText: false,
    editingOptions: false
  },
  {
    id: 'dq2',
    text: '¿Cómo se manifiesta el polimorfismo entre Vehículo, Auto y Bicicleta?',
    options: [
      'A. Cada subclase redefine moverse() con su propio comportamiento',
      'B. Todas las subclases ejecutan exactamente las mismas líneas',
      'C. Las subclases no pueden tener métodos propios'
    ],
    editingText: false,
    editingOptions: false
  },
  {
    id: 'dq3',
    text: '¿Qué ventaja directa tiene agrupar comportamiento común en una clase padre?',
    options: [
      'A. Reduce la duplicación de código y facilita el mantenimiento',
      'B. Obliga a reescribir todos los atributos en cada subclase',
      'C. Impide crear nuevas clases hijas en el futuro'
    ],
    editingText: false,
    editingOptions: false
  }
];

function renderDraftQuestions() {
  if (!draftQuestionsList) return;
  draftQuestionsList.innerHTML = draftQuestions
    .map((q, index) => {
      const titleBlock = q.editingText
        ? `<div class="draft-q-edit-row"><input type="text" class="draft-q-input" data-draft-text-input="${q.id}" value="${q.text.replace(/"/g, '&quot;')}"><button type="button" class="app-btn app-btn--primary app-btn--sm" data-draft-action="save-text" data-draft-id="${q.id}">Guardar texto</button></div>`
        : `<h2 class="draft-q-card__title">${index + 1}. ${q.text}</h2>`;

      const optionsBlock = q.editingOptions
        ? `<div class="draft-q-edit-row">${q.options
            .map((opt, optIdx) => `<input type="text" class="draft-q-input" data-draft-opt-input="${q.id}-${optIdx}" value="${opt.replace(/"/g, '&quot;')}">`)
            .join('')}<button type="button" class="app-btn app-btn--primary app-btn--sm" data-draft-action="save-options" data-draft-id="${q.id}">Guardar alternativas</button></div>`
        : `<ul class="draft-q-card__options">${q.options.map((opt) => `<li>${opt}</li>`).join('')}</ul>`;

      return `
        <article class="draft-q-card">
          <div class="draft-q-card__head">
            <span class="status-chip status-chip--purple">Borrador · Pregunta ${index + 1}</span>
            <div class="draft-q-card__actions">
              <button type="button" class="app-btn app-btn--outline app-btn--sm" data-draft-action="edit-text" data-draft-id="${q.id}">Editar texto</button>
              <button type="button" class="app-btn app-btn--outline app-btn--sm" data-draft-action="edit-options" data-draft-id="${q.id}">Editar alternativas</button>
              <button type="button" class="app-btn app-btn--outline app-btn--sm" data-draft-action="delete" data-draft-id="${q.id}">Eliminar pregunta</button>
            </div>
          </div>
          ${titleBlock}
          ${optionsBlock}
        </article>
      `;
    })
    .join('');

  if (draftStatusHint) {
    draftStatusHint.textContent = draftQuestions.length > 0
      ? `${draftQuestions.length} preguntas en borrador. Permanecerá oculto hasta presionar «Aprobar y Publicar».`
      : 'No quedan preguntas en el borrador. Agrega o vuelve para generar nuevas preguntas.';
  }
  if (approvePublishSpaceBtn) {
    approvePublishSpaceBtn.disabled = draftQuestions.length === 0;
  }
}

if (draftQuestionsList) {
  renderDraftQuestions();

  draftQuestionsList.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-draft-action]');
    if (!btn) return;
    const action = btn.dataset.draftAction;
    const id = btn.dataset.draftId;
    const idx = draftQuestions.findIndex((item) => item.id === id);
    if (idx === -1) return;

    if (action === 'edit-text') {
      draftQuestions[idx].editingText = !draftQuestions[idx].editingText;
    } else if (action === 'save-text') {
      const input = draftQuestionsList.querySelector(`[data-draft-text-input="${id}"]`);
      if (input && input.value.trim()) {
        draftQuestions[idx].text = input.value.trim();
      }
      draftQuestions[idx].editingText = false;
    } else if (action === 'edit-options') {
      draftQuestions[idx].editingOptions = !draftQuestions[idx].editingOptions;
    } else if (action === 'save-options') {
      draftQuestions[idx].options = draftQuestions[idx].options.map((oldOpt, optIdx) => {
        const input = draftQuestionsList.querySelector(`[data-draft-opt-input="${id}-${optIdx}"]`);
        return input && input.value.trim() ? input.value.trim() : oldOpt;
      });
      draftQuestions[idx].editingOptions = false;
    } else if (action === 'delete') {
      draftQuestions.splice(idx, 1);
    }

    renderDraftQuestions();
  });
}

if (approvePublishSpaceBtn) {
  approvePublishSpaceBtn.addEventListener('click', () => {
    if (createdSpaceQty) {
      createdSpaceQty.textContent = `${draftQuestions.length} preguntas`;
    }
  });
}

const studentLogic = window.NexiaStudentLogic;

const studentToastEl = document.getElementById('studentToast');
let studentToastTimer = null;

function showStudentToast(message) {
  if (!studentToastEl) return;
  studentToastEl.textContent = message;
  studentToastEl.hidden = false;
  if (studentToastTimer) window.clearTimeout(studentToastTimer);
  studentToastTimer = window.setTimeout(() => {
    studentToastEl.hidden = true;
  }, 2600);
}

const conceptPrevBtn = document.getElementById('conceptPrevBtn');
const conceptNextBtn = document.getElementById('conceptNextBtn');
const conceptNavLabel = document.getElementById('conceptNavLabel');
const lessonCourseTitle = document.getElementById('lessonCourseTitle');
const lessonSubtitle = document.getElementById('lessonSubtitle');
const lessonTitle = document.getElementById('lessonTitle');
const lessonReadingTime = document.getElementById('lessonReadingTime');
const lessonLead = document.getElementById('lessonLead');
const lessonText = document.getElementById('lessonText');
const lessonCodeLang = document.getElementById('lessonCodeLang');
const lessonCodePre = document.getElementById('lessonCodePre');
const lessonDiagramParent = document.getElementById('lessonDiagramParent');
const lessonDiagramChildren = document.getElementById('lessonDiagramChildren');
const lessonCaption = document.getElementById('lessonCaption');
const lessonFavoriteBtn = document.getElementById('lessonFavoriteBtn');
const lessonHighlightBtn = document.getElementById('lessonHighlightBtn');

let currentCourseId = 'poo';
let currentConceptIndex = 1;
const bookmarkedConcepts = new Set();
const highlightedConcepts = new Set();

function renderLessonConcept(delta) {
  if (!studentLogic) return;
  const step = studentLogic.getCourseConceptStep(currentCourseId, currentConceptIndex, delta);
  currentCourseId = step.courseId;
  currentConceptIndex = step.index;
  const { concept } = step;

  if (lessonCourseTitle) lessonCourseTitle.textContent = step.courseTitle;
  if (conceptNavLabel) conceptNavLabel.textContent = step.label;
  if (lessonSubtitle) lessonSubtitle.textContent = `${concept.title} · ${step.label}`;
  if (lessonTitle) lessonTitle.textContent = concept.title;
  if (lessonReadingTime) lessonReadingTime.textContent = concept.readingTime;
  if (lessonLead) lessonLead.textContent = concept.lead;
  if (lessonText) {
    lessonText.textContent = concept.text;
    lessonText.classList.toggle('is-highlighted', highlightedConcepts.has(concept.id));
  }
  if (lessonCodeLang) lessonCodeLang.textContent = concept.codeLang;
  if (lessonCodePre) {
    const codeHtml = concept.codeLines
      .map((line, i) => `<span class="ln">${i + 1}</span>${line.replace(/</g, '&lt;').replace(/>/g, '&gt;')}`)
      .join('\n');
    lessonCodePre.innerHTML = `<code>${codeHtml}</code>`;
  }
  if (lessonDiagramParent) lessonDiagramParent.textContent = concept.diagramParent;
  if (lessonDiagramChildren) {
    lessonDiagramChildren.innerHTML = concept.diagramChildren
      .map((child) => `<span class="class-diagram__child">${child}</span>`)
      .join('');
  }
  if (lessonCaption) lessonCaption.textContent = concept.caption;
  if (conceptPrevBtn) conceptPrevBtn.disabled = !step.canPrev;
  if (conceptNextBtn) conceptNextBtn.disabled = !step.canNext;
  if (lessonFavoriteBtn) {
    lessonFavoriteBtn.setAttribute('aria-pressed', String(bookmarkedConcepts.has(concept.id)));
  }
  if (lessonHighlightBtn) {
    lessonHighlightBtn.setAttribute('aria-pressed', String(highlightedConcepts.has(concept.id)));
  }
  const lessonCriticalBadge = document.getElementById('lessonCriticalBadge');
  const lessonCardEl = document.querySelector('[data-view="leccion"] .lesson-card');
  if (studentLogic && typeof studentLogic.getCriticalCardReviewState === 'function') {
    const crit = studentLogic.getCriticalCardReviewState(
      concept.id,
      null,
      typeof localStorage !== 'undefined' ? localStorage : null
    );
    if (lessonCriticalBadge) {
      lessonCriticalBadge.hidden = !crit.isCritical;
      if (crit.label) lessonCriticalBadge.textContent = crit.label;
    }
    if (lessonCardEl) {
      lessonCardEl.classList.toggle('is-critical-priority', crit.isCritical);
    }
  }
  setTutorCardOpen(false);
  const lessonCompletionChip = document.getElementById('lessonCompletionChip');
  const aiSummaryCard = document.getElementById('aiSummaryCard');
  if (studentLogic && typeof studentLogic.recordLessonCardProgress === 'function') {
    const prog = studentLogic.recordLessonCardProgress(
      step.courseId,
      step.index,
      step.total,
      typeof localStorage !== 'undefined' ? localStorage : null
    );
    if (lessonCompletionChip) {
      lessonCompletionChip.hidden = !prog.isComplete;
    }
    if (aiSummaryCard) {
      aiSummaryCard.hidden = !prog.isComplete;
    }
  }
  const audioPanelTitle = document.getElementById('audioPanelTitle');
  const videoPanelTitle = document.getElementById('videoPanelTitle');
  if (audioPanelTitle) audioPanelTitle.textContent = `${concept.title} · Audio explicativo`;
  if (videoPanelTitle) videoPanelTitle.textContent = `${concept.title} · Micro-video`;

  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem('nexia_last_reading_card', JSON.stringify({
        courseId: step.courseId,
        conceptIndex: step.index,
        title: concept.title
      }));
    } catch (_) {}
  }
}

document.addEventListener('click', (event) => {
  const courseTrigger = event.target.closest('[data-course]');
  if (!courseTrigger || !studentLogic) return;
  currentCourseId = courseTrigger.dataset.course || 'poo';
  const requestedIdx = courseTrigger.dataset.conceptIndex;
  currentConceptIndex = requestedIdx !== undefined ? Number(requestedIdx) : 0;
  renderLessonConcept(0);
});

if (conceptPrevBtn) {
  conceptPrevBtn.addEventListener('click', () => renderLessonConcept(-1));
}
if (conceptNextBtn) {
  conceptNextBtn.addEventListener('click', () => renderLessonConcept(1));
}

if (lessonFavoriteBtn && studentLogic) {
  lessonFavoriteBtn.addEventListener('click', () => {
    const step = studentLogic.getCourseConceptStep(currentCourseId, currentConceptIndex, 0);
    const { concept } = step;
    if (!concept) return;
    const isNowSaved = studentLogic.toggleConceptState(bookmarkedConcepts, concept.id);
    lessonFavoriteBtn.setAttribute('aria-pressed', String(isNowSaved));

    if (savedGrid) {
      const existing = savedGrid.querySelector(`[data-bookmark-id="${concept.id}"]`);
      if (isNowSaved && !existing) {
        const card = document.createElement('article');
        card.className = 'saved-card';
        card.dataset.savedType = 'conceptos';
        card.dataset.bookmarkId = concept.id;
        card.dataset.savedSearch = `${concept.title} ${concept.course} ${concept.text}`.toLowerCase();
        card.innerHTML = `
          <div class="saved-card__head">
            <span class="status-chip status-chip--purple">Conceptos</span>
            <button type="button" class="saved-bookmark-btn" aria-label="Quitar de favoritos" title="Quitar de favoritos">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="#5558F5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
            </button>
          </div>
          <h3 class="saved-card__title">${concept.title}</h3>
          <p class="saved-card__course">${concept.course}</p>
          <div class="saved-preview">
            <p class="saved-preview__text">${concept.text}</p>
          </div>
          <button type="button" class="app-btn app-btn--primary app-btn--full" data-nav-target="leccion" data-course="${step.courseId}" data-concept-index="${step.index}">Ver contenido</button>
        `;
        savedGrid.prepend(card);
        applySavedFilters();
      } else if (!isNowSaved && existing) {
        existing.remove();
        applySavedFilters();
      }
    }
    showStudentToast(isNowSaved ? `«${concept.title}» guardado en Mis guardados.` : `«${concept.title}» quitado de favoritos.`);
  });
}

if (savedGrid) {
  savedGrid.addEventListener('click', (event) => {
    const bookmarkBtn = event.target.closest('.saved-bookmark-btn');
    if (!bookmarkBtn) return;
    const card = bookmarkBtn.closest('.saved-card');
    if (!card) return;
    const cid = card.dataset.bookmarkId;
    if (cid) {
      bookmarkedConcepts.delete(cid);
      if (lessonFavoriteBtn) lessonFavoriteBtn.setAttribute('aria-pressed', 'false');
    }
    card.remove();
    applySavedFilters();
    showStudentToast('Tarjeta eliminada de tu glosario.');
  });
}

const myNotesList = document.getElementById('myNotesList');
const copyNotesBtn = document.getElementById('copyNotesBtn');
const exportNotesTxtBtn = document.getElementById('exportNotesTxtBtn');
const exportNotesPdfBtn = document.getElementById('exportNotesPdfBtn');
const highlightSelectionBtn = document.getElementById('highlightSelectionBtn');

function readMyNotes() {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('nexia_my_notes') : null;
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveNoteFragment(title, quote) {
  const cleanQuote = String(quote || '').trim();
  if (!cleanQuote) return;
  const current = readMyNotes();
  if (!current.some((n) => n.quote === cleanQuote)) {
    current.unshift({ title: title || 'Apunte', quote: cleanQuote });
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('nexia_my_notes', JSON.stringify(current));
      } catch (_) {}
    }
  }
  renderMyNotesBloc();
}

function renderMyNotesBloc() {
  if (!myNotesList) return;
  const notes = readMyNotes();
  if (notes.length === 0) {
    myNotesList.innerHTML = '<li><span class="check-circle" aria-hidden="true">✓</span><span>Aún no has subrayado fragmentos. Usa «Subrayar» o selecciona texto en la lectura.</span></li>';
    return;
  }
  myNotesList.innerHTML = notes
    .map((n) => `<li><span class="check-circle" aria-hidden="true">✓</span><span><strong>${n.title}:</strong> «${n.quote}»</span></li>`)
    .join('');
}

if (lessonText && highlightSelectionBtn) {
  lessonText.addEventListener('mouseup', () => {
    const sel = window.getSelection ? window.getSelection().toString().trim() : '';
    highlightSelectionBtn.hidden = sel.length < 3;
    highlightSelectionBtn.dataset.selectedQuote = sel;
  });
  highlightSelectionBtn.addEventListener('click', () => {
    const quote = highlightSelectionBtn.dataset.selectedQuote || lessonText.textContent;
    const title = lessonTitle ? lessonTitle.textContent : 'Lectura';
    saveNoteFragment(title, quote);
    lessonText.classList.add('is-highlighted');
    highlightSelectionBtn.hidden = true;
    showStudentToast('Fragmento guardado en Mis Apuntes.');
  });
}

if (copyNotesBtn) {
  copyNotesBtn.addEventListener('click', async () => {
    const notes = readMyNotes();
    const text = notes.length > 0
      ? notes.map((n) => `- ${n.title}: "${n.quote}"`).join('\n')
      : 'Sin apuntes subrayados aún.';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try { await navigator.clipboard.writeText(text); } catch (_) {}
    }
    showStudentToast('Apuntes copiados al portapapeles.');
  });
}

if (exportNotesTxtBtn) {
  exportNotesTxtBtn.addEventListener('click', () => {
    const notes = readMyNotes();
    const text = notes.length > 0
      ? notes.map((n) => `- ${n.title}: "${n.quote}"`).join('\n')
      : 'Sin apuntes subrayados aún.';
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mis-apuntes-nexia.txt';
    a.click();
    URL.revokeObjectURL(url);
    showStudentToast('Apuntes exportados en TXT.');
  });
}

if (exportNotesPdfBtn) {
  exportNotesPdfBtn.addEventListener('click', () => {
    const notes = readMyNotes();
    const lines = notes.length > 0
      ? notes.map((n) => `${n.title}: ${n.quote}`)
      : ['Sin apuntes subrayados aun.'];
    const safe = (t) => String(t || '').replace(/[()\\]/g, '\\$&').replace(/[^\x20-\x7E]/g, ' ');
    const ops = [
      'BT', '/F1 14 Tf', '50 760 Td', '(NexIA - Mis Apuntes) Tj', '/F1 10 Tf',
      ...lines.slice(0, 20).map((l, i) => `0 ${i === 0 ? -24 : -16} Td (${safe(l)}) Tj`),
      'ET'
    ].join('\n');
    const objs = [
      '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
      '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
      '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj',
      '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
      `5 0 obj << /Length ${ops.length} >> stream\n${ops}\nendstream endobj`
    ];
    let pdf = '%PDF-1.4\n';
    const offs = [0];
    objs.forEach((o) => { offs.push(pdf.length); pdf += `${o}\n`; });
    const xref = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
    offs.slice(1).forEach((off) => { pdf += `${String(off).padStart(10, '0')} 00000 n \n`; });
    pdf += `trailer << /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;

    const blob = new Blob([pdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mis-apuntes-nexia.pdf';
    a.click();
    URL.revokeObjectURL(url);
    showStudentToast('Apuntes exportados en PDF.');
  });
}

renderMyNotesBloc();

if (lessonHighlightBtn && studentLogic) {
  lessonHighlightBtn.addEventListener('click', () => {
    const step = studentLogic.getCourseConceptStep(currentCourseId, currentConceptIndex, 0);
    const { concept } = step;
    if (!concept) return;
    const active = studentLogic.toggleConceptState(highlightedConcepts, concept.id);
    lessonHighlightBtn.setAttribute('aria-pressed', String(active));
    if (lessonText) lessonText.classList.toggle('is-highlighted', active);
    if (active) {
      saveNoteFragment(concept.title, concept.text);
    }
    showStudentToast(active ? 'Idea clave subrayada y guardada en Mis Apuntes.' : 'Subrayado quitado.');
  });
}

if (studentLogic) {
  renderLessonConcept(0);
  syncPreclaseLockUI();
  if (typeof studentLogic.getJoinedSpaces === 'function') {
    studentLogic.getJoinedSpaces(typeof localStorage !== 'undefined' ? localStorage : null).forEach((sp) => {
      prependSpaceToStudentList(sp, 'Unido');
    });
  }
}

const calendarMonthTitle = document.getElementById('calendarMonthTitle');
const calendarPrevBtn = document.getElementById('calendarPrevBtn');
const calendarNextBtn = document.getElementById('calendarNextBtn');
const calendarGrid = document.getElementById('calendarGrid');
const scheduledDayNum = document.getElementById('scheduledDayNum');
const scheduledMonthShort = document.getElementById('scheduledMonthShort');
const scheduledWeekday = document.getElementById('scheduledWeekday');
const scheduledTime = document.getElementById('scheduledTime');
const scheduledTopicTitle = document.getElementById('scheduledTopicTitle');
const scheduledTopicDesc = document.getElementById('scheduledTopicDesc');
const scheduledDuration = document.getElementById('scheduledDuration');

let currentCalendarMonth = 1;
let selectedCalendarDay = 24;

function renderScheduledSessionDetail(session) {
  if (!session) return;
  if (scheduledDayNum) scheduledDayNum.textContent = String(session.day);
  if (scheduledMonthShort) scheduledMonthShort.textContent = session.monthShort;
  if (scheduledWeekday) scheduledWeekday.textContent = session.weekday;
  if (scheduledTime) scheduledTime.textContent = session.time;
  if (scheduledTopicTitle) scheduledTopicTitle.textContent = session.topic;
  if (scheduledTopicDesc) scheduledTopicDesc.textContent = session.desc;
  if (scheduledDuration) scheduledDuration.textContent = session.duration;
}

function renderCalendarMonth(delta) {
  if (!studentLogic || !calendarGrid) return;
  const month = studentLogic.navigateCalendarMonth(currentCalendarMonth, delta);
  currentCalendarMonth = month.index;

  if (calendarMonthTitle) calendarMonthTitle.textContent = month.title;
  if (calendarPrevBtn) calendarPrevBtn.disabled = !month.canPrev;
  if (calendarNextBtn) calendarNextBtn.disabled = !month.canNext;

  const sessionDays = Object.keys(month.sessions).map(Number);
  if (!month.sessions[selectedCalendarDay] && sessionDays.length > 0) {
    selectedCalendarDay = sessionDays[0];
  }

  const cells = [];
  month.leadingMuted.forEach((d, idx) => {
    const isWeekend = idx % 7 >= 5;
    cells.push(`<div class="cal-cell ${isWeekend ? 'cal-cell--weekend ' : ''}cal-cell--muted"><span>${d}</span></div>`);
  });

  const spacedSessionsByDay = {};
  try {
    const rawSpaced = typeof localStorage !== 'undefined' ? localStorage.getItem('nexia_spaced_sessions') : null;
    const spacedArr = rawSpaced ? JSON.parse(rawSpaced) : [];
    if (Array.isArray(spacedArr)) {
      spacedArr.forEach((s) => {
        if (s && Number.isFinite(Number(s.day))) spacedSessionsByDay[Number(s.day)] = s;
      });
    }
  } catch (_) {}

  for (let day = 1; day <= month.daysInMonth; day += 1) {
    const col = (month.leadingMuted.length + day - 1) % 7;
    const isWeekend = col >= 5;
    const session = month.sessions[day] || spacedSessionsByDay[day];
    const classes = ['cal-cell'];
    if (isWeekend) classes.push('cal-cell--weekend');
    if (month.today === day) classes.push('cal-cell--today');
    if (session) {
      classes.push(session.type === 'scheduled' ? 'cal-cell--scheduled' : 'cal-cell--tag');
      classes.push('cal-cell--clickable');
      if (selectedCalendarDay === day) classes.push('cal-cell--selected');
      cells.push(`<button type="button" class="${classes.join(' ')}" data-cal-day="${day}"><span>${day}</span><small>${session.tag}</small></button>`);
    } else {
      cells.push(`<div class="${classes.join(' ')}"><span>${day}</span></div>`);
    }
  }

  month.trailingMuted.forEach((d, idx) => {
    const col = (month.leadingMuted.length + month.daysInMonth + idx) % 7;
    const isWeekend = col >= 5;
    cells.push(`<div class="cal-cell ${isWeekend ? 'cal-cell--weekend ' : ''}cal-cell--muted"><span>${d}</span></div>`);
  });

  calendarGrid.innerHTML = cells.join('');
  if (month.sessions[selectedCalendarDay]) {
    renderScheduledSessionDetail(month.sessions[selectedCalendarDay]);
  }
}

if (calendarPrevBtn) calendarPrevBtn.addEventListener('click', () => renderCalendarMonth(-1));
if (calendarNextBtn) calendarNextBtn.addEventListener('click', () => renderCalendarMonth(1));
if (calendarGrid && studentLogic) {
  calendarGrid.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-cal-day]');
    if (!btn) return;
    const day = Number(btn.dataset.calDay);
    const session = studentLogic.getScheduledSession(currentCalendarMonth, day);
    if (!session) return;
    selectedCalendarDay = day;
    renderCalendarMonth(0);
    showStudentToast(`Sesión seleccionada: ${session.topic} (${session.day} ${session.monthShort}).`);
  });
  renderCalendarMonth(0);
}

let activeSpaceCode = 'NX4821';
const exportSpaceReportBtn = document.getElementById('exportSpaceReportBtn');
if (exportSpaceReportBtn && studentLogic) {
  exportSpaceReportBtn.addEventListener('click', () => {
    const space = studentLogic.lookupSpaceByCode(activeSpaceCode) || studentLogic.lookupSpaceByCode('NX4821');
    const csv = studentLogic.buildSpaceReportCsv({
      title: space.title,
      code: space.code,
      participants: space.participants,
      accuracy: space.accuracy,
      topics: (space.topicBars || []).map((t) => ({ name: t.name, score: `${t.pct}%` }))
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `reporte-espacio-${space.code}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showStudentToast(`Reporte CSV descargado (reporte-espacio-${space.code}.csv).`);
  });
}

const progressPeriodBtn = document.getElementById('progressPeriodBtn');
const progressPeriodLabel = document.getElementById('progressPeriodLabel');
const progressPeriodNote = document.getElementById('progressPeriodNote');
const progressCompletedVal = document.getElementById('progressCompletedVal');
const progressAccuracyVal = document.getElementById('progressAccuracyVal');
const progressWeeksVal = document.getElementById('progressWeeksVal');
let currentProgressPeriod = 'mes';

if (progressPeriodBtn && studentLogic) {
  progressPeriodBtn.addEventListener('click', () => {
    currentProgressPeriod = studentLogic.getNextPeriodKey(currentProgressPeriod);
    const metrics = studentLogic.getProgressByPeriod(currentProgressPeriod);
    if (progressPeriodLabel) progressPeriodLabel.textContent = metrics.label;
    if (progressPeriodNote) progressPeriodNote.textContent = metrics.note;
    if (progressCompletedVal) progressCompletedVal.textContent = metrics.completedTopics;
    if (progressAccuracyVal) progressAccuracyVal.textContent = metrics.avgAccuracy;
    if (progressWeeksVal) progressWeeksVal.textContent = metrics.weeksPrep;
    showStudentToast(`Mostrando métricas: ${metrics.label}.`);
  });
}

const editProfileBtn = document.getElementById('editProfileBtn');
const profileModal = document.getElementById('profileModal');
const profileModalClose = document.getElementById('profileModalClose');
const cancelProfileBtn = document.getElementById('cancelProfileBtn');
const saveProfileBtn = document.getElementById('saveProfileBtn');
const profileNameInput = document.getElementById('profileNameInput');
const profileScheduleInput = document.getElementById('profileScheduleInput');
const profileModalError = document.getElementById('profileModalError');
const profileNameDisplay = document.getElementById('profileNameDisplay');
const profileScheduleDisplay = document.getElementById('profileScheduleDisplay');

function applyStudentName(name) {
  if (profileNameDisplay) profileNameDisplay.textContent = name;
  const topName = document.querySelector('.app-user-name');
  const sideName = document.querySelector('.sidebar-user__name');
  const dashTitle = document.querySelector('[data-view="inicio-dashboard"] .view-title');
  if (topName) topName.textContent = name;
  if (sideName) sideName.textContent = name;
  if (dashTitle) dashTitle.textContent = `Hola, ${name.split(' ')[0]}`;
}

if (editProfileBtn && profileModal) {
  editProfileBtn.addEventListener('click', () => {
    if (profileModalError) profileModalError.hidden = true;
    if (profileNameInput && profileNameDisplay) profileNameInput.value = profileNameDisplay.textContent.trim();
    if (profileScheduleInput && profileScheduleDisplay) profileScheduleInput.value = profileScheduleDisplay.textContent.trim();
    profileModal.hidden = false;
  });
}

[profileModalClose, cancelProfileBtn].forEach((btn) => {
  if (btn && profileModal) {
    btn.addEventListener('click', () => { profileModal.hidden = true; });
  }
});

if (saveProfileBtn && studentLogic) {
  saveProfileBtn.addEventListener('click', () => {
    const res = studentLogic.validateProfileUpdate(profileNameInput?.value, profileScheduleInput?.value);
    if (!res.ok) {
      if (profileModalError) {
        profileModalError.textContent = res.error;
        profileModalError.hidden = false;
      }
      return;
    }
    applyStudentName(res.name);
    if (profileScheduleDisplay) profileScheduleDisplay.textContent = res.schedule;
    if (profileModal) profileModal.hidden = true;
    showStudentToast('Perfil actualizado correctamente.');
  });
}

const securitySettingsBtn = document.getElementById('securitySettingsBtn');
const securityModal = document.getElementById('securityModal');
const securityModalClose = document.getElementById('securityModalClose');
const cancelSecurityBtn = document.getElementById('cancelSecurityBtn');
const savePasswordBtn = document.getElementById('savePasswordBtn');
const currentPasswordInput = document.getElementById('currentPasswordInput');
const newPasswordInput = document.getElementById('newPasswordInput');
const confirmPasswordInput = document.getElementById('confirmPasswordInput');
const securityModalError = document.getElementById('securityModalError');

if (securitySettingsBtn && securityModal) {
  securitySettingsBtn.addEventListener('click', () => {
    if (securityModalError) securityModalError.hidden = true;
    if (currentPasswordInput) currentPasswordInput.value = '';
    if (newPasswordInput) newPasswordInput.value = '';
    if (confirmPasswordInput) confirmPasswordInput.value = '';
    securityModal.hidden = false;
  });
}

[securityModalClose, cancelSecurityBtn].forEach((btn) => {
  if (btn && securityModal) {
    btn.addEventListener('click', () => { securityModal.hidden = true; });
  }
});

if (savePasswordBtn && studentLogic) {
  savePasswordBtn.addEventListener('click', () => {
    const res = studentLogic.validatePasswordChange(
      currentPasswordInput?.value,
      newPasswordInput?.value,
      confirmPasswordInput?.value
    );
    if (!res.ok) {
      if (securityModalError) {
        securityModalError.textContent = res.error;
        securityModalError.hidden = false;
      }
      return;
    }
    if (securityModal) securityModal.hidden = true;
    showStudentToast('Contraseña actualizada (demo).');
  });
}

const silenceRemindersToggle = document.getElementById('silenceRemindersToggle');
const studyRemindersToggle = document.getElementById('studyRemindersToggle');
const weeklyRoutineGrid = document.getElementById('weeklyRoutineGrid');
const routineStartTime = document.getElementById('routineStartTime');
const routineEndTime = document.getElementById('routineEndTime');

function saveWeeklyRoutine() {
  const days = weeklyRoutineGrid
    ? [...weeklyRoutineGrid.querySelectorAll('[data-routine-day].is-active')].map((b) => b.dataset.routineDay)
    : ['lun', 'mie', 'vie'];
  const startTime = routineStartTime ? routineStartTime.value || '19:00' : '19:00';
  const endTime = routineEndTime ? routineEndTime.value || '21:00' : '21:00';
  const silenceOutside = silenceRemindersToggle ? silenceRemindersToggle.checked : true;
  const payload = { days, startTime, endTime, silenceOutside };
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem('nexia_weekly_routine', JSON.stringify(payload));
    } catch (_) {}
  }
  const disp = document.getElementById('profileScheduleDisplay');
  if (disp) disp.textContent = `${startTime} – ${endTime}`;
  renderDynamicNotifications();
  return payload;
}

if (weeklyRoutineGrid) {
  const savedRoutine = readWeeklyRoutine();
  weeklyRoutineGrid.querySelectorAll('[data-routine-day]').forEach((btn) => {
    const active = savedRoutine.days.includes(btn.dataset.routineDay);
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.addEventListener('click', () => {
      const next = !btn.classList.contains('is-active');
      btn.classList.toggle('is-active', next);
      btn.setAttribute('aria-pressed', String(next));
      saveWeeklyRoutine();
    });
  });
  if (routineStartTime) {
    routineStartTime.value = savedRoutine.startTime;
    routineStartTime.addEventListener('change', saveWeeklyRoutine);
  }
  if (routineEndTime) {
    routineEndTime.value = savedRoutine.endTime;
    routineEndTime.addEventListener('change', saveWeeklyRoutine);
  }
}

if (silenceRemindersToggle) {
  silenceRemindersToggle.checked = readWeeklyRoutine().silenceOutside;
  silenceRemindersToggle.addEventListener('change', () => {
    saveWeeklyRoutine();
    showStudentToast(silenceRemindersToggle.checked
      ? 'Recordatorios silenciados fuera de tu horario.'
      : 'Recordatorios permitidos en cualquier horario.');
  });
}

if (studyRemindersToggle) {
  studyRemindersToggle.addEventListener('change', () => {
    showStudentToast(studyRemindersToggle.checked
      ? 'Recordatorios de estudio activados.'
      : 'Recordatorios de estudio desactivados.');
  });
}

function applyPreferredLessonFormat(pref) {
  const target = pref === 'audio' || pref === 'video' ? pref : 'lectura';
  const tabBtn = document.querySelector(`[data-lesson-tab="${target}"]`);
  if (tabBtn) tabBtn.click();
}

function saveStudyPreference(pref, notify = true) {
  const clean = pref === 'audio' || pref === 'video' ? pref : 'lectura';
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem('nexia_study_pref', clean);
    } catch (_) {}
  }
  document.querySelectorAll('input[name="studyPref"]').forEach((r) => {
    r.checked = r.value === clean;
  });
  applyPreferredLessonFormat(clean);
  if (notify) {
    showStudentToast(`Preferencia guardada: ${clean}.`);
  }
}

document.querySelectorAll('input[name="studyPref"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    saveStudyPreference(radio.value, true);
  });
});

const onboardingModal = document.getElementById('onboardingModal');
const onboardingCloseBtn = document.getElementById('onboardingCloseBtn');
const onboardingConfirmBtn = document.getElementById('onboardingConfirmBtn');
let selectedOnboardPref = 'lectura';

if (onboardingModal) {
  onboardingModal.querySelectorAll('[data-onboard-pref]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedOnboardPref = btn.dataset.onboardPref || 'lectura';
      onboardingModal.querySelectorAll('[data-onboard-pref]').forEach((b) => {
        b.classList.toggle('is-selected', b === btn);
      });
    });
  });

  if (onboardingCloseBtn) {
    onboardingCloseBtn.addEventListener('click', () => {
      onboardingModal.hidden = true;
    });
  }
  if (onboardingConfirmBtn) {
    onboardingConfirmBtn.addEventListener('click', () => {
      saveStudyPreference(selectedOnboardPref, true);
      onboardingModal.hidden = true;
    });
  }

  const savedPref = typeof localStorage !== 'undefined' ? localStorage.getItem('nexia_study_pref') : null;
  if (savedPref) {
    saveStudyPreference(savedPref, false);
  } else {
    onboardingModal.hidden = false;
  }
}

function bindDropzone(dropzoneEl, onFile) {
  if (!dropzoneEl) return;
  ['dragenter', 'dragover'].forEach((evt) => {
    dropzoneEl.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzoneEl.classList.add('is-dragover');
    });
  });
  ['dragleave', 'drop'].forEach((evt) => {
    dropzoneEl.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzoneEl.classList.remove('is-dragover');
    });
  });
  dropzoneEl.addEventListener('drop', (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) onFile(file);
  });
}

const uploadDropzone = document.getElementById('uploadDropzone');
bindDropzone(uploadDropzone, (file) => {
  if (!studentLogic) return;
  const check = studentLogic.validateUploadedFile(file, MAX_UPLOAD_BYTES);
  if (!check.ok) {
    uploadValid = false;
    if (uploadErrorMessage) {
      uploadErrorMessage.textContent = check.error;
      uploadErrorMessage.hidden = false;
    }
    return;
  }
  uploadValid = true;
  if (selectedFileHint) selectedFileHint.textContent = `Documento seleccionado: ${file.name}`;
  triggerDocumentAnalysis(file.name);
});

const spaceDropzone = document.getElementById('spaceDropzone');
const spaceSelectedFileHint = document.getElementById('spaceSelectedFileHint');

function handleSpaceFile(file) {
  if (!studentLogic || !file) return;
  const check = studentLogic.validateUploadedFile(file, MAX_UPLOAD_BYTES);
  if (!check.ok) {
    if (spaceSelectedFileHint) spaceSelectedFileHint.textContent = check.error;
    showStudentToast(check.error);
    return;
  }
  if (spaceSelectedFileHint) spaceSelectedFileHint.textContent = `Archivo adjunto: ${file.name}`;
  showStudentToast(`Material cargado: ${file.name}`);
}

if (spaceFileInput) {
  spaceFileInput.addEventListener('change', () => {
    if (spaceFileInput.files && spaceFileInput.files[0]) {
      handleSpaceFile(spaceFileInput.files[0]);
    }
  });
}
bindDropzone(spaceDropzone, handleSpaceFile);

const spaceCodeInput = document.getElementById('spaceCodeInput');
const spaceFoundCard = document.getElementById('spaceFoundCard');
const spaceCodeNotFound = document.getElementById('spaceCodeNotFound');
const spaceFoundTitle = document.getElementById('spaceFoundTitle');
const spaceFoundCourse = document.getElementById('spaceFoundCourse');
const spaceFoundMeta = document.getElementById('spaceFoundMeta');
const spaceJoinContinueBtn = document.getElementById('spaceJoinContinueBtn');

function updateSpaceLookup() {
  if (!studentLogic || !spaceCodeInput) return null;
  const found = studentLogic.lookupSpaceByCode(spaceCodeInput.value);
  if (found) {
    activeSpaceCode = found.code;
    if (spaceFoundCard) spaceFoundCard.hidden = false;
    if (spaceCodeNotFound) spaceCodeNotFound.hidden = true;
    if (spaceFoundTitle) spaceFoundTitle.textContent = found.title;
    if (spaceFoundCourse) spaceFoundCourse.textContent = found.course;
    if (spaceFoundMeta) spaceFoundMeta.textContent = `Código ${found.code} · ${found.questions} preguntas`;
  } else {
    if (spaceFoundCard) spaceFoundCard.hidden = true;
    if (spaceCodeNotFound) spaceCodeNotFound.hidden = false;
  }
  return found;
}

if (spaceCodeInput) {
  spaceCodeInput.addEventListener('input', updateSpaceLookup);
}
function prependSpaceToStudentList(space, badgeLabel) {
  if (!spacesListContainer || !space) return;
  if (spacesListContainer.querySelector(`[data-space-code="${space.code}"]`)) return;
  const card = document.createElement('article');
  card.className = 'space-list-card';
  card.innerHTML = `
    <div class="space-list-card__main">
      <div class="space-list-card__head">
        <span class="status-chip status-chip--purple">${space.course || 'Espacio compartido'}</span>
        <span class="space-code-text">${space.code} · ${badgeLabel}</span>
      </div>
      <h2 class="space-list-card__title">${space.title}</h2>
      <p class="space-list-card__meta">${space.questions} preguntas</p>
    </div>
    <div class="space-list-card__actions">
      <button type="button" class="app-btn app-btn--primary app-btn--sm" data-space-code="${space.code}" data-nav-target="espacios-ejercicio">Participar →</button>
    </div>
  `;
  spacesListContainer.prepend(card);
}

if (spaceJoinContinueBtn) {
  spaceJoinContinueBtn.addEventListener('click', () => {
    const found = updateSpaceLookup();
    if (found) {
      if (studentLogic && typeof studentLogic.recordJoinedSpace === 'function') {
        studentLogic.recordJoinedSpace(found, typeof localStorage !== 'undefined' ? localStorage : null);
      }
      prependSpaceToStudentList(found, 'Unido');
      renderActiveSpaceViews(found.code);
      navigateToView('espacios-ejercicio');
    } else {
      showStudentToast('Ingresa un código válido (ej. NX4821 o NX7392).');
    }
  });
}

const audioSpeedBtn = document.getElementById('audioSpeedBtn');
const audioPrevBtn = document.getElementById('audioPrevBtn');
const audioPlayBtn = document.getElementById('audioPlayBtn');
const audioNextBtn = document.getElementById('audioNextBtn');
const audioCurrentTime = document.getElementById('audioCurrentTime');

const MEDIA_DURATION_SEC = 228;
let audioSeconds = 84;
let audioSpeed = 1;
let audioPlaying = false;
let audioTimer = null;

function renderAudioState() {
  if (!studentLogic) return;
  if (audioCurrentTime) audioCurrentTime.textContent = studentLogic.formatMediaTime(audioSeconds);
  if (audioSpeedBtn) audioSpeedBtn.textContent = `${audioSpeed}×`;
  if (audioWaveform) {
    const bars = audioWaveform.querySelectorAll('.wave-bar');
    const playedCount = Math.round((audioSeconds / MEDIA_DURATION_SEC) * bars.length);
    bars.forEach((bar, i) => bar.classList.toggle('wave-bar--played', i < playedCount));
  }
}

function stopAudioTimer() {
  audioPlaying = false;
  if (audioTimer) {
    window.clearInterval(audioTimer);
    audioTimer = null;
  }
  if (audioPlayBtn) {
    audioPlayBtn.classList.add('is-paused');
    audioPlayBtn.setAttribute('aria-label', 'Reproducir');
  }
}

if (audioPlayBtn && studentLogic) {
  audioPlayBtn.addEventListener('click', () => {
    if (audioPlaying) {
      stopAudioTimer();
      return;
    }
    audioPlaying = true;
    audioPlayBtn.classList.remove('is-paused');
    audioPlayBtn.setAttribute('aria-label', 'Pausar');
    audioTimer = window.setInterval(() => {
      audioSeconds = studentLogic.seekMediaTime(audioSeconds, audioSpeed, MEDIA_DURATION_SEC);
      renderAudioState();
      if (audioSeconds >= MEDIA_DURATION_SEC) stopAudioTimer();
    }, 1000);
  });
}

document.querySelectorAll('[data-audio-speed]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = Number(btn.dataset.audioSpeed);
    if (Number.isFinite(val) && val > 0) {
      audioSpeed = val;
      if (audioSpeedBtn) audioSpeedBtn.textContent = `${audioSpeed}×`;
      showStudentToast(`Velocidad de audio: ${audioSpeed}×`);
    }
  });
});

if (audioSpeedBtn && studentLogic) {
  audioSpeedBtn.addEventListener('click', () => {
    audioSpeed = studentLogic.cyclePlaybackSpeed(audioSpeed);
    renderAudioState();
    showStudentToast(`Velocidad de audio: ${audioSpeed}×`);
  });
}

if (audioPrevBtn && studentLogic) {
  audioPrevBtn.addEventListener('click', () => {
    audioSeconds = studentLogic.seekMediaTime(audioSeconds, -10, MEDIA_DURATION_SEC);
    renderAudioState();
  });
}

if (audioNextBtn && studentLogic) {
  audioNextBtn.addEventListener('click', () => {
    audioSeconds = studentLogic.seekMediaTime(audioSeconds, 10, MEDIA_DURATION_SEC);
    renderAudioState();
  });
}

const videoPlayBtn = document.getElementById('videoPlayBtn');
const videoCurrentTime = document.getElementById('videoCurrentTime');
const videoProgressFill = document.getElementById('videoProgressFill');
let videoSeconds = 84;
let videoPlaying = false;
let videoTimer = null;

function renderVideoState() {
  if (!studentLogic) return;
  if (videoCurrentTime) videoCurrentTime.textContent = studentLogic.formatMediaTime(videoSeconds);
  if (videoProgressFill) {
    const pct = Math.round((videoSeconds / MEDIA_DURATION_SEC) * 100);
    videoProgressFill.style.width = `${pct}%`;
  }
}

function stopVideoTimer() {
  videoPlaying = false;
  if (videoTimer) {
    window.clearInterval(videoTimer);
    videoTimer = null;
  }
  if (videoPlayBtn) {
    videoPlayBtn.classList.add('is-paused');
    videoPlayBtn.setAttribute('aria-label', 'Reproducir');
  }
}

const videoCheckpointModal = document.getElementById('videoCheckpointModal');
const videoCheckpointCorrectBtn = document.getElementById('videoCheckpointCorrectBtn');
const videoCheckpointWrongBtn = document.getElementById('videoCheckpointWrongBtn');
const videoCompletedBadge = document.getElementById('videoCompletedBadge');
const answeredVideoCheckpoints = new Set();

if (videoCheckpointCorrectBtn) {
  videoCheckpointCorrectBtn.addEventListener('click', () => {
    answeredVideoCheckpoints.add('cp1');
    if (videoCheckpointModal) videoCheckpointModal.hidden = true;
    if (videoCompletedBadge) videoCompletedBadge.hidden = false;
    showStudentToast('¡Correcto! Video desbloqueado para continuar.');
  });
}

if (videoCheckpointWrongBtn) {
  videoCheckpointWrongBtn.addEventListener('click', () => {
    showStudentToast('Pista: la clase hija reutiliza métodos de la clase base sin eliminarla.');
  });
}

if (videoPlayBtn && studentLogic) {
  videoPlayBtn.addEventListener('click', () => {
    if (videoPlaying) {
      stopVideoTimer();
      return;
    }
    videoPlaying = true;
    videoPlayBtn.classList.remove('is-paused');
    videoPlayBtn.setAttribute('aria-label', 'Pausar');
    videoTimer = window.setInterval(() => {
      const nextSec = studentLogic.seekMediaTime(videoSeconds, 1, MEDIA_DURATION_SEC);
      if (typeof studentLogic.checkVideoCheckpoint === 'function') {
        const cp = studentLogic.checkVideoCheckpoint(nextSec, answeredVideoCheckpoints);
        if (cp.shouldPause) {
          stopVideoTimer();
          if (videoCheckpointModal) videoCheckpointModal.hidden = false;
          return;
        }
        if (cp.isVideoCompleted && videoCompletedBadge) {
          videoCompletedBadge.hidden = false;
        }
      }
      videoSeconds = nextSec;
      renderVideoState();
      if (videoSeconds >= MEDIA_DURATION_SEC) stopVideoTimer();
    }, 1000);
  });
}

const chatMicBtn = document.getElementById('chatMicBtn');
if (chatMicBtn && chatInput && studentLogic) {
  chatMicBtn.addEventListener('click', () => {
    chatMicBtn.classList.add('is-listening');
    showStudentToast('Escuchando tu consulta...');
    window.setTimeout(() => {
      chatMicBtn.classList.remove('is-listening');
      chatInput.value = studentLogic.getVoicePromptSample(currentConceptIndex, currentCourseId);
      chatInput.focus();
      showStudentToast('Consulta transcrita. Presiona enviar para preguntar al Tutor IA.');
    }, 700);
  });
}

const spacesListContainer = document.getElementById('spacesListContainer');
const spacesListCount = document.getElementById('spacesListCount');
const createdSpaceCodeText = document.getElementById('createdSpaceCodeText');

const spaceExerciseTitle = document.getElementById('spaceExerciseTitle');
const spaceExerciseCodeChip = document.getElementById('spaceExerciseCodeChip');
const spaceExerciseQuestion = document.getElementById('spaceExerciseQuestion');
const spaceExerciseOptionsWrap = document.getElementById('spaceExerciseOptions');
const spaceExerciseCodeLang = document.getElementById('spaceExerciseCodeLang');
const spaceExerciseCodePre = document.getElementById('spaceExerciseCodePre');
const spaceExerciseTipTitle = document.getElementById('spaceExerciseTipTitle');
const spaceExerciseTipText = document.getElementById('spaceExerciseTipText');

const analysisTitle = document.getElementById('analysisTitle');
const analysisMeta = document.getElementById('analysisMeta');
const analysisDate = document.getElementById('analysisDate');
const analysisParticipants = document.getElementById('analysisParticipants');
const analysisAccuracy = document.getElementById('analysisAccuracy');
const analysisAvgQuestions = document.getElementById('analysisAvgQuestions');
const analysisAvgTime = document.getElementById('analysisAvgTime');
const analysisTopicBars = document.getElementById('analysisTopicBars');
const analysisRecTitle = document.getElementById('analysisRecTitle');
const analysisRecText = document.getElementById('analysisRecText');
const analysisRecNext = document.getElementById('analysisRecNext');
const analysisHardTableBody = document.getElementById('analysisHardTableBody');

const spaceExerciseCounter = document.getElementById('spaceExerciseCounter');
const spaceExercisePercent = document.getElementById('spaceExercisePercent');
const spaceExerciseProgressFill = document.getElementById('spaceExerciseProgressFill');
const spaceExercisePrevBtn = document.getElementById('spaceExercisePrevBtn');
const spaceExerciseNextBtn = document.getElementById('spaceExerciseNextBtn');
const spaceCompletedReinforceList = document.getElementById('spaceCompletedReinforceList');
let currentSpaceQuestionIndex = 0;
let spaceExerciseAnswers = [];

function renderSpaceExerciseQuestion(space, delta) {
  if (!studentLogic || !space) return;
  const step = studentLogic.getSpaceExerciseStep(space, currentSpaceQuestionIndex, delta);
  if (step.finished) {
    if (typeof studentLogic.evaluateSpaceResults === 'function' && spaceCompletedReinforceList) {
      const evalRes = studentLogic.evaluateSpaceResults(space.code, spaceExerciseAnswers);
      spaceCompletedReinforceList.innerHTML = evalRes.weakAreas
        .map((area) => `<li><span class="check-circle" aria-hidden="true">!</span><span>${area}</span></li>`)
        .join('');
    }
    currentSpaceQuestionIndex = 0;
    spaceExerciseAnswers = [];
    navigateToView('espacios-completado');
    return;
  }
  currentSpaceQuestionIndex = step.index;
  const q = step.question;
  if (!q) return;

  if (spaceExerciseCounter) spaceExerciseCounter.textContent = `Pregunta ${step.index + 1} de ${step.total}`;
  if (spaceExercisePercent) spaceExercisePercent.textContent = `${step.percent} % completado`;
  if (spaceExerciseProgressFill) spaceExerciseProgressFill.style.width = `${step.percent}%`;
  if (spaceExercisePrevBtn) spaceExercisePrevBtn.disabled = !step.canPrev;
  if (spaceExerciseNextBtn) spaceExerciseNextBtn.textContent = step.isLast ? 'Finalizar →' : 'Siguiente →';

  if (spaceExerciseQuestion) spaceExerciseQuestion.textContent = q.question;
  if (spaceExerciseCodeLang) spaceExerciseCodeLang.textContent = q.codeLang;
  if (spaceExerciseCodePre) {
    const codeHtml = q.codeLines
      .map((line, i) => `<span class="ln">${String(i + 1).padStart(2, '0')}</span>${line.replace(/</g, '&lt;').replace(/>/g, '&gt;')}`)
      .join('\n');
    spaceExerciseCodePre.innerHTML = `<code>${codeHtml}</code>`;
  }
  if (spaceExerciseTipTitle) spaceExerciseTipTitle.textContent = q.tipTitle;
  if (spaceExerciseTipText) spaceExerciseTipText.textContent = q.tipText;
  if (spaceExerciseOptionsWrap) {
    spaceExerciseOptionsWrap.innerHTML = q.options
      .map((opt, idx) => `
        <button type="button" class="quiz-option ${idx === 0 ? 'is-selected' : ''}" role="radio" aria-checked="${idx === 0 ? 'true' : 'false'}">
          <span class="quiz-option__mark" aria-hidden="true"></span>
          <span class="quiz-option__text">${opt}</span>
        </button>
      `)
      .join('');
  }
}

if (spaceExerciseOptionsWrap) {
  spaceExerciseOptionsWrap.addEventListener('click', (event) => {
    const optBtn = event.target.closest('.quiz-option');
    if (!optBtn) return;
    const allOpts = [...spaceExerciseOptionsWrap.querySelectorAll('.quiz-option')];
    const chosenIdx = allOpts.indexOf(optBtn);
    allOpts.forEach((o, i) => {
      o.classList.toggle('is-selected', i === chosenIdx);
      o.setAttribute('aria-checked', String(i === chosenIdx));
    });
    if (chosenIdx >= 0) spaceExerciseAnswers[currentSpaceQuestionIndex] = chosenIdx;
  });
}

if (spaceExercisePrevBtn && studentLogic) {
  spaceExercisePrevBtn.addEventListener('click', () => {
    const space = studentLogic.lookupSpaceByCode(activeSpaceCode) || studentLogic.lookupSpaceByCode('NX4821');
    renderSpaceExerciseQuestion(space, -1);
  });
}

if (spaceExerciseNextBtn && studentLogic) {
  spaceExerciseNextBtn.addEventListener('click', () => {
    const space = studentLogic.lookupSpaceByCode(activeSpaceCode) || studentLogic.lookupSpaceByCode('NX4821');
    renderSpaceExerciseQuestion(space, 1);
  });
}

function renderActiveSpaceViews(code) {
  if (!studentLogic) return;
  const space = studentLogic.lookupSpaceByCode(code) || studentLogic.lookupSpaceByCode('NX4821');
  if (!space) return;
  activeSpaceCode = space.code;
  currentSpaceQuestionIndex = 0;

  if (spaceExerciseTitle) spaceExerciseTitle.textContent = space.title;
  if (spaceExerciseCodeChip) spaceExerciseCodeChip.textContent = space.code;
  renderSpaceExerciseQuestion(space, 0);

  if (analysisTitle) analysisTitle.textContent = space.title;
  if (analysisMeta) analysisMeta.textContent = `Código: ${space.code} · ${space.questions} preguntas`;
  if (analysisDate) analysisDate.textContent = space.createdAt;
  if (analysisParticipants) analysisParticipants.textContent = String(space.participants);
  if (analysisAccuracy) analysisAccuracy.textContent = space.accuracy;
  if (analysisAvgQuestions) analysisAvgQuestions.textContent = space.avgScore;
  if (analysisAvgTime) analysisAvgTime.textContent = space.avgTime;

  if (analysisTopicBars && space.topicBars) {
    analysisTopicBars.innerHTML = space.topicBars
      .map((bar) => `
        <div class="topic-bar-item">
          <div class="topic-bar-item__head"><span>${bar.name}</span><span class="space-code-text">${bar.pct}%</span></div>
          <div class="progress-track"><span class="progress-fill" style="width: ${bar.pct}%"></span></div>
        </div>
      `)
      .join('');
  }

  if (space.recommendation) {
    if (analysisRecTitle) analysisRecTitle.textContent = space.recommendation.title;
    if (analysisRecText) analysisRecText.textContent = space.recommendation.text;
    if (analysisRecNext) analysisRecNext.textContent = space.recommendation.nextTitle;
  }

  if (analysisHardTableBody && space.hardQuestions) {
    analysisHardTableBody.innerHTML = space.hardQuestions
      .map((hq) => `
        <tr>
          <td class="space-code-text">${hq.num}</td>
          <td>
            <p class="difficulty-table__q">${hq.text}</p>
            <p class="difficulty-table__topic">${hq.topic}</p>
          </td>
          <td><span class="status-chip status-chip--purple">${hq.pct}</span></td>
        </tr>
      `)
      .join('');
  }

  const dist = studentLogic.getSpaceDistribution(space);
  const analysisDistTotal = document.getElementById('analysisDistTotal');
  const analysisDistLegend = document.getElementById('analysisDistLegend');
  const analysisDistFoot = document.getElementById('analysisDistFoot');
  if (analysisDistTotal) analysisDistTotal.textContent = String(dist.total);
  if (analysisDistFoot) analysisDistFoot.textContent = `Total: ${dist.total} ${dist.total === 1 ? 'estudiante' : 'estudiantes'} · 100% del grupo`;
  if (analysisDistLegend) {
    analysisDistLegend.innerHTML = `
      <li>
        <span class="dist-dot dist-dot--purple"></span>
        <div>
          <p class="dist-legend__title">Dominan el tema</p>
          <p class="dist-legend__sub">${dist.mastered} estudiantes · ${dist.masteredPct}%</p>
        </div>
      </li>
      <li>
        <span class="dist-dot dist-dot--mint"></span>
        <div>
          <p class="dist-legend__title">Comprensión parcial</p>
          <p class="dist-legend__sub">${dist.partial} estudiantes · ${dist.partialPct}%</p>
        </div>
      </li>
      <li>
        <span class="dist-dot dist-dot--gray"></span>
        <div>
          <p class="dist-legend__title">Requieren refuerzo</p>
          <p class="dist-legend__sub">${dist.needsHelp} estudiantes · ${dist.needsHelpPct}%</p>
        </div>
      </li>
    `;
  }

  const spaceDoneSub = document.getElementById('spaceDoneSub');
  const spaceDoneTopic = document.getElementById('spaceDoneTopic');
  const spaceDoneChip = document.getElementById('spaceDoneChip');
  const spaceDoneTotalQ = document.getElementById('spaceDoneTotalQ');
  const spaceDoneAnsweredQ = document.getElementById('spaceDoneAnsweredQ');
  const spaceDoneTime = document.getElementById('spaceDoneTime');
  const stepInfo = studentLogic.getSpaceExerciseStep(space, 0, 0);
  if (spaceDoneSub) spaceDoneSub.textContent = `Has completado las ${stepInfo.total} preguntas del espacio`;
  if (spaceDoneTopic) spaceDoneTopic.textContent = space.title;
  if (spaceDoneChip) spaceDoneChip.textContent = `${stepInfo.total} de ${stepInfo.total} preguntas completadas`;
  if (spaceDoneTotalQ) spaceDoneTotalQ.textContent = String(stepInfo.total);
  if (spaceDoneAnsweredQ) spaceDoneAnsweredQ.textContent = String(stepInfo.total);
  if (spaceDoneTime) spaceDoneTime.textContent = space.avgTime || '5 min';
}

if (spaceExerciseOptionsWrap) {
  spaceExerciseOptionsWrap.addEventListener('click', (event) => {
    const opt = event.target.closest('.quiz-option');
    if (!opt) return;
    spaceExerciseOptionsWrap.querySelectorAll('.quiz-option').forEach((item) => {
      item.classList.remove('is-selected');
      item.setAttribute('aria-checked', 'false');
    });
    opt.classList.add('is-selected');
    opt.setAttribute('aria-checked', 'true');
  });
}

document.addEventListener('click', (event) => {
  const spaceTrigger = event.target.closest('[data-space-code]');
  if (spaceTrigger) {
    renderActiveSpaceViews(spaceTrigger.dataset.spaceCode);
    return;
  }
  const joinCardBtn = event.target.closest('#spaceFoundCard [data-nav-target="espacios-ejercicio"]');
  if (joinCardBtn) {
    renderActiveSpaceViews(activeSpaceCode);
  }
});

if (approvePublishSpaceBtn && studentLogic) {
  approvePublishSpaceBtn.addEventListener('click', () => {
    const topic = spaceTopicInput ? spaceTopicInput.value.trim() : '';
    const created = studentLogic.registerSharedSpace({
      title: topic || 'Nuevo espacio colaborativo',
      course: 'Programación orientada a objetos',
      questions: draftQuestions.length
    });
    activeSpaceCode = created.code;
    if (createdSpaceTitle) createdSpaceTitle.textContent = created.title;
    if (createdSpaceQty) createdSpaceQty.textContent = `${created.questions} preguntas`;
    if (createdSpaceCodeText) createdSpaceCodeText.textContent = created.code;
    renderActiveSpaceViews(created.code);

    if (spacesListContainer) {
      const card = document.createElement('article');
      card.className = 'space-list-card';
      card.innerHTML = `
        <div class="space-list-card__preview space-list-card__preview--dark">
          <p class="code-block__lang">ESPACIO IA · ${created.code}</p>
          <pre class="code-block__pre"><code>${created.title}\n${created.questions} preguntas generadas</code></pre>
        </div>
        <div class="space-list-card__body">
          <span class="status-chip status-chip--purple">${created.tag}</span>
          <h3 class="space-list-card__title">${created.title}</h3>
          <p class="space-list-card__desc">${created.desc}</p>
          <div class="space-list-card__meta">
            <span class="space-code-text">Código: ${created.code}</span>
            <span>${created.participants} participante</span>
          </div>
          <div class="space-list-card__footer">
            <div class="avatar-stack">
              <span class="avatar-mini avatar-mini--purple">TÚ</span>
              <span class="avatar-stack__more">Recién creado</span>
            </div>
            <button type="button" class="app-btn app-btn--primary app-btn--wide" data-nav-target="espacios-analisis" data-space-code="${created.code}">Ver análisis</button>
          </div>
        </div>
      `;
      spacesListContainer.prepend(card);
      if (spacesListCount) {
        const totalSpaces = spacesListContainer.querySelectorAll('.space-list-card').length;
        spacesListCount.textContent = `${totalSpaces} espacios para seguir aprendiendo en equipo`;
      }
    }
    showStudentToast(`Espacio publicado con código ${created.code} y añadido a Mis espacios.`);
  });
}

const practiceSubtitle = document.getElementById('practiceSubtitle');
const practiceIntro = document.getElementById('practiceIntro');
const practiceCodeLang = document.getElementById('practiceCodeLang');
const practiceCodePre = document.getElementById('practiceCodePre');
const practiceQuestion = document.getElementById('practiceQuestion');
const practiceOptionsWrap = document.getElementById('practiceOptions');
const practiceUmlParent = document.getElementById('practiceUmlParent');
const practiceUmlMethod = document.getElementById('practiceUmlMethod');
const practiceUmlChild = document.getElementById('practiceUmlChild');
const practiceUmlChildMethod = document.getElementById('practiceUmlChildMethod');
const practiceTipTitle = document.getElementById('practiceTipTitle');
const practiceTipText = document.getElementById('practiceTipText');

function renderPracticeExercise(topicKey) {
  if (!studentLogic) return;
  const ex = studentLogic.getPracticeExercise(topicKey);
  if (practiceSubtitle) practiceSubtitle.textContent = ex.subtitle;
  if (practiceIntro) practiceIntro.textContent = ex.intro;
  if (practiceCodeLang) practiceCodeLang.textContent = ex.codeLang;
  if (practiceCodePre) {
    const codeHtml = ex.codeLines
      .map((line, i) => `<span class="ln">${i + 1}</span>${line.replace(/</g, '&lt;').replace(/>/g, '&gt;')}`)
      .join('\n');
    practiceCodePre.innerHTML = `<code>${codeHtml}</code>`;
  }
  if (practiceQuestion) practiceQuestion.textContent = ex.question;
  if (practiceOptionsWrap) {
    practiceOptionsWrap.innerHTML = ex.options
      .map((opt) => `
        <button type="button" class="quiz-option quiz-option--left-radio" role="radio" aria-checked="false">
          <span class="quiz-option__mark" aria-hidden="true"></span>
          <span class="quiz-option__text">${opt}</span>
        </button>
      `)
      .join('');
  }
  if (practiceUmlParent) practiceUmlParent.textContent = ex.umlParent;
  if (practiceUmlMethod) practiceUmlMethod.textContent = ex.umlMethod;
  if (practiceUmlChild) practiceUmlChild.textContent = ex.umlChild;
  if (practiceUmlChildMethod) practiceUmlChildMethod.textContent = ex.umlChildMethod;
  if (practiceTipTitle) practiceTipTitle.textContent = ex.tipTitle;
  if (practiceTipText) practiceTipText.textContent = ex.tipText;
}

if (practiceOptionsWrap) {
  practiceOptionsWrap.addEventListener('click', (event) => {
    const opt = event.target.closest('.quiz-option');
    if (!opt) return;
    practiceOptionsWrap.querySelectorAll('.quiz-option').forEach((item) => {
      item.classList.remove('is-selected');
      item.setAttribute('aria-checked', 'false');
    });
    opt.classList.add('is-selected');
    opt.setAttribute('aria-checked', 'true');
  });
}

document.addEventListener('click', (event) => {
  const practiceTrigger = event.target.closest('[data-practice-topic]');
  if (!practiceTrigger) return;
  renderPracticeExercise(practiceTrigger.dataset.practiceTopic);
});

const practiceCheckBtn = document.getElementById('practiceCheckBtn');
const practiceFeedback = document.getElementById('practiceFeedback');
const practiceFeedbackTitle = document.getElementById('practiceFeedbackTitle');
const practiceFeedbackText = document.getElementById('practiceFeedbackText');

if (practiceCheckBtn && practiceOptionsWrap) {
  practiceCheckBtn.addEventListener('click', () => {
    const selected = practiceOptionsWrap.querySelector('.quiz-option.is-selected');
    if (!selected) {
      showStudentToast('Selecciona una opción para comprobar tu práctica.');
      return;
    }
    const opts = [...practiceOptionsWrap.querySelectorAll('.quiz-option')];
    const isCorrect = opts.indexOf(selected) === 0;
    if (practiceFeedback && practiceFeedbackTitle && practiceFeedbackText) {
      practiceFeedback.hidden = false;
      practiceFeedback.classList.toggle('quiz-feedback--success', isCorrect);
      practiceFeedback.classList.toggle('quiz-feedback--error', !isCorrect);
      practiceFeedbackTitle.textContent = isCorrect ? '✓ Práctica correcta (sin nota oficial)' : 'ⓘ Revisa este punto';
      practiceFeedbackText.textContent = isCorrect
        ? 'Bien: este ejercicio opcional valida el concepto sin afectar tu calificación oficial.'
        : 'Pista: la subclase reutiliza el método de la clase base sin eliminarla ni perder su identidad.';
    }
  });
}

const simDecisionOptions = document.getElementById('simDecisionOptions');
const simDecisionOutcome = document.getElementById('simDecisionOutcome');
const simDecisionOutcomeTitle = document.getElementById('simDecisionOutcomeTitle');
const simDecisionOutcomeText = document.getElementById('simDecisionOutcomeText');
const simRetryHintBtn = document.getElementById('simRetryHintBtn');

if (simDecisionOptions && studentLogic) {
  simDecisionOptions.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-sim-decision]');
    if (!btn) return;
    simDecisionOptions.querySelectorAll('[data-sim-decision]').forEach((el) => {
      el.classList.toggle('is-selected', el === btn);
      el.setAttribute('aria-checked', String(el === btn));
    });
    if (typeof studentLogic.evaluateSimulationDecision === 'function' && simDecisionOutcome) {
      const outcome = studentLogic.evaluateSimulationDecision(btn.dataset.simDecision);
      simDecisionOutcome.hidden = false;
      simDecisionOutcome.classList.toggle('quiz-feedback--success', outcome.isOptimal);
      simDecisionOutcome.classList.toggle('quiz-feedback--error', !outcome.isOptimal);
      if (simDecisionOutcomeTitle) simDecisionOutcomeTitle.textContent = outcome.consequence;
      if (simDecisionOutcomeText) simDecisionOutcomeText.textContent = outcome.explanation;
      if (simRetryHintBtn) {
        simRetryHintBtn.hidden = outcome.isOptimal;
        simRetryHintBtn.dataset.hintText = outcome.hint;
      }
    }
  });
}

if (simRetryHintBtn) {
  simRetryHintBtn.addEventListener('click', () => {
    showStudentToast(simRetryHintBtn.dataset.hintText || 'Revisa la teoría base e inténtalo de nuevo.');
  });
}

const lessonConceptSearch = document.getElementById('lessonConceptSearch');
const lessonSearchResults = document.getElementById('lessonSearchResults');
if (lessonConceptSearch && lessonSearchResults && studentLogic) {
  lessonConceptSearch.addEventListener('input', () => {
    const q = lessonConceptSearch.value.trim();
    if (!q || typeof studentLogic.searchCourseConcepts !== 'function') {
      lessonSearchResults.hidden = true;
      lessonSearchResults.innerHTML = '';
      return;
    }
    const matches = studentLogic.searchCourseConcepts(q);
    lessonSearchResults.hidden = false;
    lessonSearchResults.innerHTML = matches.length > 0
      ? matches.map((m) => `
          <button type="button" class="saved-card" data-course="${m.courseId}" data-concept-index="${m.conceptIndex}" style="text-align:left;cursor:pointer;">
            <strong>${m.title}</strong>
            <span class="card__sub">${m.courseTitle} · Tarjeta ${m.conceptIndex + 1}</span>
          </button>
        `).join('')
      : '<p class="card__sub">No se encontraron tarjetas con ese término.</p>';
  });
}

const studentExternalMediaCard = document.getElementById('studentExternalMediaCard');
const studentExternalMediaUrl = document.getElementById('studentExternalMediaUrl');
const studentExternalMediaPlatform = document.getElementById('studentExternalMediaPlatform');
const studentExternalMediaOpenBtn = document.getElementById('studentExternalMediaOpenBtn');

function syncStudentExternalMedia() {
  if (!studentExternalMediaCard) return;
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('nexia_media_resource') : null;
    const media = raw ? JSON.parse(raw) : null;
    if (media && media.url) {
      studentExternalMediaCard.hidden = false;
      if (studentExternalMediaUrl) studentExternalMediaUrl.textContent = media.url;
      if (studentExternalMediaPlatform) studentExternalMediaPlatform.textContent = `Recurso externo · ${media.platform || 'Web'}`;
    }
  } catch (_) {}
}

if (studentExternalMediaOpenBtn) {
  studentExternalMediaOpenBtn.addEventListener('click', () => {
    try {
      const raw = localStorage.getItem('nexia_media_resource');
      const media = raw ? JSON.parse(raw) : null;
      if (media) {
        media.clicks = (Number(media.clicks) || 0) + 1;
        localStorage.setItem('nexia_media_resource', JSON.stringify(media));
        showStudentToast('Clic en recurso externo registrado para analítica docente.');
      }
    } catch (_) {}
  });
}
syncStudentExternalMedia();

const postclassChallengeOptions = document.getElementById('postclassChallengeOptions');
const postclassChallengeCheckBtn = document.getElementById('postclassChallengeCheckBtn');
const postclassChallengeFeedback = document.getElementById('postclassChallengeFeedback');
const postclassChallengeFeedbackTitle = document.getElementById('postclassChallengeFeedbackTitle');
const postclassChallengeFeedbackText = document.getElementById('postclassChallengeFeedbackText');
const consolidationBadge = document.getElementById('consolidationBadge');
let selectedPostclassOpt = null;

if (postclassChallengeOptions) {
  postclassChallengeOptions.addEventListener('click', (event) => {
    const opt = event.target.closest('[data-postclass-opt]');
    if (!opt) return;
    selectedPostclassOpt = opt.dataset.postclassOpt;
    postclassChallengeOptions.querySelectorAll('[data-postclass-opt]').forEach((el) => {
      el.classList.toggle('is-selected', el === opt);
      el.setAttribute('aria-checked', String(el === opt));
    });
  });
}

if (postclassChallengeCheckBtn) {
  postclassChallengeCheckBtn.addEventListener('click', () => {
    if (selectedPostclassOpt === null) {
      showStudentToast('Selecciona una alternativa del desafío postclase.');
      return;
    }
    const isCorrect = selectedPostclassOpt === '0';
    if (postclassChallengeFeedback && postclassChallengeFeedbackTitle && postclassChallengeFeedbackText) {
      postclassChallengeFeedback.hidden = false;
      postclassChallengeFeedback.classList.toggle('quiz-feedback--success', isCorrect);
      postclassChallengeFeedback.classList.toggle('quiz-feedback--error', !isCorrect);
      postclassChallengeFeedbackTitle.textContent = isCorrect ? '✓ ¡Desafío consolidado!' : 'ⓘ Revisa el razonamiento';
      postclassChallengeFeedbackText.textContent = isCorrect
        ? 'Excelente: sobreescribir el método mantiene la jerarquía limpia mediante polimorfismo.'
        : 'Duplicar código rompe el principio de reutilización; usa polimorfismo.';
    }
    if (isCorrect && consolidationBadge) consolidationBadge.hidden = false;
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('nexia_quiz_scores', JSON.stringify({
          comprension: isCorrect ? 88 : 65,
          aplicacion: isCorrect ? 85 : 60,
          analisis: isCorrect ? 82 : 58,
          sintesis: isCorrect ? 90 : 68,
          razonamiento: isCorrect ? 84 : 62
        }));
      } catch (_) {}
    }
    if (studentLogic && typeof studentLogic.computeCompetencyRadar === 'function') {
      const radar = studentLogic.computeCompetencyRadar(typeof localStorage !== 'undefined' ? localStorage : null);
      const studentPoly = document.getElementById('radarStudentPolygon');
      if (studentPoly) studentPoly.setAttribute('points', radar.studentPoints);
    }
  });
}

if (studentLogic) {
  if (typeof studentLogic.updateWeeklyStreak === 'function') {
    const st = studentLogic.updateWeeklyStreak('get', typeof localStorage !== 'undefined' ? localStorage : null);
    const streakEl = document.getElementById('streakWeeksCount');
    if (streakEl) streakEl.textContent = `${st.weeks} semanas`;
  }
  if (typeof studentLogic.computeCompetencyRadar === 'function') {
    const radar = studentLogic.computeCompetencyRadar(typeof localStorage !== 'undefined' ? localStorage : null);
    const studentPoly = document.getElementById('radarStudentPolygon');
    const thPoly = document.getElementById('radarThresholdPolygon');
    if (studentPoly) studentPoly.setAttribute('points', radar.studentPoints);
    if (thPoly) thPoly.setAttribute('points', radar.thresholdPoints);
  }
  const initialStudentName = studentLogic.resolveStudentDisplayName(localStorage.getItem('nexia_user'));
  applyStudentName(initialStudentName);
}

if (saveProfileBtn && studentLogic) {
  saveProfileBtn.addEventListener('click', () => {
    const res = studentLogic.validateProfileUpdate(profileNameInput?.value, profileScheduleInput?.value);
    if (!res.ok) return;
    try {
      const current = JSON.parse(localStorage.getItem('nexia_user') || '{}');
      localStorage.setItem('nexia_user', JSON.stringify({ ...current, name: res.name, role: 'estudiante' }));
    } catch {
      localStorage.setItem('nexia_user', JSON.stringify({ name: res.name, role: 'estudiante' }));
    }
  });
}

const logoutStudentBtn = document.getElementById('logoutStudentBtn');
if (logoutStudentBtn) {
  logoutStudentBtn.addEventListener('click', () => {
    localStorage.removeItem('nexia_role');
    localStorage.removeItem('nexia_user');
  });
}

function closeAllStudentModals() {
  document.querySelectorAll('.doubt-modal').forEach((modal) => {
    modal.hidden = true;
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeAllStudentModals();
  }
});

document.querySelectorAll('.doubt-modal').forEach((modal) => {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.hidden = true;
    }
  });
});

lessonTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.lessonTab;
    if (target !== 'audio' && typeof stopAudioTimer === 'function') stopAudioTimer();
    if (target !== 'video' && typeof stopVideoTimer === 'function') stopVideoTimer();
  });
});

const simSubmitBtn = document.getElementById('simSubmitBtn');
if (simSubmitBtn && studentLogic) {
  simSubmitBtn.addEventListener('click', () => {
    const check = studentLogic.validateSimulationProposal(simProposalInput?.value);
    if (!check.ok) {
      if (voiceFeedbackNote) voiceFeedbackNote.textContent = check.error;
      showStudentToast(check.error);
      if (simProposalInput) simProposalInput.focus();
      return;
    }
    navigateToView('repaso-resumen');
  });
}

function renderCourseEnvironment(courseId) {
  if (!studentLogic) return;
  const bundle = studentLogic.getCourseBundle(courseId);
  if (!bundle) return;

  const audioPanelTitle = document.getElementById('audioPanelTitle');
  const audioTrackTitle = document.getElementById('audioTrackTitle');
  const audioQuoteText = document.getElementById('audioQuoteText');
  if (audioPanelTitle) audioPanelTitle.textContent = bundle.audio.title;
  if (audioTrackTitle) audioTrackTitle.textContent = bundle.audio.trackTitle;
  if (audioQuoteText) audioQuoteText.textContent = bundle.audio.quote;

  const videoPanelTitle = document.getElementById('videoPanelTitle');
  const videoCrumb = document.getElementById('videoCrumb');
  const videoFrameTitle = document.getElementById('videoFrameTitle');
  const videoDiagramParent = document.getElementById('videoDiagramParent');
  const videoDiagramChildren = document.getElementById('videoDiagramChildren');
  const videoFrameCaption = document.getElementById('videoFrameCaption');
  if (videoPanelTitle) videoPanelTitle.textContent = bundle.video.title;
  if (videoCrumb) videoCrumb.textContent = bundle.video.crumb;
  if (videoFrameTitle) videoFrameTitle.textContent = bundle.video.frameTitle;
  if (videoDiagramParent) videoDiagramParent.textContent = bundle.video.diagramParent;
  if (videoDiagramChildren) {
    videoDiagramChildren.innerHTML = bundle.video.diagramChildren
      .map((c) => `<span class="class-diagram__child">${c}</span>`)
      .join('');
  }
  if (videoFrameCaption) videoFrameCaption.textContent = bundle.video.caption;

  const mindmapTitle = document.getElementById('mindmapTitle');
  if (mindmapTitle) mindmapTitle.textContent = bundle.mindmap.title;
  clearMindmapSelection();
  const mmNodeEls = document.querySelectorAll('.mm-node');
  const mmKeys = ['poo', 'herencia', 'polimorfismo', 'encapsulamiento', 'abstraccion'];
  bundle.mindmap.nodes.forEach((nodeData, idx) => {
    const slotKey = mmKeys[idx];
    if (slotKey) {
      mindmapDefs[slotKey] = { title: nodeData.title, desc: nodeData.desc };
    }
    const el = mmNodeEls[idx];
    if (el) {
      const txt = el.querySelector('text');
      if (txt) txt.textContent = nodeData.label;
    }
  });

  if (chatLog) {
    chatLog.innerHTML = bundle.chat.initialMessages
      .map((m) => {
        const cls = m.role === 'user'
          ? 'chat-bubble chat-bubble--user'
          : m.role === 'ai-mint'
            ? 'chat-bubble chat-bubble--ai chat-bubble--mint'
            : 'chat-bubble chat-bubble--ai';
        return `<p class="${cls}">${m.text}</p>`;
      })
      .join('');
  }

  const aiSummaryTitle = document.getElementById('aiSummaryTitle');
  const aiSummaryList = document.getElementById('aiSummaryList');
  if (aiSummaryTitle) aiSummaryTitle.textContent = bundle.summary.title;
  if (aiSummaryList) {
    aiSummaryList.innerHTML = bundle.summary.bullets
      .map((b) => `<li><span class="check-circle" aria-hidden="true">✓</span><span>${b}</span></li>`)
      .join('');
  }
  if (saveSummaryBtn) {
    saveSummaryBtn.textContent = 'Guardar en favoritos';
    saveSummaryBtn.disabled = false;
  }

  seniorTipsData.splice(0, seniorTipsData.length, ...bundle.seniors.map((s) => ({ ...s })));
  renderSeniorTips();

  pollData.splice(0, pollData.length, ...bundle.poll.map((p) => ({ ...p })));
  selectedPollIndex = null;
  if (pollResults) pollResults.hidden = true;
  if (pollOptionsWrap) {
    pollOptionsWrap.hidden = false;
    pollOptionsWrap.querySelectorAll('.poll-option').forEach((opt, idx) => {
      opt.classList.remove('is-selected');
      opt.setAttribute('aria-checked', 'false');
      const spans = opt.querySelectorAll('span');
      if (spans[1] && pollData[idx]) spans[1].textContent = pollData[idx].label;
    });
  }
  if (pollFooter) pollFooter.hidden = false;
  if (pollVoteBtn) pollVoteBtn.disabled = true;

  const mobilityTrackLabel = document.getElementById('mobilityTrackLabel');
  if (mobilityTrackLabel) {
    mobilityTrackLabel.textContent = `${bundle.audio.title} · 01:24 / 03:48`;
  }

  const doubtTopicsEl = document.getElementById('doubtTopics');
  if (doubtTopicsEl) {
    doubtTopicsEl.innerHTML = bundle.doubts
      .map((d) => `
        <button type="button" class="doubt-topic-btn" data-doubt-topic="${d.topic}" data-doubt-summary="${d.summary}">
          <strong>${d.topic}</strong>
          <span>${d.meta}</span>
        </button>
      `)
      .join('');
    selectedDoubtBtn = null;
    if (confirmDoubtBtn) confirmDoubtBtn.disabled = true;
    doubtTopicsEl.querySelectorAll('.doubt-topic-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        doubtTopicsEl.querySelectorAll('.doubt-topic-btn').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        selectedDoubtBtn = btn;
        if (confirmDoubtBtn) confirmDoubtBtn.disabled = false;
      });
    });
  }

  const quizQuestion = document.getElementById('quizQuestion');
  const quizHintText = document.getElementById('quizHintText');
  if (quizSubtitle) quizSubtitle.textContent = bundle.quiz.subtitle;
  if (quizQuestion) quizQuestion.textContent = bundle.quiz.question;
  if (quizHintText) quizHintText.textContent = bundle.quiz.hint;
  if (quizHintBox) quizHintBox.hidden = true;
  if (quizHintBtn) {
    quizHintBtn.disabled = false;
    quizHintBtn.textContent = 'Ver pista IA';
  }
  quizUsedHint = false;
  quizAttemptCount = 0;

  const quizOptionBtns = document.querySelectorAll('#quizOptions .quiz-option');
  quizOptionBtns.forEach((optBtn, idx) => {
    const item = bundle.quiz.options[idx];
    if (!item) return;
    optBtn.classList.remove('is-selected', 'is-correct', 'is-wrong');
    optBtn.setAttribute('aria-checked', 'false');
    if (item.correct) {
      optBtn.dataset.correct = 'true';
    } else {
      delete optBtn.dataset.correct;
    }
    const letterEl = optBtn.querySelector('.quiz-option__letter');
    const textEl = optBtn.querySelector('.quiz-option__text');
    const markEl = optBtn.querySelector('.quiz-option__mark');
    if (letterEl) letterEl.textContent = item.letter;
    if (textEl) textEl.textContent = item.text;
    if (markEl) markEl.textContent = '';
  });
  selectedOption = null;
  quizEvaluated = false;
  if (quizFeedback) {
    quizFeedback.hidden = true;
    quizFeedback.classList.remove('quiz-feedback--error', 'quiz-feedback--success');
  }
  if (quizCheckBtn) {
    quizCheckBtn.hidden = false;
    quizCheckBtn.disabled = true;
  }
  if (quizResetBtn) quizResetBtn.hidden = true;
  if (quizNextBtn) quizNextBtn.hidden = true;

  const resultsSubtitle = document.getElementById('resultsSubtitle');
  const resultsStrengthsList = document.getElementById('resultsStrengthsList');
  const resultsReinforceList = document.getElementById('resultsReinforceList');
  const resultsRecommendText = document.getElementById('resultsRecommendText');
  if (resultsSubtitle) resultsSubtitle.textContent = bundle.quiz.resultsSubtitle;
  if (resultsStrengthsList) {
    resultsStrengthsList.innerHTML = bundle.quiz.resultsStrengths
      .map((s) => `<li><span class="check-circle" aria-hidden="true">✓</span><span>${s}</span></li>`)
      .join('');
  }
  if (resultsReinforceList) {
    resultsReinforceList.innerHTML = bundle.quiz.resultsReinforce
      .map((r) => `<div class="reinforce-row"><span>${r.name}</span><span class="status-chip status-chip--amber">${r.badge}</span></div>`)
      .join('');
  }
  if (resultsRecommendText) resultsRecommendText.textContent = bundle.quiz.resultsRecommend;
}

document.addEventListener('click', (event) => {
  const courseTrigger = event.target.closest('[data-course]');
  if (!courseTrigger) return;
  renderCourseEnvironment(courseTrigger.dataset.course || 'poo');
});

if (studentLogic) {
  renderCourseEnvironment(currentCourseId);
}




