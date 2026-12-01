/* Panel docente NexIA — HU01–HU16 */

const views = document.querySelectorAll('.app-view');
const sidebarButtons = document.querySelectorAll('.sidebar-nav__btn');
const sidebarUserBtn = document.getElementById('sidebarUserBtn');
const bottomNavButtons = document.querySelectorAll('.bottom-nav__btn');
const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
const appSidebar = document.getElementById('appSidebar');
const appSidebarToggle = document.getElementById('appSidebarToggle');
const desktopSidebarToggle = document.getElementById('desktopSidebarToggle');
let activateAnaliticaTab = null;

function navigateToView(targetViewId, { skipScrollReset = false } = {}) {
  if (targetViewId === 'tendencia') {
    navigateToView('analitica', { skipScrollReset });
    if (typeof activateAnaliticaTab === 'function') activateAnaliticaTab('tendencia');
    return;
  }

  let activeView = null;
  views.forEach((view) => {
    const active = view.dataset.view === targetViewId;
    view.classList.toggle('is-active', active);
    if (active) activeView = view;
  });
  if (!activeView) return;

  const activeGroup = activeView.dataset.group || 'preclase';
  const activeTitle = activeView.dataset.title || 'Preclase';
  if (breadcrumbCurrent) breadcrumbCurrent.textContent = activeTitle;

  sidebarButtons.forEach((btn) => {
    const isActive = btn.dataset.navGroup === activeGroup;
    btn.classList.toggle('is-active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  if (sidebarUserBtn) {
    const isProfile = activeGroup === 'perfil';
    sidebarUserBtn.classList.toggle('is-active', isProfile);
    if (isProfile) sidebarUserBtn.setAttribute('aria-current', 'page');
    else sidebarUserBtn.removeAttribute('aria-current');
  }

  bottomNavButtons.forEach((btn) => {
    const isActive = btn.dataset.navGroup === activeGroup;
    btn.classList.toggle('is-active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  if (appSidebar) appSidebar.classList.remove('is-open');
  if (!skipScrollReset) {
    const mainContainer = document.querySelector('.app-main');
    if (mainContainer && typeof mainContainer.scrollTo === 'function') {
      mainContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-nav-target]');
  if (!trigger) return;
  const targetViewId = trigger.dataset.navTarget;
  const scrollTargetId = trigger.dataset.scrollTarget;
  if (targetViewId) {
    navigateToView(targetViewId, { skipScrollReset: Boolean(scrollTargetId) });
    if (scrollTargetId) {
      const targetEl = document.getElementById(scrollTargetId);
      if (targetEl && typeof targetEl.scrollIntoView === 'function') {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
});

if (appSidebarToggle && appSidebar) {
  appSidebarToggle.addEventListener('click', () => appSidebar.classList.toggle('is-open'));
}
if (desktopSidebarToggle && appSidebar) {
  desktopSidebarToggle.addEventListener('click', () => appSidebar.classList.toggle('is-collapsed'));
}

function showToast(message) {
  const toast = document.getElementById('docToast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { toast.hidden = true; }, 2800);
}

let lastFocusedBeforeModal = null;

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  if (document.activeElement && typeof document.activeElement.focus === 'function') {
    lastFocusedBeforeModal = document.activeElement;
  }
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  const focusTarget = typeof modal.querySelector === 'function'
    ? (modal.querySelector('.doc-modal__close') || modal.querySelector('button, input, textarea, select'))
    : null;
  if (focusTarget && typeof focusTarget.focus === 'function') {
    focusTarget.focus();
  }
}

function closeModals() {
  document.querySelectorAll('.doc-modal').forEach((m) => { m.hidden = true; });
  document.body.style.overflow = '';
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
    lastFocusedBeforeModal = null;
  }
}

document.addEventListener('click', (event) => {
  if (event.target.closest('[data-close-modal]')) closeModals();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModals();
});

/* ——— Datos demo ——— */
const students = [
  { id: 1, name: 'Ana Quispe', status: 'completado', score: 92, time: '18 min', correct: 9, incorrect: 1, hints: 1, fails: ['Ninguna crítica'], cognitiveScores: { aplicacion: 84, comprension: 90, analisis: 94, recuerdo: 96 } },
  { id: 2, name: 'Luis Mendoza', status: 'completado', score: 55, time: '24 min', correct: 5, incorrect: 5, hints: 3, fails: ['Polimorfismo Q4', 'Sobreescritura Q7'], cognitiveScores: { aplicacion: 30, comprension: 42, analisis: 64, recuerdo: 78 } },
  { id: 3, name: 'María Torres', status: 'en-proceso', score: 40, time: '11 min', correct: 2, incorrect: 3, hints: 2, fails: ['Clases abstractas'], cognitiveScores: { aplicacion: 20, comprension: 24, analisis: 49, recuerdo: 68 } },
  { id: 4, name: 'Carlos Ruiz', status: 'sin-iniciar', score: null, time: '—', correct: 0, incorrect: 0, hints: 0, fails: [], cognitiveScores: null },
  { id: 5, name: 'Elena Vargas', status: 'sin-iniciar', score: null, time: '—', correct: 0, incorrect: 0, hints: 0, fails: [], cognitiveScores: null },
  { id: 6, name: 'Diego Paredes', status: 'completado', score: 78, time: '16 min', correct: 8, incorrect: 2, hints: 1, fails: ['Polimorfismo Q4'], cognitiveScores: { aplicacion: 64, comprension: 75, analisis: 82, recuerdo: 88 } },
  { id: 7, name: 'Sofía León', status: 'sin-iniciar', score: null, time: '—', correct: 0, incorrect: 0, hints: 0, fails: [], cognitiveScores: null },
  { id: 8, name: 'Pedro Salas', status: 'completado', score: 61, time: '21 min', correct: 6, incorrect: 4, hints: 2, fails: ['Sobreescritura Q9'], cognitiveScores: { aplicacion: 42, comprension: 54, analisis: 66, recuerdo: 80 } }
];

const moduleData = {
  todos: {
    label: 'Todos los módulos',
    participacion: '78%',
    participacionFoot: '19 de 24 completaron',
    comprension: '64%',
    criticos: '3',
    bars: [
      { name: 'Polimorfismo', error: 68, key: 'polimorfismo' },
      { name: 'Sobreescritura', error: 52, key: 'sobreescritura' },
      { name: 'Clases abstractas', error: 41, key: 'abstractas' },
      { name: 'Herencia', error: 22, key: 'herencia' }
    ],
    executive: [
      '<strong>Polimorfismo vs sobrecarga:</strong> el 58% confunde ambos conceptos.',
      '<strong>Sobreescritura de métodos:</strong> errores al identificar qué método se ejecuta.',
      '<strong>Clases abstractas:</strong> duda sobre cuándo declarar un método abstracto.'
    ]
  },
  m1: {
    label: 'M1 · Herencia',
    participacion: '85%',
    participacionFoot: '20 de 24 en esta lectura',
    comprension: '78%',
    criticos: '1',
    cognitive: { aplicacion: 72, comprension: 78, analisis: 74, recuerdo: 88 },
    bars: [
      { name: 'Jerarquía de clases', error: 28, key: 'herencia' },
      { name: 'super()', error: 34, key: 'herencia' },
      { name: 'Herencia múltiple', error: 22, key: 'herencia' }
    ],
    executive: [
      '<strong>Uso de super():</strong> confusión al invocar el constructor padre.',
      '<strong>Visibilidad protected:</strong> cuándo usarla frente a private.'
    ]
  },
  m2: {
    label: 'M2 · Polimorfismo',
    participacion: '72%',
    participacionFoot: '17 de 24 en esta lectura',
    comprension: '42%',
    criticos: '2',
    cognitive: { aplicacion: 34, comprension: 42, analisis: 48, recuerdo: 76 },
    bars: [
      { name: 'Polimorfismo dinámico', error: 71, key: 'polimorfismo' },
      { name: 'Vs sobrecarga', error: 64, key: 'polimorfismo' },
      { name: 'Interfaces', error: 48, key: 'polimorfismo' }
    ],
    executive: [
      '<strong>Polimorfismo dinámico:</strong> el grupo no identifica el método resuelto en runtime.',
      '<strong>Sobrecarga vs sobreescritura:</strong> términos intercambiados con frecuencia.'
    ]
  },
  m3: {
    label: 'M3 · Sobreescritura',
    participacion: '70%',
    participacionFoot: '17 de 24 en esta lectura',
    comprension: '51%',
    criticos: '1',
    cognitive: { aplicacion: 46, comprension: 51, analisis: 58, recuerdo: 79 },
    bars: [
      { name: '@Override', error: 55, key: 'sobreescritura' },
      { name: 'Firma del método', error: 49, key: 'sobreescritura' }
    ],
    executive: [
      '<strong>Firma del método:</strong> errores al cambiar parámetros creyendo sobreescribir.'
    ]
  },
  m4: {
    label: 'M4 · Clases abstractas',
    participacion: '66%',
    participacionFoot: '16 de 24 en esta lectura',
    comprension: '58%',
    criticos: '1',
    cognitive: { aplicacion: 55, comprension: 58, analisis: 52, recuerdo: 81 },
    bars: [
      { name: 'Métodos abstractos', error: 44, key: 'abstractas' },
      { name: 'Vs interfaces', error: 39, key: 'abstractas' }
    ],
    executive: [
      '<strong>Abstract vs interface:</strong> cuándo elegir cada una en el diseño.'
    ]
  }
};

const conceptDetails = {
  polimorfismo: [
    'Confusión entre polimorfismo y sobrecarga (14 estudiantes)',
    'No identifican el binding dinámico en un ejemplo con Animal.hablar()',
    'Creen que el polimorfismo requiere herencia múltiple'
  ],
  sobreescritura: [
    'Cambian el tipo de retorno y creen que sigue siendo override',
    'Olvidan @Override y no detectan error de firma',
    'Confunden override con overload'
  ],
  abstractas: [
    'Intentan instanciar una clase abstracta',
    'No saben cuándo un método debe ser abstracto',
    'Mezclan reglas de interfaces con clases abstractas'
  ],
  herencia: [
    'Dudas menores sobre protected',
    'Uso incorrecto ocasional de super()'
  ]
};

const CONCEPT_LABELS = {
  polimorfismo: 'Polimorfismo',
  sobreescritura: 'Sobreescritura',
  herencia: 'Herencia',
  abstractas: 'Clases abstractas'
};

const ACTIVITY_PLAN_STORAGE_KEY = 'nexia_session_activities';

const activities = [
  {
    id: 'a1',
    title: 'Mapa de polimorfismo en vivo',
    duration: '20-30',
    concept: 'polimorfismo',
    recommended: true,
    objective: 'Diferenciar polimorfismo de sobrecarga con ejemplos del grupo.',
    steps: ['Proyectar 2 snippets ambiguos en pantalla', 'Votación rápida A/B con mano alzada', 'Debatir por qué el enlace dinámico ocurre en ejecución', 'Cerrar con regla mnemotécnica compartida'],
    resources: ['Pizarra', 'Proyector', 'Snippets NX-POO-04']
  },
  {
    id: 'a2',
    title: 'Detective de @Override',
    duration: '20-30',
    concept: 'sobreescritura',
    recommended: true,
    objective: 'Detectar firmas incorrectas que rompen la sobreescritura.',
    steps: ['Entregar 4 métodos con firmas alteradas', 'En parejas corrigen parámetro o retorno', 'Compartir 1 error típico al pleno', 'Construir checklist rápido de @Override'],
    resources: ['Hojas impresas', 'Temporizador 5 min']
  },
  {
    id: 'a3',
    title: 'Árbol de herencia colaborativo',
    duration: '20-30',
    concept: 'herencia',
    recommended: false,
    objective: 'Construir una jerarquía coherente a partir de un dominio cotidiano.',
    steps: ['Elegir dominio común (vehículos o animales)', 'Ubicar clase base e hijas en mural', 'Validar relaciones «es-un» y uso de super()', 'Reflexión final de 3 minutos'],
    resources: ['Post-its', 'Marcadores']
  },
  {
    id: 'a4',
    title: 'Caso: ¿abstract o interface?',
    duration: '20-30',
    concept: 'abstractas',
    recommended: true,
    objective: 'Decidir el artefacto correcto según el diseño.',
    steps: ['Presentar 3 escenarios de diseño reales', 'Voto individual de 2 minutos', 'Confrontar decisiones con rúbrica', 'Síntesis guiada por el docente'],
    resources: ['Rúbrica de diseño', 'Slides 2–3']
  },
  {
    id: 'a5',
    title: 'Quiz relámpago de polimorfismo',
    duration: '15',
    concept: 'polimorfismo',
    recommended: true,
    objective: 'Predecir la salida de llamadas polimórficas en 3 microcasos.',
    steps: ['Mostrar 3 fragmentos breves de 4 líneas', 'Cada grupo anota la salida esperada en 2 min', 'Contrastar respuestas y corregir confusión con overload'],
    resources: ['Tarjetas de votación', 'Diapositiva única']
  },
  {
    id: 'a6',
    title: 'Ronda exprés de firmas @Override',
    duration: '15',
    concept: 'sobreescritura',
    recommended: true,
    objective: 'Distinguir en segundos cuándo hay sobreescritura válida y cuándo sobrecarga.',
    steps: ['Proyectar 5 pares padre/hija en sucesión rápida', 'Levantar tarjeta verde (override) o ámbar (overload)', 'Explicar las 2 firmas más falladas'],
    resources: ['Tarjetas bicolor', 'Cronómetro 15 min']
  },
  {
    id: 'a7',
    title: 'Clasifica: clase padre o subclase',
    duration: '15',
    concept: 'herencia',
    recommended: false,
    objective: 'Identificar atributos comunes vs. especializados y visibilidad protected.',
    steps: ['Listar 8 atributos/métodos mezclados', 'Separar en pizarra qué sube a la clase base', 'Aclarar cuándo usar protected frente a private'],
    resources: ['Pizarra dividida', 'Plumones']
  },
  {
    id: 'a8',
    title: 'Verdadero o falso: clase abstracta',
    duration: '15',
    concept: 'abstractas',
    recommended: true,
    objective: 'Despejar errores básicos sobre instanciación y métodos abstractos.',
    steps: ['Leer 4 afirmaciones frecuentes del cuestionario', 'Discusión en parejas de 1 minuto por ítem', 'Justificar por qué no se puede instanciar una clase abstracta'],
    resources: ['Lista de 4 afirmaciones', 'Pizarra']
  },
  {
    id: 'a9',
    title: 'Taller: refactorizando condicionales con polimorfismo',
    duration: '45',
    concept: 'polimorfismo',
    recommended: true,
    objective: 'Reemplazar un bloque if/else extenso por jerarquía polimórfica.',
    steps: ['Entregar código inicial con múltiples condicionales por tipo', 'Equipos diseñan clase base y subclases en 20 min', 'Implementar método común en cada subclase', 'Revisión cruzada entre dos equipos'],
    resources: ['Repositorio base', 'Computadoras por pareja', 'Guía paso a paso']
  },
  {
    id: 'a10',
    title: 'Clínica de código: depurando sobreescritura',
    duration: '45',
    concept: 'sobreescritura',
    recommended: true,
    objective: 'Corregir errores silenciosos de firma y tipo de retorno en un proyecto guiado.',
    steps: ['Analizar un módulo con 5 bugs de sobreescritura', 'Agregar @Override y registrar errores de compilación', 'Corregir firmas y ejecutar pruebas unitarias', 'Documentar checklist grupal'],
    resources: ['Proyecto con pruebas', 'Proyector', 'Guía de depuración']
  },
  {
    id: 'a11',
    title: 'Laboratorio de jerarquía y uso de super()',
    duration: '45',
    concept: 'herencia',
    recommended: false,
    objective: 'Implementar una jerarquía de tres niveles reutilizando constructores y métodos.',
    steps: ['Modelar diagrama UML de 3 clases', 'Codificar constructores encadenados con super()', 'Probar acceso a atributos protected', 'Socializar decisiones de diseño'],
    resources: ['Plantilla UML', 'Editor de código']
  },
  {
    id: 'a12',
    title: 'Diseño guiado: sistema de pagos con abstract e interface',
    duration: '45',
    concept: 'abstractas',
    recommended: true,
    objective: 'Combinar clases abstractas e interfaces en un caso práctico realista.',
    steps: ['Leer requerimientos del sistema de pagos', 'Definir qué comportamiento compartido va en clase abstracta', 'Definir contratos en interfaces complementarias', 'Presentar arquitectura en 5 min por equipo'],
    resources: ['Caso impreso', 'Pizarra / Papelógrafos']
  }
];

const trendWeeks = [
  { week: 'S1', value: 92, comprehension: 84, topic: 'Introducción a POO' },
  { week: 'S2', value: 88, comprehension: 80, topic: 'Clases y objetos' },
  { week: 'S3', value: 84, comprehension: 76, topic: 'Encapsulamiento' },
  { week: 'S4', value: 79, comprehension: 72, topic: 'Constructores' },
  { week: 'S5', value: 81, comprehension: 74, topic: 'Relaciones' },
  { week: 'S6', value: 74, comprehension: 69, topic: 'Herencia I' },
  { week: 'S7', value: 71, comprehension: 66, topic: 'Herencia II' },
  { week: 'S8', value: 78, comprehension: 64, topic: 'Polimorfismo' }
];

const wordClusters = [
  {
    id: 'cl-polimorfismo',
    word: 'polimorfismo',
    title: 'Polimorfismo vs. sobrecarga',
    mentionPct: 45,
    count: 18,
    summary: 'Confusión sobre cuándo se resuelve el método en ejecución frente a la sobrecarga.',
    examples: [
      { source: 'Texto abierto', quote: '“No sé si es lo mismo que overload o en qué instante decide qué método correr.”' },
      { source: 'Nota de voz transcrita', quote: '“En el ejemplo del animal me perdí al declarar la variable con el tipo de la clase padre.”' },
      { source: 'Texto abierto', quote: '“Entiendo la definición, pero me cuesta predecir la salida en jerarquías de tres niveles.”' }
    ]
  },
  {
    id: 'cl-ejemplos',
    word: 'ejemplos simples',
    title: 'Necesidad de ejemplos aplicados simples',
    mentionPct: 30,
    count: 12,
    summary: 'Piden pasar más rápido de la teoría formal a casos breves ejecutables.',
    examples: [
      { source: 'Nota de voz transcrita', quote: '“La lectura estuvo densa en la parte media; con dos ejemplos más cortos quedaría clarísimo.”' },
      { source: 'Texto abierto', quote: '“El snippet del perro/gato ayudó bastante, quiero más casos prácticos parecidos.”' }
    ]
  },
  {
    id: 'cl-override',
    word: 'override',
    title: 'Reglas de sobreescritura (@Override)',
    mentionPct: 23,
    count: 9,
    summary: 'Dudas sobre firma exacta, tipo de retorno y obligatoriedad de la anotación.',
    examples: [
      { source: 'Texto abierto', quote: '“¿Siempre hay que poner la anotación @Override o el código compila igual sin ella?”' },
      { source: 'Nota de voz transcrita', quote: '“Cambié un parámetro en la hija pensando que sobreescribía y se comportó distinto.”' }
    ]
  },
  {
    id: 'cl-abstracto',
    word: 'clases abstractas',
    title: 'Instanciación y clases abstractas',
    mentionPct: 20,
    count: 8,
    summary: 'Inquietudes sobre métodos sin cuerpo y diferencia práctica frente a interfaces.',
    examples: [
      { source: 'Texto abierto', quote: '“¿Se puede crear un objeto directamente desde una clase abstracta si tiene constructor?”' },
      { source: 'Texto abierto', quote: '“No distingo cuándo conviene más una clase abstracta en lugar de una interfaz.”' }
    ]
  },
  {
    id: 'cl-herencia',
    word: 'super() y herencia',
    title: 'Herencia y llamadas super()',
    mentionPct: 18,
    count: 7,
    summary: 'Consultas menores sobre orden de constructores y visibilidad protected.',
    examples: [
      { source: 'Nota de voz transcrita', quote: '“La introducción de herencia sí estuvo clara, solo dudé en dónde va exactamente super().”' },
      { source: 'Texto abierto', quote: '“Quisiera repasar la diferencia práctica entre protected y private en subclases.”' }
    ]
  }
];

/* ——— Priorización de tarjetas críticas (HU-022) ——— */
const THRESHOLD_STORAGE_KEYS = {
  thresholds: 'nexia_cognitive_thresholds',
  policy: 'nexia_critical_cards_policy'
};

const DEFAULT_THRESHOLDS = {
  comprension: 60,
  aplicacion: 60,
  analisis: 60,
  recuerdo: 60
};

const COGNITIVE_AREAS = {
  aplicacion: {
    key: 'aplicacion',
    label: 'Aplicación',
    sectionId: 'sec-polimorfismo-codigo',
    readingSection: 'Lectura base · Sección 2.1: Dispatch dinámico en código',
    cardTitle: 'Tarjeta crítica · Polimorfismo vs. sobrecarga en práctica',
    summary: 'Refuerza con ejemplos del material oficial cuándo se resuelve cada método.'
  },
  comprension: {
    key: 'comprension',
    label: 'Comprensión',
    sectionId: 'sec-herencia-concepto',
    readingSection: 'Lectura base · Sección 1.2: Clases padre e hija',
    cardTitle: 'Tarjeta base · Reutilización mediante herencia',
    summary: 'Repasa cómo la clase hija hereda atributos y métodos de la clase base.'
  },
  analisis: {
    key: 'analisis',
    label: 'Análisis',
    sectionId: 'sec-sobreescritura-abstractas',
    readingSection: 'Lectura base · Sección 2.4: Firma @Override y clases abstractas',
    cardTitle: 'Tarjeta crítica · Diseño con abstract vs. interface',
    summary: 'Analiza las firmas válidas de sobreescritura y métodos abstractos.'
  },
  recuerdo: {
    key: 'recuerdo',
    label: 'Recuerdo',
    sectionId: 'sec-glosario-poo',
    readingSection: 'Lectura base · Sección 1.1: Vocabulario esencial POO',
    cardTitle: 'Tarjeta base · Glosario de clase, objeto y método',
    summary: 'Consolida las definiciones fundamentales del tema oficial.'
  }
};

function clampThreshold(value, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(100, Math.max(0, Math.round(num)));
}

function loadThresholdState() {
  const stored = readStoredJson(THRESHOLD_STORAGE_KEYS.thresholds);
  const storedThresholds = stored && typeof stored === 'object' ? stored.thresholds : null;
  const thresholds = {};
  Object.keys(DEFAULT_THRESHOLDS).forEach((area) => {
    thresholds[area] = clampThreshold(storedThresholds?.[area], DEFAULT_THRESHOLDS[area]);
  });
  return {
    thresholds,
    prioritizeBaseReadingOnly: stored?.prioritizeBaseReadingOnly !== false
  };
}

let thresholdState = loadThresholdState();
let currentModuleKey = 'todos';

function evaluateStudentPrioritization(
  student,
  thresholdsObj = thresholdState.thresholds,
  prioritizeBaseOnly = thresholdState.prioritizeBaseReadingOnly
) {
  if (!student || !student.cognitiveScores) {
    return {
      evaluated: false,
      belowAreas: [],
      highlightedCards: [],
      assignExtraMaterial: false,
      status: 'pending'
    };
  }

  const belowAreas = Object.keys(COGNITIVE_AREAS)
    .map((key) => {
      const score = Number(student.cognitiveScores[key]);
      const min = Number(thresholdsObj[key]);
      return {
        ...COGNITIVE_AREAS[key],
        score,
        min,
        gap: min - score
      };
    })
    .filter((item) => item.score < item.min)
    .sort((a, b) => b.gap - a.gap);

  const highlightedCards = prioritizeBaseOnly
    ? belowAreas.map((item) => ({
      area: item.key,
      areaLabel: item.label,
      sectionId: item.sectionId,
      readingSection: item.readingSection,
      cardTitle: item.cardTitle,
      studentScore: item.score,
      requiredMin: item.min
    }))
    : [];

  return {
    evaluated: true,
    belowAreas,
    highlightedCards,
    assignExtraMaterial: false,
    status: belowAreas.length > 0 ? 'prioritize_base_reading' : 'no_extra_material'
  };
}

function computeGroupAreaAverages(moduleKey = currentModuleKey) {
  if (moduleKey && moduleKey !== 'todos' && moduleData[moduleKey]?.cognitive) {
    return { ...moduleData[moduleKey].cognitive };
  }
  const evaluated = students.filter((s) => s.cognitiveScores);
  const averages = {};
  Object.keys(COGNITIVE_AREAS).forEach((key) => {
    const sum = evaluated.reduce((acc, s) => acc + Number(s.cognitiveScores[key] || 0), 0);
    averages[key] = evaluated.length ? Math.round(sum / evaluated.length) : 0;
  });
  return averages;
}

function saveThresholdPersistence() {
  const nowIso = new Date().toISOString();
  const thresholdsPayload = {
    course: 'Programación Orientada a Objetos',
    prioritizeBaseReadingOnly: thresholdState.prioritizeBaseReadingOnly,
    noExtraMaterialAboveThreshold: true,
    thresholds: { ...thresholdState.thresholds },
    updatedAt: nowIso
  };

  const evaluatedStudents = students.filter((s) => s.cognitiveScores);
  const studentPrioritization = evaluatedStudents.map((s) => {
    const evalResult = evaluateStudentPrioritization(s);
    return {
      id: s.id,
      name: s.name,
      cognitiveScores: { ...s.cognitiveScores },
      belowThresholdAreas: evalResult.belowAreas.map((a) => a.key),
      highlightedSections: evalResult.highlightedCards,
      assignExtraMaterial: false,
      status: evalResult.status
    };
  });

  const prioritizedCount = studentPrioritization.filter((s) => s.status === 'prioritize_base_reading').length;
  const exemptCount = studentPrioritization.length - prioritizedCount;

  const baseReadingCards = Object.values(COGNITIVE_AREAS).map((area) => ({
    area: area.key,
    areaLabel: area.label,
    threshold: thresholdState.thresholds[area.key],
    sectionId: area.sectionId,
    readingSection: area.readingSection,
    cardTitle: area.cardTitle,
    summary: area.summary,
    isOfficialBaseMaterial: true
  }));

  const policyPayload = {
    course: 'Programación Orientada a Objetos',
    prioritizeBaseReadingOnly: thresholdState.prioritizeBaseReadingOnly,
    noExtraMaterialAboveThreshold: true,
    thresholds: { ...thresholdState.thresholds },
    baseReadingCards,
    groupSummary: {
      evaluatedCount: evaluatedStudents.length,
      prioritizedCount,
      exemptCount,
      areaAverages: computeGroupAreaAverages('todos')
    },
    studentPrioritization,
    updatedAt: nowIso
  };

  try {
    localStorage.setItem(THRESHOLD_STORAGE_KEYS.thresholds, JSON.stringify(thresholdsPayload));
    localStorage.setItem(THRESHOLD_STORAGE_KEYS.policy, JSON.stringify(policyPayload));
  } catch {
    // Ignorar errores de almacenamiento en entornos restringidos
  }
}

function renderCognitiveHeat(moduleKey = currentModuleKey) {
  const list = document.getElementById('cognitiveHeat');
  const subtitle = document.getElementById('cognitiveHeatSubtitle');
  const subtopicList = document.getElementById('subtopicHeatList');
  if (!list) return;

  const averages = computeGroupAreaAverages(moduleKey);
  const rows = Object.values(COGNITIVE_AREAS)
    .map((area) => {
      const actual = averages[area.key] ?? 0;
      const min = thresholdState.thresholds[area.key] ?? 60;
      const errorRate = 100 - actual;
      const gap = min - actual;
      let rowCls = 'heat-row--ok';
      let badgeCls = 'heat-badge--ok';
      let badgeLabel = 'En rango';
      if (gap >= 10) {
        rowCls = 'heat-row--critical';
        badgeCls = '';
        badgeLabel = 'Crítico';
      } else if (gap > 0) {
        rowCls = 'heat-row--warn';
        badgeCls = 'heat-badge--warn';
        badgeLabel = 'Bajo mínimo';
      }
      return { area, actual, min, errorRate, gap, rowCls, badgeCls, badgeLabel };
    })
    .sort((a, b) => b.errorRate - a.errorRate);

  if (subtitle) {
    const label = moduleData[moduleKey]?.label || 'Todos los módulos';
    subtitle.textContent = `${label} · Áreas y subtemas ordenados de mayor a menor error`;
  }

  list.innerHTML = rows.map((r) => `
    <div class="heat-row ${r.rowCls}">
      <div>
        <p class="heat-row__label">${r.area.label}</p>
        <p class="heat-row__meta">Error ${r.errorRate}% · Acierto ${r.actual}% (mín. ${r.min}%)</p>
      </div>
      <span class="heat-badge ${r.badgeCls}">${r.badgeLabel}</span>
    </div>
  `).join('');

  if (subtopicList) {
    const sortedBars = [...(moduleData[moduleKey]?.bars || [])].sort((a, b) => b.error - a.error);
    subtopicList.innerHTML = sortedBars.map((b) => {
      const chipCls = b.error >= 60 ? 'subtopic-chip--critical' : b.error >= 40 ? 'subtopic-chip--warn' : '';
      return `
        <button type="button" class="subtopic-chip ${chipCls}" data-concept="${b.key}" data-concept-label="${escapeHtml(b.name)}" data-concept-error="${b.error}">
          <span>${escapeHtml(b.name)}</span>
          <strong>${b.error}%</strong>
        </button>
      `;
    }).join('');
  }
}

function renderCriticalPrioritizationCard() {
  const subEl = document.getElementById('priorityCardSub');
  const pillsEl = document.getElementById('prioritySummaryPills');
  const gridEl = document.getElementById('priorityCardsGrid');
  if (!pillsEl || !gridEl) return;

  const evaluated = students.filter((s) => s.cognitiveScores);
  const results = evaluated.map((s) => ({ student: s, eval: evaluateStudentPrioritization(s) }));
  const prioritizedStudents = results.filter((r) => r.eval.belowAreas.length > 0);
  const exemptStudents = results.filter((r) => r.eval.belowAreas.length === 0);

  if (subEl) {
    subEl.textContent = thresholdState.prioritizeBaseReadingOnly
      ? 'Resalta automáticamente las secciones de la lectura base solo para alumnos bajo el mínimo (sin contenido nuevo).'
      : 'Priorización automática de lectura base desactivada (los alumnos sobre el corte tampoco reciben material extra).';
  }

  pillsEl.innerHTML = `
    <span class="status-chip status-chip--amber">${prioritizedStudents.length} ${prioritizedStudents.length === 1 ? 'alumno' : 'alumnos'} con secciones resaltadas</span>
    <span class="status-chip status-chip--mint">${exemptStudents.length} ${exemptStudents.length === 1 ? 'alumno' : 'alumnos'} sobre el corte · sin material adicional</span>
    <span class="status-chip status-chip--purple">${thresholdState.prioritizeBaseReadingOnly ? 'Solo material oficial base' : 'Resaltado en pausa'}</span>
  `;

  gridEl.innerHTML = Object.values(COGNITIVE_AREAS).map((area) => {
    const min = thresholdState.thresholds[area.key];
    const affected = results.filter((r) => r.student.cognitiveScores[area.key] < min);
    const active = thresholdState.prioritizeBaseReadingOnly && affected.length > 0;
    return `
      <div class="priority-mini-card ${active ? 'priority-mini-card--active' : 'priority-mini-card--ok'}">
        <div class="priority-mini-card__head">
          <span class="priority-mini-card__area">${area.label} · Mín. ${min}%</span>
          <span class="status-chip ${active ? 'status-chip--amber' : 'status-chip--mint'}">
            ${affected.length > 0 ? `${affected.length} bajo umbral` : 'Todos sobre corte'}
          </span>
        </div>
        <p class="priority-mini-card__title">${area.cardTitle}</p>
        <p class="priority-mini-card__ref">${area.readingSection}</p>
      </div>
    `;
  }).join('');
}

function readThresholdsFromInputs() {
  const next = { ...thresholdState.thresholds };
  document.querySelectorAll('.threshold-range[data-area]').forEach((input) => {
    const area = input.dataset.area;
    if (area && Object.prototype.hasOwnProperty.call(DEFAULT_THRESHOLDS, area)) {
      next[area] = clampThreshold(input.value, DEFAULT_THRESHOLDS[area]);
    }
  });
  return { thresholds: next, prioritizeBaseReadingOnly: true };
}

function updateThresholdOutputs() {
  document.querySelectorAll('.threshold-range[data-area]').forEach((input) => {
    const area = input.dataset.area;
    if (!area) return;
    const cap = area.charAt(0).toUpperCase() + area.slice(1);
    const out = document.getElementById(`thresholdValue${cap}`);
    if (out) out.textContent = `${clampThreshold(input.value, 60)}%`;
  });
}

function syncThresholdInputs() {
  document.querySelectorAll('.threshold-range[data-area]').forEach((input) => {
    const area = input.dataset.area;
    if (area && thresholdState.thresholds[area] !== undefined) {
      input.value = String(thresholdState.thresholds[area]);
    }
  });
  updateThresholdOutputs();
}

function renderThresholdsAll(moduleKey = currentModuleKey) {
  renderCognitiveHeat(moduleKey);
  renderCriticalPrioritizationCard();
  renderStudents();
}

/* ——— Estudiantes (HU03, HU04) ——— */
let currentStudentFilter = 'todos';
const studentTableBody = document.getElementById('studentTableBody');
const sendReminderBtn = document.getElementById('sendReminderBtn');
const selectAllLagging = document.getElementById('selectAllLagging');

function statusLabel(status) {
  if (status === 'completado') return 'Completado';
  if (status === 'en-proceso') return 'En proceso';
  return 'Sin iniciar';
}

function statusClass(status) {
  if (status === 'completado') return 'status-chip--mint';
  if (status === 'en-proceso') return 'status-chip--amber';
  return 'status-chip--gray';
}

function renderStudents() {
  if (!studentTableBody) return;
  const filtered = students.filter((s) => currentStudentFilter === 'todos' || s.status === currentStudentFilter);
  const showCheck = currentStudentFilter === 'sin-iniciar';

  if (selectAllLagging) selectAllLagging.hidden = !showCheck;
  if (sendReminderBtn) sendReminderBtn.hidden = !showCheck;

  studentTableBody.innerHTML = filtered.map((s) => {
    const evalResult = evaluateStudentPrioritization(s);
    let priorityBadge = '<span class="status-chip status-chip--gray">Sin intento</span>';
    if (evalResult.evaluated) {
      priorityBadge = evalResult.belowAreas.length > 0
        ? `<span class="status-chip status-chip--amber">${evalResult.belowAreas.length} ${evalResult.belowAreas.length === 1 ? 'sección resaltada' : 'secciones resaltadas'}</span>`
        : '<span class="status-chip status-chip--mint">Sin material adicional</span>';
    }
    return `
      <tr data-student-id="${s.id}">
        <td>${showCheck ? `<input type="checkbox" class="lagging-check" value="${s.id}" aria-label="Seleccionar ${s.name}">` : ''}</td>
        <td><button type="button" class="student-name-btn" data-open-student="${s.id}">${s.name}</button></td>
        <td><span class="status-chip ${statusClass(s.status)}">${statusLabel(s.status)}</span></td>
        <td>${s.score == null ? '—' : s.score + '%'}</td>
        <td>${priorityBadge}</td>
        <td>${s.time}</td>
      </tr>
    `;
  }).join('');
}

document.querySelectorAll('[data-student-filter]').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('[data-student-filter]').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    currentStudentFilter = chip.dataset.studentFilter;
    renderStudents();
  });
});

if (selectAllLagging) {
  selectAllLagging.addEventListener('change', () => {
    document.querySelectorAll('.lagging-check').forEach((cb) => {
      cb.checked = selectAllLagging.checked;
    });
  });
}

document.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-open-student]');
  if (!btn) return;
  const student = students.find((s) => String(s.id) === btn.dataset.openStudent);
  if (!student) return;

  document.getElementById('studentModalTitle').textContent = student.name;
  const body = document.getElementById('studentModalBody');
  const evalResult = evaluateStudentPrioritization(student);

  let cognitiveHtml = '';
  if (evalResult.evaluated) {
    const chips = Object.values(COGNITIVE_AREAS).map((area) => {
      const score = student.cognitiveScores[area.key];
      const min = thresholdState.thresholds[area.key];
      const below = score < min;
      return `
        <div class="modal-cognitive-chip ${below ? 'modal-cognitive-chip--below' : 'modal-cognitive-chip--ok'}">
          <strong>${area.label}: ${score}%</strong>
          <span>Mín. ${min}% · ${below ? 'Bajo umbral' : 'Supera corte'}</span>
        </div>
      `;
    }).join('');

    const priorityBox = evalResult.belowAreas.length > 0
      ? `
        <div class="modal-priority-box modal-priority-box--warn">
          <p><strong>Lectura base priorizada:</strong> se destacan ${evalResult.belowAreas.length} ${evalResult.belowAreas.length === 1 ? 'sección' : 'secciones'} del material oficial, sin asignar contenido nuevo.</p>
          <ul class="concept-breakdown__list">
            ${evalResult.belowAreas.map((a) => `<li><strong>${a.label} (${a.score}%):</strong> ${a.readingSection}</li>`).join('')}
          </ul>
        </div>
      `
      : `
        <div class="modal-priority-box modal-priority-box--ok">
          <p><strong>Sobre el puntaje de corte:</strong> alcanza o supera todos los mínimos configurados. No se asigna material adicional.</p>
        </div>
      `;

    cognitiveHtml = `
      <h3 class="concept-breakdown__title">Áreas cognitivas vs. mínimo</h3>
      <div class="modal-cognitive-grid">${chips}</div>
      ${priorityBox}
    `;
  }

  body.innerHTML = `
    <div class="modal-stats">
      <div><p class="modal-stats__label">Correctas</p><p class="modal-stats__value">${student.correct}</p></div>
      <div><p class="modal-stats__label">Incorrectas</p><p class="modal-stats__value">${student.incorrect}</p></div>
      <div><p class="modal-stats__label">Pistas usadas</p><p class="modal-stats__value">${student.hints}</p></div>
      <div><p class="modal-stats__label">Tiempo total</p><p class="modal-stats__value">${student.time}</p></div>
    </div>
    ${cognitiveHtml}
    <h3 class="concept-breakdown__title">Temas / preguntas falladas</h3>
    <ul class="concept-breakdown__list">
      ${(student.fails.length ? student.fails : ['Sin intentos registrados aún']).map((f) => `<li>${f}</li>`).join('')}
    </ul>
    <p class="inline-hint">Tiempo invertido en lectura + evaluación: <strong>${student.time}</strong></p>
  `;
  openModal('studentModal');
});

const PRECLASE_UI_STORAGE_KEYS = {
  tab: 'nexia_preclase_active_tab',
  module: 'nexia_preclase_module_filter',
  reminders: 'nexia_preclase_reminders',
  lastExport: 'nexia_last_report_export'
};

if (sendReminderBtn) {
  sendReminderBtn.addEventListener('click', () => {
    const selected = [...document.querySelectorAll('.lagging-check:checked')];
    const ids = selected.length
      ? selected.map((c) => Number(c.value))
      : students.filter((s) => s.status === 'sin-iniciar').map((s) => s.id);
    const names = students.filter((s) => ids.includes(s.id)).map((s) => s.name);
    const savedReminder = readStoredJson(PRECLASE_UI_STORAGE_KEYS.reminders);
    const templateEl = document.getElementById('reminderTemplate');
    if (templateEl && savedReminder?.template) {
      templateEl.value = savedReminder.template;
    }
    document.getElementById('reminderRecipients').textContent =
      `Destinatarios en CCO (${names.length}): ${names.join(', ')}`;
    openModal('reminderModal');
  });
}

document.getElementById('confirmReminderBtn')?.addEventListener('click', () => {
  const template = document.getElementById('reminderTemplate')?.value.trim() || '';
  const recipientsText = document.getElementById('reminderRecipients')?.textContent || '';
  try {
    localStorage.setItem(PRECLASE_UI_STORAGE_KEYS.reminders, JSON.stringify({
      template,
      recipientsText,
      bcc: true,
      sentAt: new Date().toISOString()
    }));
  } catch {
    // Ignorar errores de almacenamiento en entornos restringidos
  }
  closeModals();
  showToast('Recordatorio enviado en copia oculta (CCO).');
});

/* ——— Filtro por módulo, errores frecuentes y modal de concepto crítico ——— */
function renderModule(key) {
  currentModuleKey = moduleData[key] ? key : 'todos';
  const modSelect = document.getElementById('moduleFilter');
  if (modSelect && modSelect.value !== currentModuleKey) {
    modSelect.value = currentModuleKey;
  }

  const data = moduleData[currentModuleKey];
  document.getElementById('kpiParticipacion').textContent = data.participacion;
  document.getElementById('kpiParticipacionFoot').textContent = data.participacionFoot;
  const lowAlert = document.getElementById('lowParticipationAlert');
  if (lowAlert) {
    const pct = parseFloat(String(data.participacion || '0'));
    lowAlert.hidden = !(Number.isFinite(pct) && pct < 10);
    if (!lowAlert.hidden) {
      lowAlert.textContent = 'Muestra aún insuficiente: menos del 10 % del grupo ha completado el módulo.';
    }
  }
  document.getElementById('kpiComprension').textContent = data.comprension;
  document.getElementById('kpiCriticos').textContent = data.criticos;
  document.getElementById('chartModuleLabel').textContent = data.label;

  const sortedBars = [...data.bars].sort((a, b) => b.error - a.error);
  const bars = document.getElementById('errorBars');
  bars.innerHTML = sortedBars.map((b) => {
    const cls = b.error >= 60 ? 'progress-fill--danger' : b.error >= 40 ? 'progress-fill--warn' : '';
    return `
      <button type="button" class="topic-bar-item topic-bar-item--clickable" data-concept="${b.key}" data-concept-label="${escapeHtml(b.name)}" data-concept-error="${b.error}">
        <div class="topic-bar-item__head"><span>${escapeHtml(b.name)}</span><span class="space-code-text">${b.error}% error</span></div>
        <div class="progress-track"><span class="progress-fill ${cls}" style="width:${b.error}%"></span></div>
      </button>`;
  }).join('');

  document.getElementById('executivePoints').innerHTML =
    data.executive.map((item) => `<li>${item}</li>`).join('');

  renderCognitiveHeat(currentModuleKey);
  if (typeof renderActivities === 'function') {
    renderActivities();
  }
}

let activeBreakdownConcept = '';

function openConceptDetailModal(conceptKey, displayLabel, errorPct) {
  activeBreakdownConcept = conceptKey;
  const details = conceptDetails[conceptKey] || ['Errores conceptuales detectados en el cuestionario preclase.'];
  const titleText = displayLabel || CONCEPT_LABELS[conceptKey] || conceptKey;
  const metaEl = document.getElementById('conceptModalMeta');
  const titleEl = document.getElementById('conceptModalTitle');
  const listEl = document.getElementById('conceptModalList');
  const jumpBtn = document.getElementById('modalConceptActivitiesBtn');

  if (metaEl) {
    metaEl.textContent = errorPct ? `CONCEPTO CRÍTICO · ${errorPct}% ERROR` : 'CONCEPTO CRÍTICO';
  }
  if (titleEl) titleEl.textContent = `Desglose: ${titleText}`;
  if (listEl) listEl.innerHTML = details.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
  if (jumpBtn) {
    jumpBtn.textContent = `Ver actividades para ${CONCEPT_LABELS[conceptKey] || titleText} →`;
  }
  openModal('conceptDetailModal');
}

document.getElementById('moduleFilter')?.addEventListener('change', (e) => {
  const nextModule = e.target.value;
  try {
    localStorage.setItem(PRECLASE_UI_STORAGE_KEYS.module, nextModule);
  } catch {
    // Ignorar errores de almacenamiento
  }
  renderModule(nextModule);
});

[document.getElementById('errorBars'), document.getElementById('subtopicHeatList')].forEach((container) => {
  container?.addEventListener('click', (event) => {
    const item = event.target.closest('[data-concept]');
    if (!item) return;
    openConceptDetailModal(
      item.dataset.concept,
      item.dataset.conceptLabel || item.querySelector('span')?.textContent,
      item.dataset.conceptError
    );
  });
});

document.getElementById('modalConceptActivitiesBtn')?.addEventListener('click', () => {
  if (!activeBreakdownConcept) return;
  const conceptSelect = document.getElementById('activityConcept');
  const durationSelect = document.getElementById('activityDuration');
  if (conceptSelect) conceptSelect.value = activeBreakdownConcept;
  if (durationSelect) durationSelect.value = '20-30';
  onlyRecommendedActivities = false;
  closeModals();
  renderActivities();
  navigateToView('actividades');
});

/* ——— Exportar Reporte (PDF o Excel/CSV con detalle por alumno) ——— */
document.getElementById('exportReportBtn')?.addEventListener('click', () => {
  document.getElementById('exportFeedback').hidden = true;
  openModal('exportModal');
});

function triggerReportDownload(filename, content, mimeType) {
  try {
    if (typeof Blob === 'undefined' || typeof URL === 'undefined' || typeof document.createElement !== 'function') {
      return false;
    }
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}

function formatSpanishToday(date = new Date()) {
  const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${date.getDate()} de ${months[date.getMonth()]} de ${date.getFullYear()}`;
}

function formatShortSlashDate(date = new Date()) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${date.getFullYear()}`;
}

function buildPrintablePdfHtml({ course, date, moduleLabel, assimilation, participation, bars }) {
  const sortedBars = [...(bars || [])].sort((a, b) => b.error - a.error);
  const barsHtml = sortedBars.map((b) => `
    <div style="margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:4px;">
        <span>${escapeHtml(b.name)}</span>
        <span>${b.error}% error</span>
      </div>
      <div style="height:10px;background:#E5E7EB;border-radius:999px;overflow:hidden;">
        <div style="width:${b.error}%;height:100%;background:${b.error >= 60 ? '#DC2626' : b.error >= 40 ? '#F59E0B' : '#5B5FEF'};"></div>
      </div>
    </div>
  `).join('');

  return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Reporte Preclase — ${escapeHtml(course)}</title><style>body{font-family:Inter,Arial,sans-serif;padding:28px;color:#1E1E2E;-webkit-print-color-adjust:exact;print-color-adjust:exact;}h1{margin:0 0 6px;font-size:22px;}h2{margin:22px 0 10px;font-size:15px;}table{border-collapse:collapse;width:100%;margin-top:8px;font-size:13px;}th,td{border:1px solid #D1D5DB;padding:8px 10px;text-align:left;}th{background:#F3F4F6;}</style></head><body><h1>${escapeHtml(course)}</h1><p>Fecha: ${escapeHtml(date)} · Módulo: ${escapeHtml(moduleLabel)} · Asimilación general: <strong>${escapeHtml(assimilation)}</strong> · Participación: <strong>${escapeHtml(participation)}</strong></p><h2>Errores frecuentes por concepto (gráfico)</h2>${barsHtml}<h2>Detalle por estudiante</h2><table><thead><tr><th>Estudiante</th><th>Estado</th><th>Acierto</th><th>Tiempo</th><th>Pistas</th></tr></thead><tbody>${students.map((s) => `<tr><td>${escapeHtml(s.name)}</td><td>${statusLabel(s.status)}</td><td>${s.score == null ? '—' : `${s.score}%`}</td><td>${s.time}</td><td>${s.hints}</td></tr>`).join('')}</tbody></table></body></html>`;
}

function buildBinaryPdf(title, lines) {
  const safe = (txt) => String(txt || '').replace(/[()\\]/g, '\\$&').replace(/[^\x20-\x7E]/g, ' ');
  const textOps = [
    'BT',
    '/F1 14 Tf',
    '50 760 Td',
    `(${safe(title)}) Tj`,
    '/F1 10 Tf',
    ...lines.map((line, i) => `0 ${i === 0 ? -24 : -16} Td (${safe(line)}) Tj`),
    'ET'
  ].join('\n');
  const objs = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    `5 0 obj << /Length ${textOps.length} >> stream\n${textOps}\nendstream endobj`
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objs.forEach((o) => {
    offsets.push(pdf.length);
    pdf += `${o}\n`;
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((off) => {
    pdf += `${String(off).padStart(10, '0')} 00000 n \n`;
  });
  pdf += `trailer << /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return pdf;
}

document.querySelectorAll('[data-export]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const format = btn.dataset.export;
    const feedback = document.getElementById('exportFeedback');
    const course = 'Programación Orientada a Objetos';
    const date = formatShortSlashDate();
    const moduleLabel = moduleData[currentModuleKey]?.label || 'Todos los módulos';
    const assimilation = document.getElementById('kpiComprension')?.textContent || '64%';
    const participation = document.getElementById('kpiParticipacion')?.textContent || '78%';

    if (format === 'excel') {
      const tableRows = students.map((s) => `
        <tr>
          <td>${escapeHtml(s.name)}</td>
          <td>${escapeHtml(statusLabel(s.status))}</td>
          <td>${s.score == null ? '—' : `${s.score}%`}</td>
          <td>${s.correct}</td>
          <td>${s.incorrect}</td>
          <td>${s.hints}</td>
          <td>${escapeHtml(s.time)}</td>
          <td>${escapeHtml(s.fails.join(' | ') || 'Ninguna')}</td>
        </tr>`).join('');
      const excelHtml = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
        <head><meta charset="UTF-8"></head>
        <body>
          <table>
            <tr><th>Curso</th><td>${escapeHtml(course)}</td></tr>
            <tr><th>Fecha</th><td>${escapeHtml(date)}</td></tr>
            <tr><th>Módulo</th><td>${escapeHtml(moduleLabel)}</td></tr>
            <tr><th>Participación</th><td>${escapeHtml(participation)}</td></tr>
            <tr><th>Asimilación</th><td>${escapeHtml(assimilation)}</td></tr>
            <tr><th>Estudiante</th><th>Estado</th><th>Acierto (%)</th><th>Correctas</th><th>Incorrectas</th><th>Pistas</th><th>Tiempo</th><th>Dificultades</th></tr>
            ${tableRows}
          </table>
        </body></html>`;
      triggerReportDownload('Reporte_Preclase_POO.xls', excelHtml, 'application/vnd.ms-excel;charset=utf-8;');
    } else {
      const pdfLines = [
        `Curso: ${course} | Fecha: ${date}`,
        `Modulo: ${moduleLabel} | Participacion: ${participation} | Asimilacion: ${assimilation}`,
        ...students.slice(0, 12).map((s) => `${s.name} - ${statusLabel(s.status)} - ${s.score == null ? '-' : `${s.score}%`}`)
      ];
      const pdfBinary = buildBinaryPdf('NexIA - Reporte de Analitica Preclase', pdfLines);
      triggerReportDownload('Reporte_Preclase_POO.pdf', pdfBinary, 'application/pdf');
    }

    try {
      localStorage.setItem(PRECLASE_UI_STORAGE_KEYS.lastExport, JSON.stringify({
        format,
        course,
        date,
        moduleLabel,
        assimilation,
        studentsCount: students.length,
        exportedAt: new Date().toISOString()
      }));
    } catch {
      // Ignorar errores de almacenamiento
    }

    feedback.hidden = false;
    feedback.textContent = format === 'pdf'
      ? `PDF (con gráfico y detalle de ${students.length} alumnos) generado: ${course} · ${date} · Asimilación ${assimilation}.`
      : `Excel (CSV) descargado: ${course} · ${date} · Asimilación ${assimilation} · ${students.length} alumnos.`;
    showToast(`Reporte ${format === 'excel' ? 'Excel' : 'PDF'} listo.`);
  });
});

/* ——— Tiempo real HU01 CA03 ——— */
let liveExtra = 2;
setInterval(() => {
  if (currentLockSnapshot && currentLockSnapshot.isLocked) return;
  liveExtra += 1;
  const kpi = document.getElementById('kpiLive');
  const pill = document.getElementById('liveUpdatePill');
  if (kpi) kpi.textContent = `+${liveExtra}`;
  if (pill) {
    pill.classList.add('is-pulse');
    setTimeout(() => pill.classList.remove('is-pulse'), 600);
  }
  const foot = document.getElementById('kpiParticipacionFoot');
  if (foot && liveExtra % 3 === 0 && currentModuleKey === 'todos') {
    const done = Math.min(24, 19 + Math.floor(liveExtra / 3));
    foot.textContent = `${done} de 24 completaron`;
    document.getElementById('kpiParticipacion').textContent = `${Math.round((done / 24) * 100)}%`;
  }
}, 8000);

/* ——— Actividades HU-004 ——— */
let onlyRecommendedActivities = false;

function loadPlannedActivityIds() {
  const stored = readStoredJson(ACTIVITY_PLAN_STORAGE_KEY);
  if (!Array.isArray(stored)) return new Set();
  return new Set(stored.map((item) => (typeof item === 'string' ? item : item?.id)).filter(Boolean));
}

let plannedActivityIds = loadPlannedActivityIds();

function savePlannedActivities() {
  const payload = activities
    .filter((a) => plannedActivityIds.has(a.id))
    .map((a) => ({
      id: a.id,
      title: a.title,
      duration: a.duration,
      concept: a.concept,
      conceptLabel: CONCEPT_LABELS[a.concept] || a.concept,
      objective: a.objective
    }));
  try {
    localStorage.setItem(ACTIVITY_PLAN_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignorar errores de almacenamiento en entornos restringidos
  }
}

function getReportWeakConcepts(moduleKey = currentModuleKey) {
  const mod = moduleData[moduleKey] || moduleData.todos;
  const maxByConcept = {};
  (mod.bars || []).forEach((bar) => {
    const prev = maxByConcept[bar.key] ?? 0;
    if (bar.error > prev) maxByConcept[bar.key] = bar.error;
  });

  const ranked = Object.entries(maxByConcept)
    .map(([key, error]) => ({
      key,
      label: CONCEPT_LABELS[key] || key,
      error
    }))
    .sort((a, b) => b.error - a.error);

  const critical = ranked.filter((c) => c.error >= 40);
  const prioritized = critical.length > 0 ? critical : ranked.slice(0, 2);
  const recommendedKeys = new Set(prioritized.map((c) => c.key));

  return {
    moduleLabel: mod.label || 'Todos los módulos',
    ranked,
    prioritized,
    recommendedKeys,
    errorByConcept: maxByConcept
  };
}

function renderActivityPlanSummary() {
  const countEl = document.getElementById('activityPlanCount');
  const clearBtn = document.getElementById('clearActivityPlanBtn');
  const count = plannedActivityIds.size;
  if (countEl) {
    countEl.textContent = count === 1
      ? '1 dinámica en plan de hoy'
      : `${count} dinámicas en plan de hoy`;
  }
  if (clearBtn) {
    clearBtn.hidden = count === 0;
  }
}

function updateRecommendBanner(reportInfo, recommendedCount, durationLabel) {
  const eyebrow = document.getElementById('activityRecommendEyebrow');
  const title = document.getElementById('activityRecommendTitle');
  const text = document.getElementById('activityRecommendText');
  const toggleBtn = document.getElementById('filterRecommendedBtn');

  const topList = reportInfo.prioritized.slice(0, 2);
  if (eyebrow) {
    eyebrow.textContent = `RECOMENDADO PARA TU GRUPO · ${reportInfo.moduleLabel.toUpperCase()}`;
  }
  if (title && topList.length > 0) {
    const summary = topList.map((c) => `${c.label} (${c.error}% error)`).join(' y ');
    title.textContent = `Prioriza ${summary}`;
  }
  if (text) {
    text.textContent = `${recommendedCount} ${recommendedCount === 1 ? 'dinámica recomendada' : 'dinámicas recomendadas'} (${durationLabel}) alineadas a los puntos débiles detectados en el reporte preclase.`;
  }
  if (toggleBtn) {
    toggleBtn.textContent = onlyRecommendedActivities ? 'Ver todas' : 'Ver recomendadas';
  }
}

function formatDurationLabel(durationVal) {
  if (durationVal === 'todos') return 'todas las duraciones';
  return `${durationVal.replace('-', '–')} min`;
}

function renderActivities() {
  const duration = document.getElementById('activityDuration')?.value || '20-30';
  const concept = document.getElementById('activityConcept')?.value || 'todos';
  const grid = document.getElementById('activityGrid');
  const metaEl = document.getElementById('activityResultsMeta');
  if (!grid) return;

  const reportInfo = getReportWeakConcepts(currentModuleKey);

  const enriched = activities.map((a) => {
    const isRecommended = reportInfo.recommendedKeys.has(a.concept);
    const errorPct = reportInfo.errorByConcept[a.concept] ?? 0;
    return {
      ...a,
      isRecommended,
      errorPct,
      conceptLabel: CONCEPT_LABELS[a.concept] || a.concept,
      isPlanned: plannedActivityIds.has(a.id)
    };
  });

  const matchingDurationConcept = enriched.filter((a) => {
    const okDuration = duration === 'todos' || a.duration === duration;
    const okConcept = concept === 'todos' || a.concept === concept;
    return okDuration && okConcept;
  });

  const recommendedInScope = matchingDurationConcept.filter((a) => a.isRecommended).length;
  updateRecommendBanner(reportInfo, recommendedInScope, formatDurationLabel(duration));

  const list = matchingDurationConcept
    .filter((a) => !onlyRecommendedActivities || a.isRecommended)
    .sort((a, b) => {
      if (a.isRecommended !== b.isRecommended) return a.isRecommended ? -1 : 1;
      if (b.errorPct !== a.errorPct) return b.errorPct - a.errorPct;
      return 0;
    });

  if (metaEl) {
    const recCount = list.filter((a) => a.isRecommended).length;
    metaEl.textContent = `Mostrando ${list.length} ${list.length === 1 ? 'dinámica' : 'dinámicas'} (${recCount} ${recCount === 1 ? 'recomendada' : 'recomendadas'} según el reporte preclase).`;
  }

  grid.innerHTML = list.map((a) => `
    <article class="activity-card ${a.isRecommended ? 'activity-card--recommended' : ''} ${a.isPlanned ? 'activity-card--planned' : ''}">
      <div class="activity-card__badges">
        ${a.isRecommended ? `<span class="pill-badge pill-badge--purple">Recomendada${a.errorPct ? ` · ${a.errorPct}% error` : ''}</span>` : ''}
        ${a.isPlanned ? '<span class="pill-badge pill-badge--mint">En plan de hoy</span>' : ''}
      </div>
      <h3 class="activity-card__title">${a.title}</h3>
      <p class="activity-card__meta">${a.duration.replace('-', '–')} min · ${a.conceptLabel}</p>
      <p class="activity-card__obj"><strong>Objetivo:</strong> ${a.objective}</p>
      <ol class="activity-card__steps">
        ${a.steps.map((s) => `<li>${s}</li>`).join('')}
      </ol>
      <p class="activity-card__res"><strong>Recursos:</strong> ${a.resources.join(' · ')}</p>
      <div class="activity-card__actions">
        <button type="button" class="app-btn app-btn--sm ${a.isPlanned ? 'app-btn--primary' : 'app-btn--outline'}" data-plan-activity="${a.id}">
          ${a.isPlanned ? 'En plan de hoy ✓' : 'Planificar en sesión'}
        </button>
        <button type="button" class="app-btn app-btn--sm app-btn--muted" data-open-activity="${a.id}">Ver ficha</button>
      </div>
    </article>
  `).join('') || '<p class="inline-hint">No hay dinámicas para ese filtro. Cambia a «Todas las duraciones» o desactiva «Ver recomendadas».</p>';

  renderActivityPlanSummary();
}

function togglePlannedActivity(activityId) {
  const item = activities.find((a) => a.id === activityId);
  if (!item) return;
  if (plannedActivityIds.has(activityId)) {
    plannedActivityIds.delete(activityId);
    showToast(`«${item.title}» retirada del plan de sesión.`);
  } else {
    plannedActivityIds.add(activityId);
    showToast(`«${item.title}» añadida al plan de sesión.`);
  }
  savePlannedActivities();
  renderActivities();
}

function openActivityDetailModal(activityId) {
  const item = activities.find((a) => a.id === activityId);
  if (!item) return;

  const reportInfo = getReportWeakConcepts(currentModuleKey);
  const isRecommended = reportInfo.recommendedKeys.has(item.concept);
  const errorPct = reportInfo.errorByConcept[item.concept] ?? 0;
  const isPlanned = plannedActivityIds.has(item.id);
  const conceptLabel = CONCEPT_LABELS[item.concept] || item.concept;

  const titleEl = document.getElementById('activityModalTitle');
  const metaEl = document.getElementById('activityModalMeta');
  const bodyEl = document.getElementById('activityModalBody');

  if (titleEl) titleEl.textContent = item.title;
  if (metaEl) metaEl.textContent = `${item.duration.replace('-', '–')} MINUTOS · ${conceptLabel.toUpperCase()}`;
  if (bodyEl) {
    bodyEl.innerHTML = `
      <div class="activity-card__badges">
        ${isRecommended ? `<span class="pill-badge pill-badge--purple">Recomendada${errorPct ? ` · ${errorPct}% error en reporte` : ''}</span>` : ''}
        <span class="status-chip status-chip--mint">${item.duration.replace('-', '–')} min</span>
      </div>
      <div class="activity-modal-block">
        <h3 class="concept-breakdown__title">Objetivo de la dinámica</h3>
        <p>${item.objective}</p>
      </div>
      <div class="activity-modal-block">
        <h3 class="concept-breakdown__title">Instrucciones paso a paso</h3>
        <ol class="activity-card__steps">
          ${item.steps.map((s) => `<li>${s}</li>`).join('')}
        </ol>
      </div>
      <div class="activity-modal-block">
        <h3 class="concept-breakdown__title">Recursos necesarios</h3>
        <div class="activity-modal-resources">
          ${item.resources.map((r) => `<span class="status-chip status-chip--purple">${r}</span>`).join('')}
        </div>
      </div>
      <div class="create-actions">
        <button type="button" class="app-btn app-btn--primary" id="modalPlanActivityBtn" data-modal-plan-id="${item.id}">
          ${isPlanned ? 'Quitar del plan de hoy' : 'Añadir al plan de hoy'}
        </button>
        <button type="button" class="app-btn app-btn--outline" data-close-modal>Cerrar</button>
      </div>
    `;
  }
  openModal('activityDetailModal');
}

document.getElementById('activityDuration')?.addEventListener('change', renderActivities);
document.getElementById('activityConcept')?.addEventListener('change', renderActivities);

document.getElementById('filterRecommendedBtn')?.addEventListener('click', () => {
  onlyRecommendedActivities = !onlyRecommendedActivities;
  renderActivities();
});

document.getElementById('clearActivityPlanBtn')?.addEventListener('click', () => {
  plannedActivityIds.clear();
  savePlannedActivities();
  renderActivities();
  showToast('Plan de actividades limpiado.');
});

document.getElementById('activityGrid')?.addEventListener('click', (event) => {
  const planBtn = event.target.closest('[data-plan-activity]');
  if (planBtn) {
    togglePlannedActivity(planBtn.dataset.planActivity);
    return;
  }
  const detailBtn = event.target.closest('[data-open-activity]');
  if (detailBtn) {
    openActivityDetailModal(detailBtn.dataset.openActivity);
  }
});

document.getElementById('activityDetailModal')?.addEventListener('click', (event) => {
  const modalPlanBtn = event.target.closest('[data-modal-plan-id]');
  if (!modalPlanBtn) return;
  const id = modalPlanBtn.dataset.modalPlanId;
  togglePlannedActivity(id);
  openActivityDetailModal(id);
});

/* ——— Tendencia Histórica (HU-021) ——— */
let trendPeriod = 'all';
let showParticipationSeries = true;
let showComprehensionSeries = true;
let lastTrendRenderWidth = 0;

function buildSmoothSvgPath(points, minY, maxY) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
  let d = `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = Math.min(maxY, Math.max(minY, p1.y + (p2.y - p0.y) / 6));
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = Math.min(maxY, Math.max(minY, p2.y - (p3.y - p1.y) / 6));
    d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}

function renderTrendKpis() {
  const last = trendWeeks[trendWeeks.length - 1];
  const prev = trendWeeks[trendWeeks.length - 2] || last;
  const partDelta = last.value - prev.value;
  const compDelta = last.comprehension - prev.comprehension;
  const avgPart = Math.round(trendWeeks.reduce((acc, d) => acc + d.value, 0) / trendWeeks.length);
  const bestWeek = trendWeeks.reduce((best, d) => (d.value > best.value ? d : best), trendWeeks[0]);

  const setKpiText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  const setDeltaBadge = (id, delta, prevLabel) => {
    const el = document.getElementById(id);
    if (!el) return;
    const sign = delta >= 0 ? `+${delta}` : `${delta}`;
    el.textContent = `${sign} pts vs ${prevLabel}`;
    el.className = `trend-kpi-badge ${delta >= 0 ? 'trend-kpi-badge--mint' : 'trend-kpi-badge--danger'}`;
  };

  setKpiText('trendKpiPartValue', `${last.value}%`);
  setDeltaBadge('trendKpiPartDelta', partDelta, prev.week);
  setKpiText('trendKpiCompValue', `${last.comprehension}%`);
  setDeltaBadge('trendKpiCompDelta', compDelta, prev.week);
  setKpiText('trendKpiAvgValue', `${avgPart}%`);
  setKpiText('trendKpiBestWeek', bestWeek.week);
  setKpiText('trendKpiBestTopic', bestWeek.topic);
}

function renderTrendChart() {
  const svg = document.getElementById('trendChart');
  const wrap = document.getElementById('trendChartWrap');
  const tooltip = document.getElementById('trendTooltip');
  renderTrendKpis();
  if (tooltip) tooltip.hidden = true;
  if (!svg) return;

  const visibleWeeks = trendPeriod === 'last4' ? trendWeeks.slice(-4) : trendWeeks;
  const measuredWidth = Math.round(Math.max(wrap?.clientWidth || 0, svg?.clientWidth || 0));
  if (measuredWidth > 0) lastTrendRenderWidth = measuredWidth;
  const w = measuredWidth > 0 ? measuredWidth : 700;
  const h = 286;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const pad = { t: 18, r: 22, b: 44, l: 52 };
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const baseY = pad.t + innerH;
  const maxY = 100;

  const points = visibleWeeks.map((d, i) => {
    const stepRatio = visibleWeeks.length > 1 ? i / (visibleWeeks.length - 1) : 0.5;
    const x = pad.l + stepRatio * innerW;
    const yPart = pad.t + innerH - (d.value / maxY) * innerH;
    const yComp = pad.t + innerH - (d.comprehension / maxY) * innerH;
    return { ...d, x, yPart, yComp };
  });

  const grid = [0, 25, 50, 75, 100].map((v) => {
    const y = pad.t + innerH - (v / maxY) * innerH;
    return `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="#E4E7EF" stroke-dasharray="${v === 0 ? '' : '3 3'}" /><text x="${pad.l - 10}" y="${y + 4}" text-anchor="end" class="trend-axis">${v}%</text>`;
  }).join('');

  const labels = points.map((p) => `<text x="${p.x}" y="${h - 22}" text-anchor="middle" class="trend-axis">${p.week}</text>`).join('');
  const axisTitles = `
    <text x="${pad.l + innerW / 2}" y="${h - 6}" text-anchor="middle" class="trend-axis">Semanas del ciclo</text>
    <text x="15" y="${pad.t + innerH / 2}" text-anchor="middle" transform="rotate(-90 15 ${pad.t + innerH / 2})" class="trend-axis">% Participación</text>
  `;

  if (!showParticipationSeries && !showComprehensionSeries) {
    svg.innerHTML = `
      ${grid}
      ${labels}
      ${axisTitles}
      <text x="${pad.l + innerW / 2}" y="${pad.t + innerH / 2}" text-anchor="middle" class="trend-axis">Activa al menos una serie para visualizar la tendencia.</text>
    `;
    return;
  }

  const partPts = points.map((p) => ({ x: p.x, y: p.yPart }));
  const compPts = points.map((p) => ({ x: p.x, y: p.yComp }));
  const partLine = showParticipationSeries ? buildSmoothSvgPath(partPts, pad.t, baseY) : '';
  const compLine = showComprehensionSeries ? buildSmoothSvgPath(compPts, pad.t, baseY) : '';
  const partArea = showParticipationSeries && partPts.length > 0
    ? `${partLine} L${partPts[partPts.length - 1].x.toFixed(1)},${baseY.toFixed(1)} L${partPts[0].x.toFixed(1)},${baseY.toFixed(1)} Z`
    : '';

  const hitHalfW = Math.max(18, innerW / (Math.max(visibleWeeks.length - 1, 1) * 2.4));
  const dots = points.map((p, i) => `
    <g class="trend-dot" data-week-index="${i}" tabindex="0" role="button" aria-label="${p.week}: ${p.value}% participación, ${p.comprehension}% comprensión · Tema: ${escapeHtml(p.topic)}">
      <rect x="${(p.x - hitHalfW).toFixed(1)}" y="${pad.t}" width="${(hitHalfW * 2).toFixed(1)}" height="${innerH}" fill="transparent" />
      ${showParticipationSeries ? `<circle cx="${p.x.toFixed(1)}" cy="${p.yPart.toFixed(1)}" r="5" fill="#5B5FEF" stroke="#fff" stroke-width="2" />` : ''}
      ${showComprehensionSeries ? `<circle cx="${p.x.toFixed(1)}" cy="${p.yComp.toFixed(1)}" r="5" fill="#14B8A6" stroke="#fff" stroke-width="2" />` : ''}
    </g>
  `).join('');

  svg.innerHTML = `
    <defs>
      <linearGradient id="trendParticipationGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5B5FEF" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#5B5FEF" stop-opacity="0.01" />
      </linearGradient>
    </defs>
    ${grid}
    ${showParticipationSeries ? `<path d="${partArea}" fill="url(#trendParticipationGrad)" />` : ''}
    ${showParticipationSeries ? `<path d="${partLine}" fill="none" stroke="#5B5FEF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />` : ''}
    ${showComprehensionSeries ? `<path d="${compLine}" fill="none" stroke="#14B8A6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />` : ''}
    ${dots}
    ${labels}
    ${axisTitles}
  `;

  const showPointTooltip = (pointIndex) => {
    if (!tooltip) return;
    const d = points[pointIndex];
    if (!d) return;
    const anchorY = showParticipationSeries && showComprehensionSeries
      ? Math.min(d.yPart, d.yComp)
      : (showParticipationSeries ? d.yPart : d.yComp);
    const xPct = (d.x / w) * 100;
    const yPct = (anchorY / h) * 100;
    const translateX = xPct > 76 ? '-92%' : xPct < 24 ? '-8%' : '-50%';
    const showBelow = yPct < 42;
    tooltip.hidden = false;
    tooltip.innerHTML = `
      <strong>${d.week} · ${escapeHtml(d.topic)}</strong>
      <div class="trend-tooltip__row"><span class="trend-tooltip__dot trend-tooltip__dot--part"></span>Participación: <strong>${d.value}%</strong></div>
      <div class="trend-tooltip__row"><span class="trend-tooltip__dot trend-tooltip__dot--comp"></span>Comprensión: <strong>${d.comprehension}%</strong></div>
    `;
    tooltip.style.left = `${xPct.toFixed(1)}%`;
    tooltip.style.top = showBelow ? `${(yPct + 8).toFixed(1)}%` : `${Math.max(4, yPct - 6).toFixed(1)}%`;
    tooltip.style.transform = `translate(${translateX}, ${showBelow ? '0' : '-100%'})`;
  };
  const hidePointTooltip = () => {
    if (tooltip) tooltip.hidden = true;
  };

  svg.querySelectorAll('.trend-dot').forEach((dot) => {
    const idx = Number(dot.dataset.weekIndex);
    dot.addEventListener('mouseenter', () => showPointTooltip(idx));
    dot.addEventListener('focus', () => showPointTooltip(idx));
    dot.addEventListener('mouseleave', hidePointTooltip);
    dot.addEventListener('blur', hidePointTooltip);
  });
}

document.getElementById('trendPeriodToggle')?.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-trend-period]');
  if (!btn) return;
  const nextPeriod = btn.dataset.trendPeriod === 'last4' ? 'last4' : 'all';
  if (nextPeriod === trendPeriod) return;
  trendPeriod = nextPeriod;
  document.querySelectorAll('#trendPeriodToggle [data-trend-period]').forEach((item) => {
    const active = item.dataset.trendPeriod === trendPeriod;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  renderTrendChart();
});

document.getElementById('trendShowParticipation')?.addEventListener('change', (event) => {
  showParticipationSeries = Boolean(event.target.checked);
  renderTrendChart();
});

document.getElementById('trendShowComprehension')?.addEventListener('change', (event) => {
  showComprehensionSeries = Boolean(event.target.checked);
  renderTrendChart();
});

const trendChartWrapEl = document.getElementById('trendChartWrap');
function syncTrendChartWidth() {
  if (!trendChartWrapEl) return;
  const width = Math.round(trendChartWrapEl.clientWidth || 0);
  if (width > 0 && Math.abs(width - lastTrendRenderWidth) >= 2) {
    renderTrendChart();
  }
}

if (trendChartWrapEl && typeof ResizeObserver === 'function') {
  const trendResizeObserver = new ResizeObserver((entries) => {
    const width = Math.round(entries[0]?.contentRect?.width || 0);
    if (width > 0 && Math.abs(width - lastTrendRenderWidth) >= 2) {
      renderTrendChart();
    }
  });
  trendResizeObserver.observe(trendChartWrapEl);
}
window.addEventListener('resize', syncTrendChartWidth);

/* ——— Crear contenido: Paso 1 (Material base y nivel) + Paso 2 (Multimedia y Flashcards) ——— */
const MICROMODULES_STORAGE_KEYS = {
  draft: 'nexia_micromodules_draft',
  published: 'nexia_published_micromodules',
  flashcards: 'nexia_content_flashcards',
  media: 'nexia_media_resource',
  contentTab: 'nexia_content_active_tab'
};
const MAX_DOC_UPLOAD_BYTES = 20 * 1024 * 1024;
const ALLOWED_DOC_EXTENSIONS = new Set(['pdf', 'docx']);
const ALLOWED_DOC_MIMES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
]);
const AI_SUMMARY_DELAY_MS = 1000;
const LEVEL_LABELS = {
  basico: 'Básico',
  intermedio: 'Intermedio',
  tecnico: 'Técnico'
};

let micromoduleState = {
  file: null,
  topic: 'Herencia y polimorfismo',
  level: 'intermedio',
  cards: [],
  updatedAt: null
};
let previousMicromoduleSnapshot = null;
let editingMicromoduleId = null;
let micromoduleTimer = null;
let isSummarizingDoc = false;

let flashcardsState = [];
let mediaState = { url: '', platform: '', clicks: 0 };

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatFileSize(bytes) {
  const num = Number(bytes) || 0;
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${Math.max(1, Math.round(num / 1024))} KB`;
  return `${(num / (1024 * 1024)).toFixed(1)} MB`;
}

function validateUploadedDocument(file) {
  if (!file) return { valid: false, message: 'No se seleccionó ningún archivo.' };
  const name = String(file.name || '').trim();
  const extMatch = name.toLowerCase().match(/\.([a-z0-9]+)$/);
  const ext = extMatch ? extMatch[1] : '';
  const mime = String(file.type || '').toLowerCase();

  let resolvedExt = '';
  if (ALLOWED_DOC_EXTENSIONS.has(ext)) {
    resolvedExt = ext;
  } else if (!ext && ALLOWED_DOC_MIMES.has(mime)) {
    resolvedExt = mime === 'application/pdf' ? 'pdf' : 'docx';
  }

  if (!resolvedExt) {
    return {
      valid: false,
      message: 'Formato no compatible. Sube únicamente documentos PDF (.pdf) o Word (.docx).'
    };
  }
  if (Number(file.size) <= 0 && !file.isSample) {
    return {
      valid: false,
      message: 'El archivo seleccionado está vacío. Verifica tu documento e inténtalo de nuevo.'
    };
  }
  if (Number(file.size) > MAX_DOC_UPLOAD_BYTES) {
    return {
      valid: false,
      message: 'El archivo supera el límite permitido de 20 MB'
    };
  }
  return { valid: true, ext: resolvedExt };
}

function loadMicromodulesState() {
  const storedDraft = readStoredJson(MICROMODULES_STORAGE_KEYS.draft);
  const base = {
    file: null,
    topic: document.getElementById('moduleTitleInput')?.value.trim() || 'Herencia y polimorfismo',
    level: document.getElementById('complexityLevel')?.value || 'intermedio',
    cards: [],
    updatedAt: null
  };
  if (!storedDraft || typeof storedDraft !== 'object') return base;

  const cards = Array.isArray(storedDraft.cards)
    ? storedDraft.cards.slice(0, 3).filter((c) => c && typeof c.title === 'string').map((c, idx) => ({
      id: String(c.id || `mm-${idx + 1}`),
      title: String(c.title).trim(),
      summary: String(c.summary || '').trim(),
      takeaway: String(c.takeaway || '').trim()
    }))
    : [];

  return {
    file: storedDraft.file && storedDraft.file.name ? storedDraft.file : null,
    topic: String(storedDraft.topic || base.topic).trim() || base.topic,
    level: LEVEL_LABELS[storedDraft.level] ? storedDraft.level : base.level,
    cards,
    updatedAt: storedDraft.updatedAt || null
  };
}

function saveMicromodulesState() {
  const payload = {
    file: micromoduleState.file,
    topic: micromoduleState.topic,
    level: micromoduleState.level,
    cards: micromoduleState.cards,
    updatedAt: micromoduleState.updatedAt || new Date().toISOString()
  };
  try {
    localStorage.setItem(MICROMODULES_STORAGE_KEYS.draft, JSON.stringify(payload));
    localStorage.setItem(MICROMODULES_STORAGE_KEYS.published, JSON.stringify({
      published: micromoduleState.cards.length > 0,
      topic: micromoduleState.topic,
      level: micromoduleState.level,
      cards: micromoduleState.cards
    }));
  } catch {
    // Ignorar errores de almacenamiento en entornos restringidos
  }
}

function buildMicromodulesFromMaterial({ topic, fileName, ext, level = 'intermedio' }) {
  const cleanTopic = topic.trim() || 'Herencia y polimorfismo';
  const sourceLabel = `${fileName} (${ext.toUpperCase()})`;
  const normalized = cleanTopic.toLowerCase();
  const isPoo =
    normalized.includes('polimorf') ||
    normalized.includes('herencia') ||
    normalized.includes('sobreescrit') ||
    normalized.includes('abstract');

  if (isPoo) {
    const pooByLevel = {
      basico: [
        {
          id: 'mm-1',
          title: '1. Herencia: parentesco entre clases',
          summary: `Según ${sourceLabel}, piensa en la herencia como una familia: la subclase hereda atributos y acciones básicas del padre sin copiar el código dos veces.`,
          takeaway: 'Analogía: Perro y Gato heredan de Animal y comparten lo común.'
        },
        {
          id: 'mm-2',
          title: '2. Polimorfismo: un botón, distintas acciones',
          summary: 'Funciona como un control remoto universal: al enviar el mensaje «hablar», cada objeto responde a su manera sin confundirse con tener varios botones distintos.',
          takeaway: 'Mismo mensaje, distinto resultado según el objeto real.'
        },
        {
          id: 'mm-3',
          title: '3. Sobreescritura y contratos abstractos',
          summary: 'Cuando una hija adapta un método del padre conserva exactamente el mismo nombre y datos de entrada. Una plantilla abstracta obliga a cada hija a completar su versión.',
          takeaway: 'Usa la etiqueta de verificación para no equivocarte de firma.'
        }
      ],
      intermedio: [
        {
          id: 'mm-1',
          title: '1. Herencia y reutilización',
          summary: `Extraído de ${sourceLabel}: una subclase hereda atributos y comportamiento de su clase base mediante una relación «es-un», reutilizando lógica con super().`,
          takeaway: 'Comprueba la relación «es-un» antes de extender una clase.'
        },
        {
          id: 'mm-2',
          title: '2. Polimorfismo vs. sobrecarga',
          summary: 'El polimorfismo permite que una misma referencia ejecute comportamientos distintos en tiempo de ejecución según la instancia concreta, a diferencia de la sobrecarga.',
          takeaway: 'Resolución en runtime (polimorfismo) vs. compilación (sobrecarga).'
        },
        {
          id: 'mm-3',
          title: '3. Sobreescritura y clases abstractas',
          summary: 'Sobreescribir exige mantener exactamente la firma heredada; las clases abstractas comparten estado parcial sin poderse instanciar directamente.',
          takeaway: '@Override detecta errores de firma antes de ejecutar.'
        }
      ],
      tecnico: [
        {
          id: 'mm-1',
          title: '1. Especialización y despacho de constructores',
          summary: `Condensado de ${sourceLabel}: la extensión de tipos establece subtipado nominal y delega la inicialización de estado protegido mediante invocación explícita a super().`,
          takeaway: 'Invariantes del supertipo se preservan antes del cuerpo derivado.'
        },
        {
          id: 'mm-2',
          title: '2. Subtyping y late binding sobre vtable',
          summary: 'El polimorfismo de inclusión se resuelve mediante dispatch dinámico sobre la tabla virtual (vtable) en runtime; el overloading ad-hoc se resuelve estáticamente en compile-time.',
          takeaway: 'Distinguir binding dinámico frente a resolución estática de sobrecarga.'
        },
        {
          id: 'mm-3',
          title: '3. Contratos invariantes con @Override y abstract',
          summary: 'El overriding exige identidad de firma y tipos covariantes permitidos; las clases abstractas definen miembros parcialmente diferidos no instanciables.',
          takeaway: 'La anotación @Override impone verificación estática del compilador.'
        }
      ]
    };
    return pooByLevel[level] || pooByLevel.intermedio;
  }

  const genericByLevel = {
    basico: [
      {
        id: 'mm-1',
        title: `1. ¿Qué es ${cleanTopic}?`,
        summary: `En palabras simples desde ${sourceLabel}: piensa en ${cleanTopic} como una guía práctica que ordena la idea principal con un ejemplo cotidiano.`,
        takeaway: `Comprende primero para qué sirve ${cleanTopic}.`
      },
      {
        id: 'mm-2',
        title: '2. Regla principal sin complicaciones',
        summary: `Describe mediante analogías cotidianas qué distingue a ${cleanTopic} de otros conceptos parecidos para evitar confusiones rápidas.`,
        takeaway: 'Compara dos ejemplos simples para fijar la diferencia.'
      },
      {
        id: 'mm-3',
        title: '3. Qué revisar antes de clase',
        summary: `Checklist breve con el fallo más común al comenzar con ${cleanTopic} y cómo comprobar tu respuesta paso a paso.`,
        takeaway: 'Verifica el ejemplo guía antes de responder el quiz.'
      }
    ],
    intermedio: [
      {
        id: 'mm-1',
        title: `1. Fundamento de ${cleanTopic}`,
        summary: `Resumen de ${sourceLabel}: sintetiza la definición operativa de ${cleanTopic} y sus componentes indispensables en la práctica.`,
        takeaway: `Domina los elementos núcleo de ${cleanTopic}.`
      },
      {
        id: 'mm-2',
        title: '2. Criterios y diferenciación',
        summary: `Precisa las condiciones bajo las cuales se aplica ${cleanTopic} y las diferencias claras frente a conceptos cercanos del módulo.`,
        takeaway: 'Contrasta cuándo aplicar cada regla según el escenario.'
      },
      {
        id: 'mm-3',
        title: '3. Aplicación y errores frecuentes',
        summary: `Caso práctico condensado de ${cleanTopic} destacando el error típico detectado en evaluaciones previas.`,
        takeaway: 'Revisa los pasos de validación antes de cerrar tu intento.'
      }
    ],
    tecnico: [
      {
        id: 'mm-1',
        title: `1. Especificación formal de ${cleanTopic}`,
        summary: `Extraído de ${sourceLabel}: formula ${cleanTopic} con precisión terminológica, invariantes estructurales y restricciones de dominio.`,
        takeaway: 'Aplica rigor formal en condiciones de entrada y salida.'
      },
      {
        id: 'mm-2',
        title: '2. Propiedades, límites y distinciones',
        summary: `Analiza formalmente las fronteras conceptuales de ${cleanTopic} frente a mecanismos alternativos y su impacto en el diseño.`,
        takeaway: 'Evalúa trade-offs técnicos y casos límite no triviales.'
      },
      {
        id: 'mm-3',
        title: '3. Verificación rigurosa y antipatrones',
        summary: `Identifica desviaciones técnicas recurrentes en ${cleanTopic} y criterios verificables para descartar implementaciones inválidas.`,
        takeaway: 'Valida cumplimiento estricto de las restricciones del modelo.'
      }
    ]
  };
  return genericByLevel[level] || genericByLevel.intermedio;
}

function setDocUploadError(message) {
  const errEl = document.getElementById('docUploadError');
  if (!errEl) return;
  errEl.textContent = message || '';
  errEl.hidden = !message;
}

function setAiProcessingUI(processing, detailMessage) {
  isSummarizingDoc = processing;
  const loaderEl = document.getElementById('docAiProcessing');
  const titleEl = document.getElementById('docAiProcessingTitle');
  const subEl = document.getElementById('docAiProcessingSub');
  const genBtn = document.getElementById('generateMicromodulesBtn');

  if (loaderEl) loaderEl.hidden = !processing;
  if (titleEl) titleEl.textContent = 'La IA está resumiendo tu material';
  if (subEl && detailMessage) subEl.textContent = detailMessage;
  if (genBtn) genBtn.disabled = processing;
  renderDocTopStatus();
}

function renderDocTopStatus() {
  const topStatus = document.getElementById('micromoduleTopStatus');
  if (!topStatus) return;
  topStatus.classList.remove('status-chip--purple', 'status-chip--mint', 'status-chip--amber');

  if (isSummarizingDoc) {
    topStatus.classList.add('status-chip--amber');
    topStatus.textContent = 'Procesando documento…';
  } else if (micromoduleState.cards.length > 0) {
    topStatus.classList.add('status-chip--mint');
    topStatus.textContent = `${micromoduleState.cards.length} tarjetas en borrador`;
  } else if (micromoduleState.file) {
    topStatus.classList.add('status-chip--mint');
    topStatus.textContent = `Archivo listo · ${micromoduleState.file.ext.toUpperCase()}`;
  } else {
    topStatus.classList.add('status-chip--purple');
    topStatus.textContent = 'Sin documento cargado';
  }
}

function renderMicromodulesDraft() {
  const draftWrap = document.getElementById('micromodulesDraft');
  const grid = document.getElementById('micromodulesGrid');
  const levelBadge = document.getElementById('micromodulesLevelBadge');
  const titleEl = document.getElementById('micromodulesDraftTitle');
  if (!draftWrap || !grid) return;

  const hasCards = micromoduleState.cards.length > 0;
  draftWrap.hidden = !hasCards;
  if (!hasCards) {
    grid.innerHTML = '';
    return;
  }

  if (titleEl) {
    titleEl.textContent = `Borrador teórico: ${micromoduleState.topic} (${micromoduleState.cards.length} tarjetas)`;
  }
  if (levelBadge) {
    levelBadge.textContent = `Nivel: ${LEVEL_LABELS[micromoduleState.level] || 'Intermedio'}`;
  }

  grid.innerHTML = micromoduleState.cards.map((card, index) => {
    const isEditing = editingMicromoduleId === card.id;
    if (isEditing) {
      return `
        <article class="micromodule-card micromodule-card--editing" data-micro-id="${escapeHtml(card.id)}">
          <div class="micromodule-card__head">
            <span class="pill-badge pill-badge--purple">Editando tarjeta ${index + 1}</span>
          </div>
          <div class="micromodule-card__edit-form">
            <label class="form-label" for="editTitle-${escapeHtml(card.id)}">Título breve</label>
            <input type="text" id="editTitle-${escapeHtml(card.id)}" class="form-input" data-micro-field="title" value="${escapeHtml(card.title)}">
            <label class="form-label" for="editSummary-${escapeHtml(card.id)}">Texto</label>
            <textarea id="editSummary-${escapeHtml(card.id)}" class="form-textarea" rows="3" data-micro-field="summary">${escapeHtml(card.summary)}</textarea>
            <label class="form-label" for="editTakeaway-${escapeHtml(card.id)}">Idea clave</label>
            <input type="text" id="editTakeaway-${escapeHtml(card.id)}" class="form-input" data-micro-field="takeaway" value="${escapeHtml(card.takeaway)}">
          </div>
          <div class="create-actions">
            <button type="button" class="app-btn app-btn--sm app-btn--primary" data-save-micro="${escapeHtml(card.id)}">Guardar</button>
            <button type="button" class="app-btn app-btn--sm app-btn--outline" data-cancel-edit-micro>Cancelar</button>
          </div>
        </article>
      `;
    }

    return `
      <article class="micromodule-card" data-micro-id="${escapeHtml(card.id)}">
        <div class="micromodule-card__head">
          <span class="pill-badge pill-badge--purple">Tarjeta ${index + 1}</span>
          <button type="button" class="app-btn app-btn--sm app-btn--outline" data-edit-micro="${escapeHtml(card.id)}">Editar</button>
        </div>
        <h4 class="micromodule-card__title">${escapeHtml(card.title)}</h4>
        <p class="micromodule-card__summary">${escapeHtml(card.summary)}</p>
        ${card.takeaway ? `<p class="micromodule-card__takeaway"><strong>Idea clave:</strong> ${escapeHtml(card.takeaway)}</p>` : ''}
      </article>
    `;
  }).join('');
}

function renderDocUploadState() {
  const topicInput = document.getElementById('moduleTitleInput');
  const levelEl = document.getElementById('complexityLevel');
  if (topicInput && micromoduleState.topic && document.activeElement !== topicInput) {
    topicInput.value = micromoduleState.topic;
  }
  if (levelEl && LEVEL_LABELS[micromoduleState.level]) {
    levelEl.value = micromoduleState.level;
  }

  const chip = document.getElementById('docFileChip');
  const badge = document.getElementById('docFileExtBadge');
  const nameEl = document.getElementById('docFileName');
  const metaEl = document.getElementById('docFileMeta');

  if (chip && micromoduleState.file) {
    chip.hidden = false;
    if (badge) {
      badge.textContent = micromoduleState.file.ext.toUpperCase();
      badge.classList.toggle('doc-file-chip__badge--docx', micromoduleState.file.ext === 'docx');
    }
    if (nameEl) nameEl.textContent = micromoduleState.file.name;
    if (metaEl) {
      metaEl.textContent = micromoduleState.cards.length > 0
        ? `${micromoduleState.file.sizeLabel} · Resumido en ${micromoduleState.cards.length} tarjetas`
        : `${micromoduleState.file.sizeLabel} · Listo para resumir`;
    }
  } else if (chip) {
    chip.hidden = true;
  }

  renderDocTopStatus();
  renderMicromodulesDraft();
}

function handleIncomingDocument(file) {
  const validation = validateUploadedDocument(file);
  if (!validation.valid) {
    setDocUploadError(validation.message);
    showToast(validation.message);
    return false;
  }

  setDocUploadError('');
  micromoduleState.file = {
    name: file.name,
    ext: validation.ext,
    sizeBytes: Number(file.size) || 0,
    sizeLabel: file.sizeLabel || formatFileSize(file.size),
    isSample: Boolean(file.isSample)
  };
  micromoduleState.updatedAt = new Date().toISOString();
  saveMicromodulesState();
  renderDocUploadState();
  showToast(`Documento ${validation.ext.toUpperCase()} cargado: ${file.name}`);
  return true;
}

document.getElementById('selectDocFileBtn')?.addEventListener('click', (event) => {
  event.stopPropagation();
  document.getElementById('docFileInput')?.click();
});

document.getElementById('loadSamplePdfBtn')?.addEventListener('click', (event) => {
  event.stopPropagation();
  handleIncomingDocument({
    name: 'Guia_POO_Polimorfismo.pdf',
    size: 1468006,
    sizeLabel: '1.4 MB',
    type: 'application/pdf',
    isSample: true
  });
});

document.getElementById('docFileInput')?.addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (file) handleIncomingDocument(file);
});

const docDropzone = document.getElementById('docUploadDropzone');
if (docDropzone) {
  docDropzone.addEventListener('click', (event) => {
    if (event.target.closest('button')) return;
    document.getElementById('docFileInput')?.click();
  });
  docDropzone.addEventListener('dragenter', (event) => {
    event.preventDefault();
    docDropzone.classList.add('is-dragover');
  });
  docDropzone.addEventListener('dragover', (event) => {
    event.preventDefault();
    docDropzone.classList.add('is-dragover');
  });
  docDropzone.addEventListener('dragleave', (event) => {
    if (!docDropzone.contains(event.relatedTarget)) {
      docDropzone.classList.remove('is-dragover');
    }
  });
  docDropzone.addEventListener('drop', (event) => {
    event.preventDefault();
    docDropzone.classList.remove('is-dragover');
    const file = event.dataTransfer?.files?.[0];
    if (file) handleIncomingDocument(file);
  });
}

document.getElementById('removeDocFileBtn')?.addEventListener('click', () => {
  if (micromoduleTimer) {
    clearTimeout(micromoduleTimer);
    micromoduleTimer = null;
    setAiProcessingUI(false);
  }
  const input = document.getElementById('docFileInput');
  if (input) input.value = '';
  micromoduleState.file = null;
  setDocUploadError('');
  saveMicromodulesState();
  renderDocUploadState();
  showToast('Archivo retirado.');
});

document.getElementById('moduleTitleInput')?.addEventListener('input', (event) => {
  micromoduleState.topic = event.target.value.trim();
  if (micromoduleState.topic) setDocUploadError('');
  if (micromoduleState.cards.length > 0 || micromoduleState.file) {
    saveMicromodulesState();
  }
});

document.getElementById('generateMicromodulesBtn')?.addEventListener('click', () => {
  if (isSummarizingDoc) return;
  const topicInput = document.getElementById('moduleTitleInput');
  const topic = topicInput?.value.trim() || '';
  const level = document.getElementById('complexityLevel')?.value || 'intermedio';

  if (!topic) {
    setDocUploadError('Indica primero el título del tema para resumir el material.');
    topicInput?.focus();
    return;
  }
  if (!micromoduleState.file) {
    setDocUploadError('Carga un archivo PDF o DOCX (o usa la guía de ejemplo) antes de resumir.');
    return;
  }

  setDocUploadError('');
  micromoduleState.topic = topic;
  micromoduleState.level = level;
  previousMicromoduleSnapshot = null;
  const undoBtn = document.getElementById('undoRewriteBtn');
  const hint = document.getElementById('rewriteHint');
  if (undoBtn) undoBtn.disabled = true;
  if (hint) hint.hidden = true;

  setAiProcessingUI(
    true,
    `Procesando «${micromoduleState.file.name}» sobre «${topic}»…`
  );

  micromoduleTimer = setTimeout(() => {
    micromoduleTimer = null;
    micromoduleState.cards = buildMicromodulesFromMaterial({
      topic,
      fileName: micromoduleState.file.name,
      ext: micromoduleState.file.ext,
      level
    });
    micromoduleState.updatedAt = new Date().toISOString();
    setAiProcessingUI(false);
    saveMicromodulesState();
    renderDocUploadState();
    showToast('Borrador listo: 3 tarjetas teóricas breves generadas.');
  }, AI_SUMMARY_DELAY_MS);
});

document.getElementById('complexityLevel')?.addEventListener('change', (event) => {
  const nextLevel = event.target.value;
  if (!LEVEL_LABELS[nextLevel]) return;

  if (micromoduleState.cards.length > 0) {
    if (!previousMicromoduleSnapshot) {
      previousMicromoduleSnapshot = {
        level: micromoduleState.level,
        cards: micromoduleState.cards.map((c) => ({ ...c }))
      };
    }
    micromoduleState.level = nextLevel;
    micromoduleState.cards = buildMicromodulesFromMaterial({
      topic: micromoduleState.topic,
      fileName: micromoduleState.file?.name || 'Documento base',
      ext: micromoduleState.file?.ext || 'pdf',
      level: nextLevel
    });
    micromoduleState.updatedAt = new Date().toISOString();
    saveMicromodulesState();
    renderDocUploadState();

    const undoBtn = document.getElementById('undoRewriteBtn');
    const hint = document.getElementById('rewriteHint');
    if (undoBtn) undoBtn.disabled = false;
    if (hint) {
      hint.hidden = false;
      hint.textContent = `Borrador reescrito dinámicamente a nivel ${LEVEL_LABELS[nextLevel]}.`;
    }
  } else {
    micromoduleState.level = nextLevel;
  }
});

document.getElementById('undoRewriteBtn')?.addEventListener('click', () => {
  if (!previousMicromoduleSnapshot) return;
  micromoduleState.level = previousMicromoduleSnapshot.level;
  micromoduleState.cards = previousMicromoduleSnapshot.cards.map((c) => ({ ...c }));
  previousMicromoduleSnapshot = null;
  micromoduleState.updatedAt = new Date().toISOString();
  saveMicromodulesState();
  renderDocUploadState();

  const undoBtn = document.getElementById('undoRewriteBtn');
  const hint = document.getElementById('rewriteHint');
  if (undoBtn) undoBtn.disabled = true;
  if (hint) {
    hint.hidden = false;
    hint.textContent = 'Cambio deshecho: texto original restaurado.';
  }
  showToast('Texto original del borrador restaurado.');
});

document.getElementById('micromodulesGrid')?.addEventListener('click', (event) => {
  const editBtn = event.target.closest('[data-edit-micro]');
  if (editBtn) {
    editingMicromoduleId = editBtn.dataset.editMicro;
    renderMicromodulesDraft();
    return;
  }
  if (event.target.closest('[data-cancel-edit-micro]')) {
    editingMicromoduleId = null;
    renderMicromodulesDraft();
    return;
  }
  const saveBtn = event.target.closest('[data-save-micro]');
  if (saveBtn) {
    const id = saveBtn.dataset.saveMicro;
    const cardEl = saveBtn.closest('[data-micro-id]');
    const card = micromoduleState.cards.find((c) => c.id === id);
    if (!card || !cardEl) return;
    const nextTitle = cardEl.querySelector('[data-micro-field="title"]')?.value.trim() || '';
    const nextSummary = cardEl.querySelector('[data-micro-field="summary"]')?.value.trim() || '';
    const nextTakeaway = cardEl.querySelector('[data-micro-field="takeaway"]')?.value.trim() || '';
    if (!nextTitle || !nextSummary) {
      showToast('El título y el texto son obligatorios.');
      return;
    }
    card.title = nextTitle;
    card.summary = nextSummary;
    card.takeaway = nextTakeaway;
    editingMicromoduleId = null;
    saveMicromodulesState();
    renderMicromodulesDraft();
    showToast('Tarjeta actualizada.');
  }
});

/* ——— Paso 2: Multimedia (YouTube/Spotify/Vimeo) y 4 Flashcards giratorias ——— */
function parseSupportedMediaUrl(rawUrl) {
  const url = String(rawUrl || '').trim();
  if (!/^https?:\/\//i.test(url)) return null;
  let host = '';
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }

  if (host.includes('youtube.com') || host === 'youtu.be' || host.endsWith('.youtu.be')) {
    const idMatch = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{6,})/);
    if (idMatch) {
      return {
        platform: 'youtube',
        label: 'YouTube',
        url,
        embedHtml: `<iframe src="https://www.youtube.com/embed/${idMatch[1]}" title="Vista previa YouTube" allowfullscreen loading="lazy" data-track-play="youtube"></iframe>`
      };
    }
    return {
      platform: 'youtube',
      label: 'YouTube',
      url,
      embedHtml: `<div class="media-fallback"><strong>YouTube · Recurso externo</strong><p>${escapeHtml(url)}</p><button type="button" class="app-btn app-btn--sm app-btn--primary" data-track-click="youtube">Abrir recurso y registrar clic</button></div>`
    };
  }
  if (host.includes('spotify.com')) {
    const spotMatch = url.match(/spotify\.com\/(?:intl-[a-z]+\/)?(track|episode|playlist|album|show)\/([a-zA-Z0-9]+)/);
    if (spotMatch) {
      return {
        platform: 'spotify',
        label: 'Spotify',
        url,
        embedHtml: `<iframe src="https://open.spotify.com/embed/${spotMatch[1]}/${spotMatch[2]}" title="Vista previa Spotify" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" data-track-play="spotify"></iframe>`
      };
    }
    return {
      platform: 'spotify',
      label: 'Spotify',
      url,
      embedHtml: `<div class="media-fallback"><strong>Spotify · Recurso de audio</strong><p>${escapeHtml(url)}</p><button type="button" class="app-btn app-btn--sm app-btn--primary" data-track-click="spotify">Reproducir episodio</button></div>`
    };
  }
  if (host.includes('vimeo.com')) {
    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
      return {
        platform: 'vimeo',
        label: 'Vimeo',
        url,
        embedHtml: `<iframe src="https://player.vimeo.com/video/${vimeoMatch[1]}" title="Vista previa Vimeo" allowfullscreen loading="lazy" data-track-play="vimeo"></iframe>`
      };
    }
    return {
      platform: 'vimeo',
      label: 'Vimeo',
      url,
      embedHtml: `<div class="media-fallback"><strong>Vimeo · Recurso de video</strong><p>${escapeHtml(url)}</p><button type="button" class="app-btn app-btn--sm app-btn--primary" data-track-click="vimeo">Abrir video</button></div>`
    };
  }
  return null;
}

function saveMediaState() {
  try {
    localStorage.setItem(MICROMODULES_STORAGE_KEYS.media, JSON.stringify(mediaState));
  } catch {
    // Ignorar errores de almacenamiento
  }
}

function renderMediaClicks() {
  const badge = document.getElementById('mediaClicksBadge');
  if (badge) {
    badge.textContent = `${mediaState.clicks} ${mediaState.clicks === 1 ? 'clic simulado registrado' : 'clics simulados registrados'}`;
  }
  const summary = document.getElementById('docMediaAnalyticsSummary');
  if (summary) {
    const label = mediaState.platform ? ` (${mediaState.platform})` : '';
    summary.textContent = `Multimedia externa${label}: ${mediaState.clicks} ${mediaState.clicks === 1 ? 'clic registrado' : 'clics registrados'}`;
  }
}

function loadMediaState() {
  const stored = readStoredJson(MICROMODULES_STORAGE_KEYS.media);
  if (stored && typeof stored === 'object') {
    mediaState.url = stored.url || '';
    mediaState.platform = stored.platform || '';
    mediaState.clicks = Number(stored.clicks) || 0;
  }
  renderMediaClicks();
}

function registerSimulatedMediaClick() {
  if (!mediaState.url) return;
  mediaState.clicks += 1;
  saveMediaState();
  renderMediaClicks();
  showToast('Clic multimedia registrado en analítica.');
}

function runMediaPreview({ silentInvalid = false } = {}) {
  const input = document.getElementById('mediaUrlInput');
  const errEl = document.getElementById('mediaUrlError');
  const preview = document.getElementById('mediaPreview');
  const frame = document.getElementById('mediaPreviewFrame');
  const raw = input?.value || '';
  const parsed = parseSupportedMediaUrl(raw);

  if (!parsed) {
    if (preview) preview.hidden = true;
    if (errEl && !silentInvalid) {
      errEl.textContent = 'Enlace no válido o plataforma no soportada';
      errEl.hidden = false;
    }
    return;
  }

  if (errEl) {
    errEl.textContent = '';
    errEl.hidden = true;
  }
  mediaState = { url: parsed.url, platform: parsed.platform, clicks: 0 };
  saveMediaState();
  if (frame) frame.innerHTML = parsed.embedHtml;
  if (preview) preview.hidden = false;
  renderMediaClicks();
  if (!silentInvalid) showToast(`Vista previa de ${parsed.label} lista.`);
}

document.getElementById('previewMediaBtn')?.addEventListener('click', () => runMediaPreview({ silentInvalid: false }));
document.getElementById('mediaUrlInput')?.addEventListener('input', () => runMediaPreview({ silentInvalid: true }));
document.getElementById('mediaUrlInput')?.addEventListener('paste', () => {
  setTimeout(() => runMediaPreview({ silentInvalid: true }), 0);
});

document.getElementById('simulateMediaClickBtn')?.addEventListener('click', registerSimulatedMediaClick);

document.getElementById('mediaPreviewFrame')?.addEventListener('click', (event) => {
  if (event.target.closest('[data-track-click], [data-track-play]')) {
    registerSimulatedMediaClick();
  }
});

function buildFourFlashcards(topic) {
  const cleanTopic = (topic || '').trim() || 'Herencia y polimorfismo';
  const normalized = cleanTopic.toLowerCase();
  const isPoo = normalized.includes('polimorf') || normalized.includes('herencia') || normalized.includes('sobreescrit');

  if (isPoo) {
    return [
      { id: 'fc-1', front: 'Polimorfismo', back: 'Misma interfaz o mensaje con distinto comportamiento según la clase concreta en ejecución.', flipped: false },
      { id: 'fc-2', front: 'Sobreescritura (@Override)', back: 'Redefinir en la subclase un método heredado conservando exactamente su firma.', flipped: false },
      { id: 'fc-3', front: 'Clase abstracta', back: 'Clase base no instanciable que comparte implementación parcial y declara métodos abstractos.', flipped: false },
      { id: 'fc-4', front: 'Sobrecarga (Overloading)', back: 'Definir métodos con el mismo nombre y distintos parámetros; se resuelve al compilar.', flipped: false }
    ];
  }

  return [
    { id: 'fc-1', front: `Concepto base: ${cleanTopic}`, back: `Definición central y objetivo principal dentro del módulo.`, flipped: false },
    { id: 'fc-2', front: `Regla esencial en ${cleanTopic}`, back: `Condición necesaria que debe cumplirse para aplicarlo sin errores.`, flipped: false },
    { id: 'fc-3', front: 'Caso de uso práctico', back: `Situación concreta donde ${cleanTopic} mejora la solución.`, flipped: false },
    { id: 'fc-4', front: 'Error frecuente a evitar', back: `Confusión habitual detectada al practicar ${cleanTopic}.`, flipped: false }
  ];
}

function saveFlashcardsState(published = false) {
  try {
    localStorage.setItem(MICROMODULES_STORAGE_KEYS.flashcards, JSON.stringify({
      topic: micromoduleState.topic,
      published,
      cards: flashcardsState.map(({ id, front, back }) => ({ id, front, back })),
      updatedAt: new Date().toISOString()
    }));
  } catch {
    // Ignorar errores de almacenamiento
  }
}

function renderFlashcardsDraft() {
  const draft = document.getElementById('flashcardsDraft');
  const grid = document.getElementById('flashDraftGrid');
  const publishBtn = document.getElementById('publishFlashcardsBtn');
  if (!draft || !grid) return;

  if (flashcardsState.length === 0) {
    draft.hidden = true;
    if (publishBtn) publishBtn.hidden = true;
    grid.innerHTML = '';
    return;
  }

  draft.hidden = false;
  if (publishBtn) publishBtn.hidden = false;

  grid.innerHTML = flashcardsState.map((card, i) => `
    <article class="flash-draft-card" data-flash-index="${i}">
      <div class="flash-flip-card ${card.flipped ? 'is-flipped' : ''}" data-flash-flip-card="${i}">
        <div class="flash-flip-inner">
          <div class="flash-flip-face flash-flip-face--front">
            <span class="flash-flip-face__tag">Anverso · Concepto</span>
            <p class="flash-flip-face__text" data-flash-front-preview="${i}">${escapeHtml(card.front)}</p>
          </div>
          <div class="flash-flip-face flash-flip-face--back">
            <span class="flash-flip-face__tag">Reverso · Definición</span>
            <p class="flash-flip-face__text" data-flash-back-preview="${i}">${escapeHtml(card.back)}</p>
          </div>
        </div>
      </div>
      <button type="button" class="app-btn app-btn--sm app-btn--outline" data-flip-flash="${i}">Girar tarjeta</button>
      <label class="form-label" for="flashFront-${i}">Anverso (Concepto)</label>
      <input id="flashFront-${i}" class="form-input flash-front" data-flash-front="${i}" value="${escapeHtml(card.front)}">
      <label class="form-label" for="flashBack-${i}">Reverso (Definición)</label>
      <textarea id="flashBack-${i}" class="form-textarea flash-back" data-flash-back="${i}" rows="2">${escapeHtml(card.back)}</textarea>
    </article>
  `).join('');
}

document.getElementById('generateFlashcardsBtn')?.addEventListener('click', () => {
  const topic = document.getElementById('moduleTitleInput')?.value.trim() || micromoduleState.topic;
  micromoduleState.topic = topic;
  flashcardsState = buildFourFlashcards(topic);
  saveFlashcardsState(false);
  renderFlashcardsDraft();
  showToast('4 flashcards giratorias generadas para editar.');
});

document.getElementById('flashDraftGrid')?.addEventListener('click', (event) => {
  const flipBtn = event.target.closest('[data-flip-flash]');
  if (!flipBtn) return;
  const idx = Number(flipBtn.dataset.flipFlash);
  if (!flashcardsState[idx]) return;
  flashcardsState[idx].flipped = !flashcardsState[idx].flipped;
  renderFlashcardsDraft();
});

document.getElementById('flashDraftGrid')?.addEventListener('input', (event) => {
  const frontInput = event.target.closest('[data-flash-front]');
  if (frontInput) {
    const idx = Number(frontInput.dataset.flashFront);
    if (flashcardsState[idx]) {
      flashcardsState[idx].front = frontInput.value;
      const preview = document.querySelector(`[data-flash-front-preview="${idx}"]`);
      if (preview) preview.textContent = frontInput.value;
      saveFlashcardsState(false);
    }
    return;
  }
  const backInput = event.target.closest('[data-flash-back]');
  if (backInput) {
    const idx = Number(backInput.dataset.flashBack);
    if (flashcardsState[idx]) {
      flashcardsState[idx].back = backInput.value;
      const preview = document.querySelector(`[data-flash-back-preview="${idx}"]`);
      if (preview) preview.textContent = backInput.value;
      saveFlashcardsState(false);
    }
  }
});

document.getElementById('publishFlashcardsBtn')?.addEventListener('click', () => {
  if (flashcardsState.length === 0) return;
  saveFlashcardsState(true);
  showToast('4 flashcards guardadas y publicadas.');
});

/* ——— Borrador evaluación HU-024 ——— */
const EVAL_STORAGE_KEYS = {
  draft: 'nexia_eval_draft',
  published: 'nexia_eval_published',
  spaces: 'nexia_shared_spaces'
};
const SPACE_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const defaultDraftQuestions = [
  {
    id: 'q1',
    text: '¿Qué diferencia al polimorfismo de la sobrecarga?',
    options: ['El momento de resolución (runtime vs compile-time)', 'Ambos son exactamente iguales', 'Solo existe en interfaces', 'No requiere herencia'],
    correctIndex: 0
  },
  {
    id: 'q2',
    text: '¿Cuándo se usa una clase abstracta?',
    options: ['Cuando hay comportamiento parcial compartido', 'Para instanciar objetos genéricos', 'Solo en lenguajes funcionales', 'Nunca junto a interfaces'],
    correctIndex: 0
  },
  {
    id: 'q3',
    text: 'La anotación @Override sirve para…',
    options: ['Detectar errores de firma al sobreescribir', 'Marcar métodos privados', 'Habilitar sobrecarga', 'Crear clases abstractas'],
    correctIndex: 0
  }
];

let evalDraftState = {
  topic: 'Herencia y polimorfismo',
  questions: defaultDraftQuestions.map((q) => ({ ...q, options: [...q.options] })),
  approved: false,
  visibleToStudents: false,
  hasUnpublishedChanges: false,
  joinCode: null,
  publishedAt: null,
  updatedAt: null
};
let editingDraft = null;

function cloneDefaultQuestions() {
  return defaultDraftQuestions.map((q) => ({ ...q, options: [...q.options] }));
}

function normalizeQuestionList(rawList) {
  if (!Array.isArray(rawList)) return cloneDefaultQuestions();
  return rawList
    .filter((q) => q && typeof q.text === 'string' && Array.isArray(q.options))
    .map((q, idx) => {
      const options = q.options.map((o) => String(o).trim()).filter(Boolean);
      const safeOpts = options.length >= 2 ? options : ['Opción A', 'Opción B'];
      const rawCorrect = Number(q.correctIndex);
      const correctIndex = Number.isInteger(rawCorrect) && rawCorrect >= 0 && rawCorrect < safeOpts.length ? rawCorrect : 0;
      return {
        id: String(q.id || `q-${idx + 1}`),
        text: String(q.text).trim(),
        options: safeOpts,
        correctIndex
      };
    });
}

function loadEvalState() {
  const storedDraft = readStoredJson(EVAL_STORAGE_KEYS.draft);
  const fallbackTopic = document.getElementById('moduleTitleInput')?.value.trim() || 'Herencia y polimorfismo';
  if (!storedDraft || typeof storedDraft !== 'object') {
    return {
      topic: fallbackTopic,
      questions: cloneDefaultQuestions(),
      approved: false,
      visibleToStudents: false,
      hasUnpublishedChanges: false,
      joinCode: null,
      publishedAt: null,
      updatedAt: null
    };
  }
  const hasQuestionsKey = Array.isArray(storedDraft.questions);
  return {
    topic: String(storedDraft.topic || fallbackTopic).trim() || fallbackTopic,
    questions: hasQuestionsKey ? normalizeQuestionList(storedDraft.questions) : cloneDefaultQuestions(),
    approved: Boolean(storedDraft.approved),
    visibleToStudents: Boolean(storedDraft.visibleToStudents),
    hasUnpublishedChanges: Boolean(storedDraft.hasUnpublishedChanges),
    joinCode: storedDraft.joinCode ? String(storedDraft.joinCode) : null,
    publishedAt: storedDraft.publishedAt || null,
    updatedAt: storedDraft.updatedAt || null
  };
}

function saveEvalState() {
  const courseName = typeof preclaseState !== 'undefined' && preclaseState?.schedule?.course
    ? preclaseState.schedule.course
    : 'Programación Orientada a Objetos';
  const updatedAt = evalDraftState.updatedAt || new Date().toISOString();
  const draftPayload = {
    topic: evalDraftState.topic,
    questions: evalDraftState.questions,
    approved: evalDraftState.approved,
    visibleToStudents: evalDraftState.visibleToStudents,
    hasUnpublishedChanges: evalDraftState.hasUnpublishedChanges,
    joinCode: evalDraftState.joinCode,
    publishedAt: evalDraftState.publishedAt,
    updatedAt
  };

  try {
    localStorage.setItem(EVAL_STORAGE_KEYS.draft, JSON.stringify(draftPayload));

    if (!evalDraftState.visibleToStudents || !evalDraftState.approved || !evalDraftState.joinCode) {
      localStorage.setItem(EVAL_STORAGE_KEYS.published, JSON.stringify({
        approved: false,
        visibleToStudents: false,
        joinCode: null,
        topic: evalDraftState.topic,
        course: courseName,
        questions: [],
        updatedAt
      }));
      if (evalDraftState.joinCode) {
        const spaces = readStoredJson(EVAL_STORAGE_KEYS.spaces);
        if (spaces && typeof spaces === 'object' && spaces[evalDraftState.joinCode]) {
          spaces[evalDraftState.joinCode].visibleToStudents = false;
          localStorage.setItem(EVAL_STORAGE_KEYS.spaces, JSON.stringify(spaces));
        }
      }
      return;
    }

    if (!evalDraftState.hasUnpublishedChanges) {
      const publishedPayload = {
        approved: true,
        visibleToStudents: true,
        joinCode: evalDraftState.joinCode,
        topic: evalDraftState.topic,
        course: courseName,
        questions: evalDraftState.questions,
        publishedAt: evalDraftState.publishedAt || updatedAt,
        updatedAt
      };
      localStorage.setItem(EVAL_STORAGE_KEYS.published, JSON.stringify(publishedPayload));

      const rawSpaces = readStoredJson(EVAL_STORAGE_KEYS.spaces);
      const spaces = rawSpaces && typeof rawSpaces === 'object' ? rawSpaces : {};
      spaces[evalDraftState.joinCode] = {
        code: evalDraftState.joinCode,
        topic: evalDraftState.topic,
        course: courseName,
        questions: evalDraftState.questions,
        micromodules: micromoduleState.cards,
        visibleToStudents: true,
        createdBy: 'docente',
        publishedAt: evalDraftState.publishedAt || updatedAt,
        updatedAt
      };
      localStorage.setItem(EVAL_STORAGE_KEYS.spaces, JSON.stringify(spaces));
    }
  } catch {
    // Ignorar errores de almacenamiento en entornos restringidos
  }
}

function generateUniqueSpaceCode() {
  const rawSpaces = readStoredJson(EVAL_STORAGE_KEYS.spaces);
  const existingCodes = new Set(
    rawSpaces && typeof rawSpaces === 'object' ? Object.keys(rawSpaces) : []
  );
  for (let attempt = 0; attempt < 40; attempt += 1) {
    let suffix = '';
    for (let i = 0; i < 4; i += 1) {
      suffix += SPACE_CODE_CHARS[Math.floor(Math.random() * SPACE_CODE_CHARS.length)];
    }
    const candidate = `NX-${suffix}`;
    if (!existingCodes.has(candidate)) return candidate;
  }
  return `NX-${Date.now().toString(36).slice(-4).toUpperCase()}`;
}

function buildTopicQuestions() {
  const topic = (document.getElementById('moduleTitleInput')?.value || micromoduleState.topic || '').trim();
  const topicLower = topic.toLowerCase();
  const hasDraftCards = Array.isArray(micromoduleState.cards) && micromoduleState.cards.length >= 2;
  const isDefaultPoo =
    !topic ||
    topicLower.includes('polimorf') ||
    topicLower.includes('herencia') ||
    topicLower.includes('sobreescrit');

  if (!hasDraftCards && isDefaultPoo) {
    return { topic: topic || 'Herencia y polimorfismo', questions: cloneDefaultQuestions() };
  }

  if (hasDraftCards) {
    const cards = micromoduleState.cards.slice(0, 3);
    const questions = cards.map((card, idx) => {
      const cleanCardTitle = card.title.replace(/^\d+\.\s*/, '');
      return {
        id: `q-${idx + 1}`,
        text: `Según «${cleanCardTitle}» (${topic || 'el módulo'}): ¿cuál es el criterio correcto?`,
        options: [
          card.takeaway || card.summary,
          'Aplicar el mecanismo sin verificar condiciones ni estructura base',
          'Ignorar la diferenciación entre casos básicos y excepciones del tema',
          'Usar una definición opuesta a la resumida en el material oficial'
        ],
        correctIndex: 0
      };
    });
    return { topic: topic || 'Espacio preclase', questions };
  }

  return {
    topic,
    questions: [
      {
        id: 'q1',
        text: `Sobre ${topic}: ¿cuál es el propósito principal descrito en el material base?`,
        options: [
          `Estructurar y resolver correctamente casos clave de ${topic}`,
          'Memorizar sintaxis aislada sin validar condiciones de borde',
          'Evitar contrastar el concepto con casos prácticos',
          'Omitir las reglas base antes de la evaluación'
        ],
        correctIndex: 0
      },
      {
        id: 'q2',
        text: `Al aplicar ${topic} en un ejercicio práctico, ¿qué error frecuente debe evitarse?`,
        options: [
          'Confundir su definición formal con conceptos similares o atajos incorrectos',
          'Revisar la traza completa paso a paso',
          'Validar las condiciones previas del problema',
          'Comprobar ejemplos límite'
        ],
        correctIndex: 0
      },
      {
        id: 'q3',
        text: `Según el documento ${micromoduleState.file?.name || 'subido'}, ¿cómo se valida la comprensión de ${topic}?`,
        options: [
          'Aplicando sus reglas en un caso guiado y justificando el resultado',
          'Repitiendo definiciones sin ejemplo',
          'Saltando la lectura de conceptos clave',
          'Asumiendo que todas las variantes funcionan igual'
        ],
        correctIndex: 0
      }
    ]
  };
}

function prepareNewEvalDraftFromTopic() {
  const generated = buildTopicQuestions();
  editingDraft = null;
  evalDraftState = {
    topic: generated.topic,
    questions: generated.questions,
    approved: false,
    visibleToStudents: false,
    hasUnpublishedChanges: false,
    joinCode: null,
    publishedAt: null,
    updatedAt: new Date().toISOString()
  };
  saveEvalState();
  renderDraftQuestions();
}

function markDraftEdited() {
  evalDraftState.updatedAt = new Date().toISOString();
  if (evalDraftState.visibleToStudents) {
    evalDraftState.hasUnpublishedChanges = true;
  }
  saveEvalState();
  renderDraftQuestions();
}

function renderEvalHeaderAndPublishBox() {
  const eyebrow = document.getElementById('evalDraftEyebrow');
  const subtitle = document.getElementById('evalDraftSubtitle');
  const statusChip = document.getElementById('evalDraftStatusChip');
  const approveBtn = document.getElementById('approvePublishBtn');
  const successBox = document.getElementById('publishSuccess');
  const codeEl = document.getElementById('spaceJoinCode');
  const metaEl = document.getElementById('publishSuccessMeta');
  const qCount = evalDraftState.questions.length;

  if (eyebrow) {
    if (evalDraftState.visibleToStudents && evalDraftState.hasUnpublishedChanges) {
      eyebrow.textContent = 'PUBLICADO · CAMBIOS PENDIENTES DE APROBAR';
    } else if (evalDraftState.visibleToStudents) {
      eyebrow.textContent = 'ESPACIO PUBLICADO · VISIBLE PARA ESTUDIANTES';
    } else {
      eyebrow.textContent = 'BORRADOR · NO VISIBLE PARA ESTUDIANTES';
    }
  }

  if (subtitle) {
    subtitle.textContent = `Módulo «${evalDraftState.topic}» — revisa, edita o elimina las preguntas antes de publicarlas.`;
  }

  if (statusChip) {
    statusChip.classList.remove('status-chip--amber', 'status-chip--mint');
    if (evalDraftState.visibleToStudents && !evalDraftState.hasUnpublishedChanges) {
      statusChip.classList.add('status-chip--mint');
      statusChip.textContent = `Visible para alumnos · ${evalDraftState.joinCode}`;
    } else if (evalDraftState.visibleToStudents && evalDraftState.hasUnpublishedChanges) {
      statusChip.classList.add('status-chip--amber');
      statusChip.textContent = `Cambios sin aprobar · ${evalDraftState.joinCode}`;
    } else {
      statusChip.classList.add('status-chip--amber');
      statusChip.textContent = `No visible para alumnos · ${qCount} ${qCount === 1 ? 'pregunta' : 'preguntas'}`;
    }
  }

  if (approveBtn) {
    approveBtn.disabled = qCount === 0;
  }

  if (successBox) {
    successBox.hidden = !(evalDraftState.visibleToStudents && evalDraftState.joinCode);
  }
  if (codeEl && evalDraftState.joinCode) {
    codeEl.textContent = evalDraftState.joinCode;
  }
  if (metaEl && evalDraftState.joinCode) {
    metaEl.textContent = evalDraftState.hasUnpublishedChanges
      ? `Versión anterior activa con el código (${evalDraftState.joinCode}). Pulsa «Aprobar y Publicar» para aplicar tus ediciones recientes.`
      : `Cuestionario «${evalDraftState.topic}» (${qCount} preguntas) visible para estudiantes. Código único para unirse:`;
  }
}

function renderDraftQuestions() {
  renderEvalHeaderAndPublishBox();
  const list = document.getElementById('draftQuestionList');
  if (!list) return;

  if (evalDraftState.questions.length === 0) {
    list.innerHTML = `
      <div class="draft-empty-state">
        <h3>No hay preguntas en el borrador</h3>
        <p class="chart-card__sub">Agrega una pregunta manual o restaura la propuesta generada por IA.</p>
        <div class="create-actions">
          <button type="button" class="app-btn app-btn--sm app-btn--primary" data-empty-add-q>+ Añadir pregunta</button>
          <button type="button" class="app-btn app-btn--sm app-btn--outline" id="restoreDraftQuestionsBtn">Restaurar preguntas sugeridas</button>
        </div>
      </div>
    `;
    return;
  }

  list.innerHTML = evalDraftState.questions.map((q, index) => {
    const isEditingText = editingDraft?.qid === q.id && editingDraft.mode === 'text';
    const isEditingOpts = editingDraft?.qid === q.id && editingDraft.mode === 'options';
    const isEditing = isEditingText || isEditingOpts;
    const correctIdx = Number.isInteger(q.correctIndex) ? q.correctIndex : 0;

    let editorHtml = '';
    if (isEditingText) {
      editorHtml = `
        <div class="draft-card__editor">
          <label class="form-label" for="draftTextInput-${escapeHtml(q.id)}">Enunciado de la pregunta</label>
          <textarea id="draftTextInput-${escapeHtml(q.id)}" class="form-textarea" rows="3" data-draft-text-input>${escapeHtml(q.text)}</textarea>
          <div class="create-actions">
            <button type="button" class="app-btn app-btn--sm app-btn--primary" data-save-text="${escapeHtml(q.id)}">Guardar texto</button>
            <button type="button" class="app-btn app-btn--sm app-btn--outline" data-cancel-draft-edit>Cancelar</button>
          </div>
        </div>
      `;
    } else if (isEditingOpts) {
      const optsToEdit = editingDraft.tempOptions || q.options;
      const tempCorrect = Number.isInteger(editingDraft.tempCorrectIndex) ? editingDraft.tempCorrectIndex : correctIdx;
      editorHtml = `
        <div class="draft-card__editor">
          <p class="form-label">Alternativas y respuesta correcta</p>
          <div class="draft-opts-editor">
            ${optsToEdit.map((opt, optIdx) => `
              <div class="draft-opt-row">
                <label class="draft-opt-row__radio">
                  <input type="radio" name="draft-correct-${escapeHtml(q.id)}" value="${optIdx}" ${optIdx === tempCorrect ? 'checked' : ''} data-draft-correct-radio="${optIdx}">
                  Correcta
                </label>
                <input type="text" class="form-input" value="${escapeHtml(opt)}" data-draft-opt-input="${optIdx}" placeholder="Alternativa ${optIdx + 1}">
                ${optsToEdit.length > 2 ? `<button type="button" class="app-btn app-btn--sm app-btn--muted" data-remove-draft-opt="${optIdx}" aria-label="Quitar alternativa ${optIdx + 1}">×</button>` : ''}
              </div>
            `).join('')}
          </div>
          <div class="create-actions">
            ${optsToEdit.length < 5 ? `<button type="button" class="app-btn app-btn--sm app-btn--outline" data-add-draft-opt="${escapeHtml(q.id)}">+ Añadir alternativa</button>` : ''}
            <button type="button" class="app-btn app-btn--sm app-btn--primary" data-save-opts="${escapeHtml(q.id)}">Guardar alternativas</button>
            <button type="button" class="app-btn app-btn--sm app-btn--outline" data-cancel-draft-edit>Cancelar</button>
          </div>
        </div>
      `;
    }

    return `
      <article class="draft-card ${isEditing ? 'draft-card--editing' : ''}" data-qid="${escapeHtml(q.id)}">
        <div class="draft-card__head">
          <div class="draft-card__title-wrap">
            <h3>Pregunta ${index + 1}</h3>
            <span class="status-chip status-chip--purple">${q.options.length} alternativas</span>
          </div>
          <div class="draft-card__actions">
            <button type="button" class="app-btn app-btn--sm app-btn--outline" data-edit-text="${escapeHtml(q.id)}">Editar texto</button>
            <button type="button" class="app-btn app-btn--sm app-btn--outline" data-edit-opts="${escapeHtml(q.id)}">Editar alternativas</button>
            <button type="button" class="app-btn app-btn--sm app-btn--muted" data-delete-q="${escapeHtml(q.id)}">Eliminar pregunta</button>
          </div>
        </div>
        <p class="draft-card__text" id="text-${escapeHtml(q.id)}">${escapeHtml(q.text)}</p>
        <ul class="draft-card__opts" id="opts-${escapeHtml(q.id)}">
          ${q.options.map((o, optIdx) => `
            <li class="draft-card__opt-item ${optIdx === correctIdx ? 'draft-card__opt-item--correct' : ''}">
              <span>${String.fromCharCode(65 + optIdx)}. ${escapeHtml(o)}</span>
              ${optIdx === correctIdx ? '<span class="draft-card__opt-badge">✓ Respuesta correcta</span>' : ''}
            </li>
          `).join('')}
        </ul>
        ${editorHtml}
        <p class="inline-hint">${evalDraftState.visibleToStudents && !evalDraftState.hasUnpublishedChanges
          ? `Aprobada y visible para estudiantes (${escapeHtml(evalDraftState.joinCode)}).`
          : 'Borrador — no visible para estudiantes hasta aprobar.'}</p>
      </article>
    `;
  }).join('');
}

function addNewDraftQuestion() {
  const nextId = `q-${Date.now()}`;
  const num = evalDraftState.questions.length + 1;
  evalDraftState.questions.push({
    id: nextId,
    text: `Pregunta ${num} sobre ${evalDraftState.topic || 'el módulo'}:`,
    options: ['Respuesta correcta esperada', 'Distractor frecuente', 'Alternativa incompleta'],
    correctIndex: 0
  });
  editingDraft = { qid: nextId, mode: 'text' };
  markDraftEdited();
}

function collectCurrentEditorOptions(cardEl) {
  if (!cardEl || !editingDraft) return;
  const optInputs = [...cardEl.querySelectorAll('[data-draft-opt-input]')];
  if (optInputs.length > 0) {
    editingDraft.tempOptions = optInputs.map((inp) => inp.value);
  }
  const checkedRadio = cardEl.querySelector('[data-draft-correct-radio]:checked');
  if (checkedRadio) {
    editingDraft.tempCorrectIndex = Number(checkedRadio.value) || 0;
  }
}

document.getElementById('generateQuizBtn')?.addEventListener('click', () => {
  prepareNewEvalDraftFromTopic();
});

document.getElementById('addDraftQuestionBtn')?.addEventListener('click', addNewDraftQuestion);

document.getElementById('draftQuestionList')?.addEventListener('click', (event) => {
  if (event.target.closest('[data-empty-add-q]')) {
    addNewDraftQuestion();
    return;
  }

  if (event.target.closest('#restoreDraftQuestionsBtn')) {
    prepareNewEvalDraftFromTopic();
    showToast('Preguntas sugeridas restauradas en borrador.');
    return;
  }

  const del = event.target.closest('[data-delete-q]');
  if (del) {
    const id = del.dataset.deleteQ;
    const idx = evalDraftState.questions.findIndex((q) => q.id === id);
    if (idx >= 0) {
      evalDraftState.questions.splice(idx, 1);
      if (editingDraft?.qid === id) editingDraft = null;
      if (evalDraftState.questions.length === 0) {
        evalDraftState.visibleToStudents = false;
        evalDraftState.approved = false;
      }
      markDraftEdited();
      showToast('Pregunta eliminada del borrador.');
    }
    return;
  }

  const editText = event.target.closest('[data-edit-text]');
  if (editText) {
    const qid = editText.dataset.editText;
    editingDraft = editingDraft?.qid === qid && editingDraft.mode === 'text'
      ? null
      : { qid, mode: 'text' };
    renderDraftQuestions();
    return;
  }

  const editOpts = event.target.closest('[data-edit-opts]');
  if (editOpts) {
    const qid = editOpts.dataset.editOpts;
    const q = evalDraftState.questions.find((item) => item.id === qid);
    if (!q) return;
    editingDraft = editingDraft?.qid === qid && editingDraft.mode === 'options'
      ? null
      : { qid, mode: 'options', tempOptions: [...q.options], tempCorrectIndex: Number(q.correctIndex) || 0 };
    renderDraftQuestions();
    return;
  }

  if (event.target.closest('[data-cancel-draft-edit]')) {
    editingDraft = null;
    renderDraftQuestions();
    return;
  }

  const saveTextBtn = event.target.closest('[data-save-text]');
  if (saveTextBtn) {
    const qid = saveTextBtn.dataset.saveText;
    const cardEl = saveTextBtn.closest('[data-qid]');
    const q = evalDraftState.questions.find((item) => item.id === qid);
    const nextText = cardEl?.querySelector('[data-draft-text-input]')?.value.trim() || '';
    if (!nextText) {
      showToast('El enunciado de la pregunta no puede quedar vacío.');
      return;
    }
    if (q) q.text = nextText;
    editingDraft = null;
    markDraftEdited();
    showToast('Texto de la pregunta guardado.');
    return;
  }

  const addOptBtn = event.target.closest('[data-add-draft-opt]');
  if (addOptBtn && editingDraft) {
    const cardEl = addOptBtn.closest('[data-qid]');
    collectCurrentEditorOptions(cardEl);
    if ((editingDraft.tempOptions || []).length < 5) {
      editingDraft.tempOptions.push(`Alternativa ${editingDraft.tempOptions.length + 1}`);
      renderDraftQuestions();
    }
    return;
  }

  const removeOptBtn = event.target.closest('[data-remove-draft-opt]');
  if (removeOptBtn && editingDraft) {
    const cardEl = removeOptBtn.closest('[data-qid]');
    collectCurrentEditorOptions(cardEl);
    const removeIdx = Number(removeOptBtn.dataset.removeDraftOpt);
    if (editingDraft.tempOptions.length > 2) {
      editingDraft.tempOptions.splice(removeIdx, 1);
      if (editingDraft.tempCorrectIndex === removeIdx) {
        editingDraft.tempCorrectIndex = 0;
      } else if (editingDraft.tempCorrectIndex > removeIdx) {
        editingDraft.tempCorrectIndex -= 1;
      }
      renderDraftQuestions();
    }
    return;
  }

  const saveOptsBtn = event.target.closest('[data-save-opts]');
  if (saveOptsBtn) {
    const qid = saveOptsBtn.dataset.saveOpts;
    const cardEl = saveOptsBtn.closest('[data-qid]');
    const q = evalDraftState.questions.find((item) => item.id === qid);
    collectCurrentEditorOptions(cardEl);
    const rawOpts = editingDraft?.tempOptions || [];
    const cleaned = [];
    let mappedCorrect = 0;
    const targetCorrect = Number(editingDraft?.tempCorrectIndex) || 0;
    rawOpts.forEach((optText, idx) => {
      const trimmed = String(optText).trim();
      if (!trimmed) return;
      if (idx === targetCorrect) mappedCorrect = cleaned.length;
      cleaned.push(trimmed);
    });
    if (cleaned.length < 2) {
      showToast('Incluye al menos 2 alternativas no vacías.');
      return;
    }
    if (q) {
      q.options = cleaned;
      q.correctIndex = mappedCorrect;
    }
    editingDraft = null;
    markDraftEdited();
    showToast('Alternativas actualizadas.');
  }
});

document.getElementById('approvePublishBtn')?.addEventListener('click', () => {
  if (evalDraftState.questions.length === 0) {
    showToast('Agrega al menos una pregunta antes de aprobar y publicar.');
    return;
  }
  editingDraft = null;
  if (!evalDraftState.joinCode) {
    evalDraftState.joinCode = generateUniqueSpaceCode();
  }
  evalDraftState.topic = document.getElementById('moduleTitleInput')?.value.trim() || evalDraftState.topic;
  evalDraftState.approved = true;
  evalDraftState.visibleToStudents = true;
  evalDraftState.hasUnpublishedChanges = false;
  evalDraftState.publishedAt = new Date().toISOString();
  evalDraftState.updatedAt = evalDraftState.publishedAt;
  saveEvalState();
  renderDraftQuestions();
  renderCreatedSpaces();
  showToast(`Espacio activo y publicado. Código: ${evalDraftState.joinCode}`);
});

document.getElementById('unpublishSpaceBtn')?.addEventListener('click', () => {
  evalDraftState.visibleToStudents = false;
  evalDraftState.approved = false;
  evalDraftState.hasUnpublishedChanges = false;
  evalDraftState.updatedAt = new Date().toISOString();
  saveEvalState();
  renderDraftQuestions();
  renderCreatedSpaces();
  showToast('Espacio ocultado. Volvió a estado borrador.');
});

async function copyCodeToClipboard(code) {
  try {
    await navigator.clipboard.writeText(code);
    showToast(`Código ${code} copiado.`);
  } catch {
    showToast(`Código: ${code}`);
  }
}

document.getElementById('copySpaceCodeBtn')?.addEventListener('click', () => {
  const code = document.getElementById('spaceJoinCode')?.textContent || '';
  if (code) copyCodeToClipboard(code);
});

/* ——— Sub-pestaña 2: Mis espacios creados ——— */
function renderCreatedSpaces() {
  const grid = document.getElementById('createdSpacesGrid');
  if (!grid) return;
  const rawSpaces = readStoredJson(EVAL_STORAGE_KEYS.spaces);
  const createdList = rawSpaces && typeof rawSpaces === 'object' ? Object.values(rawSpaces) : [];
  const joinedList = readStoredJson('nexia_joined_spaces');
  const joinedSpaces = Array.isArray(joinedList) ? joinedList : [];

  if (createdList.length === 0 && joinedSpaces.length === 0) {
    grid.innerHTML = `
      <div class="draft-empty-state">
        <h3>Aún no has publicado espacios</h3>
        <p class="chart-card__sub">Completa los pasos en «Crear espacio / módulo» y pulsa «Aprobar y Publicar».</p>
        <button type="button" class="app-btn app-btn--sm app-btn--primary" id="spacesEmptyCreateBtn">Crear mi primer espacio</button>
      </div>
    `;
    return;
  }

  const createdHtml = createdList
    .sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')))
    .map((sp) => {
      const qCount = Array.isArray(sp.questions) ? sp.questions.length : 0;
      const isActive = sp.visibleToStudents !== false;
      return `
        <article class="space-card">
          <div class="space-card__head">
            <div>
              <h3 class="space-card__title">${escapeHtml(sp.topic || 'Espacio preclase')}</h3>
              <p class="space-card__meta">${qCount} ${qCount === 1 ? 'pregunta' : 'preguntas'} · Creado</p>
            </div>
            <span class="status-chip ${isActive ? 'status-chip--mint' : 'status-chip--gray'}">${isActive ? 'Activo' : 'Oculto'}</span>
          </div>
          <div class="space-card__footer">
            <span class="space-card__code">${escapeHtml(sp.code)}</span>
            <button type="button" class="app-btn app-btn--sm app-btn--outline" data-copy-space-code="${escapeHtml(sp.code)}">Copiar código</button>
          </div>
        </article>
      `;
    }).join('');

  const joinedHtml = joinedSpaces
    .map((sp) => `
      <article class="space-card">
        <div class="space-card__head">
          <div>
            <h3 class="space-card__title">${escapeHtml(sp.title || 'Espacio compartido')}</h3>
            <p class="space-card__meta">${Number(sp.questions) || 3} preguntas · Unido</p>
          </div>
          <span class="status-chip status-chip--purple">Unido</span>
        </div>
        <div class="space-card__footer">
          <span class="space-card__code">${escapeHtml(sp.code)}</span>
          <button type="button" class="app-btn app-btn--sm app-btn--outline" data-copy-space-code="${escapeHtml(sp.code)}">Copiar código</button>
        </div>
      </article>
    `).join('');

  grid.innerHTML = createdHtml + joinedHtml;
}

document.getElementById('createdSpacesGrid')?.addEventListener('click', (event) => {
  const copyBtn = event.target.closest('[data-copy-space-code]');
  if (copyBtn) {
    copyCodeToClipboard(copyBtn.dataset.copySpaceCode);
    return;
  }
  if (event.target.closest('#spacesEmptyCreateBtn')) {
    activateContentTab('crear');
  }
});

document.getElementById('goToSpacesTabBtn')?.addEventListener('click', () => {
  renderCreatedSpaces();
  activateContentTab('espacios');
});

document.getElementById('newSpaceShortcutBtn')?.addEventListener('click', () => {
  activateContentTab('crear');
});

/* ——— Debate presencial por discrepancias (HU-045) + Análisis de respuestas abiertas (HU-029) ——— */
const DEBATE_STORAGE_KEY = 'nexia_debate_cards';

const DEBATE_SCENARIOS = {
  discrepancia: [
    {
      id: 'db-1',
      eyebrow: 'DEBATE 1 · DISCREPANCIA 50% / 50%',
      question: '¿Override y overload deberían enseñarse en la misma clase o por separado?',
      context: 'Encuesta preclase dividida exactamente en dos mitades.',
      optionA: 'Opción A: Juntos',
      pctA: 50,
      optionB: 'Opción B: Por separado',
      pctB: 50
    },
    {
      id: 'db-2',
      eyebrow: 'DEBATE 2 · DISCREPANCIA 52% / 48%',
      question: '¿El polimorfismo requiere siempre herencia de clases?',
      context: 'Opinión dividida entre herencia clásica e interfaces.',
      optionA: 'Sí',
      pctA: 52,
      optionB: 'No',
      pctB: 48
    },
    {
      id: 'db-3',
      eyebrow: 'DEBATE 3 · DISCREPANCIA 58% / 42%',
      question: 'Para modelar un sistema de pagos, ¿elegirías clase abstracta o interfaz?',
      context: 'División en criterio de diseño orientado a objetos.',
      optionA: 'Interfaz',
      pctA: 58,
      optionB: 'Clase abstracta',
      pctB: 42
    }
  ],
  consenso: [
    {
      id: 'db-c1',
      eyebrow: 'CONSENSO 96% / 4% · DILEMA HIPOTÉTICO',
      question: 'Dilema: el 96% eligió reutilizar con herencia, ¿qué pasaría si mañana un «PagoCripto» no necesita historial ni reembolso?',
      context: 'Consenso inicial >95%: se introduce contraejemplo para evitar herencia rígida.',
      optionA: 'Opción A (Consenso)',
      pctA: 96,
      optionB: 'Opción B',
      pctB: 4
    },
    {
      id: 'db-c2',
      eyebrow: 'CONSENSO 97% / 3% · DILEMA HIPOTÉTICO',
      question: 'Dilema: el 97% puso @Override siempre, ¿qué ocurre si eliminas un parámetro en la subclase y olvidas la anotación?',
      context: 'Consenso inicial >95%: caso límite para descubrir errores silenciosos de firma.',
      optionA: 'Sí usar @Override',
      pctA: 97,
      optionB: 'No necesaria',
      pctB: 3
    },
    {
      id: 'db-c3',
      eyebrow: 'CONSENSO 98% / 2% · DILEMA HIPOTÉTICO',
      question: 'Dilema: el 98% respondió que una clase abstracta no se instancia, ¿entonces para qué sirve que pueda tener constructor?',
      context: 'Consenso inicial >95%: reto conceptual para profundizar en super().',
      optionA: 'No se instancia',
      pctA: 98,
      optionB: 'Sí se instancia',
      pctB: 2
    }
  ]
};

let currentDebateScenario = 'discrepancia';
let activeDebateCards = [];

function cleanDebateOptionLabel(label) {
  return String(label || '').replace(/\s*(?:[—:]\s*\d+%|\(\d+%\))\s*$/u, '').trim();
}

function renderDebateVotesMarkup(card, large = false) {
  const labelA = cleanDebateOptionLabel(card.optionA);
  const labelB = cleanDebateOptionLabel(card.optionB);
  return `
    <div class="debate-votes${large ? ' debate-votes--large' : ''}">
      <div class="debate-votes__legend">
        <span class="debate-votes__item">
          <span class="debate-votes__dot debate-votes__dot--a" aria-hidden="true"></span>
          ${escapeHtml(labelA)} <strong>(${card.pctA}%)</strong>
        </span>
        <span class="debate-votes__item">
          <span class="debate-votes__dot debate-votes__dot--b" aria-hidden="true"></span>
          ${escapeHtml(labelB)} <strong>(${card.pctB}%)</strong>
        </span>
      </div>
      <div class="debate-votes__track" aria-hidden="true">
        <span class="debate-votes__fill debate-votes__fill--a" style="width:${card.pctA}%"></span>
        <span class="debate-votes__fill debate-votes__fill--b" style="width:${card.pctB}%"></span>
      </div>
    </div>
  `;
}

function renderDebateCards() {
  const grid = document.getElementById('debateGrid');
  const hint = document.getElementById('debateScenarioHint');
  const select = document.getElementById('debateScenarioSelect');
  if (!grid) return;

  if (select) select.value = currentDebateScenario;
  if (activeDebateCards.length === 0) {
    grid.hidden = true;
    grid.innerHTML = '';
    return;
  }

  grid.hidden = false;
  if (hint) {
    hint.textContent = currentDebateScenario === 'consenso'
      ? 'Consenso superior al 95% detectado: la IA generó 3 dilemas hipotéticos listos para proyectar.'
      : 'Discrepancias detectadas en la encuesta preclase: 3 tarjetas de debate listas para proyectar.';
  }

  grid.innerHTML = activeDebateCards.map((d) => `
    <article class="debate-card">
      <p class="debate-card__eyebrow">${escapeHtml(d.eyebrow)}</p>
      <h3>${escapeHtml(d.question)}</h3>
      <p class="debate-card__context">${escapeHtml(d.context)}</p>
      ${renderDebateVotesMarkup(d)}
      <div class="debate-card__actions">
        <button type="button" class="app-btn app-btn--sm app-btn--outline" data-project-debate="${escapeHtml(d.id)}">Proyectar en aula</button>
      </div>
    </article>
  `).join('');
}

function loadDebateState() {
  const stored = readStoredJson(DEBATE_STORAGE_KEY);
  if (stored && Array.isArray(stored.cards) && stored.cards.length > 0) {
    currentDebateScenario = stored.scenario === 'consenso' ? 'consenso' : 'discrepancia';
    activeDebateCards = stored.cards;
  }
  renderDebateCards();
}

document.getElementById('generateDebateBtn')?.addEventListener('click', () => {
  const scenario = document.getElementById('debateScenarioSelect')?.value === 'consenso' ? 'consenso' : 'discrepancia';
  currentDebateScenario = scenario;
  activeDebateCards = DEBATE_SCENARIOS[scenario].map((d) => ({ ...d }));
  try {
    localStorage.setItem(DEBATE_STORAGE_KEY, JSON.stringify({
      scenario: currentDebateScenario,
      cards: activeDebateCards,
      generatedAt: new Date().toISOString()
    }));
  } catch {
    // Ignorar errores de almacenamiento
  }
  renderDebateCards();
  showToast(scenario === 'consenso'
    ? 'Consenso >95%: 3 dilemas hipotéticos generados.'
    : '3 tarjetas de debate por discrepancia listas para proyectar.');
});

document.getElementById('debateGrid')?.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-project-debate]');
  if (!btn) return;
  const card = activeDebateCards.find((c) => c.id === btn.dataset.projectDebate);
  if (!card) return;
  const metaEl = document.getElementById('debateProjectMeta');
  const titleEl = document.getElementById('debateProjectTitle');
  const bodyEl = document.getElementById('debateProjectBody');
  if (metaEl) metaEl.textContent = card.eyebrow;
  if (titleEl) titleEl.textContent = 'Debate en aula · Vista proyector';
  if (bodyEl) {
    bodyEl.innerHTML = `
      <p class="debate-project-question">${escapeHtml(card.question)}</p>
      <p class="chart-card__sub">${escapeHtml(card.context)}</p>
      ${renderDebateVotesMarkup(card, true)}
      <div class="create-actions">
        <button type="button" class="app-btn app-btn--sm app-btn--primary" data-close-modal>Cerrar proyector</button>
      </div>
    `;
  }
  openModal('debateProjectModal');
});

function renderWordCloud() {
  const clusterGrid = document.getElementById('clusterSummaryGrid');
  const cloud = document.getElementById('wordCloud');

  if (clusterGrid) {
    clusterGrid.innerHTML = wordClusters.slice(0, 4).map((cl) => `
      <button type="button" class="cluster-card" data-cluster-id="${escapeHtml(cl.id)}">
        <div class="cluster-card__head">
          <span class="cluster-card__title">${escapeHtml(cl.title)}</span>
          <span class="pill-badge pill-badge--purple">${cl.mentionPct}% menciones</span>
        </div>
        <div class="progress-track"><span class="progress-fill" style="width:${cl.mentionPct}%"></span></div>
        <p class="cluster-card__desc">${escapeHtml(cl.summary)}</p>
      </button>
    `).join('');
  }

  if (cloud) {
    cloud.innerHTML = wordClusters.map((w) => `
      <button type="button" class="word-chip" data-cluster-id="${escapeHtml(w.id)}" data-word="${escapeHtml(w.word)}" style="font-size:${(0.86 + w.mentionPct / 95).toFixed(2)}rem" role="listitem">
        ${escapeHtml(w.word)} <span>${w.mentionPct}%</span>
      </button>
    `).join('');
  }
}

function openClusterDetailModal(clusterId) {
  const cluster = wordClusters.find((w) => w.id === clusterId || w.word === clusterId);
  if (!cluster) return;
  const metaEl = document.getElementById('clusterModalMeta');
  const titleEl = document.getElementById('clusterModalTitle');
  const subEl = document.getElementById('clusterModalSub');
  const listEl = document.getElementById('clusterModalList');

  if (metaEl) metaEl.textContent = `CLÚSTER · ${cluster.mentionPct}% DE MENCIONES (${cluster.count} ESTUDIANTES)`;
  if (titleEl) titleEl.textContent = `“${cluster.word}” — ${cluster.title}`;
  if (subEl) subEl.textContent = cluster.summary;
  if (listEl) {
    listEl.innerHTML = cluster.examples.map((ex, i) => `
      <li>
        <span class="cluster-modal-tag">Anónimo #${i + 1} · ${escapeHtml(ex.source)}</span>
        <p>${escapeHtml(ex.quote)}</p>
      </li>
    `).join('');
  }
  openModal('clusterDetailModal');
}

[document.getElementById('wordCloud'), document.getElementById('clusterSummaryGrid')].forEach((container) => {
  container?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-cluster-id]');
    if (!btn) return;
    openClusterDetailModal(btn.dataset.clusterId);
  });
});

/* ——— Configuración general del curso (Tutor IA, Umbrales y Horario) ——— */
const CONFIG_STORAGE_KEYS = {
  tutor: 'nexia_tutor_style',
  general: 'nexia_teacher_config'
};

const TUTOR_STYLES = {
  socratico: { id: 'socratico', label: 'Método Socrático' },
  directo: { id: 'directo', label: 'Explicación Directa' },
  minerva: { id: 'minerva', label: 'Enfoque Minerva' }
};

let selectedTutorStyle = 'socratico';

function loadTutorStyle() {
  const stored = readStoredJson(CONFIG_STORAGE_KEYS.tutor);
  const styleId = stored?.style && TUTOR_STYLES[stored.style] ? stored.style : 'socratico';
  selectedTutorStyle = styleId;
  applyTutorStyleUI(styleId);
}

function applyTutorStyleUI(styleId) {
  selectedTutorStyle = TUTOR_STYLES[styleId] ? styleId : 'socratico';
  document.querySelectorAll('.tutor-style').forEach((btn) => {
    const active = btn.dataset.tutor === selectedTutorStyle;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', String(active));
  });
  const hint = document.getElementById('tutorStyleHint');
  if (hint) {
    hint.textContent = `Estilo seleccionado: ${TUTOR_STYLES[selectedTutorStyle].label}`;
  }
}

document.querySelectorAll('.tutor-style').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyTutorStyleUI(btn.dataset.tutor);
    try {
      localStorage.setItem(CONFIG_STORAGE_KEYS.tutor, JSON.stringify({
        style: selectedTutorStyle,
        savedAt: new Date().toISOString()
      }));
    } catch (_) {}
    const alertBox = document.getElementById('configSaveAlert');
    if (alertBox) alertBox.hidden = true;
  });
});

document.querySelectorAll('.threshold-range[data-area]').forEach((input) => {
  input.addEventListener('input', () => {
    updateThresholdOutputs();
    const alertBox = document.getElementById('configSaveAlert');
    if (alertBox) alertBox.hidden = true;
  });
});

document.getElementById('logoutDocente')?.addEventListener('click', () => {
  localStorage.removeItem('nexia_role');
  localStorage.removeItem('nexia_user');
});

/* ——— Cierre automático y bloqueo preclase (HU-013) ——— */
const LOCK_STORAGE_KEYS = {
  schedule: 'nexia_preclase_schedule',
  lock: 'nexia_preclase_lock',
  evalDisabled: 'nexia_eval_submit_disabled'
};

const OFFICIAL_SCHEDULES = {
  'poo-lun-08': {
    id: 'poo-lun-08',
    course: 'Programación Orientada a Objetos',
    section: 'Sección A',
    dayName: 'Lunes',
    startTime: '08:00',
    room: 'Aula B-204',
    label: 'POO · Sección A — Lunes 08:00 (Aula B-204)'
  }
};

const WEEKDAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

function getLocalDateString(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDateForWeekday(dayName, baseDate = new Date()) {
  const targetIdx = WEEKDAY_NAMES.indexOf(dayName);
  if (targetIdx < 0) return getLocalDateString(baseDate);
  const currentIdx = baseDate.getDay();
  const offset = (targetIdx - currentIdx + 7) % 7;
  const targetDate = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + offset);
  return getLocalDateString(targetDate);
}

function parseLocalTimestamp(dateStr, timeStr) {
  const dateParts = String(dateStr || '').split('-').map(Number);
  const timeParts = String(timeStr || '').split(':').map(Number);
  if (dateParts.length !== 3 || timeParts.length < 2 || dateParts.some(Number.isNaN) || timeParts.some(Number.isNaN)) {
    const fallback = new Date();
    fallback.setHours(8, 0, 0, 0);
    return fallback.getTime();
  }
  const [y, m, d] = dateParts;
  const [hh, mm] = timeParts;
  return new Date(y, m - 1, d, hh, mm, 0, 0).getTime();
}

function formatClockTime(ms) {
  const d = new Date(ms);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function formatShortTime(ms) {
  const d = new Date(ms);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function formatCountdown(diffMs) {
  const totalSec = Math.max(0, Math.ceil(diffMs / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return hrs > 0 ? `${hrs}h ${mm}m ${ss}s` : `${mm}m ${ss}s`;
}

function readStoredJson(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function createDefaultLockState(nowMs = Date.now()) {
  const preset = OFFICIAL_SCHEDULES['poo-lun-08'];
  return {
    schedule: {
      course: preset.course,
      scheduleId: preset.id,
      dayName: preset.dayName,
      scheduleLabel: `${preset.dayName} · ${preset.startTime}`,
      classDate: getLocalDateString(new Date(nowMs)),
      classStartTime: preset.startTime,
      autoLockEnabled: true,
      syncedWithOfficialSchedule: true,
      lastSyncedAt: new Date(nowMs).toISOString()
    },
    lock: {
      extraMinutes: 0,
      extensionUntilTimestamp: null
    }
  };
}

function loadPreclaseState() {
  const defaults = createDefaultLockState();
  const storedSchedule = readStoredJson(LOCK_STORAGE_KEYS.schedule);
  const storedLock = readStoredJson(LOCK_STORAGE_KEYS.lock);

  const schedule = {
    ...defaults.schedule,
    ...(storedSchedule && typeof storedSchedule === 'object' ? storedSchedule : {})
  };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(schedule.classDate || ''))) {
    schedule.classDate = defaults.schedule.classDate;
  }
  if (!/^\d{2}:\d{2}$/.test(String(schedule.classStartTime || ''))) {
    schedule.classStartTime = defaults.schedule.classStartTime;
  }
  schedule.autoLockEnabled = schedule.autoLockEnabled !== false;
  schedule.syncedWithOfficialSchedule = schedule.syncedWithOfficialSchedule !== false;

  const lock = {
    extraMinutes: Number(storedLock?.extraMinutes) > 0 ? Number(storedLock.extraMinutes) : 0,
    extensionUntilTimestamp: Number(storedLock?.extensionUntilTimestamp) > 0 ? Number(storedLock.extensionUntilTimestamp) : null
  };

  return { schedule, lock };
}

let preclaseState = loadPreclaseState();
let currentLockSnapshot = null;
let lastKnownLockStatus = null;

function computeLockSnapshot(nowMs = Date.now()) {
  const { schedule, lock } = preclaseState;
  const officialStartTimestamp = parseLocalTimestamp(schedule.classDate, schedule.classStartTime);
  const extensionUntil = lock.extensionUntilTimestamp;
  const effectiveCloseTimestamp = extensionUntil
    ? Math.max(officialStartTimestamp, extensionUntil)
    : officialStartTimestamp;

  let status = 'open';
  let isLocked = false;
  let submitEvaluationDisabled = false;
  let lockReason = `Evaluación disponible hasta las ${schedule.classStartTime}.`;

  if (!schedule.autoLockEnabled) {
    status = 'paused';
    lockReason = 'Cierre automático desactivado por el docente.';
  } else if (nowMs >= effectiveCloseTimestamp) {
    status = 'locked';
    isLocked = true;
    submitEvaluationDisabled = true;
    lockReason = lock.extraMinutes > 0
      ? `Finalizó el tiempo adicional (+${lock.extraMinutes} min) a las ${formatShortTime(effectiveCloseTimestamp)}.`
      : `Se alcanzó la hora de inicio oficial (${schedule.classStartTime}).`;
  } else if (extensionUntil && extensionUntil > officialStartTimestamp) {
    status = 'extended';
    lockReason = `Tiempo adicional activo (+${lock.extraMinutes} min) hasta las ${formatShortTime(effectiveCloseTimestamp)}.`;
  }

  return {
    nowMs,
    officialStartTimestamp,
    effectiveCloseTimestamp,
    status,
    isLocked,
    submitEvaluationDisabled,
    lockReason
  };
}

function savePreclasePersistence(snapshot) {
  const { schedule, lock } = preclaseState;
  const schedulePayload = {
    course: schedule.course,
    scheduleId: schedule.scheduleId,
    dayName: schedule.dayName || 'Lunes',
    scheduleLabel: schedule.scheduleLabel,
    classDate: schedule.classDate,
    classStartTime: schedule.classStartTime,
    officialStartTimestamp: snapshot.officialStartTimestamp,
    autoLockEnabled: schedule.autoLockEnabled,
    syncedWithOfficialSchedule: schedule.syncedWithOfficialSchedule,
    lastSyncedAt: schedule.lastSyncedAt
  };

  const lockPayload = {
    status: snapshot.status,
    isLocked: snapshot.isLocked,
    submitEvaluationDisabled: snapshot.submitEvaluationDisabled,
    extraMinutes: lock.extraMinutes,
    extensionUntilTimestamp: lock.extensionUntilTimestamp,
    effectiveCloseTimestamp: snapshot.effectiveCloseTimestamp,
    lockReason: snapshot.lockReason,
    updatedAt: new Date(snapshot.nowMs).toISOString()
  };

  try {
    localStorage.setItem(LOCK_STORAGE_KEYS.schedule, JSON.stringify(schedulePayload));
    localStorage.setItem(LOCK_STORAGE_KEYS.lock, JSON.stringify(lockPayload));
    localStorage.setItem(LOCK_STORAGE_KEYS.evalDisabled, String(snapshot.submitEvaluationDisabled));
  } catch {
    // Ignorar errores de almacenamiento en entornos restringidos
  }
}

function syncScheduleFormInputs() {
  const dayEl = document.getElementById('officialDaySelect');
  const timeEl = document.getElementById('officialTimeInput');
  const toggleEl = document.getElementById('autoLockToggle');

  if (dayEl) dayEl.value = preclaseState.schedule.dayName || 'Lunes';
  if (timeEl) timeEl.value = preclaseState.schedule.classStartTime || '08:00';
  if (toggleEl) toggleEl.checked = preclaseState.schedule.autoLockEnabled;
}

function applyStatusBadge(el, status, extraMinutes) {
  if (!el) return;
  el.classList.remove(
    'lock-status-pill--open',
    'lock-status-pill--extended',
    'lock-status-pill--locked',
    'lock-status-pill--paused'
  );
  if (status === 'locked') {
    el.classList.add('lock-status-pill--locked');
    el.textContent = 'Cerrado';
  } else if (status === 'extended') {
    el.classList.add('lock-status-pill--extended');
    el.textContent = `Extendido (+${extraMinutes} min)`;
  } else if (status === 'paused') {
    el.classList.add('lock-status-pill--paused');
    el.textContent = 'Pausado';
  } else {
    el.classList.add('lock-status-pill--open');
    el.textContent = 'Abierto';
  }
}

function renderPreclaseLockUI(nowMs = Date.now(), { persistOnTransition = true } = {}) {
  const snapshot = computeLockSnapshot(nowMs);
  currentLockSnapshot = snapshot;

  const transitioned = lastKnownLockStatus !== null && lastKnownLockStatus !== snapshot.status;
  if (transitioned && persistOnTransition) {
    savePreclasePersistence(snapshot);
    if (snapshot.status === 'locked') {
      showToast(
        preclaseState.lock.extraMinutes > 0
          ? 'Tiempo adicional finalizado: evaluación bloqueada para alumnos.'
          : 'Hora de inicio alcanzada: «Enviar evaluación» deshabilitado.'
      );
    }
  }
  lastKnownLockStatus = snapshot.status;

  const { schedule, lock } = preclaseState;
  const card = document.getElementById('preclaseLockCard');
  if (card) {
    card.classList.remove('lock-card--open', 'lock-card--extended', 'lock-card--locked', 'lock-card--paused');
    card.classList.add(`lock-card--${snapshot.status}`);
  }

  applyStatusBadge(document.getElementById('lockStatusBadge'), snapshot.status, lock.extraMinutes);
  applyStatusBadge(document.getElementById('configLockBadge'), snapshot.status, lock.extraMinutes);

  const scheduleDisplay = document.getElementById('lockScheduleDisplay');
  if (scheduleDisplay) {
    scheduleDisplay.textContent = `${schedule.scheduleLabel}`;
  }

  const syncDisplay = document.getElementById('lockSyncDisplay');
  if (syncDisplay) {
    const syncTime = Date.parse(schedule.lastSyncedAt);
    const syncLabel = Number.isFinite(syncTime) ? formatShortTime(syncTime) : schedule.classStartTime;
    syncDisplay.textContent = schedule.syncedWithOfficialSchedule
      ? `Sincronizado (${schedule.classDate}) · ${syncLabel}`
      : `Ajuste manual (${schedule.classDate})`;
  }

  const timerDisplay = document.getElementById('lockTimerDisplay');
  if (timerDisplay) {
    if (snapshot.status === 'open' || snapshot.status === 'extended') {
      timerDisplay.textContent = `Cierra en ${formatCountdown(snapshot.effectiveCloseTimestamp - nowMs)}`;
    } else {
      timerDisplay.textContent = `Reloj: ${formatClockTime(nowMs)}`;
    }
  }

  const deadlineDisplay = document.getElementById('lockDeadlineDisplay');
  if (deadlineDisplay) {
    if (snapshot.status === 'locked') {
      deadlineDisplay.textContent = `Cerrado desde las ${formatShortTime(snapshot.effectiveCloseTimestamp)}`;
    } else if (snapshot.status === 'extended') {
      deadlineDisplay.textContent = `Cierre extendido a las ${formatShortTime(snapshot.effectiveCloseTimestamp)}`;
    } else if (snapshot.status === 'paused') {
      deadlineDisplay.textContent = 'Sin cierre automático activo';
    } else {
      deadlineDisplay.textContent = `Cierre oficial: ${schedule.classStartTime} (reloj ${formatClockTime(nowMs)})`;
    }
  }

  const studentBtnDisplay = document.getElementById('lockStudentBtnDisplay');
  if (studentBtnDisplay) {
    studentBtnDisplay.textContent = snapshot.submitEvaluationDisabled
      ? 'Deshabilitado automáticamente'
      : 'Habilitado';
  }

  const extraSummary = document.getElementById('lockExtraSummary');
  if (extraSummary) {
    extraSummary.textContent = lock.extraMinutes > 0
      ? `Tiempo adicional otorgado: +${lock.extraMinutes} min`
      : 'Sin tiempo adicional otorgado';
  }

  const hasExtra = lock.extraMinutes > 0 || Boolean(lock.extensionUntilTimestamp);
  const resetBtn = document.getElementById('resetLockBtn');
  if (resetBtn) resetBtn.disabled = !hasExtra;

  const livePill = document.getElementById('liveUpdatePill');
  if (livePill) {
    livePill.classList.toggle('live-pill--locked', snapshot.isLocked);
    const label = snapshot.isLocked ? 'Evaluación bloqueada' : 'Actualización en vivo';
    if (livePill.dataset.statusLabel !== label) {
      livePill.dataset.statusLabel = label;
      livePill.innerHTML = `<span class="live-pill__dot" aria-hidden="true"></span>${label}`;
    }
  }

  const configHint = document.getElementById('configLockStatusHint');
  if (configHint) {
    configHint.textContent = `${snapshot.lockReason} El estado se sincroniza automáticamente con la vista del estudiante.`;
  }
}

function commitLockUpdate(toastMessage) {
  const snapshot = computeLockSnapshot(Date.now());
  savePreclasePersistence(snapshot);
  lastKnownLockStatus = snapshot.status;
  renderPreclaseLockUI(snapshot.nowMs, { persistOnTransition: false });
  if (toastMessage) showToast(toastMessage);
}

function grantExtraTime(minutes) {
  const extra = Math.min(120, Math.max(1, Math.round(Number(minutes) || 0)));
  if (!extra) return;

  if (!preclaseState.schedule.autoLockEnabled) {
    showToast('El cierre automático está pausado; el cuestionario ya está habilitado.');
    return;
  }

  const nowMs = Date.now();
  const officialStart = parseLocalTimestamp(
    preclaseState.schedule.classDate,
    preclaseState.schedule.classStartTime
  );
  const currentDeadline = Math.max(
    officialStart,
    Number(preclaseState.lock.extensionUntilTimestamp) || 0
  );
  const anchor = nowMs < currentDeadline ? currentDeadline : nowMs;

  preclaseState.lock.extensionUntilTimestamp = anchor + extra * 60 * 1000;
  preclaseState.lock.extraMinutes += extra;

  commitLockUpdate(
    `Tiempo adicional otorgado (+${extra} min). «Enviar evaluación» habilitado hasta las ${formatShortTime(preclaseState.lock.extensionUntilTimestamp)}.`
  );
}

function resetToOfficialSchedule() {
  preclaseState.lock = {
    extraMinutes: 0,
    extensionUntilTimestamp: null
  };
  commitLockUpdate('Acceso restablecido al horario oficial de la sesión.');
}

function saveAllConfiguration() {
  // 1. Estilo del Tutor IA
  const tutorInfo = TUTOR_STYLES[selectedTutorStyle] || TUTOR_STYLES.socratico;

  // 2. Umbrales cognitivos (solo lectura base, sin material nuevo si supera el corte)
  const nextThresholds = readThresholdsFromInputs();
  thresholdState = nextThresholds;
  syncThresholdInputs();
  saveThresholdPersistence();
  renderThresholdsAll(currentModuleKey);

  // 3. Horario oficial de clase
  const dayEl = document.getElementById('officialDaySelect');
  const timeEl = document.getElementById('officialTimeInput');
  const toggleEl = document.getElementById('autoLockToggle');
  const nextDay = dayEl?.value || preclaseState.schedule.dayName || 'Lunes';
  const nextTime = timeEl?.value || preclaseState.schedule.classStartTime || '08:00';
  const nextAutoLock = toggleEl ? Boolean(toggleEl.checked) : true;
  const nextDate = getDateForWeekday(nextDay);

  preclaseState.schedule = {
    ...preclaseState.schedule,
    scheduleId: 'custom',
    dayName: nextDay,
    scheduleLabel: `${nextDay} · ${nextTime}`,
    classDate: nextDate,
    classStartTime: nextTime,
    autoLockEnabled: nextAutoLock,
    syncedWithOfficialSchedule: true,
    lastSyncedAt: new Date().toISOString()
  };
  preclaseState.lock = { extraMinutes: 0, extensionUntilTimestamp: null };
  commitLockUpdate();

  // Persistir estilo de tutor y resumen general en localStorage
  const savedAt = new Date().toISOString();
  const minList = `${nextThresholds.thresholds.comprension}% / ${nextThresholds.thresholds.aplicacion}% / ${nextThresholds.thresholds.analisis}% / ${nextThresholds.thresholds.recuerdo}%`;
  try {
    localStorage.setItem(CONFIG_STORAGE_KEYS.tutor, JSON.stringify({
      style: tutorInfo.id,
      label: tutorInfo.label,
      updatedAt: savedAt
    }));
    localStorage.setItem(CONFIG_STORAGE_KEYS.general, JSON.stringify({
      tutorStyle: tutorInfo.id,
      tutorLabel: tutorInfo.label,
      thresholds: nextThresholds.thresholds,
      schedule: {
        dayName: nextDay,
        classDate: nextDate,
        classStartTime: nextTime,
        autoLockEnabled: nextAutoLock
      },
      savedAt
    }));
  } catch {
    // Ignorar errores de almacenamiento en entornos restringidos
  }

  const alertBox = document.getElementById('configSaveAlert');
  const alertDetail = document.getElementById('configSaveAlertDetail');
  if (alertDetail) {
    alertDetail.textContent = `Tutor: ${tutorInfo.label} · Mínimos: ${minList} · Sesión: ${nextDay} ${nextTime}.`;
  }
  if (alertBox) alertBox.hidden = false;
  showToast('Configuración guardada correctamente.');
}

document.getElementById('saveAllConfigBtn')?.addEventListener('click', saveAllConfiguration);

['officialDaySelect', 'officialTimeInput', 'autoLockToggle'].forEach((id) => {
  document.getElementById(id)?.addEventListener('change', () => {
    const alertBox = document.getElementById('configSaveAlert');
    if (alertBox) alertBox.hidden = true;
  });
});

document.querySelectorAll('[data-grant-extra]').forEach((btn) => {
  btn.addEventListener('click', () => {
    grantExtraTime(Number(btn.dataset.grantExtra));
  });
});

document.getElementById('resetLockBtn')?.addEventListener('click', resetToOfficialSchedule);

/* ——— Controles UX: modal de sesión y sub-pestañas de Panel preclase ——— */
document.getElementById('openSessionTimeModalBtn')?.addEventListener('click', () => {
  openModal('sessionTimeModal');
});

document.getElementById('modalGoConfigScheduleBtn')?.addEventListener('click', () => {
  closeModals();
});

function initSubtabGroup({ tabs, panels, tabKey, panelKey, storageKey, validTabs, defaultTab, onActivate }) {
  function activate(targetTab, { persist = true } = {}) {
    const safeTab = validTabs.has(targetTab) ? targetTab : defaultTab;
    tabs.forEach((tab) => {
      const active = tab.dataset[tabKey] === safeTab;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    panels.forEach((panel) => {
      const active = panel.dataset[panelKey] === safeTab;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
    if (persist) {
      try {
        localStorage.setItem(storageKey, safeTab);
      } catch {
        // Ignorar errores de almacenamiento
      }
    }
    if (onActivate) onActivate(safeTab);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab.dataset[tabKey]));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const nextIndex = event.key === 'ArrowRight'
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
      const nextTab = tabs[nextIndex];
      activate(nextTab.dataset[tabKey]);
      nextTab.focus();
    });
  });

  return activate;
}

const activatePreclaseTab = initSubtabGroup({
  tabs: document.querySelectorAll('[data-preclase-tab]'),
  panels: document.querySelectorAll('[data-preclase-panel]'),
  tabKey: 'preclaseTab',
  panelKey: 'preclasePanel',
  storageKey: PRECLASE_UI_STORAGE_KEYS.tab,
  validTabs: new Set(['diagnostico', 'estudiantes']),
  defaultTab: 'diagnostico'
});

const activateContentTab = initSubtabGroup({
  tabs: document.querySelectorAll('[data-content-tab]'),
  panels: document.querySelectorAll('[data-content-panel]'),
  tabKey: 'contentTab',
  panelKey: 'contentPanel',
  storageKey: MICROMODULES_STORAGE_KEYS.contentTab,
  validTabs: new Set(['crear', 'espacios', 'unirse']),
  defaultTab: 'crear',
  onActivate: (tab) => {
    if (tab === 'espacios') renderCreatedSpaces();
  }
});

const ANALITICA_TAB_STORAGE_KEY = 'nexia_analitica_active_tab';
activateAnaliticaTab = initSubtabGroup({
  tabs: document.querySelectorAll('[data-analitica-tab]'),
  panels: document.querySelectorAll('[data-analitica-panel]'),
  tabKey: 'analiticaTab',
  panelKey: 'analiticaPanel',
  storageKey: ANALITICA_TAB_STORAGE_KEY,
  validTabs: new Set(['respuestas', 'tendencia']),
  defaultTab: 'respuestas',
  onActivate: (tab) => {
    if (tab === 'tendencia') renderTrendChart();
  }
});

function getStoredValueOrDefault(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

window.addEventListener('storage', (event) => {
  if (event.key === LOCK_STORAGE_KEYS.schedule || event.key === LOCK_STORAGE_KEYS.lock) {
    preclaseState = loadPreclaseState();
    syncScheduleFormInputs();
    renderPreclaseLockUI(Date.now(), { persistOnTransition: false });
  }
  if (event.key === THRESHOLD_STORAGE_KEYS.thresholds || event.key === THRESHOLD_STORAGE_KEYS.policy) {
    thresholdState = loadThresholdState();
    syncThresholdInputs();
    renderThresholdsAll(currentModuleKey);
  }
  if (event.key === ACTIVITY_PLAN_STORAGE_KEY) {
    plannedActivityIds = loadPlannedActivityIds();
    renderActivities();
  }
  if (event.key === MICROMODULES_STORAGE_KEYS.draft || event.key === MICROMODULES_STORAGE_KEYS.published) {
    micromoduleState = loadMicromodulesState();
    renderDocUploadState();
  }
  if (event.key === EVAL_STORAGE_KEYS.draft || event.key === EVAL_STORAGE_KEYS.published || event.key === EVAL_STORAGE_KEYS.spaces) {
    evalDraftState = loadEvalState();
    renderDraftQuestions();
    renderCreatedSpaces();
  }
  if (event.key === CONFIG_STORAGE_KEYS.tutor) {
    loadTutorStyle();
  }
  if (event.key === DEBATE_STORAGE_KEY) {
    loadDebateState();
  }
  if (event.key === ANALITICA_TAB_STORAGE_KEY && typeof activateAnaliticaTab === 'function') {
    activateAnaliticaTab(getStoredValueOrDefault(ANALITICA_TAB_STORAGE_KEY, 'respuestas'), { persist: false });
  }
});

/* Init */
const topbarDateEl = document.getElementById('topbarDate');
if (topbarDateEl) topbarDateEl.textContent = formatSpanishToday();
micromoduleState = loadMicromodulesState();
evalDraftState = loadEvalState();
loadTutorStyle();
syncThresholdInputs();
saveThresholdPersistence();
renderStudents();
renderModule(getStoredValueOrDefault(PRECLASE_UI_STORAGE_KEYS.module, 'todos'));
activatePreclaseTab(getStoredValueOrDefault(PRECLASE_UI_STORAGE_KEYS.tab, 'diagnostico'), { persist: false });
function renderDocDifficultySummary() {
  const el = document.getElementById('docDifficultySummary');
  if (!el) return;
  const raw = readStoredJson('nexia_module_difficulty');
  const list = Array.isArray(raw) ? raw : [];
  if (list.length === 0) {
    el.textContent = 'DIFICULTAD PERCIBIDA DEL GRUPO: Regular (sin valoraciones nuevas)';
    return;
  }
  const avg = list.reduce((sum, item) => sum + (Number(item.score) || 2), 0) / list.length;
  let label = 'Regular';
  if (avg <= 1.4) label = 'Fácil';
  else if (avg <= 2.2) label = 'Regular';
  else if (avg <= 2.6) label = 'Regular–Difícil';
  else label = 'Difícil';
  el.textContent = `DIFICULTAD PERCIBIDA DEL GRUPO: ${label} (${list.length} ${list.length === 1 ? 'valoración' : 'valoraciones'})`;
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (ev) => {
    if (ev.key === 'nexia_module_difficulty') renderDocDifficultySummary();
  });
}

/* ── Espacios compartidos › Unirse con código (HU-049 completo) ── */
const docStudentLogic = window.NexiaStudentLogic || null;
const spaceCodeInput = document.getElementById('spaceCodeInput');
const spaceFoundCard = document.getElementById('spaceFoundCard');
const spaceCodeNotFound = document.getElementById('spaceCodeNotFound');
const spaceFoundTitle = document.getElementById('spaceFoundTitle');
const spaceFoundCourse = document.getElementById('spaceFoundCourse');
const spaceFoundMeta = document.getElementById('spaceFoundMeta');
const spaceJoinContinueBtn = document.getElementById('spaceJoinContinueBtn');
const spaceFoundJoinBtn = document.getElementById('spaceFoundJoinBtn');
const docJoinedQuizPanel = document.getElementById('docJoinedQuizPanel');
const docJoinedQuizTitle = document.getElementById('docJoinedQuizTitle');
const docJoinedQuizProgress = document.getElementById('docJoinedQuizProgress');
const docJoinedQuizCodeBadge = document.getElementById('docJoinedQuizCodeBadge');
const docJoinedQuizQuestionBox = document.getElementById('docJoinedQuizQuestionBox');
const docJoinedQuizPrompt = document.getElementById('docJoinedQuizPrompt');
const docJoinedQuizOptions = document.getElementById('docJoinedQuizOptions');
const docJoinedQuizNextBtn = document.getElementById('docJoinedQuizNextBtn');
const docJoinedQuizResultBox = document.getElementById('docJoinedQuizResultBox');
const docJoinedQuizScoreText = document.getElementById('docJoinedQuizScoreText');
const docJoinedQuizWeakAreas = document.getElementById('docJoinedQuizWeakAreas');

let docJoinedSpace = null;
let docJoinedQIndex = 0;
let docJoinedAnswers = [];

function updateDocSpaceLookup() {
  if (!docStudentLogic || !spaceCodeInput) return null;
  const found = docStudentLogic.lookupSpaceByCode(spaceCodeInput.value, typeof localStorage !== 'undefined' ? localStorage : null);
  if (found) {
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

function renderDocJoinedQuestion() {
  if (!docJoinedSpace || !docJoinedQuizPanel) return;
  const questions = Array.isArray(docJoinedSpace.exerciseQuestions) ? docJoinedSpace.exerciseQuestions : [];
  if (docJoinedQIndex >= questions.length) {
    const res = docStudentLogic && typeof docStudentLogic.evaluateSpaceResults === 'function'
      ? docStudentLogic.evaluateSpaceResults(docJoinedSpace.code, docJoinedAnswers)
      : { correct: docJoinedAnswers.length, total: Math.max(1, questions.length), accuracyPct: 80, weakAreas: ['Comprensión'] };
    if (docJoinedQuizQuestionBox) docJoinedQuizQuestionBox.hidden = true;
    if (docJoinedQuizResultBox) docJoinedQuizResultBox.hidden = false;
    if (docJoinedQuizScoreText) docJoinedQuizScoreText.textContent = `Resultado: ${res.correct} de ${res.total} (${res.accuracyPct} %)`;
    if (docJoinedQuizWeakAreas) {
      docJoinedQuizWeakAreas.innerHTML = res.weakAreas
        .map((a) => `<li><span class="check-circle" aria-hidden="true">!</span><span>${escapeHtml(a)}</span></li>`)
        .join('');
    }
    return;
  }

  const q = questions[docJoinedQIndex];
  if (docJoinedQuizQuestionBox) docJoinedQuizQuestionBox.hidden = false;
  if (docJoinedQuizResultBox) docJoinedQuizResultBox.hidden = true;
  if (docJoinedQuizProgress) docJoinedQuizProgress.textContent = `Pregunta ${docJoinedQIndex + 1} de ${questions.length}`;
  if (docJoinedQuizPrompt) docJoinedQuizPrompt.textContent = q.question;
  if (docJoinedQuizNextBtn) {
    docJoinedQuizNextBtn.disabled = true;
    docJoinedQuizNextBtn.textContent = docJoinedQIndex === questions.length - 1 ? 'Finalizar →' : 'Siguiente pregunta →';
  }
  if (docJoinedQuizOptions) {
    docJoinedQuizOptions.innerHTML = q.options
      .map((opt, idx) => `<button type="button" class="quiz-option" data-doc-q-opt="${idx}">${escapeHtml(opt)}</button>`)
      .join('');
  }
}

function startDocJoinedSpace(found) {
  if (!found) return;
  if (docStudentLogic && typeof docStudentLogic.recordJoinedSpace === 'function') {
    docStudentLogic.recordJoinedSpace(found, typeof localStorage !== 'undefined' ? localStorage : null);
  }
  renderCreatedSpaces();
  docJoinedSpace = found;
  docJoinedQIndex = 0;
  docJoinedAnswers = [];
  if (docJoinedQuizPanel) docJoinedQuizPanel.hidden = false;
  if (docJoinedQuizTitle) docJoinedQuizTitle.textContent = found.title;
  if (docJoinedQuizCodeBadge) docJoinedQuizCodeBadge.textContent = found.code;
  navigateToView('doc-espacio-ejercicio');
  renderDocJoinedQuestion();
  showToast(`Te uniste al espacio «${found.title}» (código ${found.code}).`);
}

if (spaceCodeInput) {
  spaceCodeInput.addEventListener('input', updateDocSpaceLookup);
}
if (spaceJoinContinueBtn) {
  spaceJoinContinueBtn.addEventListener('click', () => {
    const found = updateDocSpaceLookup();
    if (found) startDocJoinedSpace(found);
    else showToast('Ingresa un código válido (ej. NX4821 o NX7392).');
  });
}
if (spaceFoundJoinBtn) {
  spaceFoundJoinBtn.addEventListener('click', () => {
    const found = updateDocSpaceLookup();
    if (found) startDocJoinedSpace(found);
  });
}
if (docJoinedQuizOptions) {
  docJoinedQuizOptions.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-doc-q-opt]');
    if (!btn) return;
    const idx = Number(btn.dataset.docQOpt);
    docJoinedAnswers[docJoinedQIndex] = idx;
    docJoinedQuizOptions.querySelectorAll('[data-doc-q-opt]').forEach((el, i) => {
      el.classList.toggle('is-selected', i === idx);
    });
    if (docJoinedQuizNextBtn) docJoinedQuizNextBtn.disabled = false;
  });
}
if (docJoinedQuizNextBtn) {
  docJoinedQuizNextBtn.addEventListener('click', () => {
    docJoinedQIndex += 1;
    renderDocJoinedQuestion();
  });
}

document.getElementById('endClassSessionBtn')?.addEventListener('click', () => {
  try {
    localStorage.setItem('nexia_postclass_unlocked', 'true');
    const lockObj = readStoredJson(PRECLASE_LOCK_STORAGE_KEY) || {};
    lockObj.classEnded = true;
    lockObj.isLocked = false;
    localStorage.setItem(PRECLASE_LOCK_STORAGE_KEY, JSON.stringify(lockObj));
  } catch (_) {}
  showToast('Clase presencial finalizada. Desafío Postclase habilitado para estudiantes.');
});

renderDocDifficultySummary();
loadMediaState();
activateContentTab(getStoredValueOrDefault(MICROMODULES_STORAGE_KEYS.contentTab, 'crear'), { persist: false });
activateAnaliticaTab(getStoredValueOrDefault(ANALITICA_TAB_STORAGE_KEY, 'respuestas'), { persist: false });
renderCriticalPrioritizationCard();
renderActivities();
loadDebateState();
renderTrendChart();
renderWordCloud();
renderDocUploadState();
saveEvalState();
renderDraftQuestions();
renderCreatedSpaces();
syncScheduleFormInputs();
savePreclasePersistence(computeLockSnapshot(Date.now()));
renderPreclaseLockUI(Date.now(), { persistOnTransition: false });
setInterval(() => renderPreclaseLockUI(Date.now()), 1000);
