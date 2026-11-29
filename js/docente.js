/* Panel docente NexIA — multi-curso · HU01–HU16 */

const views = document.querySelectorAll('.app-view');
const sidebarButtons = document.querySelectorAll('.sidebar-nav__btn');
const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
const breadcrumbRoot = document.getElementById('breadcrumbRoot');
const appSidebar = document.getElementById('appSidebar');
const appSidebarToggle = document.getElementById('appSidebarToggle');
const desktopSidebarToggle = document.getElementById('desktopSidebarToggle');

const COURSE_VIEWS = new Set([
  'panel-preclase',
  'actividades',
  'tendencia',
  'crear-contenido',
  'borrador-eval',
  'analitica',
  'configuracion'
]);

const COURSE_STORAGE_KEY = 'nexia_docente_curso';

/* ——— Cursos independientes ——— */
const courses = [
  {
    id: 'poo',
    name: 'Herencia y polimorfismo',
    category: 'PROGRAMACIÓN',
    subject: 'Programación Orientada a Objetos',
    code: 'NX4821',
    description: 'Descubre cómo las clases comparten y transforman comportamientos.',
    totalStudents: 24,
    weekLabel: 'Semana 8',
    preview: {
      kind: 'dark',
      title: 'JavaScript · POO',
      lines: [
        'class Animal { hablar() { … } }',
        'class Perro extends Animal {',
        '  hablar() { return "Guau"; }',
        '}'
      ]
    },
    avatars: [
      { initial: 'A', tone: 'purple' },
      { initial: 'M', tone: 'mint' },
      { initial: 'L', tone: 'purple' }
    ],
    recommend: {
      title: 'Prioriza polimorfismo y sobreescritura',
      text: 'NexIA seleccionó 3 dinámicas alineadas a los errores detectados esta semana.'
    },
    contentDefaults: {
      title: 'Herencia y polimorfismo',
      notes: 'El polimorfismo permite que un mismo mensaje produzca comportamientos distintos según la clase receptora. No confundir con la sobrecarga de métodos.'
    },
    moduleOptions: [
      { value: 'todos', label: 'Ver Todos' },
      { value: 'm1', label: 'M1 · Herencia' },
      { value: 'm2', label: 'M2 · Polimorfismo' },
      { value: 'm3', label: 'M3 · Sobreescritura' },
      { value: 'm4', label: 'M4 · Clases abstractas' }
    ],
    activityConcepts: [
      { value: 'todos', label: 'Todos' },
      { value: 'polimorfismo', label: 'Polimorfismo' },
      { value: 'sobreescritura', label: 'Sobreescritura' },
      { value: 'herencia', label: 'Herencia' },
      { value: 'abstractas', label: 'Clases abstractas' }
    ],
    students: [
      { id: 1, name: 'Ana Quispe', status: 'completado', score: 92, time: '18 min', correct: 9, incorrect: 1, hints: 1, fails: ['Ninguna crítica'] },
      { id: 2, name: 'Luis Mendoza', status: 'completado', score: 55, time: '24 min', correct: 5, incorrect: 5, hints: 3, fails: ['Polimorfismo Q4', 'Sobreescritura Q7'] },
      { id: 3, name: 'María Torres', status: 'en-proceso', score: 40, time: '11 min', correct: 2, incorrect: 3, hints: 2, fails: ['Clases abstractas'] },
      { id: 4, name: 'Carlos Ruiz', status: 'sin-iniciar', score: null, time: '—', correct: 0, incorrect: 0, hints: 0, fails: [] },
      { id: 5, name: 'Elena Vargas', status: 'sin-iniciar', score: null, time: '—', correct: 0, incorrect: 0, hints: 0, fails: [] },
      { id: 6, name: 'Diego Paredes', status: 'completado', score: 78, time: '16 min', correct: 8, incorrect: 2, hints: 1, fails: ['Polimorfismo Q4'] },
      { id: 7, name: 'Sofía León', status: 'sin-iniciar', score: null, time: '—', correct: 0, incorrect: 0, hints: 0, fails: [] },
      { id: 8, name: 'Pedro Salas', status: 'completado', score: 61, time: '21 min', correct: 6, incorrect: 4, hints: 2, fails: ['Sobreescritura Q9'] }
    ],
    moduleData: {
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
        bars: [
          { name: 'Métodos abstractos', error: 44, key: 'abstractas' },
          { name: 'Vs interfaces', error: 39, key: 'abstractas' }
        ],
        executive: [
          '<strong>Abstract vs interface:</strong> cuándo elegir cada una en el diseño.'
        ]
      }
    },
    conceptDetails: {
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
    },
    activities: [
      {
        id: 'a1',
        title: 'Mapa de polimorfismo en vivo',
        duration: '20-30',
        concept: 'polimorfismo',
        recommended: true,
        objective: 'Diferenciar polimorfismo de sobrecarga con ejemplos del grupo.',
        steps: ['Proyectar 2 snippets ambiguos', 'Votación rápida A/B', 'Debatir por qué el binding es dinámico', 'Cierre con regla mnemotécnica'],
        resources: ['Pizarra', 'Proyector', 'Snippets NX-POO-04']
      },
      {
        id: 'a2',
        title: 'Detective de @Override',
        duration: '20-30',
        concept: 'sobreescritura',
        recommended: true,
        objective: 'Detectar firmas incorrectas que rompen la sobreescritura.',
        steps: ['Entregar 4 métodos rotos', 'Parejas corrigen la firma', 'Comparten 1 error típico', 'Checklist de override'],
        resources: ['Hojas impresas', 'Temporizador 5 min']
      },
      {
        id: 'a3',
        title: 'Árbol de herencia colaborativo',
        duration: '20-30',
        concept: 'herencia',
        recommended: false,
        objective: 'Construir una jerarquía coherente a partir de un dominio cotidiano.',
        steps: ['Elegir dominio (vehículos/animales)', 'Pegar clases en mural', 'Validar relaciones is-a', 'Reflexión 3 min'],
        resources: ['Post-its', 'Marcadores']
      },
      {
        id: 'a4',
        title: 'Caso: ¿abstract o interface?',
        duration: '20-30',
        concept: 'abstractas',
        recommended: true,
        objective: 'Decidir el artefacto correcto según el diseño.',
        steps: ['Presentar 3 escenarios', 'Voto individual', 'Confrontar con rúbrica', 'Síntesis docente'],
        resources: ['Rúbrica de diseño', 'Slides 2–3']
      }
    ],
    trendWeeks: [
      { week: 'S1', value: 92, comprehension: 88, topic: 'Introducción a OOP', milestone: false },
      { week: 'S2', value: 88, comprehension: 85, topic: 'Clases y objetos', milestone: false },
      { week: 'S3', value: 84, comprehension: 80, topic: 'Encapsulamiento', milestone: true },
      { week: 'S4', value: 79, comprehension: 76, topic: 'Constructores', milestone: false },
      { week: 'S5', value: 81, comprehension: 78, topic: 'Relaciones', milestone: false },
      { week: 'S6', value: 74, comprehension: 70, topic: 'Herencia I', milestone: true },
      { week: 'S7', value: 71, comprehension: 66, topic: 'Herencia II', milestone: false },
      { week: 'S8', value: 78, comprehension: 64, topic: 'Polimorfismo', milestone: true }
    ],
    analytics: {
      responses: 86,
      tone: 'Mixto',
      toneBreakdown: [
        { label: 'duda', value: 42 },
        { label: 'claro', value: 31 },
        { label: 'confuso', value: 27 }
      ],
      activeShare: '67%',
      alerts: [
        '14 estudiantes aún confunden polimorfismo con sobrecarga.',
        'La palabra “confuso” aparece sobre todo en la mitad de la lectura.',
        'Proyecta un debate sobre override vs overload en los primeros 10 min.'
      ],
      discourse: [
        { name: 'Ana Quispe', posts: 6, topic: 'Herencia', intensity: 92 },
        { name: 'Luis Mendoza', posts: 4, topic: 'Polimorfismo', intensity: 70 },
        { name: 'Diego Paredes', posts: 3, topic: 'Override', intensity: 58 },
        { name: 'María Torres', posts: 2, topic: 'Abstractas', intensity: 41 },
        { name: 'Carlos Ruiz', posts: 0, topic: '—', intensity: 0 }
      ]
    },
    wordClusters: [
      { word: 'polimorfismo', count: 18, examples: ['“No sé si es lo mismo que overload…”', '“En el ejemplo del animal me perdí.”'] },
      { word: 'confuso', count: 12, examples: ['“La lectura estuvo densa en la parte media.”', '“Necesito un ejemplo más simple.”'] },
      { word: 'ejemplo', count: 11, examples: ['“El snippet del perro/gato ayudó.”', '“Quiero más casos prácticos.”'] },
      { word: 'override', count: 9, examples: ['“¿Siempre hay que poner la anotación?”'] },
      { word: 'abstracto', count: 8, examples: ['“¿Se puede crear un objeto abstracto?”'] },
      { word: 'claro', count: 7, examples: ['“La intro de herencia sí se entendió.”'] }
    ],
    draftQuestions: [
      {
        id: 'q1',
        text: '¿Qué diferencia al polimorfismo de la sobrecarga?',
        options: ['El momento de resolución (runtime vs compile-time)', 'Ambos son exactamente iguales', 'Solo existe en interfaces', 'No requiere herencia']
      },
      {
        id: 'q2',
        text: '¿Cuándo se usa una clase abstracta?',
        options: ['Cuando hay comportamiento parcial compartido', 'Para instanciar objetos genéricos', 'Solo en lenguajes funcionales', 'Nunca junto a interfaces']
      },
      {
        id: 'q3',
        text: 'La anotación @Override sirve para…',
        options: ['Detectar errores de firma al sobreescribir', 'Marcar métodos privados', 'Habilitar sobrecarga', 'Crear clases abstractas']
      }
    ],
    debates: [
      { split: '52% / 48%', yesLabel: 'Sí — 52%', noLabel: 'No — 48%', yes: 52, no: 48, title: '¿El polimorfismo requiere siempre herencia?' },
      { split: '50% / 50%', yesLabel: 'Juntos — 50%', noLabel: 'Separados — 50%', yes: 50, no: 50, title: '¿Override y overload deberían enseñarse juntos o por separado?' },
      { split: '61% / 39%', yesLabel: 'Interfaces — 61%', noLabel: 'Abstractas — 39%', yes: 61, no: 39, title: '¿Preferirías interfaces o clases abstractas para modelar un “pago”?' }
    ],
    cognitiveHeat: [
      { label: 'Aplicación', meta: 'Mín. 60% · Actual 48%', level: 'critical', badge: 'Crítico' },
      { label: 'Comprensión', meta: 'Mín. 60% · Actual 57%', level: 'warn', badge: 'Bajo mínimo', badgeClass: 'heat-badge--warn' },
      { label: 'Análisis', meta: 'Mín. 60% · Actual 71%', level: 'ok', badge: 'En rango', badgeClass: 'heat-badge--ok' },
      { label: 'Recuerdo', meta: 'Mín. 55% · Actual 82%', level: 'ok', badge: 'En rango', badgeClass: 'heat-badge--ok' }
    ],
    thresholds: { comprension: 60, aplicacion: 60, analisis: 55 },
    tutorStyle: 'socratico',
    sessionLock: { classStart: '08:00', extraMinutes: 10, forceLocked: false }
  },
  {
    id: 'fisica',
    name: 'Circuitos en corriente continua',
    category: 'FÍSICA',
    subject: 'Física · Electricidad',
    code: 'NX7392',
    description: 'Leyes de Ohm y Kirchhoff aplicadas a circuitos series y paralelos.',
    totalStudents: 18,
    weekLabel: 'Semana 5',
    preview: {
      kind: 'mint',
      title: 'Circuito · CC',
      formula: 'V = I · R'
    },
    avatars: [
      { initial: 'J', tone: 'mint' },
      { initial: 'R', tone: 'purple' },
      { initial: 'C', tone: 'mint' }
    ],
    recommend: {
      title: 'Prioriza Kirchhoff y mallas',
      text: 'NexIA detectó confusión al plantear ecuaciones de nodos en este grupo.'
    },
    contentDefaults: {
      title: 'Leyes de Kirchhoff',
      notes: 'La ley de corrientes (KCL) establece que la suma algebraica de corrientes en un nodo es cero. No confundir con la caída de potencial de la ley de Ohm.'
    },
    moduleOptions: [
      { value: 'todos', label: 'Ver Todos' },
      { value: 'm1', label: 'M1 · Ley de Ohm' },
      { value: 'm2', label: 'M2 · Kirchhoff' },
      { value: 'm3', label: 'M3 · Serie y paralelo' }
    ],
    activityConcepts: [
      { value: 'todos', label: 'Todos' },
      { value: 'ohm', label: 'Ley de Ohm' },
      { value: 'kirchhoff', label: 'Kirchhoff' },
      { value: 'serie', label: 'Serie y paralelo' }
    ],
    students: [
      { id: 1, name: 'Jimena Rojas', status: 'completado', score: 88, time: '15 min', correct: 9, incorrect: 1, hints: 0, fails: ['Ninguna crítica'] },
      { id: 2, name: 'Raúl Cano', status: 'completado', score: 48, time: '27 min', correct: 4, incorrect: 6, hints: 4, fails: ['Kirchhoff Q3', 'Mallas Q6'] },
      { id: 3, name: 'Camila Díaz', status: 'en-proceso', score: 35, time: '9 min', correct: 2, incorrect: 2, hints: 1, fails: ['Nodos'] },
      { id: 4, name: 'Bruno Salazar', status: 'sin-iniciar', score: null, time: '—', correct: 0, incorrect: 0, hints: 0, fails: [] },
      { id: 5, name: 'Inés Poma', status: 'completado', score: 71, time: '19 min', correct: 7, incorrect: 3, hints: 2, fails: ['Paralelo Q5'] },
      { id: 6, name: 'Hugo Meza', status: 'sin-iniciar', score: null, time: '—', correct: 0, incorrect: 0, hints: 0, fails: [] }
    ],
    moduleData: {
      todos: {
        label: 'Todos los módulos',
        participacion: '67%',
        participacionFoot: '12 de 18 completaron',
        comprension: '58%',
        criticos: '2',
        bars: [
          { name: 'Kirchhoff (mallas)', error: 72, key: 'kirchhoff' },
          { name: 'Nodos y corrientes', error: 61, key: 'kirchhoff' },
          { name: 'Resistencias en paralelo', error: 44, key: 'serie' },
          { name: 'Ley de Ohm', error: 18, key: 'ohm' }
        ],
        executive: [
          '<strong>Ecuaciones de malla:</strong> el 61% mezcla signos de caídas de potencial.',
          '<strong>Nodos:</strong> olvidan que la suma de corrientes entrantes debe ser cero.',
          '<strong>Paralelo:</strong> confunden fórmula de resistencia equivalente.'
        ]
      },
      m1: {
        label: 'M1 · Ley de Ohm',
        participacion: '83%',
        participacionFoot: '15 de 18 en esta lectura',
        comprension: '81%',
        criticos: '0',
        bars: [
          { name: 'V = I·R', error: 16, key: 'ohm' },
          { name: 'Potencia eléctrica', error: 22, key: 'ohm' }
        ],
        executive: [
          '<strong>Potencia:</strong> algunos usan P = V/R en lugar de V·I.'
        ]
      },
      m2: {
        label: 'M2 · Kirchhoff',
        participacion: '61%',
        participacionFoot: '11 de 18 en esta lectura',
        comprension: '41%',
        criticos: '2',
        bars: [
          { name: 'KCL (nodos)', error: 68, key: 'kirchhoff' },
          { name: 'KVL (mallas)', error: 74, key: 'kirchhoff' }
        ],
        executive: [
          '<strong>KVL:</strong> signos inconsistentes al recorrer la malla.',
          '<strong>KCL:</strong> corrientes salientes contadas con el mismo signo.'
        ]
      },
      m3: {
        label: 'M3 · Serie y paralelo',
        participacion: '72%',
        participacionFoot: '13 de 18 en esta lectura',
        comprension: '63%',
        criticos: '1',
        bars: [
          { name: 'Equivalente serie', error: 28, key: 'serie' },
          { name: 'Equivalente paralelo', error: 49, key: 'serie' }
        ],
        executive: [
          '<strong>Paralelo:</strong> usan suma directa en lugar de 1/Req = Σ 1/Ri.'
        ]
      }
    },
    conceptDetails: {
      ohm: [
        'Errores menores al despejar I o R',
        'Confunden potencia con energía'
      ],
      kirchhoff: [
        'Signos invertidos en caídas de potencial',
        'Olvidan una rama al plantear KCL',
        'Mezclan KCL con KVL en el mismo paso'
      ],
      serie: [
        'Fórmula de paralelo incorrecta',
        'Creen que la corriente se reparte en serie'
      ]
    },
    activities: [
      {
        id: 'f1',
        title: 'Laboratorio de mallas en pizarra',
        duration: '20-30',
        concept: 'kirchhoff',
        recommended: true,
        objective: 'Plantear y resolver un circuito de dos mallas con signos coherentes.',
        steps: ['Dibujar el circuito', 'Asignar corrientes de malla', 'Escribir KVL', 'Contrastar resultados'],
        resources: ['Pizarra', 'Marcadores de color', 'Hoja de rúbrica']
      },
      {
        id: 'f2',
        title: 'Nodos en 10 minutos',
        duration: '15',
        concept: 'kirchhoff',
        recommended: true,
        objective: 'Aplicar KCL en un nodo con tres ramas.',
        steps: ['Mostrar nodo ambiguo', 'Voto A/B/C', 'Corregir en voz alta', 'Regla mnemotécnica'],
        resources: ['Proyector', 'Clickers / manos alzadas']
      },
      {
        id: 'f3',
        title: 'Serie vs paralelo con LEDs',
        duration: '20-30',
        concept: 'serie',
        recommended: false,
        objective: 'Observar diferencias de brillo y corriente en montajes reales.',
        steps: ['Armar serie', 'Armar paralelo', 'Medir con multímetro', 'Discusión 5 min'],
        resources: ['Kit de circuitos', 'Multímetros']
      },
      {
        id: 'f4',
        title: 'Despeje rápido de Ohm',
        duration: '15',
        concept: 'ohm',
        recommended: true,
        objective: 'Automatizar el despeje de V, I y R en 6 casos.',
        steps: ['Tarjetas por pareja', 'Cronómetro 90 s', 'Revisión cruzada', 'Errores frecuentes'],
        resources: ['Tarjetas impresas', 'Temporizador']
      }
    ],
    trendWeeks: [
      { week: 'S1', value: 90, comprehension: 86, topic: 'Carga eléctrica', milestone: false },
      { week: 'S2', value: 86, comprehension: 82, topic: 'Campo eléctrico', milestone: false },
      { week: 'S3', value: 80, comprehension: 75, topic: 'Potencial', milestone: true },
      { week: 'S4', value: 77, comprehension: 81, topic: 'Ley de Ohm', milestone: false },
      { week: 'S5', value: 67, comprehension: 58, topic: 'Kirchhoff', milestone: true }
    ],
    analytics: {
      responses: 54,
      tone: 'Duda',
      toneBreakdown: [
        { label: 'duda', value: 48 },
        { label: 'claro', value: 22 },
        { label: 'confuso', value: 30 }
      ],
      activeShare: '61%',
      alerts: [
        'KVL concentra el mayor volumen de comentarios confusos.',
        'Varios aportes mezclan signos de malla en el mismo ejemplo.',
        'Usa el debate “mallas vs nodos” para nivelar antes del laboratorio.'
      ],
      discourse: [
        { name: 'Jimena Rojas', posts: 5, topic: 'Ohm', intensity: 88 },
        { name: 'Raúl Cano', posts: 4, topic: 'Mallas', intensity: 74 },
        { name: 'Inés Poma', posts: 3, topic: 'Paralelo', intensity: 60 },
        { name: 'Camila Díaz', posts: 2, topic: 'Nodos', intensity: 45 },
        { name: 'Bruno Salazar', posts: 0, topic: '—', intensity: 0 }
      ]
    },
    wordClusters: [
      { word: 'malla', count: 15, examples: ['“No sé por dónde empezar la ecuación.”', '“Me confundo con los signos.”'] },
      { word: 'nodo', count: 11, examples: ['“¿La corriente que sale es negativa?”'] },
      { word: 'paralelo', count: 10, examples: ['“Creí que se sumaban las resistencias.”'] },
      { word: 'ohm', count: 8, examples: ['“Esa parte sí me quedó clara.”'] },
      { word: 'confuso', count: 7, examples: ['“El ejemplo del laboratorio me perdió.”'] }
    ],
    draftQuestions: [
      {
        id: 'fq1',
        text: '¿Qué establece la ley de corrientes de Kirchhoff (KCL)?',
        options: ['La suma algebraica de corrientes en un nodo es cero', 'La resistencia es proporcional al voltaje', 'Las mallas no se pueden compartir', 'Solo aplica en corriente alterna']
      },
      {
        id: 'fq2',
        text: 'En un circuito paralelo, la resistencia equivalente…',
        options: ['Es menor que la menor resistencia individual', 'Es la suma de todas las resistencias', 'Es siempre mayor que la mayor', 'No depende del número de ramas']
      },
      {
        id: 'fq3',
        text: 'La expresión correcta de la ley de Ohm es…',
        options: ['V = I · R', 'V = I / R', 'P = V / I', 'R = V + I']
      }
    ],
    debates: [
      { split: '57% / 43%', yesLabel: 'Mallas — 57%', noLabel: 'Nodos — 43%', yes: 57, no: 43, title: '¿Es más intuitivo empezar por mallas o por nodos?' },
      { split: '64% / 36%', yesLabel: 'Sí — 64%', noLabel: 'No — 36%', yes: 64, no: 36, title: '¿Conviene medir en laboratorio antes de plantear ecuaciones?' },
      { split: '49% / 51%', yesLabel: 'Serie primero — 49%', noLabel: 'Paralelo primero — 51%', yes: 49, no: 51, title: '¿Qué combinación debería enseñarse primero?' }
    ],
    cognitiveHeat: [
      { label: 'Aplicación', meta: 'Mín. 60% · Actual 44%', level: 'critical', badge: 'Crítico' },
      { label: 'Análisis', meta: 'Mín. 55% · Actual 51%', level: 'warn', badge: 'Bajo mínimo', badgeClass: 'heat-badge--warn' },
      { label: 'Comprensión', meta: 'Mín. 60% · Actual 66%', level: 'ok', badge: 'En rango', badgeClass: 'heat-badge--ok' },
      { label: 'Recuerdo', meta: 'Mín. 55% · Actual 79%', level: 'ok', badge: 'En rango', badgeClass: 'heat-badge--ok' }
    ],
    thresholds: { comprension: 60, aplicacion: 60, analisis: 55 },
    tutorStyle: 'directo',
    sessionLock: { classStart: '10:00', extraMinutes: 10, forceLocked: false }
  }
];

let selectedCourseId = null;
let students = [];
let moduleData = {};
let conceptDetails = {};
let activities = [];
let trendWeeks = [];
let wordClusters = [];
let draftQuestions = [];
let currentStudentFilter = 'todos';
let liveExtra = 2;
let trendRange = 'all';
let cloudSize = 10;
let currentViewId = 'mis-cursos';
const viewHistory = [];
let createMode = 'existing';

function getCourse() {
  return courses.find((course) => course.id === selectedCourseId) || null;
}

function setCourseBoundVisibility() {
  const hasCourse = Boolean(getCourse());
  const newCoursePanel = document.getElementById('createNewCoursePanel');
  const switcherWrap = document.getElementById('createCourseSwitcherWrap');
  const existingEmpty = document.getElementById('createExistingEmpty');
  const existingPanel = document.getElementById('createExistingPanel');

  if (currentViewId === 'crear-contenido' && createMode === 'new-course') {
    if (newCoursePanel) newCoursePanel.hidden = false;
    if (switcherWrap) switcherWrap.hidden = true;
    if (existingEmpty) existingEmpty.hidden = true;
    if (existingPanel) existingPanel.hidden = true;
    return;
  }

  if (newCoursePanel) newCoursePanel.hidden = true;
  if (switcherWrap) switcherWrap.hidden = false;

  document.querySelectorAll('[data-course-empty]').forEach((el) => {
    el.hidden = hasCourse;
  });
  document.querySelectorAll('[data-course-bound]').forEach((el) => {
    el.hidden = !hasCourse;
  });
}

function syncCourseSwitchers() {
  document.querySelectorAll('[data-course-switcher]').forEach((select) => {
    const previous = select.value;
    select.innerHTML =
      '<option value="">Selecciona un curso…</option>' +
      courses
        .map(
          (course) =>
            `<option value="${course.id}">${course.code} · ${course.name}</option>`
        )
        .join('');
    select.value = selectedCourseId || previous || '';
    if (selectedCourseId) select.value = selectedCourseId;
  });
}

function navigateToView(targetViewId, options = {}) {
  let activeView = null;
  views.forEach((view) => {
    const active = view.dataset.view === targetViewId;
    view.classList.toggle('is-active', active);
    if (active) activeView = view;
  });
  if (!activeView) return;

  if (!options.replace && currentViewId && currentViewId !== targetViewId) {
    viewHistory.push(currentViewId);
    if (viewHistory.length > 20) viewHistory.shift();
  }

  currentViewId = targetViewId;
  const activeGroup = activeView.dataset.group || 'cursos';
  const activeTitle = activeView.dataset.title || 'Mis cursos';
  if (breadcrumbCurrent) breadcrumbCurrent.textContent = activeTitle;

  const backBtn = document.getElementById('breadcrumbBackBtn');
  if (backBtn) {
    const canGoBack = viewHistory.length > 0;
    backBtn.classList.toggle('is-backable', canGoBack);
    backBtn.setAttribute('aria-label', canGoBack ? 'Volver a la vista anterior' : 'Ubicación actual');
  }

  sidebarButtons.forEach((btn) => {
    const isActive = btn.dataset.navGroup === activeGroup;
    btn.classList.toggle('is-active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  setCourseBoundVisibility();
  if (COURSE_VIEWS.has(targetViewId) && !getCourse()) {
    showToast('Elige un curso en el selector de esta vista.');
  }

  if (appSidebar) appSidebar.classList.remove('is-open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBackView() {
  const previous = viewHistory.pop();
  if (!previous) {
    navigateToView('mis-cursos', { replace: true });
    return;
  }
  navigateToView(previous, { replace: true });
}

document.getElementById('breadcrumbBackBtn')?.addEventListener('click', () => {
  goBackView();
});

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-nav-target]');
  if (!trigger || trigger.disabled) return;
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

function fillSelect(select, options, selectedValue) {
  if (!select) return;
  select.innerHTML = options
    .map((opt) => `<option value="${opt.value}" ${opt.value === selectedValue ? 'selected' : ''}>${opt.label}</option>`)
    .join('');
}

function renderCognitiveHeat(course) {
  const heat = document.getElementById('cognitiveHeat');
  if (!heat || !course) return;
  heat.innerHTML = course.cognitiveHeat.map((row) => `
    <div class="heat-row heat-row--${row.level}">
      <div><p class="heat-row__label">${row.label}</p><p class="heat-row__meta">${row.meta}</p></div>
      <span class="heat-badge ${row.badgeClass || ''}">${row.badge}</span>
    </div>
  `).join('');
}

function syncThresholdVisuals(area, value) {
  const pct = Math.max(0, Math.min(100, Number(value) || 0));
  document.querySelectorAll(`[data-area="${area}"]`).forEach((el) => {
    el.value = pct;
  });
}

function updateThresholdPreview() {
  /* Vista previa textual eliminada para reducir ruido en UI */
}

function persistCourseThresholds(course) {
  try {
    const stored = JSON.parse(localStorage.getItem('nexia_course_thresholds') || '{}');
    stored[course.id] = { ...course.thresholds, code: course.code, updatedAt: Date.now() };
    localStorage.setItem('nexia_course_thresholds', JSON.stringify(stored));
  } catch {
    /* demo storage */
  }
}

function applyCourseThresholds(course) {
  Object.keys(course.thresholds || {}).forEach((area) => {
    syncThresholdVisuals(area, course.thresholds[area]);
  });
  updateThresholdPreview(course);
  const saved = document.getElementById('thresholdSaved');
  if (saved) saved.hidden = true;
}

document.getElementById('thresholdList')?.addEventListener('input', (event) => {
  const input = event.target.closest('.threshold-input, .threshold-range');
  if (!input) return;
  const area = input.dataset.area;
  const course = getCourse();
  syncThresholdVisuals(area, input.value);
  if (course) {
    course.thresholds[area] = Number(input.value);
    updateThresholdPreview(course);
  }
});

document.getElementById('resetThresholdsBtn')?.addEventListener('click', () => {
  const course = getCourse();
  if (!course) return;
  course.thresholds = { comprension: 60, aplicacion: 60, analisis: 55 };
  applyCourseThresholds(course);
  showToast('Umbrales restablecidos (aún no guardados).');
});

function applyTutorStyle(course) {
  document.querySelectorAll('.tutor-style').forEach((btn) => {
    const active = btn.dataset.tutor === course.tutorStyle;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', String(active));
  });
  const hint = document.getElementById('tutorStyleHint');
  const activeBtn = document.querySelector(`.tutor-style[data-tutor="${course.tutorStyle}"] strong`);
  if (hint && activeBtn) hint.textContent = `Estilo activo: ${activeBtn.textContent}`;
}

function updateCourseChrome(course) {
  const hasCourse = Boolean(course);
  syncCourseSwitchers();
  setCourseBoundVisibility();

  const chip = document.getElementById('activeCourseChip');
  if (chip) chip.hidden = !hasCourse;

  if (breadcrumbRoot) {
    breadcrumbRoot.textContent = hasCourse ? course.subject : 'Panel docente';
  }

  const eyebrow = document.getElementById('sidebarEyebrow');
  if (eyebrow) eyebrow.textContent = 'PANEL DOCENTE';

  if (!hasCourse) {
    renderProfile();
    return;
  }

  document.getElementById('activeCourseChipCode').textContent = course.code;
  document.getElementById('activeCourseChipName').textContent = course.name;

  const preclaseEyebrow = document.getElementById('preclaseEyebrow');
  if (preclaseEyebrow) preclaseEyebrow.textContent = `CURSO · ${course.subject.toUpperCase()}`;
  const preclaseSubtitle = document.getElementById('preclaseSubtitle');
  if (preclaseSubtitle) {
    preclaseSubtitle.textContent = `Errores frecuentes, participación y comprensión por tema · ${course.weekLabel}`;
  }

  const actEye = document.getElementById('actividadesEyebrow');
  if (actEye) actEye.textContent = `${course.code} · NIVELACIÓN EN CLASE`;
  const recommendTitle = document.getElementById('recommendTitle');
  const recommendText = document.getElementById('recommendText');
  if (recommendTitle) recommendTitle.textContent = course.recommend.title;
  if (recommendText) recommendText.textContent = course.recommend.text;

  const tendEye = document.getElementById('tendenciaEyebrow');
  if (tendEye) tendEye.textContent = `${course.code} · COMPROMISO DEL SALÓN`;
  const contEye = document.getElementById('contenidoEyebrow');
  if (contEye) contEye.textContent = `${course.code} · ESPACIO DEL CURSO`;
  const anaEye = document.getElementById('analiticaEyebrow');
  if (anaEye) anaEye.textContent = `${course.code} · OPINIÓN DEL GRUPO`;
  const cfgEye = document.getElementById('configEyebrow');
  if (cfgEye) cfgEye.textContent = `${course.code} · CONFIGURACIÓN`;

  fillSelect(document.getElementById('moduleFilter'), course.moduleOptions, 'todos');
  fillSelect(document.getElementById('activityConcept'), course.activityConcepts, 'todos');

  const titleInput = document.getElementById('moduleTitleInput');
  const notesInput = document.getElementById('moduleNotes');
  if (titleInput) titleInput.value = course.contentDefaults.title;
  if (notesInput) notesInput.value = course.contentDefaults.notes;

  const nameInput = document.getElementById('configCourseName');
  const codeInput = document.getElementById('configCourseCode');
  const descInput = document.getElementById('configCourseDesc');
  if (nameInput) nameInput.value = course.name;
  if (codeInput) codeInput.value = course.code;
  if (descInput) descInput.value = course.description;

  const publishSuccess = document.getElementById('publishSuccess');
  if (publishSuccess) publishSuccess.hidden = true;
  const clusterExamples = document.getElementById('clusterExamples');
  if (clusterExamples) clusterExamples.hidden = true;
  const flashcardsDraft = document.getElementById('flashcardsDraft');
  if (flashcardsDraft) flashcardsDraft.hidden = true;

  renderCognitiveHeat(course);
  applyCourseThresholds(course);
  applyTutorStyle(course);
  applySessionLockUI(course);
  renderProfile();
}

function bindCourseData(course) {
  students = course.students;
  moduleData = course.moduleData;
  conceptDetails = course.conceptDetails;
  activities = course.activities;
  trendWeeks = course.trendWeeks;
  wordClusters = course.wordClusters;
  draftQuestions = course.draftQuestions;
  currentStudentFilter = 'todos';
  liveExtra = 2;

  document.querySelectorAll('[data-student-filter]').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.studentFilter === 'todos');
  });
}

function refreshCourseViews() {
  if (!getCourse()) {
    setCourseBoundVisibility();
    return;
  }
  renderStudents();
  renderModule(document.getElementById('moduleFilter')?.value || 'todos');
  renderActivities();
  renderTrendChart();
  renderAnalytics();
  renderDraftQuestions();
}

function selectCourse(courseId, options = {}) {
  const course = courses.find((item) => item.id === courseId);
  if (!course) return;

  selectedCourseId = course.id;
  localStorage.setItem(COURSE_STORAGE_KEY, course.id);
  bindCourseData(course);
  updateCourseChrome(course);
  refreshCourseViews();

  if (options.enterWorkspace !== false) {
    navigateToView(options.view || currentViewId || 'panel-preclase');
    if (options.silent !== true) {
      showToast(`Curso activo: ${course.name} (${course.code}).`);
    }
  }
}

document.addEventListener('change', (event) => {
  const select = event.target.closest('[data-course-switcher]');
  if (!select) return;
  if (!select.value) {
    selectedCourseId = null;
    localStorage.removeItem(COURSE_STORAGE_KEY);
    updateCourseChrome(null);
    showToast('Selecciona un curso para ver datos.');
    return;
  }
  selectCourse(select.value, { view: currentViewId, silent: true });
});

function renderCoursePreview(course) {
  if (course.preview.kind === 'mint') {
    return `
      <div class="space-list-card__preview space-list-card__preview--mint">
        <span class="circuit-title">${course.preview.title}</span>
        <p class="circuit-formula">${course.preview.formula}</p>
      </div>`;
  }

  return `
    <div class="space-list-card__preview space-list-card__preview--dark">
      <p class="code-preview__label">${course.preview.title}</p>
      <pre class="code-preview__body">${course.preview.lines.join('\n')}</pre>
    </div>`;
}

function renderCourseList() {
  const list = document.getElementById('courseList');
  const subtitle = document.getElementById('myCoursesSubtitle');
  if (subtitle) {
    subtitle.textContent = `${courses.length} cursos para gestionar de forma independiente.`;
  }
  if (!list) return;

  list.innerHTML = courses.map((course) => {
    const extra = Math.max(0, course.totalStudents - course.avatars.length);
    return `
      <article class="space-list-card" role="listitem" data-course-id="${course.id}">
        ${renderCoursePreview(course)}
        <div class="space-list-card__body">
          <span class="pill-badge pill-badge--purple">${course.category}</span>
          <h2 class="space-list-card__title">${course.name}</h2>
          <p class="space-list-card__desc">${course.description}</p>
          <div class="space-list-card__meta">
            <span>Código: <span class="space-code-text">${course.code}</span></span>
            <span>${course.totalStudents} participantes</span>
          </div>
          <div class="space-list-card__footer">
            <div class="avatar-stack" aria-hidden="true">
              ${course.avatars.map((avatar) => `
                <span class="avatar-mini avatar-mini--${avatar.tone}">${avatar.initial}</span>
              `).join('')}
              <span class="avatar-stack__more">+${extra} estudiantes</span>
            </div>
            <button type="button" class="app-btn app-btn--primary" data-enter-course="${course.id}">Entrar al curso</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

document.getElementById('courseList')?.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-enter-course]');
  if (!btn) return;
  selectCourse(btn.dataset.enterCourse);
});

document.getElementById('courseExamplesBtn')?.addEventListener('click', () => {
  showToast('Los ejemplos usan datos demo independientes por curso (POO y Física).');
});

/* ——— Estudiantes (HU03, HU04) ——— */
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

  studentTableBody.innerHTML = filtered.map((s) => `
    <tr data-student-id="${s.id}">
      <td>${showCheck ? `<input type="checkbox" class="lagging-check" value="${s.id}" aria-label="Seleccionar ${s.name}">` : ''}</td>
      <td><button type="button" class="student-name-btn" data-open-student="${s.id}">${s.name}</button></td>
      <td><span class="status-chip ${statusClass(s.status)}">${statusLabel(s.status)}</span></td>
      <td>${s.score == null ? '—' : s.score + '%'}</td>
      <td>${s.time}</td>
    </tr>
  `).join('') || '<tr><td colspan="5" class="inline-hint">Sin estudiantes en este filtro.</td></tr>';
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
  body.innerHTML = `
    <div class="modal-stats">
      <div><p class="modal-stats__label">Correctas</p><p class="modal-stats__value">${student.correct}</p></div>
      <div><p class="modal-stats__label">Incorrectas</p><p class="modal-stats__value">${student.incorrect}</p></div>
      <div><p class="modal-stats__label">Pistas usadas</p><p class="modal-stats__value">${student.hints}</p></div>
      <div><p class="modal-stats__label">Tiempo total</p><p class="modal-stats__value">${student.time}</p></div>
    </div>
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
    const course = getCourse();
    const selected = [...document.querySelectorAll('.lagging-check:checked')];
    const ids = selected.length
      ? selected.map((c) => Number(c.value))
      : students.filter((s) => s.status === 'sin-iniciar').map((s) => s.id);
    const names = students.filter((s) => ids.includes(s.id)).map((s) => s.name);
    const label = course ? `${course.code}` : 'curso';
    document.getElementById('reminderRecipients').textContent =
      `Destinatarios en CCO · ${label} (${names.length}): ${names.join(', ') || 'Ninguno'}`;
    openModal('reminderModal');
  });
}

document.getElementById('confirmReminderBtn')?.addEventListener('click', () => {
  const template = document.getElementById('reminderTemplate')?.value.trim();
  closeModals();
  showToast(
    template
      ? 'Recordatorio enviado en CCO con la plantilla editada.'
      : 'Recordatorio enviado en copia oculta (CCO).'
  );
});

/* ——— Filtro módulo HU06 + errores HU01/HU14 ——— */
function renderModule(key) {
  const data = moduleData[key] || moduleData.todos;
  if (!data) return;

  document.getElementById('kpiParticipacion').textContent = data.participacion;
  document.getElementById('kpiParticipacionFoot').textContent = data.participacionFoot;
  document.getElementById('kpiComprension').textContent = data.comprension;
  document.getElementById('kpiCriticos').textContent = data.criticos;
  document.getElementById('chartModuleLabel').textContent = data.label;

  const bars = document.getElementById('errorBars');
  bars.innerHTML = data.bars.map((b) => {
    const cls = b.error >= 60 ? 'progress-fill--danger' : b.error >= 40 ? 'progress-fill--warn' : '';
    const critical = b.error >= 40;
    return `
      <button type="button" class="topic-bar-item topic-bar-item--clickable ${critical ? 'is-critical' : ''}" data-concept="${b.key}" data-concept-label="${b.name}" aria-pressed="false">
        <div class="topic-bar-item__head">
          <span><span class="topic-bar-item__name">${b.name}</span>${critical ? ' <em class="critical-tag">Crítico</em>' : ''}</span>
          <span class="space-code-text">${b.error}% error</span>
        </div>
        <div class="progress-track"><span class="progress-fill ${cls}" style="width:${b.error}%"></span></div>
      </button>`;
  }).join('');

  document.getElementById('executivePoints').innerHTML =
    data.executive.map((item) => `<li>${item}</li>`).join('');

  // HU14: abrir automáticamente el concepto más crítico
  const topCritical = [...data.bars].sort((a, b) => b.error - a.error)[0];
  if (topCritical) {
    showConceptBreakdown(topCritical.key, topCritical.name);
  } else {
    document.getElementById('conceptBreakdown').hidden = true;
  }
}

function showConceptBreakdown(key, label) {
  const details = conceptDetails[key] || ['Sin desglose disponible para este concepto.'];
  const box = document.getElementById('conceptBreakdown');
  document.getElementById('conceptBreakdownTitle').textContent =
    `Desglose de errores frecuentes · ${label || key}`;
  document.getElementById('conceptBreakdownList').innerHTML = details
    .map((d) => `<li>${d}</li>`)
    .join('');
  box.hidden = false;

  document.querySelectorAll('#errorBars [data-concept]').forEach((btn) => {
    const active = btn.dataset.concept === key;
    btn.classList.toggle('is-selected', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

document.getElementById('moduleFilter')?.addEventListener('change', (e) => {
  renderModule(e.target.value);
});

document.getElementById('errorBars')?.addEventListener('click', (event) => {
  const item = event.target.closest('[data-concept]');
  if (!item) return;
  const key = item.dataset.concept;
  const label = item.dataset.conceptLabel || key;
  showConceptBreakdown(key, label);
  boxScrollIntoView(document.getElementById('conceptBreakdown'));
});

function boxScrollIntoView(el) {
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ——— Export HU05 ——— */
document.getElementById('exportReportBtn')?.addEventListener('click', () => {
  document.getElementById('exportFeedback').hidden = true;
  openModal('exportModal');
});

document.querySelectorAll('[data-export]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const format = btn.dataset.export;
    const feedback = document.getElementById('exportFeedback');
    const course = getCourse();
    const courseName = course ? course.subject : 'Curso';
    const code = course ? course.code : '—';
    const date = '26/11/2026';
    const assimilation = document.getElementById('kpiComprension')?.textContent || '—';
    feedback.hidden = false;
    feedback.textContent = format === 'pdf'
      ? `PDF generado: ${courseName} (${code}) · ${date} · Asimilación ${assimilation} · detalle por alumno.`
      : `Excel generado: ${courseName} (${code}) · ${date} · Asimilación ${assimilation} · filas por alumno.`;
    showToast(`Reporte ${format.toUpperCase()} listo para descarga (demo).`);
  });
});

/* ——— Tiempo real HU01 CA03 ——— */
setInterval(() => {
  const course = getCourse();
  if (!course) return;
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
    const baseDone = Number((moduleData.todos?.participacionFoot || '').match(/^(\d+)/)?.[1] || 0);
    const done = Math.min(course.totalStudents, baseDone + Math.floor(liveExtra / 3));
    foot.textContent = `${done} de ${course.totalStudents} completaron`;
    document.getElementById('kpiParticipacion').textContent = `${Math.round((done / course.totalStudents) * 100)}%`;
  }
}, 8000);

/* ——— Actividades HU02 ——— */
function renderActivities() {
  const duration = document.getElementById('activityDuration')?.value || '20-30';
  const concept = document.getElementById('activityConcept')?.value || 'todos';
  const grid = document.getElementById('activityGrid');
  if (!grid) return;

  const list = activities.filter((a) => {
    const okDuration = a.duration === duration || duration === '20-30';
    const okConcept = concept === 'todos' || a.concept === concept;
    return okDuration && okConcept;
  });

  grid.innerHTML = list.map((a) => `
    <article class="activity-card ${a.recommended ? 'activity-card--recommended' : ''}">
      ${a.recommended ? '<span class="pill-badge pill-badge--purple">Recomendada</span>' : ''}
      <h3 class="activity-card__title">${a.title}</h3>
      <p class="activity-card__meta">${a.duration.replace('-', '–')} min · ${a.concept}</p>
      <p class="activity-card__obj"><strong>Objetivo:</strong> ${a.objective}</p>
      <ol class="activity-card__steps">
        ${a.steps.map((s) => `<li>${s}</li>`).join('')}
      </ol>
      <p class="activity-card__res"><strong>Recursos:</strong> ${a.resources.join(' · ')}</p>
    </article>
  `).join('') || '<p class="inline-hint">No hay dinámicas para ese filtro en este curso.</p>';
}

document.getElementById('activityDuration')?.addEventListener('change', renderActivities);
document.getElementById('activityConcept')?.addEventListener('change', renderActivities);

/* ——— Tendencia HU07 ——— */
function getVisibleTrendWeeks() {
  if (trendRange === '4') return trendWeeks.slice(-4);
  return trendWeeks.slice();
}

function renderTrendChart() {
  const svg = document.getElementById('trendChart');
  const weeks = getVisibleTrendWeeks();
  if (!svg || !weeks.length) return;

  const showPart = document.getElementById('trendShowPart')?.checked !== false;
  const showComp = document.getElementById('trendShowComp')?.checked !== false;
  const w = 720;
  const h = 320;
  const pad = { t: 28, r: 28, b: 48, l: 52 };
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const maxY = 100;

  const points = weeks.map((d, i) => {
    const x = pad.l + (i / Math.max(1, weeks.length - 1)) * innerW;
    const yPart = pad.t + innerH - (d.value / maxY) * innerH;
    const yComp = pad.t + innerH - ((d.comprehension ?? d.value) / maxY) * innerH;
    return { ...d, x, yPart, yComp };
  });

  const last = points[points.length - 1];
  const prev = points[points.length - 2] || last;
  const avg = Math.round(points.reduce((sum, p) => sum + p.value, 0) / points.length);
  const best = points.reduce((a, b) => (a.value >= b.value ? a : b));

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  setText('trendKpiPart', `${last.value}%`);
  setText('trendKpiPartDelta', `${last.value - prev.value >= 0 ? '+' : ''}${last.value - prev.value} pts vs ant.`);
  setText('trendKpiComp', `${last.comprehension ?? '—'}%`);
  setText(
    'trendKpiCompDelta',
    `${(last.comprehension ?? 0) - (prev.comprehension ?? 0) >= 0 ? '+' : ''}${(last.comprehension ?? 0) - (prev.comprehension ?? 0)} pts vs ant.`
  );
  setText('trendKpiAvg', `${avg}%`);
  setText('trendKpiBest', best.week);
  setText('trendKpiBestTopic', best.topic);

  const grid = [0, 25, 50, 75, 100]
    .map((v) => {
      const y = pad.t + innerH - (v / maxY) * innerH;
      return `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="#EEF1F6" stroke-width="1" />
        <text x="${pad.l - 10}" y="${y + 4}" text-anchor="end" class="trend-axis">${v}%</text>`;
    })
    .join('');

  const areaPath = showPart
    ? `${points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.yPart}`).join(' ')} L${points[points.length - 1].x},${pad.t + innerH} L${points[0].x},${pad.t + innerH} Z`
    : '';
  const partLine = showPart
    ? `<path d="${points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.yPart}`).join(' ')}" fill="none" stroke="#5B5FEF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />`
    : '';
  const compLine = showComp
    ? `<path d="${points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.yComp}`).join(' ')}" fill="none" stroke="#14B8A6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />`
    : '';
  const partDots = showPart
    ? points
        .map(
          (p, i) =>
            `<circle class="trend-dot" data-week-index="${i}" data-series="part" cx="${p.x}" cy="${p.yPart}" r="6" fill="#5B5FEF" stroke="#fff" stroke-width="2" />`
        )
        .join('')
    : '';
  const compDots = showComp
    ? points
        .map(
          (p, i) =>
            `<circle class="trend-dot" data-week-index="${i}" data-series="comp" cx="${p.x}" cy="${p.yComp}" r="5.5" fill="#14B8A6" stroke="#fff" stroke-width="2" />`
        )
        .join('')
    : '';
  const labels = points
    .map((p) => `<text x="${p.x}" y="${h - 14}" text-anchor="middle" class="trend-axis">${p.week}</text>`)
    .join('');

  svg.innerHTML = `
    <defs>
      <linearGradient id="partArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5B5FEF" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#5B5FEF" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    ${grid}
    ${areaPath ? `<path d="${areaPath}" fill="url(#partArea)" stroke="none" />` : ''}
    ${partLine}
    ${compLine}
    ${partDots}
    ${compDots}
    ${labels}
  `;

  const tooltip = document.getElementById('trendTooltip');
  svg.querySelectorAll('.trend-dot').forEach((dot) => {
    dot.addEventListener('mouseenter', (e) => {
      const d = points[Number(dot.dataset.weekIndex)];
      tooltip.hidden = false;
      tooltip.innerHTML = `<strong>${d.week} · ${d.topic}</strong><br>Participación ${d.value}% · Comprensión ${d.comprehension ?? '—'}%`;
      const rect = svg.getBoundingClientRect();
      tooltip.style.left = `${e.clientX - rect.left + 12}px`;
      tooltip.style.top = `${e.clientY - rect.top - 12}px`;
    });
    dot.addEventListener('mouseleave', () => {
      tooltip.hidden = true;
    });
  });

  const insight = document.getElementById('trendInsight');
  if (insight) {
    const drop = prev.value - last.value;
    insight.textContent =
      drop > 0
        ? `La participación bajó ${drop} pts respecto a ${prev.week}. Revisa ${last.topic} antes de la próxima sesión.`
        : `La participación se mantiene o mejora frente a ${prev.week}. Consolida ${last.topic} con una dinámica breve.`;
  }

  const weekEval = document.getElementById('weekEvalList');
  if (weekEval) {
    weekEval.innerHTML = points
      .map((p) => {
        const gap = (p.value || 0) - (p.comprehension || 0);
        const status =
          gap >= 12 ? 'Brecha alta' : gap >= 6 ? 'Brecha media' : 'Alineado';
        const statusClass =
          gap >= 12 ? 'week-eval__status--warn' : gap >= 6 ? 'week-eval__status--mid' : 'week-eval__status--ok';
        return `
          <article class="week-eval">
            <div class="week-eval__head">
              <strong>${p.week}</strong>
              <span class="week-eval__topic">${p.topic}</span>
              <span class="week-eval__status ${statusClass}">${status}</span>
            </div>
            <div class="week-eval__meters">
              <div>
                <div class="week-eval__meta"><span>Participación</span><span>${p.value}%</span></div>
                <div class="progress-track"><span class="progress-fill" style="width:${p.value}%"></span></div>
              </div>
              <div>
                <div class="week-eval__meta"><span>Comprensión</span><span>${p.comprehension ?? '—'}%</span></div>
                <div class="progress-track"><span class="progress-fill progress-fill--mint" style="width:${p.comprehension || 0}%"></span></div>
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  const actions = document.getElementById('trendActions');
  if (actions) {
    const biggestGap = [...points].sort(
      (a, b) => (b.value - (b.comprehension || 0)) - (a.value - (a.comprehension || 0))
    )[0];
    actions.innerHTML = [
      `Prioriza refuerzo en <strong>${last.topic}</strong> (${last.week}).`,
      best.week !== last.week
        ? `Replica prácticas de <strong>${best.week}</strong>, tu mejor semana (${best.value}%).`
        : 'Mantén el ritmo actual: es tu mejor registro del tramo.',
      biggestGap
        ? `La mayor brecha participación–comprensión está en <strong>${biggestGap.week}</strong> (${biggestGap.topic}).`
        : 'Revisa la evaluación semanal para detectar brechas de comprensión.'
    ]
      .map((item) => `<li>${item}</li>`)
      .join('');
  }
}

document.querySelectorAll('[data-trend-range]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-trend-range]').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    trendRange = btn.dataset.trendRange;
    renderTrendChart();
  });
});

document.getElementById('trendShowPart')?.addEventListener('change', renderTrendChart);
document.getElementById('trendShowComp')?.addEventListener('change', renderTrendChart);

/* ——— Crear contenido HU10, HU12, HU13 ——— */
let previousNotes = '';
document.getElementById('rewriteLevelBtn')?.addEventListener('click', () => {
  const notes = document.getElementById('moduleNotes');
  const level = document.getElementById('complexityLevel').value;
  previousNotes = notes.value;
  const course = getCourse();
  const rewrites = course?.id === 'fisica'
    ? {
      basico: 'Imagina un cruce de calles: lo que entra a la intersección debe salir. Así funciona un nodo eléctrico con la ley de corrientes.',
      intermedio: 'KCL indica que la suma algebraica de corrientes en un nodo es cero. KVL indica que la suma de caídas de potencial en una malla cerrada también es cero.',
      tecnico: 'En formulación matricial, KCL/KVL conducen a sistemas lineales Ax = b sobre corrientes de malla o potenciales nodales, con reglas de signo consistentes en el sentido de recorrido.'
    }
    : {
      basico: 'Piensa en el polimorfismo como un control remoto universal: el mismo botón “hablar” hace que el perro ladre y el gato maúlle. No es lo mismo que tener varios botones distintos (eso sería sobrecarga).',
      intermedio: 'El polimorfismo permite que un mismo mensaje produzca comportamientos distintos según la clase receptora. No confundir con la sobrecarga de métodos, que ocurre en tiempo de compilación.',
      tecnico: 'El polimorfismo de subtipo se resuelve mediante late binding / dispatch dinámico sobre la vtable. La sobrecarga (overloading) es ad-hoc y se resuelve en compile-time; no debe confundirse con el override.'
    };
  notes.value = rewrites[level];
  document.getElementById('undoRewriteBtn').disabled = false;
  const hint = document.getElementById('rewriteHint');
  hint.hidden = false;
  hint.textContent = `Material reescrito a nivel ${level} para ${course?.code || 'este curso'}.`;
});

document.getElementById('undoRewriteBtn')?.addEventListener('click', () => {
  if (!previousNotes) return;
  document.getElementById('moduleNotes').value = previousNotes;
  document.getElementById('undoRewriteBtn').disabled = true;
  document.getElementById('rewriteHint').textContent = 'Cambio deshecho.';
});

function extractYouTubeId(rawUrl) {
  try {
    const url = new URL(rawUrl);
    if (url.hostname.includes('youtu.be')) {
      return url.pathname.split('/').filter(Boolean)[0] || null;
    }
    if (url.searchParams.get('v')) return url.searchParams.get('v');
    const parts = url.pathname.split('/').filter(Boolean);
    const markers = ['embed', 'shorts', 'live', 'v'];
    for (let i = 0; i < parts.length - 1; i += 1) {
      if (markers.includes(parts[i])) return parts[i + 1];
    }
  } catch {
    /* ignore */
  }
  const loose = rawUrl.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{6,})/);
  return loose ? loose[1] : null;
}

function extractVimeoId(rawUrl) {
  const match = rawUrl.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match ? match[1] : null;
}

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
    const id = extractYouTubeId(url);
    if (!id) {
      showToast('No se pudo leer el ID del video de YouTube.');
      return;
    }
    const watchUrl = `https://www.youtube.com/watch?v=${id}`;
    const thumb = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
    embed = `<iframe
        src="https://www.youtube.com/embed/${id}?rel=0&modestbranding=1"
        title="Vista previa YouTube"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"
        loading="eager"
        data-track-play="youtube"></iframe>`;
    const track = preview.querySelector('.media-preview__track');
    if (track) {
      track.innerHTML = `<span class="media-embed-assist media-embed-assist--inline"><img src="${thumb}" alt="" class="media-embed-assist__thumb"><span>Si el video no carga (error 150), <a href="${watchUrl}" target="_blank" rel="noopener noreferrer">ábrelo en YouTube</a>.</span></span>`;
    }
  } else if (url.includes('spotify.com')) {
    const spotifyEmbed = url.replace('open.spotify.com/', 'open.spotify.com/embed/').split('?')[0];
    embed = `<iframe
      src="${spotifyEmbed}"
      title="Vista previa Spotify"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      data-track-play="spotify"></iframe>`;
  } else if (url.includes('vimeo.com')) {
    const id = extractVimeoId(url);
    if (!id) {
      showToast('No se pudo leer el ID del video de Vimeo.');
      return;
    }
    embed = `<iframe
      src="https://player.vimeo.com/video/${id}"
      title="Vista previa Vimeo"
      allow="autoplay; fullscreen; picture-in-picture"
      allowfullscreen
      loading="lazy"
      data-track-play="vimeo"></iframe>`;
  } else {
    const safe = url.replace(/"/g, '&quot;');
    embed = `<div class="media-fallback"><strong>Recurso externo</strong><p>Abre el enlace para verlo:</p><a href="${safe}" target="_blank" rel="noopener noreferrer">${safe}</a></div>`;
  }

  frame.innerHTML = embed;
  preview.hidden = false;
  showToast('Vista previa lista · puedes reproducir el video aquí.');
});

document.getElementById('mediaPreview')?.addEventListener('click', (e) => {
  if (e.target.closest('[data-track-click], [data-track-play]')) {
    showToast('Interacción registrada en el reporte de analítica de este curso.');
  }
});

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderFlipCards(cards) {
  const flipGrid = document.getElementById('flashFlipGrid');
  const editGrid = document.getElementById('flashDraftGrid');
  if (!flipGrid || !editGrid) return;

  flipGrid.innerHTML = cards
    .map(
      (c, i) => `
    <button type="button" class="flip-card" data-flip-index="${i}" aria-label="Voltear tarjeta ${i + 1}: ver respuesta" aria-pressed="false">
      <span class="flip-card__inner">
        <span class="flip-card__face flip-card__face--front">
          <span class="flip-card__eyebrow">Pregunta</span>
          <span class="flip-card__text" data-flip-front="${i}">${escapeHtml(c.front)}</span>
          <span class="flip-card__hint">Clic para ver la respuesta</span>
        </span>
        <span class="flip-card__face flip-card__face--back">
          <span class="flip-card__eyebrow">Respuesta</span>
          <span class="flip-card__text" data-flip-back="${i}">${escapeHtml(c.back)}</span>
          <span class="flip-card__hint">Clic para volver a la pregunta</span>
        </span>
      </span>
    </button>`
    )
    .join('');

  editGrid.innerHTML = cards
    .map(
      (c, i) => `
    <div class="flash-draft-card">
      <label class="form-label">Pregunta / duda</label>
      <input class="form-input flash-front" data-i="${i}" value="${escapeHtml(c.front)}">
      <label class="form-label">Respuesta</label>
      <textarea class="form-textarea flash-back" data-i="${i}" rows="3">${escapeHtml(c.back)}</textarea>
    </div>`
    )
    .join('');
}

document.getElementById('generateFlashcardsBtn')?.addEventListener('click', () => {
  const draft = document.getElementById('flashcardsDraft');
  const course = getCourse();
  const cards = course?.id === 'fisica'
    ? [
      {
        front: '¿Qué establece la ley de corrientes de Kirchhoff (KCL)?',
        back: 'La suma algebraica de corrientes que entran y salen de un nodo es cero.'
      },
      {
        front: '¿Qué dice la ley de voltajes de Kirchhoff (KVL)?',
        back: 'La suma de caídas de potencial en una malla cerrada es igual a cero.'
      },
      {
        front: 'En un circuito en paralelo, ¿cómo se comporta la resistencia equivalente?',
        back: '1/Req = Σ 1/Ri; Req es menor que la menor resistencia individual.'
      }
    ]
    : [
      {
        front: '¿Qué es el polimorfismo y qué duda resuelve al diseñar clases?',
        back: 'Misma interfaz, comportamientos distintos según el tipo concreto; evita ramificar con muchos if/switch.'
      },
      {
        front: '¿Cuándo conviene usar sobreescritura (@Override) en una subclase?',
        back: 'Cuando necesitas redefinir un método heredado con la misma firma para especializar el comportamiento.'
      },
      {
        front: '¿Para qué sirve una clase abstracta y qué no puedes hacer con ella?',
        back: 'Declara comportamiento parcial compartido; no se instancia y puede exigir métodos abstractos a las hijas.'
      }
    ];
  renderFlipCards(cards);
  draft.hidden = false;
  showToast(`Flashcards giratorias listas para ${course?.code || 'el curso'}.`);
});

document.getElementById('flashFlipGrid')?.addEventListener('click', (event) => {
  const card = event.target.closest('.flip-card');
  if (!card) return;
  card.classList.toggle('is-flipped');
  const flipped = card.classList.contains('is-flipped');
  card.setAttribute('aria-pressed', String(flipped));
  card.setAttribute(
    'aria-label',
    flipped ? 'Voltear tarjeta: volver a la pregunta' : 'Voltear tarjeta: ver la respuesta'
  );
});

document.getElementById('flashDraftGrid')?.addEventListener('input', (event) => {
  const input = event.target.closest('.flash-front, .flash-back');
  if (!input) return;
  const i = input.dataset.i;
  const frontEl = document.querySelector(`[data-flip-front="${i}"]`);
  const backEl = document.querySelector(`[data-flip-back="${i}"]`);
  if (input.classList.contains('flash-front') && frontEl) frontEl.textContent = input.value;
  if (input.classList.contains('flash-back') && backEl) backEl.textContent = input.value;
});

document.getElementById('publishFlashcardsBtn')?.addEventListener('click', () => {
  const course = getCourse();
  showToast(`Flashcards publicadas en ${course?.code || 'el módulo'} del alumno.`);
});

/* ——— HU09: crear curso nuevo o micromódulo en curso existente ——— */
function setCreateMode(mode) {
  createMode = mode;
  document.querySelectorAll('[data-create-mode]').forEach((btn) => {
    const active = btn.dataset.createMode === mode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  setCourseBoundVisibility();
}

document.querySelectorAll('[data-create-mode]').forEach((btn) => {
  btn.addEventListener('click', () => setCreateMode(btn.dataset.createMode));
});

function buildBlankCourse({ name, category, description, firstModule }) {
  const id = `curso-${Date.now().toString(36)}`;
  const code = `NX${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const template = courses[0];
  return {
    ...JSON.parse(JSON.stringify(template)),
    id,
    name,
    category: (category || 'GENERAL').toUpperCase(),
    subject: name,
    code,
    description: description || `Espacio de aprendizaje · ${name}`,
    totalStudents: 0,
    weekLabel: 'Semana 1',
    preview: {
      kind: 'dark',
      title: `${(category || 'CURSO').toUpperCase()} · Nuevo`,
      lines: ['// Nuevo curso NexIA', `// ${firstModule || 'Primer micromódulo'}`, 'await generatePreclass()']
    },
    avatars: [],
    recommend: {
      title: `Prioriza el micromódulo «${firstModule || 'inicio'}»`,
      text: 'Aún no hay diagnósticos. Publica material y revisa el reporte preclase.'
    },
    contentDefaults: {
      title: firstModule || 'Primer micromódulo',
      notes: `Apuntes iniciales para ${firstModule || name}.`
    },
    students: [],
    trendWeeks: [
      { week: 'S1', value: 0, comprehension: 0, topic: firstModule || 'Inicio', milestone: false }
    ],
    analytics: {
      responses: 0,
      tone: '—',
      toneBreakdown: [],
      activeShare: '0%',
      alerts: ['Curso recién creado: aún no hay respuestas abiertas.'],
      discourse: []
    },
    wordClusters: [],
    draftQuestions: [],
    debates: [],
    cognitiveHeat: [
      { label: 'Comprensión', meta: 'Mín. 60% · Actual —', level: 'ok', badge: 'Sin datos', badgeClass: 'heat-badge--ok' },
      { label: 'Aplicación', meta: 'Mín. 60% · Actual —', level: 'ok', badge: 'Sin datos', badgeClass: 'heat-badge--ok' },
      { label: 'Análisis', meta: 'Mín. 55% · Actual —', level: 'ok', badge: 'Sin datos', badgeClass: 'heat-badge--ok' }
    ],
    thresholds: { comprension: 60, aplicacion: 60, analisis: 55 },
    tutorStyle: 'socratico',
    sessionLock: { classStart: '08:00', extraMinutes: 10, forceLocked: false }
  };
}

document.getElementById('createCourseBtn')?.addEventListener('click', () => {
  const name = document.getElementById('newCourseName')?.value.trim();
  const category = document.getElementById('newCourseCategory')?.value.trim();
  const description = document.getElementById('newCourseDesc')?.value.trim();
  const firstModule = document.getElementById('newCourseFirstModule')?.value.trim();
  const hint = document.getElementById('createCourseHint');

  if (!name) {
    if (hint) {
      hint.hidden = false;
      hint.textContent = 'Escribe un nombre para el curso.';
    }
    showToast('Falta el nombre del curso.');
    return;
  }

  const course = buildBlankCourse({ name, category, description, firstModule });
  courses.push(course);
  renderCourseList();
  setCreateMode('existing');
  selectCourse(course.id, { view: 'crear-contenido', silent: true });
  const moduleInput = document.getElementById('moduleTitleInput');
  if (moduleInput) moduleInput.value = firstModule || 'Primer micromódulo';
  if (hint) {
    hint.hidden = false;
    hint.textContent = `Curso ${course.code} creado. Continúa editando el micromódulo.`;
  }
  showToast(`Curso creado: ${course.name} (${course.code}).`);
});

/* ——— Borrador evaluación HU09 ——— */
function renderDraftQuestions() {
  const list = document.getElementById('draftQuestionList');
  if (!list) return;
  list.innerHTML = draftQuestions.map((q, index) => `
    <article class="draft-card" data-qid="${q.id}">
      <div class="draft-card__head">
        <h3>Pregunta ${index + 1}</h3>
        <div class="draft-card__actions">
          <button type="button" class="app-btn app-btn--sm app-btn--outline" data-edit-text="${q.id}">Editar texto</button>
          <button type="button" class="app-btn app-btn--sm app-btn--outline" data-edit-opts="${q.id}">Editar alternativas</button>
          <button type="button" class="app-btn app-btn--sm app-btn--muted" data-delete-q="${q.id}">Eliminar pregunta</button>
        </div>
      </div>
      <p class="draft-card__text" id="text-${q.id}">${q.text}</p>
      <ul class="draft-card__opts" id="opts-${q.id}">
        ${q.options.map((o) => `<li>${o}</li>`).join('')}
      </ul>
      <p class="inline-hint">Borrador de este curso — no visible para estudiantes hasta aprobar.</p>
    </article>
  `).join('') || '<p class="inline-hint">No hay preguntas en el borrador de este curso.</p>';
}

document.getElementById('generateQuizBtn')?.addEventListener('click', () => {
  renderDraftQuestions();
  document.getElementById('publishSuccess').hidden = true;
});

document.getElementById('draftQuestionList')?.addEventListener('click', (event) => {
  const del = event.target.closest('[data-delete-q]');
  if (del) {
    const id = del.dataset.deleteQ;
    const idx = draftQuestions.findIndex((q) => q.id === id);
    if (idx >= 0) draftQuestions.splice(idx, 1);
    renderDraftQuestions();
    showToast('Pregunta eliminada del borrador de este curso.');
    return;
  }

  const editText = event.target.closest('[data-edit-text]');
  if (editText) {
    const q = draftQuestions.find((item) => item.id === editText.dataset.editText);
    const next = prompt('Editar texto de la pregunta:', q.text);
    if (next && next.trim()) {
      q.text = next.trim();
      renderDraftQuestions();
    }
    return;
  }

  const editOpts = event.target.closest('[data-edit-opts]');
  if (editOpts) {
    const q = draftQuestions.find((item) => item.id === editOpts.dataset.editOpts);
    const next = prompt('Editar alternativas (separadas por |):', q.options.join(' | '));
    if (next && next.trim()) {
      q.options = next.split('|').map((s) => s.trim()).filter(Boolean);
      renderDraftQuestions();
    }
  }
});

document.getElementById('approvePublishBtn')?.addEventListener('click', () => {
  const course = getCourse();
  const code = course?.code || `NX-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  document.getElementById('spaceJoinCode').textContent = code;
  document.getElementById('publishSuccess').hidden = false;
  showToast(`Evaluación publicada en ${code}. Visible para estudiantes de este curso.`);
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
  const sorted = [...wordClusters].sort((a, b) => b.count - a.count);
  const limited =
    cloudSize === 'all'
      ? sorted
      : sorted.slice(0, Number(cloudSize) || 10);
  const max = limited[0]?.count || 1;

  cloud.innerHTML =
    limited
      .map((w) => {
        const ratio = w.count / max;
        const tier = ratio > 0.75 ? 'xl' : ratio > 0.5 ? 'lg' : ratio > 0.3 ? 'md' : 'sm';
        return `<button type="button" class="word-chip word-chip--tier-${tier}" data-word="${w.word}" role="listitem">
          <span class="word-chip__label">${w.word}</span>
          <span class="word-chip__count">${w.count}</span>
        </button>`;
      })
      .join('') || '<p class="inline-hint">Sin respuestas abiertas en este curso.</p>';
}

function renderDebates(course) {
  const grid = document.getElementById('debateGrid');
  if (!grid || !course) return;
  grid.innerHTML = course.debates
    .map(
      (debate, index) => `
    <article class="debate-card">
      <p class="debate-card__eyebrow">DEBATE ${index + 1} · DIVISIÓN ${debate.split}</p>
      <h3>${debate.title}</h3>
      <div class="debate-votes"><span style="width:${debate.yes}%">${debate.yesLabel}</span><span style="width:${debate.no}%">${debate.noLabel}</span></div>
      <p class="debate-card__hint">Úsala para activar al grupo en los primeros minutos de clase.</p>
    </article>`
    )
    .join('');
}

function renderAnalytics() {
  const course = getCourse();
  if (!course?.analytics) return;

  const ana = course.analytics;
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  setText('anaKpiResponses', String(ana.responses));
  setText('anaKpiTone', ana.tone);
  setText('anaKpiConcepts', String(wordClusters.length));
  setText('anaKpiActive', ana.activeShare);

  const toneBox = document.getElementById('anaToneBreakdown');
  if (toneBox) {
    const parts = (ana.toneBreakdown || []).map((item) => `${item.value}% ${item.label}`);
    toneBox.textContent = parts.length ? parts.join(' · ') : '—';
  }

  const clusterList = document.getElementById('clusterList');
  if (clusterList) {
    const top = [...wordClusters].sort((a, b) => b.count - a.count).slice(0, 3);
    clusterList.innerHTML = top
      .map(
        (w, i) => `
      <button type="button" class="cluster-item" data-word="${w.word}">
        <span class="cluster-item__rank">${i + 1}</span>
        <span class="cluster-item__body">
          <strong>${w.word}</strong>
          <span>${w.count} menciones</span>
        </span>
      </button>`
      )
      .join('');
  }

  const alerts = document.getElementById('analyticsAlerts');
  if (alerts) {
    alerts.innerHTML = ana.alerts.map((item) => `<li>${item}</li>`).join('');
  }

  const discourseBody = document.getElementById('discourseTableBody');
  if (discourseBody) {
    discourseBody.innerHTML = ana.discourse
      .map((row) => {
        const width = Math.max(8, row.intensity);
        const cls = row.intensity >= 70 ? '' : row.intensity >= 40 ? 'progress-fill--warn' : 'progress-fill--danger';
        return `<tr>
          <td>${row.name}</td>
          <td>${row.posts}</td>
          <td>${row.topic}</td>
          <td>
            <div class="mini-meter">
              <div class="progress-track"><span class="progress-fill ${cls}" style="width:${width}%"></span></div>
              <span>${row.intensity}%</span>
            </div>
          </td>
        </tr>`;
      })
      .join('');
  }

  renderWordCloud();
  renderDebates(course);
}

document.getElementById('wordCloud')?.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-word]');
  if (!chip) return;
  const cluster = wordClusters.find((w) => w.word === chip.dataset.word);
  if (!cluster) return;
  const box = document.getElementById('clusterExamples');
  document.getElementById('clusterExamplesTitle').textContent = `Ejemplos anónimos · “${cluster.word}”`;
  document.getElementById('clusterExamplesList').innerHTML =
    cluster.examples.map((ex) => `<li>${ex}</li>`).join('');
  box.hidden = false;
});

document.getElementById('clusterList')?.addEventListener('click', (event) => {
  const item = event.target.closest('[data-word]');
  if (!item) return;
  const cluster = wordClusters.find((w) => w.word === item.dataset.word);
  if (!cluster) return;
  const box = document.getElementById('clusterExamples');
  document.getElementById('clusterExamplesTitle').textContent = `Ejemplos anónimos · “${cluster.word}”`;
  document.getElementById('clusterExamplesList').innerHTML =
    cluster.examples.map((ex) => `<li>${ex}</li>`).join('');
  box.hidden = false;
});

document.querySelectorAll('[data-cloud-size]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-cloud-size]').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    cloudSize = btn.dataset.cloudSize;
    renderWordCloud();
  });
});

document.getElementById('generateDebateBtn')?.addEventListener('click', () => {
  const course = getCourse();
  if (!course) {
    showToast('Elige un curso para generar debates.');
    return;
  }
  renderDebates(course);
  showToast(`Debates actualizados para ${course.code}.`);
});

function renderProfile() {
  const totalStudents = courses.reduce((sum, course) => sum + course.totalStudents, 0);
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  setText('profileCoursesCount', String(courses.length));
  setText('profileStudentsCount', String(totalStudents));

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('nexia_user') || 'null');
  } catch {
    user = null;
  }
  const name = user?.name || 'Docente NexIA';
  const email = user?.email || 'docente@gmail.com';
  setText('profileName', name);
  setText('profileRole', `Cuenta de docente · ${email}`);
  const nameInput = document.getElementById('profileDisplayName');
  const emailInput = document.getElementById('profileEmail');
  if (nameInput && !nameInput.dataset.touched) nameInput.value = name;
  if (emailInput) emailInput.value = email;
}

document.getElementById('saveProfileBtn')?.addEventListener('click', () => {
  const nameInput = document.getElementById('profileDisplayName');
  if (nameInput) nameInput.dataset.touched = 'true';
  const name = nameInput?.value.trim() || 'Docente NexIA';
  document.getElementById('profileName').textContent = name;
  document.querySelectorAll('.sidebar-user__name, .app-user-name').forEach((el) => {
    el.textContent = name;
  });
  showToast('Perfil actualizado.');
});

document.getElementById('savePrefsBtn')?.addEventListener('click', () => {
  showToast('Preferencias guardadas en este dispositivo (demo).');
});

document.getElementById('fakePasswordBtn')?.addEventListener('click', () => {
  showToast('Cambio de contraseña disponible en la versión con backend.');
});

document.getElementById('saveCourseIdentityBtn')?.addEventListener('click', () => {
  const course = getCourse();
  if (!course) return;
  const name = document.getElementById('configCourseName')?.value.trim();
  const desc = document.getElementById('configCourseDesc')?.value.trim();
  if (name) course.name = name;
  if (desc) course.description = desc;
  updateCourseChrome(course);
  renderCourseList();
  showToast(`Identidad de ${course.code} guardada.`);
});

document.getElementById('saveNotifyBtn')?.addEventListener('click', () => {
  const course = getCourse();
  showToast(`Notificaciones guardadas para ${course?.code || 'el curso'}.`);
});

/* ——— HU-013: cierre automático y tiempo adicional ——— */
function ensureSessionLock(course) {
  if (!course.sessionLock) {
    course.sessionLock = { classStart: '08:00', extraMinutes: 10, forceLocked: false };
  }
  return course.sessionLock;
}

function computeSessionLocked(session) {
  if (session.forceLocked) return { locked: true, reason: 'Bloqueo manual activo' };
  const [hh, mm] = String(session.classStart || '08:00').split(':').map(Number);
  const now = new Date();
  const start = new Date(now);
  start.setHours(hh || 0, mm || 0, 0, 0);
  const deadline = new Date(start.getTime() + (Number(session.extraMinutes) || 0) * 60000);
  if (now >= deadline) {
    return {
      locked: true,
      reason: `Cerrado desde las ${session.classStart}${session.extraMinutes ? ` (+${session.extraMinutes} min)` : ''}`
    };
  }
  const minsLeft = Math.max(0, Math.ceil((deadline - now) / 60000));
  return {
    locked: false,
    reason: `Abierto · cierra a las ${session.classStart}${session.extraMinutes ? ` (+${session.extraMinutes} min)` : ''} · ~${minsLeft} min restantes`
  };
}

function persistSessionLock(course) {
  try {
    const stored = JSON.parse(localStorage.getItem('nexia_session_lock') || '{}');
    const session = ensureSessionLock(course);
    const state = computeSessionLocked(session);
    stored[course.id] = {
      ...session,
      code: course.code,
      locked: state.locked,
      updatedAt: Date.now()
    };
    localStorage.setItem('nexia_session_lock', JSON.stringify(stored));
  } catch {
    /* ignore */
  }
}

function applySessionLockUI(course) {
  if (!course) return;
  const session = ensureSessionLock(course);
  const startInput = document.getElementById('classStartTime');
  const extraSelect = document.getElementById('extraMinutesSelect');
  const chip = document.getElementById('sessionLockChip');
  const hint = document.getElementById('sessionLockHint');
  const status = document.getElementById('sessionLockStatus');
  const saved = document.getElementById('sessionLockSaved');
  if (startInput) startInput.value = session.classStart || '08:00';
  if (extraSelect) extraSelect.value = String(session.extraMinutes ?? 10);
  const state = computeSessionLocked(session);
  if (chip) {
    chip.textContent = state.locked ? 'Bloqueado' : 'Abierto';
    chip.className = state.locked ? 'status-chip status-chip--red' : 'status-chip status-chip--mint';
  }
  if (hint) hint.textContent = state.reason;
  status?.classList.toggle('is-locked', state.locked);
  if (saved) saved.hidden = true;
  persistSessionLock(course);
}

document.getElementById('saveSessionLockBtn')?.addEventListener('click', () => {
  const course = getCourse();
  if (!course) return;
  const session = ensureSessionLock(course);
  session.classStart = document.getElementById('classStartTime')?.value || '08:00';
  session.extraMinutes = Number(document.getElementById('extraMinutesSelect')?.value || 0);
  session.forceLocked = false;
  applySessionLockUI(course);
  document.getElementById('sessionLockSaved').hidden = false;
  showToast(`Horario de clase guardado para ${course.code}.`);
});

document.getElementById('grantExtraTimeBtn')?.addEventListener('click', () => {
  const course = getCourse();
  if (!course) return;
  const session = ensureSessionLock(course);
  const extra = Number(document.getElementById('extraMinutesSelect')?.value || 10);
  session.extraMinutes = extra;
  session.forceLocked = false;
  applySessionLockUI(course);
  document.getElementById('sessionLockSaved').hidden = false;
  showToast(`Tiempo adicional de +${extra} min otorgado en ${course.code}.`);
});

document.getElementById('forceLockBtn')?.addEventListener('click', () => {
  const course = getCourse();
  if (!course) return;
  ensureSessionLock(course).forceLocked = true;
  applySessionLockUI(course);
  showToast(`Evaluación preclase bloqueada en ${course.code}.`);
});

document.getElementById('forceUnlockBtn')?.addEventListener('click', () => {
  const course = getCourse();
  if (!course) return;
  const session = ensureSessionLock(course);
  session.forceLocked = false;
  /* Empuja el cierre 30 min desde ahora para reabrir en demo */
  const now = new Date();
  now.setMinutes(now.getMinutes() + 30);
  session.classStart = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  session.extraMinutes = 0;
  applySessionLockUI(course);
  showToast(`Evaluación reabierta en ${course.code} (demo +30 min).`);
});

/* ——— HU-023: carga PDF/DOCX → micromódulos ——— */
function renderDocPreviewCards(fileName, topic) {
  const host = document.getElementById('docPreviewCards');
  if (!host) return;
  const base = topic || 'Conceptos clave';
  const cards = [
    { title: `${base} · Idea central`, text: `Resumen condensado a partir de «${fileName}».` },
    { title: `${base} · Analogía breve`, text: 'Explicación en lenguaje accesible para preclase (≤ 3 min).' },
    { title: `${base} · Chequeo rápido`, text: 'Pregunta de comprensión generada para el borrador de evaluación.' }
  ];
  host.hidden = false;
  host.innerHTML = cards
    .map(
      (c) => `
    <article class="doc-preview-card">
      <h3>${c.title}</h3>
      <p>${c.text}</p>
    </article>`
    )
    .join('');
  const notes = document.getElementById('moduleNotes');
  if (notes && !notes.value.trim()) {
    notes.value = cards.map((c) => `• ${c.title}: ${c.text}`).join('\n');
  }
}

function processUploadedDocument(file) {
  const panel = document.getElementById('docProcessPanel');
  const fill = document.getElementById('docProcessFill');
  const msg = document.getElementById('docProcessMsg');
  const preview = document.getElementById('docPreviewCards');
  if (!file) return;

  const name = file.name.toLowerCase();
  if (!name.endsWith('.pdf') && !name.endsWith('.docx')) {
    showToast('Solo se admiten archivos PDF o DOCX.');
    return;
  }

  if (preview) {
    preview.hidden = true;
    preview.innerHTML = '';
  }
  if (panel) panel.hidden = false;
  if (msg) msg.textContent = 'La IA está resumiendo tu material';
  if (fill) fill.style.width = '12%';

  let progress = 12;
  const tick = window.setInterval(() => {
    progress = Math.min(92, progress + 16);
    if (fill) fill.style.width = `${progress}%`;
  }, 280);

  window.setTimeout(() => {
    window.clearInterval(tick);
    if (fill) fill.style.width = '100%';
    if (msg) msg.textContent = 'Resumen listo · vista previa de micromódulos';
    const topic = document.getElementById('moduleTitleInput')?.value.trim() || 'Micromódulo';
    renderDocPreviewCards(file.name, topic);
    showToast(`Documento «${file.name}» procesado.`);
  }, 1600);
}

document.getElementById('moduleDocUpload')?.addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  processUploadedDocument(file);
});

const docUploadZone = document.getElementById('docUploadZone');
['dragenter', 'dragover'].forEach((type) => {
  docUploadZone?.addEventListener(type, (event) => {
    event.preventDefault();
    docUploadZone.classList.add('is-dragging');
  });
});
['dragleave', 'drop'].forEach((type) => {
  docUploadZone?.addEventListener(type, (event) => {
    event.preventDefault();
    docUploadZone.classList.remove('is-dragging');
  });
});
docUploadZone?.addEventListener('drop', (event) => {
  const file = event.dataTransfer?.files?.[0];
  const input = document.getElementById('moduleDocUpload');
  if (file && input) {
    const dt = new DataTransfer();
    dt.items.add(file);
    input.files = dt.files;
  }
  processUploadedDocument(file);
});

/* ——— Config HU08 + HU15 ——— */
document.getElementById('saveThresholdsBtn')?.addEventListener('click', () => {
  const course = getCourse();
  if (course) {
    document.querySelectorAll('.threshold-input').forEach((input) => {
      const area = input.dataset.area;
      if (area) course.thresholds[area] = Number(input.value);
    });
    persistCourseThresholds(course);
    updateThresholdPreview(course);
    // HU08 CA02/CA03: los umbrales quedan disponibles para el panel estudiante
    // (resalta lectura base; no añade material nuevo si supera el corte).
  }
  document.getElementById('thresholdSaved').hidden = false;
  showToast(`Umbrales guardados para ${course?.code || 'el curso'}.`);
});

document.querySelectorAll('.tutor-style').forEach((btn) => {
  btn.addEventListener('click', () => {
    const course = getCourse();
    document.querySelectorAll('.tutor-style').forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-checked', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-checked', 'true');
    if (course) course.tutorStyle = btn.dataset.tutor;
    document.getElementById('tutorStyleHint').textContent =
      `Estilo activo: ${btn.querySelector('strong').textContent}`;
  });
});

document.getElementById('logoutDocente')?.addEventListener('click', () => {
  localStorage.removeItem('nexia_role');
  localStorage.removeItem('nexia_user');
  localStorage.removeItem(COURSE_STORAGE_KEY);
});

/* Init */
syncCourseSwitchers();
renderCourseList();
renderProfile();
updateCourseChrome(null);

const savedCourseId = localStorage.getItem(COURSE_STORAGE_KEY);
if (savedCourseId && courses.some((course) => course.id === savedCourseId)) {
  selectCourse(savedCourseId, { enterWorkspace: false, silent: true });
}
navigateToView('mis-cursos');
