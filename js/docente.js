/* Panel docente NexIA — HU01–HU16 */

const views = document.querySelectorAll('.app-view');
const sidebarButtons = document.querySelectorAll('.sidebar-nav__btn');
const bottomNavButtons = document.querySelectorAll('.bottom-nav__btn');
const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
const appSidebar = document.getElementById('appSidebar');
const appSidebarToggle = document.getElementById('appSidebarToggle');
const desktopSidebarToggle = document.getElementById('desktopSidebarToggle');

function navigateToView(targetViewId) {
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

  bottomNavButtons.forEach((btn) => {
    const isActive = btn.dataset.navGroup === activeGroup;
    btn.classList.toggle('is-active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  if (appSidebar) appSidebar.classList.remove('is-open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-nav-target]');
  if (!trigger) return;
  const targetViewId = trigger.dataset.navTarget;
  if (targetViewId) navigateToView(targetViewId);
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

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModals() {
  document.querySelectorAll('.doc-modal').forEach((m) => { m.hidden = true; });
  document.body.style.overflow = '';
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
  { week: 'S1', value: 92, topic: 'Introducción a OOP' },
  { week: 'S2', value: 88, topic: 'Clases y objetos' },
  { week: 'S3', value: 84, topic: 'Encapsulamiento' },
  { week: 'S4', value: 79, topic: 'Constructores' },
  { week: 'S5', value: 81, topic: 'Relaciones' },
  { week: 'S6', value: 74, topic: 'Herencia I' },
  { week: 'S7', value: 71, topic: 'Herencia II' },
  { week: 'S8', value: 78, topic: 'Polimorfismo' }
];

const wordClusters = [
  { word: 'polimorfismo', count: 18, examples: ['“No sé si es lo mismo que overload…”', '“En el ejemplo del animal me perdí.”'] },
  { word: 'confuso', count: 12, examples: ['“La lectura estuvo densa en la parte media.”', '“Necesito un ejemplo más simple.”'] },
  { word: 'ejemplo', count: 11, examples: ['“El snippet del perro/gato ayudó.”', '“Quiero más casos prácticos.”'] },
  { word: 'override', count: 9, examples: ['“¿Siempre hay que poner la anotación?”'] },
  { word: 'abstracto', count: 8, examples: ['“¿Se puede crear un objeto abstracto?”'] },
  { word: 'claro', count: 7, examples: ['“La intro de herencia sí se entendió.”'] }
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
  if (!list) return;

  const averages = computeGroupAreaAverages(moduleKey);
  const rows = Object.values(COGNITIVE_AREAS)
    .map((area) => {
      const actual = averages[area.key] ?? 0;
      const min = thresholdState.thresholds[area.key] ?? 60;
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
      return { area, actual, min, gap, rowCls, badgeCls, badgeLabel };
    })
    .sort((a, b) => b.gap - a.gap);

  if (subtitle) {
    const label = moduleData[moduleKey]?.label || 'Todos los módulos';
    subtitle.textContent = `${label} · Comparado frente al mínimo configurado por área`;
  }

  list.innerHTML = rows.map((r) => `
    <div class="heat-row ${r.rowCls}">
      <div>
        <p class="heat-row__label">${r.area.label}</p>
        <p class="heat-row__meta">Mín. ${r.min}% · Actual ${r.actual}%</p>
      </div>
      <span class="heat-badge ${r.badgeCls}">${r.badgeLabel}</span>
    </div>
  `).join('');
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

if (sendReminderBtn) {
  sendReminderBtn.addEventListener('click', () => {
    const selected = [...document.querySelectorAll('.lagging-check:checked')];
    const ids = selected.length
      ? selected.map((c) => Number(c.value))
      : students.filter((s) => s.status === 'sin-iniciar').map((s) => s.id);
    const names = students.filter((s) => ids.includes(s.id)).map((s) => s.name);
    document.getElementById('reminderRecipients').textContent =
      `Destinatarios en CCO (${names.length}): ${names.join(', ')}`;
    openModal('reminderModal');
  });
}

document.getElementById('confirmReminderBtn')?.addEventListener('click', () => {
  closeModals();
  showToast('Recordatorio enviado en copia oculta (CCO).');
});

/* ——— Filtro módulo HU06 + errores HU01/HU14 ——— */
function renderModule(key) {
  currentModuleKey = moduleData[key] ? key : 'todos';
  const data = moduleData[currentModuleKey];
  document.getElementById('kpiParticipacion').textContent = data.participacion;
  document.getElementById('kpiParticipacionFoot').textContent = data.participacionFoot;
  document.getElementById('kpiComprension').textContent = data.comprension;
  document.getElementById('kpiCriticos').textContent = data.criticos;
  document.getElementById('chartModuleLabel').textContent = data.label;

  const bars = document.getElementById('errorBars');
  bars.innerHTML = data.bars.map((b) => {
    const cls = b.error >= 60 ? 'progress-fill--danger' : b.error >= 40 ? 'progress-fill--warn' : '';
    return `
      <button type="button" class="topic-bar-item topic-bar-item--clickable" data-concept="${b.key}">
        <div class="topic-bar-item__head"><span>${b.name}</span><span class="space-code-text">${b.error}% error</span></div>
        <div class="progress-track"><span class="progress-fill ${cls}" style="width:${b.error}%"></span></div>
      </button>`;
  }).join('');

  document.getElementById('executivePoints').innerHTML =
    data.executive.map((item) => `<li>${item}</li>`).join('');

  document.getElementById('conceptBreakdown').hidden = true;
  renderCognitiveHeat(currentModuleKey);
  if (typeof renderActivities === 'function') {
    renderActivities();
  }
}

let activeBreakdownConcept = '';

document.getElementById('moduleFilter')?.addEventListener('change', (e) => {
  renderModule(e.target.value);
});

document.getElementById('errorBars')?.addEventListener('click', (event) => {
  const item = event.target.closest('[data-concept]');
  if (!item) return;
  const key = item.dataset.concept;
  activeBreakdownConcept = key;
  const details = conceptDetails[key] || [];
  const box = document.getElementById('conceptBreakdown');
  const conceptName = item.querySelector('span')?.textContent || CONCEPT_LABELS[key] || key;
  document.getElementById('conceptBreakdownTitle').textContent = `Desglose: ${conceptName}`;
  document.getElementById('conceptBreakdownList').innerHTML = details.map((d) => `<li>${d}</li>`).join('');
  const jumpBtn = document.getElementById('breakdownActivitiesBtn');
  if (jumpBtn) {
    jumpBtn.textContent = `Ver actividades para ${CONCEPT_LABELS[key] || conceptName} →`;
  }
  box.hidden = false;
});

document.getElementById('breakdownActivitiesBtn')?.addEventListener('click', () => {
  if (!activeBreakdownConcept) return;
  const conceptSelect = document.getElementById('activityConcept');
  const durationSelect = document.getElementById('activityDuration');
  if (conceptSelect) conceptSelect.value = activeBreakdownConcept;
  if (durationSelect) durationSelect.value = '20-30';
  onlyRecommendedActivities = false;
  renderActivities();
  navigateToView('actividades');
});

/* ——— Export HU05 ——— */
document.getElementById('exportReportBtn')?.addEventListener('click', () => {
  document.getElementById('exportFeedback').hidden = true;
  openModal('exportModal');
});

document.querySelectorAll('[data-export]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const format = btn.dataset.export;
    const feedback = document.getElementById('exportFeedback');
    const course = 'Programación Orientada a Objetos';
    const date = '26/11/2026';
    const assimilation = document.getElementById('kpiComprension')?.textContent || '64%';
    feedback.hidden = false;
    feedback.textContent = format === 'pdf'
      ? `PDF generado: ${course} · ${date} · Asimilación ${assimilation} · detalle por alumno.`
      : `Excel generado: ${course} · ${date} · Asimilación ${assimilation} · filas por alumno.`;
    showToast(`Reporte ${format.toUpperCase()} listo para descarga (demo).`);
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
  if (foot && liveExtra % 3 === 0) {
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
        <button type="button" class="app-btn app-btn--sm app-btn--muted" data-open-activity="${a.id}">Ver detalle</button>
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

/* ——— Tendencia HU07 ——— */
function renderTrendChart() {
  const svg = document.getElementById('trendChart');
  if (!svg) return;
  const w = 640;
  const h = 280;
  const pad = { t: 24, r: 24, b: 40, l: 48 };
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const maxY = 100;
  const points = trendWeeks.map((d, i) => {
    const x = pad.l + (i / (trendWeeks.length - 1)) * innerW;
    const y = pad.t + innerH - (d.value / maxY) * innerH;
    return { ...d, x, y };
  });

  const grid = [0, 25, 50, 75, 100].map((v) => {
    const y = pad.t + innerH - (v / maxY) * innerH;
    return `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="#E4E7EF" /><text x="${pad.l - 10}" y="${y + 4}" text-anchor="end" class="trend-axis">${v}%</text>`;
  }).join('');

  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const dots = points.map((p, i) => `
    <circle class="trend-dot" data-week-index="${i}" cx="${p.x}" cy="${p.y}" r="7" fill="#5558F5" stroke="#fff" stroke-width="2" />
  `).join('');
  const labels = points.map((p) => `<text x="${p.x}" y="${h - 12}" text-anchor="middle" class="trend-axis">${p.week}</text>`).join('');

  svg.innerHTML = `
    ${grid}
    <path d="${line}" fill="none" stroke="#5558F5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    ${dots}
    ${labels}
  `;

  const tooltip = document.getElementById('trendTooltip');
  svg.querySelectorAll('.trend-dot').forEach((dot) => {
    dot.addEventListener('mouseenter', (e) => {
      const d = points[Number(dot.dataset.weekIndex)];
      tooltip.hidden = false;
      tooltip.innerHTML = `<strong>${d.week}: ${d.value}%</strong><br>${d.topic}`;
      const rect = svg.getBoundingClientRect();
      tooltip.style.left = `${e.clientX - rect.left + 12}px`;
      tooltip.style.top = `${e.clientY - rect.top - 12}px`;
    });
    dot.addEventListener('mouseleave', () => { tooltip.hidden = true; });
  });
}

/* ——— Carga de documentos y generación de micromódulos HU-023 ——— */
const MICROMODULES_STORAGE_KEYS = {
  draft: 'nexia_micromodules_draft',
  published: 'nexia_published_micromodules'
};
const MAX_DOC_UPLOAD_BYTES = 15 * 1024 * 1024;
const ALLOWED_DOC_EXTENSIONS = new Set(['pdf', 'docx']);
const ALLOWED_DOC_MIMES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
]);
const AI_SUMMARY_DELAY_MS = 1200;

let micromoduleState = {
  file: null,
  topic: 'Herencia y polimorfismo',
  cards: [],
  published: false,
  publishedAt: null,
  updatedAt: null
};
let editingMicromoduleId = null;
let micromoduleTimer = null;
let isSummarizingDoc = false;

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
      message: 'El documento supera el límite de 15 MB. Sube un archivo más compacto.'
    };
  }
  return { valid: true, ext: resolvedExt };
}

function loadMicromodulesState() {
  const storedDraft = readStoredJson(MICROMODULES_STORAGE_KEYS.draft);
  const storedPublished = readStoredJson(MICROMODULES_STORAGE_KEYS.published);
  const base = {
    file: null,
    topic: document.getElementById('moduleTitleInput')?.value.trim() || 'Herencia y polimorfismo',
    cards: [],
    published: false,
    publishedAt: null,
    updatedAt: null
  };
  if (!storedDraft || typeof storedDraft !== 'object') return base;

  const cards = Array.isArray(storedDraft.cards)
    ? storedDraft.cards.filter((c) => c && typeof c.title === 'string').map((c, idx) => ({
      id: String(c.id || `mm-${idx + 1}`),
      title: String(c.title).trim(),
      summary: String(c.summary || '').trim(),
      takeaway: String(c.takeaway || '').trim(),
      minutes: Math.max(1, Math.min(20, Number(c.minutes) || 2))
    }))
    : [];

  return {
    file: storedDraft.file && storedDraft.file.name ? storedDraft.file : null,
    topic: String(storedDraft.topic || base.topic).trim() || base.topic,
    cards,
    published: Boolean(storedDraft.published || storedPublished?.published),
    publishedAt: storedDraft.publishedAt || storedPublished?.publishedAt || null,
    updatedAt: storedDraft.updatedAt || null
  };
}

function saveMicromodulesState() {
  const payload = {
    file: micromoduleState.file,
    topic: micromoduleState.topic,
    cards: micromoduleState.cards,
    published: micromoduleState.published,
    publishedAt: micromoduleState.publishedAt,
    updatedAt: micromoduleState.updatedAt || new Date().toISOString()
  };
  try {
    localStorage.setItem(MICROMODULES_STORAGE_KEYS.draft, JSON.stringify(payload));
    const publishedPayload = micromoduleState.published
      ? {
        published: true,
        publishedAt: micromoduleState.publishedAt || new Date().toISOString(),
        topic: micromoduleState.topic,
        fileName: micromoduleState.file?.name || 'Documento docente',
        fileExt: micromoduleState.file?.ext || 'pdf',
        cards: micromoduleState.cards
      }
      : { published: false, topic: micromoduleState.topic, cards: [] };
    localStorage.setItem(MICROMODULES_STORAGE_KEYS.published, JSON.stringify(publishedPayload));
  } catch {
    // Ignorar errores de almacenamiento en entornos restringidos
  }
}

function buildMicromodulesFromMaterial({ topic, fileName, ext }) {
  const cleanTopic = topic.trim() || 'Conceptos clave del módulo';
  const sourceLabel = `${fileName} (${ext.toUpperCase()})`;
  const normalized = cleanTopic.toLowerCase();
  const isPooDefault =
    normalized.includes('polimorf') ||
    normalized.includes('herencia') ||
    normalized.includes('sobreescrit') ||
    normalized.includes('override') ||
    normalized.includes('abstract');

  if (isPooDefault) {
    return [
      {
        id: 'mm-1',
        title: '1. Herencia y reutilización',
        summary: `Extraído de ${sourceLabel}: una subclase hereda atributos y comportamiento de la clase padre usando una relación «es-un» sin duplicar lógica.`,
        takeaway: 'Usa super() cuando necesites inicializar o extender el constructor padre.',
        minutes: 2
      },
      {
        id: 'mm-2',
        title: '2. Polimorfismo en tiempo de ejecución',
        summary: 'El mismo mensaje o llamada de método ejecuta implementaciones distintas según la instancia concreta en runtime (late binding).',
        takeaway: 'No confundir polimorfismo (runtime) con sobrecarga de métodos (compile-time).',
        minutes: 3
      },
      {
        id: 'mm-3',
        title: '3. Reglas de sobreescritura (@Override)',
        summary: 'Para sobreescribir correctamente en la subclase se debe conservar exactamente el nombre y los parámetros de la firma heredada.',
        takeaway: '@Override permite que el compilador detecte errores de firma antes de ejecutar.',
        minutes: 2
      },
      {
        id: 'mm-4',
        title: '4. Clases abstractas vs. interfaces',
        summary: 'Una clase abstracta comparte estado y código base parcial (no se instancia); una interfaz define contratos de capacidad entre clases.',
        takeaway: 'Pregunta clave previa: ¿necesitas compartir implementación o solo comportamiento común?',
        minutes: 2
      }
    ];
  }

  return [
    {
      id: 'mm-1',
      title: `1. Idea central de ${cleanTopic}`,
      summary: `Síntesis generada desde ${sourceLabel}: define el propósito principal de ${cleanTopic} y los elementos mínimos necesarios para aplicarlo.`,
      takeaway: `Comprender qué problema resuelve ${cleanTopic} antes de memorizar detalles.`,
      minutes: 2
    },
    {
      id: 'mm-2',
      title: `2. Reglas clave y distinciones`,
      summary: `Resume las condiciones, propiedades o criterios que diferencian ${cleanTopic} frente a conceptos cercanos analizados en el documento.`,
      takeaway: `Contrastar dos casos límite ayuda a fijar las reglas de ${cleanTopic}.`,
      minutes: 3
    },
    {
      id: 'mm-3',
      title: `3. Caso práctico guiado`,
      summary: `Ejemplo paso a paso extraído del material base para observar cómo evoluciona ${cleanTopic} desde el planteamiento hasta el resultado.`,
      takeaway: 'Seguir la traza completa reduce errores mecánicos en la autoevaluación.',
      minutes: 3
    },
    {
      id: 'mm-4',
      title: `4. Error frecuente a evitar`,
      summary: `Punto de atención detectado en ${cleanTopic}: evita confundir su definición formal con atajos o suposiciones incorrectas.`,
      takeaway: 'Checklist rápido antes de responder preguntas preclase sobre este tema.',
      minutes: 2
    }
  ];
}

function setDocUploadError(message) {
  const errEl = document.getElementById('docUploadError');
  if (!errEl) return;
  if (message) {
    errEl.textContent = message;
    errEl.hidden = false;
  } else {
    errEl.textContent = '';
    errEl.hidden = true;
  }
}

function setAiProcessingUI(processing, detailMessage) {
  isSummarizingDoc = processing;
  const loaderEl = document.getElementById('docAiProcessing');
  const titleEl = document.getElementById('docAiProcessingTitle');
  const subEl = document.getElementById('docAiProcessingSub');
  const genBtn = document.getElementById('generateMicromodulesBtn');
  const selectBtn = document.getElementById('selectDocFileBtn');
  const sampleBtn = document.getElementById('loadSamplePdfBtn');

  if (loaderEl) loaderEl.hidden = !processing;
  if (titleEl) titleEl.textContent = 'La IA está resumiendo tu material';
  if (subEl && detailMessage) subEl.textContent = detailMessage;
  if (genBtn) genBtn.disabled = processing;
  if (selectBtn) selectBtn.disabled = processing;
  if (sampleBtn) sampleBtn.disabled = processing;
  renderDocTopStatus();
}

function renderDocTopStatus() {
  const topStatus = document.getElementById('micromoduleTopStatus');
  if (!topStatus) return;
  topStatus.classList.remove('status-chip--purple', 'status-chip--mint', 'status-chip--amber');

  if (isSummarizingDoc) {
    topStatus.classList.add('status-chip--amber');
    topStatus.textContent = 'Procesando documento…';
  } else if (micromoduleState.cards.length > 0 && micromoduleState.published) {
    topStatus.classList.add('status-chip--mint');
    topStatus.textContent = `Publicado · ${micromoduleState.cards.length} tarjetas`;
  } else if (micromoduleState.cards.length > 0) {
    topStatus.classList.add('status-chip--amber');
    topStatus.textContent = `Borrador · ${micromoduleState.cards.length} tarjetas`;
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
  const titleEl = document.getElementById('micromodulesDraftTitle');
  const subEl = document.getElementById('micromodulesDraftSub');
  const publishBadge = document.getElementById('micromodulesPublishBadge');
  const publishBtn = document.getElementById('publishMicromodulesBtn');
  if (!draftWrap || !grid) return;

  const hasCards = micromoduleState.cards.length > 0;
  draftWrap.hidden = !hasCards;
  if (!hasCards) {
    grid.innerHTML = '';
    return;
  }

  if (titleEl) {
    titleEl.textContent = `Micromódulos: ${micromoduleState.topic}`;
  }
  if (subEl) {
    const sourceText = micromoduleState.file ? ` desde «${micromoduleState.file.name}»` : '';
    subEl.textContent = `${micromoduleState.cards.length} tarjeta(s) breve(s) generada(s)${sourceText}.`;
  }
  if (publishBadge) {
    publishBadge.classList.remove('status-chip--amber', 'status-chip--mint');
    publishBadge.classList.add(micromoduleState.published ? 'status-chip--mint' : 'status-chip--amber');
    publishBadge.textContent = micromoduleState.published ? 'Publicado para alumnos' : 'Borrador privado';
  }
  if (publishBtn) {
    publishBtn.textContent = micromoduleState.published ? 'Actualizar publicación' : 'Publicar micromódulos';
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
            <label class="form-label" for="editSummary-${escapeHtml(card.id)}">Resumen condensado</label>
            <textarea id="editSummary-${escapeHtml(card.id)}" class="form-textarea" rows="3" data-micro-field="summary">${escapeHtml(card.summary)}</textarea>
            <label class="form-label" for="editTakeaway-${escapeHtml(card.id)}">Idea clave</label>
            <input type="text" id="editTakeaway-${escapeHtml(card.id)}" class="form-input" data-micro-field="takeaway" value="${escapeHtml(card.takeaway)}">
            <label class="form-label" for="editMinutes-${escapeHtml(card.id)}">Lectura (min)</label>
            <input type="number" id="editMinutes-${escapeHtml(card.id)}" class="form-input" min="1" max="20" data-micro-field="minutes" value="${Number(card.minutes) || 2}">
          </div>
          <div class="create-actions">
            <button type="button" class="app-btn app-btn--sm app-btn--primary" data-save-micro="${escapeHtml(card.id)}">Guardar tarjeta</button>
            <button type="button" class="app-btn app-btn--sm app-btn--outline" data-cancel-edit-micro>Cancelar</button>
          </div>
        </article>
      `;
    }

    return `
      <article class="micromodule-card" data-micro-id="${escapeHtml(card.id)}">
        <div class="micromodule-card__head">
          <div class="micromodule-card__badges">
            <span class="pill-badge pill-badge--purple">Tarjeta ${index + 1}</span>
            <span class="status-chip status-chip--mint">${Number(card.minutes) || 2} min</span>
          </div>
          <div class="micromodule-card__actions">
            <button type="button" class="app-btn app-btn--sm app-btn--outline" data-edit-micro="${escapeHtml(card.id)}">Editar</button>
            <button type="button" class="app-btn app-btn--sm app-btn--muted" data-delete-micro="${escapeHtml(card.id)}" aria-label="Quitar ${escapeHtml(card.title)}">Quitar</button>
          </div>
        </div>
        <h3 class="micromodule-card__title">${escapeHtml(card.title)}</h3>
        <p class="micromodule-card__summary">${escapeHtml(card.summary)}</p>
        ${card.takeaway ? `<p class="micromodule-card__takeaway"><strong>Idea clave:</strong> ${escapeHtml(card.takeaway)}</p>` : ''}
      </article>
    `;
  }).join('');
}

function renderDocUploadState() {
  const topicInput = document.getElementById('moduleTitleInput');
  if (topicInput && micromoduleState.topic && document.activeElement !== topicInput) {
    topicInput.value = micromoduleState.topic;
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
  micromoduleState.published = false;
  micromoduleState.updatedAt = new Date().toISOString();

  const topicInput = document.getElementById('moduleTitleInput');
  if (topicInput && !topicInput.value.trim()) {
    const inferredTopic = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
    if (inferredTopic) {
      topicInput.value = inferredTopic;
      micromoduleState.topic = inferredTopic;
    }
  }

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
  const topicInput = document.getElementById('moduleTitleInput');
  if (topicInput && !topicInput.value.trim()) {
    topicInput.value = 'Herencia y polimorfismo';
    micromoduleState.topic = 'Herencia y polimorfismo';
  }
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
  if (!file) return;
  handleIncomingDocument(file);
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
  micromoduleState.updatedAt = new Date().toISOString();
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

  if (!topic) {
    setDocUploadError('Indica primero el tema del módulo para enfocar el resumen de la IA.');
    topicInput?.focus();
    return;
  }
  if (!micromoduleState.file) {
    setDocUploadError('Sube un archivo PDF o DOCX (o usa la guía de ejemplo) antes de resumir.');
    return;
  }

  setDocUploadError('');
  micromoduleState.topic = topic;
  editingMicromoduleId = null;

  setAiProcessingUI(
    true,
    `Procesando «${micromoduleState.file.name}» (${micromoduleState.file.ext.toUpperCase()}) para el tema «${topic}»…`
  );

  micromoduleTimer = setTimeout(() => {
    micromoduleTimer = null;
    micromoduleState.cards = buildMicromodulesFromMaterial({
      topic,
      fileName: micromoduleState.file.name,
      ext: micromoduleState.file.ext
    });
    micromoduleState.published = false;
    micromoduleState.publishedAt = null;
    micromoduleState.updatedAt = new Date().toISOString();
    setAiProcessingUI(false);
    saveMicromodulesState();
    renderDocUploadState();
    showToast(`Vista previa lista: ${micromoduleState.cards.length} micromódulos breves en borrador.`);
  }, AI_SUMMARY_DELAY_MS);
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
    const nextMinutes = Number(cardEl.querySelector('[data-micro-field="minutes"]')?.value) || 2;

    if (!nextTitle || !nextSummary) {
      showToast('El título y el resumen breve son obligatorios.');
      return;
    }

    card.title = nextTitle;
    card.summary = nextSummary;
    card.takeaway = nextTakeaway;
    card.minutes = Math.max(1, Math.min(20, Math.round(nextMinutes)));
    micromoduleState.updatedAt = new Date().toISOString();
    editingMicromoduleId = null;
    saveMicromodulesState();
    renderDocUploadState();
    showToast('Tarjeta actualizada en el borrador.');
    return;
  }

  const delBtn = event.target.closest('[data-delete-micro]');
  if (delBtn) {
    const id = delBtn.dataset.deleteMicro;
    const idx = micromoduleState.cards.findIndex((c) => c.id === id);
    if (idx >= 0) {
      micromoduleState.cards.splice(idx, 1);
      if (editingMicromoduleId === id) editingMicromoduleId = null;
      if (micromoduleState.cards.length === 0) micromoduleState.published = false;
      micromoduleState.updatedAt = new Date().toISOString();
      saveMicromodulesState();
      renderDocUploadState();
      showToast('Tarjeta eliminada del borrador.');
    }
  }
});

document.getElementById('addMicromoduleCardBtn')?.addEventListener('click', () => {
  const nextIdx = micromoduleState.cards.length + 1;
  const newCard = {
    id: `mm-${Date.now()}`,
    title: `${nextIdx}. Concepto adicional de ${micromoduleState.topic || 'la sesión'}`,
    summary: 'Escribe aquí la síntesis breve de este concepto para reforzar el aprendizaje preclase.',
    takeaway: 'Punto clave a recordar antes de clase.',
    minutes: 2
  };
  micromoduleState.cards.push(newCard);
  editingMicromoduleId = newCard.id;
  micromoduleState.updatedAt = new Date().toISOString();
  saveMicromodulesState();
  renderDocUploadState();
});

document.getElementById('publishMicromodulesBtn')?.addEventListener('click', () => {
  if (micromoduleState.cards.length === 0) {
    showToast('Genera al menos una tarjeta breve antes de publicar.');
    return;
  }
  editingMicromoduleId = null;
  micromoduleState.published = true;
  micromoduleState.publishedAt = new Date().toISOString();
  micromoduleState.updatedAt = micromoduleState.publishedAt;
  saveMicromodulesState();
  renderDocUploadState();
  showToast('Micromódulos publicados. Ya están disponibles para la vista del estudiante.');
});

document.getElementById('syncNotesFromMicroBtn')?.addEventListener('click', () => {
  const notesEl = document.getElementById('moduleNotes');
  if (!notesEl || micromoduleState.cards.length === 0) return;
  previousNotes = notesEl.value;
  notesEl.value = micromoduleState.cards
    .map((c) => `• ${c.title}: ${c.summary}`)
    .join('\n\n');
  const undoBtn = document.getElementById('undoRewriteBtn');
  if (undoBtn) undoBtn.disabled = false;
  showToast('Resumen de micromódulos pasado a «Apuntes o texto fuente».');
});

document.getElementById('generateQuizFromDocBtn')?.addEventListener('click', () => {
  prepareNewEvalDraftFromTopic();
  showToast('Cuestionario borrador generado desde tu material.');
});

/* ——— Crear contenido HU10, HU12, HU13 ——— */
let previousNotes = '';
document.getElementById('rewriteLevelBtn')?.addEventListener('click', () => {
  const notes = document.getElementById('moduleNotes');
  const level = document.getElementById('complexityLevel').value;
  previousNotes = notes.value;
  const rewrites = {
    basico: 'Piensa en el polimorfismo como un control remoto universal: el mismo botón “hablar” hace que el perro ladre y el gato maúlle. No es lo mismo que tener varios botones distintos (eso sería sobrecarga).',
    intermedio: 'El polimorfismo permite que un mismo mensaje produzca comportamientos distintos según la clase receptora. No confundir con la sobrecarga de métodos, que ocurre en tiempo de compilación.',
    tecnico: 'El polimorfismo de subtipo se resuelve mediante late binding / dispatch dinámico sobre la vtable. La sobrecarga (overloading) es ad-hoc y se resuelve en compile-time; no debe confundirse con el override.'
  };
  notes.value = rewrites[level];
  document.getElementById('undoRewriteBtn').disabled = false;
  const hint = document.getElementById('rewriteHint');
  hint.hidden = false;
  hint.textContent = `Material reescrito a nivel ${level}.`;
});

document.getElementById('undoRewriteBtn')?.addEventListener('click', () => {
  if (!previousNotes) return;
  document.getElementById('moduleNotes').value = previousNotes;
  document.getElementById('undoRewriteBtn').disabled = true;
  document.getElementById('rewriteHint').textContent = 'Cambio deshecho.';
});

document.getElementById('previewMediaBtn')?.addEventListener('click', () => {
  const url = document.getElementById('mediaUrlInput').value.trim();
  const preview = document.getElementById('mediaPreview');
  const frame = document.getElementById('mediaPreviewFrame');
  if (!url) {
    showToast('Pega una URL de YouTube, Spotify o Vimeo.');
    return;
  }

  let embed = '';
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    const idMatch = url.match(/(?:v=|youtu\.be\/)([\w-]{6,})/);
    const id = idMatch ? idMatch[1] : 'dQw4w9WgXcQ';
    embed = `<iframe src="https://www.youtube.com/embed/${id}" title="Vista previa YouTube" allowfullscreen loading="lazy" data-track-play="youtube"></iframe>`;
  } else if (url.includes('spotify.com')) {
    embed = `<div class="media-fallback"><strong>Spotify</strong><p>${url}</p><button type="button" class="app-btn app-btn--sm app-btn--primary" data-track-click="spotify">Registrar inicio de reproducción</button></div>`;
  } else if (url.includes('vimeo.com')) {
    const id = url.split('/').pop();
    embed = `<iframe src="https://player.vimeo.com/video/${id}" title="Vista previa Vimeo" allowfullscreen loading="lazy" data-track-play="vimeo"></iframe>`;
  } else {
    embed = `<div class="media-fallback"><strong>Recurso externo</strong><p>${url}</p></div>`;
  }

  frame.innerHTML = embed;
  preview.hidden = false;
  showToast('Vista previa lista · tracking de interacción activo.');
});

document.getElementById('mediaPreview')?.addEventListener('click', (e) => {
  if (e.target.closest('[data-track-click], [data-track-play]')) {
    showToast('Interacción registrada en el reporte de analítica.');
  }
});

document.getElementById('generateFlashcardsBtn')?.addEventListener('click', () => {
  const draft = document.getElementById('flashcardsDraft');
  const grid = document.getElementById('flashDraftGrid');
  const topicLower = (micromoduleState.topic || '').toLowerCase();
  const isCustomMicro =
    micromoduleState.cards.length > 0 &&
    !topicLower.includes('polimorf') &&
    !topicLower.includes('herencia');

  const cards = isCustomMicro
    ? micromoduleState.cards.slice(0, 4).map((c) => ({
      front: c.title.replace(/^\d+\.\s*/, ''),
      back: c.takeaway || c.summary
    }))
    : [
      { front: 'Polimorfismo', back: 'Misma interfaz, comportamientos distintos según el tipo concreto.' },
      { front: 'Sobreescritura', back: 'Redefinir en la subclase un método heredado con la misma firma.' },
      { front: 'Clase abstracta', back: 'No se instancia; puede declarar métodos abstractos a implementar.' }
    ];

  grid.innerHTML = cards.map((c, i) => `
    <div class="flash-draft-card">
      <label class="form-label">Anverso</label>
      <input class="form-input flash-front" data-i="${i}" value="${escapeHtml(c.front)}">
      <label class="form-label">Reverso</label>
      <textarea class="form-textarea flash-back" data-i="${i}" rows="2">${escapeHtml(c.back)}</textarea>
    </div>
  `).join('');
  draft.hidden = false;
  showToast('Flashcards generadas como borrador editable.');
});

document.getElementById('publishFlashcardsBtn')?.addEventListener('click', () => {
  showToast('Flashcards publicadas en el módulo del alumno.');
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
  const isDefaultPoo =
    !topic ||
    topicLower.includes('polimorf') ||
    topicLower.includes('herencia') ||
    topicLower.includes('sobreescrit');

  if (isDefaultPoo) {
    return { topic: topic || 'Herencia y polimorfismo', questions: cloneDefaultQuestions() };
  }

  const firstMicro = micromoduleState.cards[0];
  return {
    topic,
    questions: [
      {
        id: 'q1',
        text: `Sobre ${topic}: ¿cuál es el propósito principal descrito en el material base?`,
        options: [
          firstMicro?.takeaway || `Estructurar y resolver correctamente casos clave de ${topic}`,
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
  evalDraftState.approved = true;
  evalDraftState.visibleToStudents = true;
  evalDraftState.hasUnpublishedChanges = false;
  evalDraftState.publishedAt = new Date().toISOString();
  evalDraftState.updatedAt = evalDraftState.publishedAt;
  saveEvalState();
  renderDraftQuestions();
  showToast(`Evaluación aprobada y publicada. Código único: ${evalDraftState.joinCode}`);
});

document.getElementById('unpublishSpaceBtn')?.addEventListener('click', () => {
  evalDraftState.visibleToStudents = false;
  evalDraftState.approved = false;
  evalDraftState.hasUnpublishedChanges = false;
  evalDraftState.updatedAt = new Date().toISOString();
  saveEvalState();
  renderDraftQuestions();
  showToast('Espacio ocultado. Volvió a estado borrador privado.');
});

document.getElementById('copySpaceCodeBtn')?.addEventListener('click', async () => {
  const code = document.getElementById('spaceJoinCode').textContent;
  try {
    await navigator.clipboard.writeText(code);
    showToast('Código copiado.');
  } catch {
    showToast(`Código: ${code}`);
  }
});

/* ——— Analítica HU11 + HU16 ——— */
function renderWordCloud() {
  const cloud = document.getElementById('wordCloud');
  if (!cloud) return;
  cloud.innerHTML = wordClusters.map((w) => `
    <button type="button" class="word-chip" data-word="${w.word}" style="font-size:${0.85 + w.count / 20}rem" role="listitem">
      ${w.word} <span>${w.count}</span>
    </button>
  `).join('');
}

document.getElementById('wordCloud')?.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-word]');
  if (!chip) return;
  const cluster = wordClusters.find((w) => w.word === chip.dataset.word);
  const box = document.getElementById('clusterExamples');
  document.getElementById('clusterExamplesTitle').textContent = `Ejemplos anónimos · “${cluster.word}”`;
  document.getElementById('clusterExamplesList').innerHTML =
    cluster.examples.map((ex) => `<li>${ex}</li>`).join('');
  box.hidden = false;
});

document.getElementById('generateDebateBtn')?.addEventListener('click', () => {
  const grid = document.getElementById('debateGrid');
  grid.hidden = false;
  grid.innerHTML = `
    <article class="debate-card">
      <p class="debate-card__eyebrow">DEBATE 1 · DIVISIÓN 52% / 48%</p>
      <h3>¿El polimorfismo requiere siempre herencia?</h3>
      <div class="debate-votes"><span style="width:52%">Sí — 52%</span><span style="width:48%">No — 48%</span></div>
    </article>
    <article class="debate-card">
      <p class="debate-card__eyebrow">DEBATE 2 · DIVISIÓN 50% / 50%</p>
      <h3>¿Override y overload deberían enseñarse juntos o por separado?</h3>
      <div class="debate-votes"><span style="width:50%">Juntos — 50%</span><span style="width:50%">Separados — 50%</span></div>
    </article>
    <article class="debate-card">
      <p class="debate-card__eyebrow">DEBATE 3 · DIVISIÓN 61% / 39%</p>
      <h3>¿Preferirías interfaces o clases abstractas para modelar un “pago”?</h3>
      <div class="debate-votes"><span style="width:61%">Interfaces — 61%</span><span style="width:39%">Abstractas — 39%</span></div>
    </article>
  `;
  showToast('3 tarjetas de debate listas para proyectar.');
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
    el.textContent = 'Bloqueado · Clase iniciada';
  } else if (status === 'extended') {
    el.classList.add('lock-status-pill--extended');
    el.textContent = `Tiempo adicional (+${extraMinutes} min)`;
  } else if (status === 'paused') {
    el.classList.add('lock-status-pill--paused');
    el.textContent = 'Bloqueo pausado';
  } else {
    el.classList.add('lock-status-pill--open');
    el.textContent = 'Abierto · Preclase activa';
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

const preclaseTabs = document.querySelectorAll('[data-preclase-tab]');
const preclasePanels = document.querySelectorAll('[data-preclase-panel]');

function activatePreclaseTab(targetTab) {
  preclaseTabs.forEach((tab) => {
    const active = tab.dataset.preclaseTab === targetTab;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  preclasePanels.forEach((panel) => {
    const active = panel.dataset.preclasePanel === targetTab;
    panel.hidden = !active;
    panel.classList.toggle('is-active', active);
  });
}

preclaseTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    activatePreclaseTab(tab.dataset.preclaseTab);
  });
  tab.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const nextIndex = event.key === 'ArrowRight'
      ? (index + 1) % preclaseTabs.length
      : (index - 1 + preclaseTabs.length) % preclaseTabs.length;
    const nextTab = preclaseTabs[nextIndex];
    activatePreclaseTab(nextTab.dataset.preclaseTab);
    nextTab.focus();
  });
});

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
  if (event.key === EVAL_STORAGE_KEYS.draft || event.key === EVAL_STORAGE_KEYS.published) {
    evalDraftState = loadEvalState();
    renderDraftQuestions();
  }
  if (event.key === CONFIG_STORAGE_KEYS.tutor) {
    loadTutorStyle();
  }
});

/* Init */
micromoduleState = loadMicromodulesState();
evalDraftState = loadEvalState();
loadTutorStyle();
syncThresholdInputs();
saveThresholdPersistence();
renderStudents();
renderModule('todos');
renderCriticalPrioritizationCard();
renderActivities();
renderTrendChart();
renderWordCloud();
renderDocUploadState();
saveEvalState();
renderDraftQuestions();
syncScheduleFormInputs();
savePreclasePersistence(computeLockSnapshot(Date.now()));
renderPreclaseLockUI(Date.now(), { persistOnTransition: false });
setInterval(() => renderPreclaseLockUI(Date.now()), 1000);
