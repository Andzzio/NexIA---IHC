(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.NexiaStudentLogic = api;
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const LESSON_CONCEPTS = [
    {
      id: 'clases-objetos',
      title: 'Clases y objetos',
      readingTime: '5 min de lectura',
      lead: 'Un plano claro. Múltiples instancias.',
      text: 'Una clase define la estructura y comportamiento de una entidad; cada objeto es una instancia concreta con sus propios valores de atributos.',
      codeLang: 'PYTHON',
      codeLines: [
        'class Vehiculo:',
        '  def __init__(self, marca):',
        '    self.marca = marca',
        'auto = Vehiculo("Toyota")',
        'print(auto.marca)'
      ],
      diagramParent: 'Clase: Vehículo',
      diagramChildren: ['Obj: Auto', 'Obj: Moto'],
      caption: 'Cada instancia mantiene su propio estado a partir de la misma definición de clase.',
      course: 'Programación Orientada a Objetos',
      voicePrompt: '¿Cuál es la diferencia práctica entre una clase y una instancia en memoria?'
    },
    {
      id: 'herencia',
      title: 'Herencia y polimorfismo',
      readingTime: '6 min de lectura',
      lead: 'Aprender una vez. Reutilizar muchas.',
      text: 'La herencia permite crear una clase a partir de otra. La clase hija reutiliza sus atributos y métodos y puede añadir su propio comportamiento.',
      codeLang: 'PYTHON',
      codeLines: [
        'class Vehiculo:',
        '  def moverse(self):',
        '    return "En movimiento"',
        'class Auto(Vehiculo):',
        '  pass'
      ],
      diagramParent: 'Vehículo',
      diagramChildren: ['Auto', 'Moto'],
      caption: 'Auto hereda el método moverse() sin tener que escribirlo de nuevo.',
      course: 'Programación Orientada a Objetos',
      voicePrompt: '¿Cuándo conviene usar herencia en lugar de composición entre clases?'
    },
    {
      id: 'polimorfismo',
      title: 'Polimorfismo en acción',
      readingTime: '7 min de lectura',
      lead: 'Un mismo mensaje. Distintas respuestas.',
      text: 'El polimorfismo permite invocar el mismo método sobre objetos de distintas subclases y obtener comportamientos especializados en tiempo de ejecución.',
      codeLang: 'PYTHON',
      codeLines: [
        'class Perro(Animal):',
        '  def hablar(self): return "Guau"',
        'class Gato(Animal):',
        '  def hablar(self): return "Miau"',
        'for a in [Perro(), Gato()]: a.hablar()'
      ],
      diagramParent: 'Animal · hablar()',
      diagramChildren: ['Perro → Guau', 'Gato → Miau'],
      caption: 'El código cliente llama a hablar() sin depender del tipo concreto de cada objeto.',
      course: 'Programación Orientada a Objetos',
      voicePrompt: '¿Por qué el polimorfismo evita llenar el código de condicionales if/elif por tipo?'
    },
    {
      id: 'encapsulamiento',
      title: 'Encapsulamiento',
      readingTime: '5 min de lectura',
      lead: 'Protege el estado. Expone solo lo necesario.',
      text: 'El encapsulamiento restringe el acceso directo a los atributos internos de un objeto y controla sus cambios mediante métodos públicos validados.',
      codeLang: 'PYTHON',
      codeLines: [
        'class Cuenta:',
        '  def __init__(self, saldo):',
        '    self.__saldo = saldo',
        '  def depositar(self, monto):',
        '    if monto > 0: self.__saldo += monto'
      ],
      diagramParent: 'Cuenta (interfaz)',
      diagramChildren: ['__saldo (privado)', 'depositar()'],
      caption: 'Al validar en depositar(), se impide que el saldo quede en un estado inválido.',
      course: 'Programación Orientada a Objetos',
      voicePrompt: '¿Qué riesgos existen si dejo todos los atributos de una clase como públicos?'
    },
    {
      id: 'abstractas',
      title: 'Clases abstractas',
      readingTime: '6 min de lectura',
      lead: 'Define el contrato. Delega el detalle.',
      text: 'Una clase abstracta no se instancia directamente; declara métodos que las subclases deben implementar para garantizar un comportamiento común.',
      codeLang: 'PYTHON',
      codeLines: [
        'from abc import ABC, abstractmethod',
        'class Figura(ABC):',
        '  @abstractmethod',
        '  def area(self): pass',
        'class Circulo(Figura): ...'
      ],
      diagramParent: 'Figura (ABC)',
      diagramChildren: ['Círculo', 'Rectángulo'],
      caption: 'Todas las subclases de Figura están obligadas a definir su propio método area().',
      course: 'Programación Orientada a Objetos',
      voicePrompt: '¿En qué se diferencia una clase abstracta de una interfaz pura?'
    }
  ];

  function getConceptStep(currentIndex, delta) {
    const total = LESSON_CONCEPTS.length;
    const raw = Number(currentIndex) + Number(delta || 0);
    const index = Math.max(0, Math.min(total - 1, raw));
    return {
      index,
      total,
      label: `Concepto ${index + 1} de ${total}`,
      canPrev: index > 0,
      canNext: index < total - 1,
      concept: LESSON_CONCEPTS[index]
    };
  }

  function toggleConceptState(stateSet, conceptId) {
    if (stateSet.has(conceptId)) {
      stateSet.delete(conceptId);
      return false;
    }
    stateSet.add(conceptId);
    return true;
  }

  const CALENDAR_MONTHS = [
    {
      index: 0,
      title: 'Octubre 2026',
      monthShort: 'OCT',
      leadingMuted: [28, 29, 30],
      daysInMonth: 31,
      trailingMuted: [1],
      today: null,
      sessions: {
        14: {
          day: 14,
          monthShort: 'OCT',
          weekday: 'Miércoles',
          time: '19:00 – 19:10',
          topic: 'Clases y objetos',
          tag: 'Clases',
          desc: 'Repaso inicial de atributos, constructores e instancias.',
          duration: '10 min',
          type: 'scheduled'
        },
        27: {
          day: 27,
          monthShort: 'OCT',
          weekday: 'Martes',
          time: '19:30 – 19:40',
          topic: 'Encapsulamiento',
          tag: 'Repaso',
          desc: 'Ejercicios cortos sobre visibilidad y getters/setters.',
          duration: '10 min',
          type: 'tag'
        }
      }
    },
    {
      index: 1,
      title: 'Noviembre 2026',
      monthShort: 'NOV',
      leadingMuted: [26, 27, 28, 29, 30, 31],
      daysInMonth: 30,
      trailingMuted: [1, 2, 3, 4, 5, 6],
      today: 22,
      sessions: {
        24: {
          day: 24,
          monthShort: 'NOV',
          weekday: 'Martes',
          time: '19:00 – 19:05',
          topic: 'Herencia',
          tag: 'Herencia',
          desc: 'Flashcards y preguntas rápidas para consolidar lo aprendido.',
          duration: '5 min',
          type: 'scheduled'
        },
        28: {
          day: 28,
          monthShort: 'NOV',
          weekday: 'Sábado',
          time: '11:00 – 11:07',
          topic: 'Polimorfismo',
          tag: 'Repaso',
          desc: 'Mini-ejercicios de sobreescritura y dispatch dinámico.',
          duration: '7 min',
          type: 'tag'
        }
      }
    },
    {
      index: 2,
      title: 'Diciembre 2026',
      monthShort: 'DIC',
      leadingMuted: [30],
      daysInMonth: 31,
      trailingMuted: [1, 2, 3],
      today: null,
      sessions: {
        5: {
          day: 5,
          monthShort: 'DIC',
          weekday: 'Sábado',
          time: '18:30 – 18:45',
          topic: 'Clases abstractas',
          tag: 'Abstractas',
          desc: 'Práctica guiada comparando clases abstractas e interfaces.',
          duration: '15 min',
          type: 'scheduled'
        },
        12: {
          day: 12,
          monthShort: 'DIC',
          weekday: 'Sábado',
          time: '19:00 – 19:20',
          topic: 'Simulacro final POO',
          tag: 'Final',
          desc: 'Autoevaluación integradora de todos los conceptos del ciclo.',
          duration: '20 min',
          type: 'tag'
        }
      }
    }
  ];

  function navigateCalendarMonth(currentIndex, delta) {
    const raw = Number(currentIndex) + Number(delta || 0);
    const index = Math.max(0, Math.min(CALENDAR_MONTHS.length - 1, raw));
    const month = CALENDAR_MONTHS[index];
    return {
      ...month,
      canPrev: index > 0,
      canNext: index < CALENDAR_MONTHS.length - 1
    };
  }

  function getScheduledSession(monthIndex, day) {
    const month = CALENDAR_MONTHS[monthIndex];
    if (!month || !month.sessions) return null;
    return month.sessions[day] || null;
  }

  function buildSpaceReportCsv(report) {
    const lines = [
      'Métrica,Valor',
      `Espacio,${report.title}`,
      `Código,${report.code}`,
      `Participantes,${report.participants}`,
      `Acierto general,${report.accuracy}`,
      '',
      'Tema,Porcentaje de acierto'
    ];
    for (const topic of report.topics || []) {
      lines.push(`${topic.name},${topic.score}`);
    }
    return lines.join('\n');
  }

  function validateProfileUpdate(name, schedule) {
    const cleanName = String(name || '').trim();
    const cleanSchedule = String(schedule || '').trim() || '19:00 – 21:00';
    if (!cleanName) {
      return { ok: false, error: 'El nombre no puede estar vacío.' };
    }
    return { ok: true, name: cleanName, schedule: cleanSchedule };
  }

  function validatePasswordChange(currentPass, nextPass, confirmPass) {
    if (!currentPass || !nextPass || !confirmPass) {
      return { ok: false, error: 'Completa todos los campos de contraseña.' };
    }
    if (String(nextPass).length < 6) {
      return { ok: false, error: 'La nueva contraseña debe tener al menos 6 caracteres.' };
    }
    if (nextPass !== confirmPass) {
      return { ok: false, error: 'Las contraseñas nuevas no coinciden.' };
    }
    return { ok: true };
  }

  const PROGRESS_PERIOD_ORDER = ['semana', 'mes', 'ciclo'];
  const PROGRESS_PERIODS = {
    semana: {
      key: 'semana',
      label: 'Esta semana',
      completedTopics: '2',
      avgAccuracy: '82 %',
      weeksPrep: '1',
      note: 'Tu ritmo durante los últimos 7 días'
    },
    mes: {
      key: 'mes',
      label: 'Este mes',
      completedTopics: '8',
      avgAccuracy: '76 %',
      weeksPrep: '4',
      note: 'Tu aprendizaje en perspectiva'
    },
    ciclo: {
      key: 'ciclo',
      label: 'Todo el ciclo',
      completedTopics: '19',
      avgAccuracy: '79 %',
      weeksPrep: '10',
      note: 'Resumen acumulado del semestre'
    }
  };

  function getProgressByPeriod(key) {
    return PROGRESS_PERIODS[key] || PROGRESS_PERIODS.mes;
  }

  function getNextPeriodKey(currentKey) {
    const idx = PROGRESS_PERIOD_ORDER.indexOf(currentKey);
    if (idx === -1) return 'mes';
    return PROGRESS_PERIOD_ORDER[(idx + 1) % PROGRESS_PERIOD_ORDER.length];
  }

  const COURSES_CATALOG = {
    poo: {
      id: 'poo',
      title: 'Programación orientada a objetos',
      concepts: LESSON_CONCEPTS
    },
    fisica: {
      id: 'fisica',
      title: 'Física II',
      concepts: [
        {
          id: 'campo-magnetico',
          title: 'Campo magnético',
          readingTime: '6 min de lectura',
          lead: 'Cargas en movimiento. Fuerzas invisibles.',
          text: 'Un campo magnético B ejerce una fuerza perpendicular tanto a la velocidad de la carga como a la dirección del campo.',
          codeLang: 'FÓRMULA',
          codeLines: [
            'F = q · (v × B)',
            '|F| = |q| · v · B · sin(θ)',
            'Unidad SI: Tesla (T) = N / (A · m)'
          ],
          diagramParent: 'Campo magnético (B)',
          diagramChildren: ['Velocidad (v)', 'Fuerza (F ⊥ v, B)'],
          caption: 'Usa la regla de la mano derecha para determinar la dirección de la fuerza magnética.',
          course: 'Física II',
          voicePrompt: '¿Por qué una carga en reposo no experimenta fuerza magnética dentro de un campo B?'
        },
        {
          id: 'fuerza-lorentz',
          title: 'Fuerza de Lorentz',
          readingTime: '5 min de lectura',
          lead: 'Electricidad y magnetismo en una ecuación.',
          text: 'Cuando existen simultáneamente un campo eléctrico E y un campo magnético B, la fuerza total sobre una carga es la suma vectorial de ambas.',
          codeLang: 'FÓRMULA',
          codeLines: [
            'F_total = q · (E + v × B)',
            'F_electrica = q · E',
            'F_magnetica = q · (v × B)'
          ],
          diagramParent: 'Fuerza de Lorentz',
          diagramChildren: ['Componente E', 'Componente v × B'],
          caption: 'El campo eléctrico puede acelerar la partícula; el magnético solo desvía su trayectoria.',
          course: 'Física II',
          voicePrompt: '¿Por qué el campo magnético no realiza trabajo sobre una carga libre?'
        },
        {
          id: 'ley-biot-savart',
          title: 'Ley de Biot-Savart',
          readingTime: '7 min de lectura',
          lead: 'Corriente eléctrica que genera magnetismo.',
          text: 'La ley de Biot-Savart permite calcular el campo magnético producido por un elemento de corriente I·dl en cualquier punto del espacio.',
          codeLang: 'FÓRMULA',
          codeLines: [
            'dB = (μ₀ / 4π) · (I · dl × r̂) / r²',
            'μ₀ = 4π × 10⁻⁷ T·m/A',
            'Conductor recto infinito: B = μ₀·I / (2π·r)'
          ],
          diagramParent: 'Corriente (I)',
          diagramChildren: ['Elemento dl', 'Campo dB ∝ 1/r²'],
          caption: 'A mayor distancia r del conductor, la intensidad del campo disminuye.',
          course: 'Física II',
          voicePrompt: '¿Cuándo conviene aplicar Ley de Ampère en lugar de Biot-Savart?'
        }
      ]
    },
    mate: {
      id: 'mate',
      title: 'Matemática computacional',
      concepts: [
        {
          id: 'ecuaciones-diferencia',
          title: 'Ecuaciones en diferencia',
          readingTime: '6 min de lectura',
          lead: 'Modela el cambio paso a paso.',
          text: 'Una ecuación en diferencia relaciona el valor de una sucesión en el paso n con sus valores anteriores, clave para analizar algoritmos recursivos.',
          codeLang: 'RECURRENCIA',
          codeLines: [
            'aₙ = 2 · aₙ₋₁ + 1',
            'Caso base: a₀ = 0',
            'Solución cerrada: aₙ = 2ⁿ − 1'
          ],
          diagramParent: 'Recurrencia aₙ',
          diagramChildren: ['Caso base a₀', 'Solución cerrada'],
          caption: 'Las ecuaciones en diferencia describen la complejidad temporal de divide y vencerás.',
          course: 'Matemática computacional',
          voicePrompt: '¿Cómo se halla la ecuación característica de una recurrencia homogénea de orden 2?'
        },
        {
          id: 'recurrencias-lineales',
          title: 'Recurrencias lineales homogéneas',
          readingTime: '7 min de lectura',
          lead: 'Raíces características que revelan el crecimiento.',
          text: 'Sustituyendo aₙ = rⁿ se obtiene un polinomio característico cuyas raíces determinan la forma exacta de la solución general.',
          codeLang: 'RECURRENCIA',
          codeLines: [
            'aₙ − 5·aₙ₋₁ + 6·aₙ₋₂ = 0',
            'r² − 5r + 6 = 0  ⇒  r₁ = 2, r₂ = 3',
            'aₙ = c₁·2ⁿ + c₂·3ⁿ'
          ],
          diagramParent: 'Polinomio característico',
          diagramChildren: ['Raíces distintas', 'Raíces repetidas'],
          caption: 'Las condiciones iniciales a₀ y a₁ fijan las constantes c₁ y c₂.',
          course: 'Matemática computacional',
          voicePrompt: '¿Qué cambia en la solución general cuando el polinomio tiene una raíz doble?'
        },
        {
          id: 'teorema-maestro',
          title: 'Aplicaciones en algoritmos',
          readingTime: '5 min de lectura',
          lead: 'De recurrencia a cota asintótica.',
          text: 'Algoritmos como Merge Sort obedecen T(n) = 2T(n/2) + O(n), cuya solución muestra un crecimiento O(n log n).',
          codeLang: 'ANÁLISIS',
          codeLines: [
            'T(n) = a·T(n/b) + f(n)',
            'Merge Sort: a=2, b=2, f(n)=n',
            'Resultado: T(n) = Θ(n log n)'
          ],
          diagramParent: 'Divide y vencerás',
          diagramChildren: ['Subproblemas (a)', 'Costo combinar f(n)'],
          caption: 'Identificar a, b y f(n) permite acotar el tiempo de ejecución sin expandir todo el árbol.',
          course: 'Matemática computacional',
          voicePrompt: '¿En qué casos no se puede aplicar directamente el Teorema Maestro?'
        }
      ]
    }
  };

  function getCourseConceptStep(courseId, currentIndex, delta) {
    const course = COURSES_CATALOG[courseId] || COURSES_CATALOG.poo;
    const total = course.concepts.length;
    const raw = Number(currentIndex) + Number(delta || 0);
    const index = Math.max(0, Math.min(total - 1, raw));
    return {
      courseId: course.id,
      courseTitle: course.title,
      index,
      total,
      label: `Concepto ${index + 1} de ${total}`,
      canPrev: index > 0,
      canNext: index < total - 1,
      concept: course.concepts[index]
    };
  }

  const SHARED_SPACES_DIRECTORY = {
    NX4821: {
      code: 'NX4821',
      title: 'Herencia y polimorfismo',
      course: 'Programación orientada a objetos',
      tag: 'PROGRAMACIÓN',
      tagVariant: 'purple',
      desc: 'Descubre cómo las clases comparten y transforman comportamientos.',
      createdAt: 'Creado el 20 de nov. de 2026',
      questions: 10,
      participants: 24,
      accuracy: '68%',
      avgScore: '7/10',
      avgTime: '12 min',
      exercise: {
        question: '¿Cuál es la principal ventaja del polimorfismo?',
        options: [
          'A) Reutilizar código',
          'B) Permitir que un mismo método tenga diferentes comportamientos',
          'C) Evitar la herencia entre clases',
          'D) Aumentar el número de clases'
        ],
        codeLang: '</> JavaScript',
        codeLines: [
          'class Animal {',
          '  hablar() { return "..."; }',
          '}',
          'class Perro extends Animal {',
          '  hablar() { return "Guau"; }',
          '}',
          'class Gato extends Animal {',
          '  hablar() { return "Miau"; }',
          '}'
        ],
        tipTitle: 'Piensa en el comportamiento',
        tipText: 'Observa el método hablar() en cada clase. ¿Qué se mantiene y qué cambia entre los objetos?'
      },
      topicBars: [
        { name: 'Herencia', pct: 80 },
        { name: 'Polimorfismo', pct: 40 },
        { name: 'Sobreescritura de métodos', pct: 60 },
        { name: 'Clases abstractas', pct: 80 }
      ],
      recommendation: {
        title: 'Refuerza el polimorfismo',
        text: 'El grupo alcanza un 40% de acierto en este tema, frente al 80% en herencia. Trabaja con un mismo método en distintas subclases para comparar sus comportamientos.',
        nextTitle: 'Perro y Gato: dos formas de hablar()'
      },
      hardQuestions: [
        { num: 4, text: '¿Cuál es el resultado del siguiente ejemplo de polimorfismo?', topic: 'Polimorfismo', pct: '32%' },
        { num: 7, text: 'Identifica la ventaja principal del polimorfismo.', topic: 'Polimorfismo', pct: '32%' },
        { num: 9, text: '¿Qué método se ejecuta en la sobreescritura?', topic: 'Sobreescritura de métodos', pct: '32%' }
      ]
    },
    NX7392: {
      code: 'NX7392',
      title: 'Circuitos eléctricos',
      course: 'Física II',
      tag: 'FÍSICA',
      tagVariant: 'mint',
      desc: 'Explora cómo se relacionan el voltaje, la corriente y la resistencia.',
      createdAt: 'Creado el 18 de nov. de 2026',
      questions: 8,
      participants: 12,
      accuracy: '74%',
      avgScore: '6/8',
      avgTime: '9 min',
      exercise: {
        question: 'En un circuito en serie con dos resistencias R1 y R2, ¿cómo es la corriente que circula por ellas?',
        options: [
          'A) La corriente es la misma en ambas resistencias',
          'B) La corriente se divide en dos caminos distintos',
          'C) La corriente se anula al pasar por R1',
          'D) El voltaje siempre es igual en ambas sin importar sus valores'
        ],
        codeLang: 'LEY DE OHM',
        codeLines: [
          'V = I × R_eq',
          'Serie:    R_eq = R1 + R2',
          'Paralelo: 1/R_eq = 1/R1 + 1/R2',
          'Corriente en serie: I₁ = I₂ = I_total'
        ],
        tipTitle: 'Recuerda el camino de la corriente',
        tipText: 'En serie solo existe una trayectoria cerrada, por lo que toda la carga fluye por cada componente.'
      },
      topicBars: [
        { name: 'Ley de Ohm', pct: 88 },
        { name: 'Resistencias en serie', pct: 76 },
        { name: 'Resistencias en paralelo', pct: 52 },
        { name: 'Leyes de Kirchhoff', pct: 64 }
      ],
      recommendation: {
        title: 'Refuerza circuitos en paralelo',
        text: 'El grupo alcanza un 52% de acierto en resistencia equivalente en paralelo frente al 88% en Ley de Ohm. Practica divisores de corriente.',
        nextTitle: 'Cálculo de R_eq con 3 ramas en paralelo'
      },
      hardQuestions: [
        { num: 3, text: 'Calcula la resistencia equivalente de dos ramas en paralelo de 6 Ω y 3 Ω.', topic: 'Resistencias en paralelo', pct: '42%' },
        { num: 6, text: 'Aplica la ley de nodos de Kirchhoff en la bifurcación A.', topic: 'Leyes de Kirchhoff', pct: '50%' },
        { num: 8, text: '¿Qué ocurre con la corriente total si agregas una rama en paralelo?', topic: 'Resistencias en paralelo', pct: '48%' }
      ]
    }
  };

  let generatedSpaceSeq = 5100;

  function registerSharedSpace(input) {
    const title = String(input?.title || '').trim() || 'Nuevo espacio colaborativo';
    const course = String(input?.course || '').trim() || 'Programación orientada a objetos';
    const questions = Number(input?.questions) || 5;
    let code = `NX${generatedSpaceSeq}`;
    while (SHARED_SPACES_DIRECTORY[code]) {
      generatedSpaceSeq += 13;
      code = `NX${generatedSpaceSeq}`;
    }
    generatedSpaceSeq += 13;

    const space = {
      code,
      title,
      course,
      tag: 'NUEVO',
      tagVariant: 'purple',
      desc: `Espacio colaborativo de ${title} generado con IA.`,
      createdAt: 'Creado hoy · 2026',
      questions,
      participants: 1,
      accuracy: '—',
      avgScore: `0/${questions}`,
      avgTime: '0 min',
      exercise: {
        question: `¿Cuál es la idea central que resume «${title}»?`,
        options: [
          `A) Aplicar los fundamentos de ${title} a problemas reales`,
          'B) Memorizar definiciones sin contexto',
          'C) Evitar el análisis de casos prácticos',
          'D) Omitir la estructura base del tema'
        ],
        codeLang: 'RESUMEN IA',
        codeLines: [
          `Tema: ${title}`,
          `Curso: ${course}`,
          `Preguntas configuradas: ${questions}`
        ],
        tipTitle: 'Enfócate en el concepto clave',
        tipText: `Conecta «${title}» con un ejemplo concreto de tu material subido.`
      },
      topicBars: [
        { name: title, pct: 75 },
        { name: 'Comprensión base', pct: 80 },
        { name: 'Aplicación práctica', pct: 65 }
      ],
      recommendation: {
        title: `Comparte el código ${code}`,
        text: 'A medida que tus compañeros respondan, NexIA actualizará el análisis del grupo en tiempo real.',
        nextTitle: `Primera práctica grupal de ${title}`
      },
      hardQuestions: [
        { num: 1, text: `Pregunta diagnóstica inicial sobre ${title}.`, topic: title, pct: '—' }
      ]
    };

    SHARED_SPACES_DIRECTORY[code] = space;
    return space;
  }

  function getAllSpaces() {
    return Object.values(SHARED_SPACES_DIRECTORY);
  }

  function readStorageJson(storage, key, fallback) {
    try {
      if (!storage || typeof storage.getItem !== 'function') return fallback;
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function lookupSpaceByCode(rawCode, storage) {
    const normalized = String(rawCode || '').trim().toUpperCase();
    if (!normalized) return null;
    if (SHARED_SPACES_DIRECTORY[normalized]) return SHARED_SPACES_DIRECTORY[normalized];

    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const sharedList = readStorageJson(store, 'nexia_shared_spaces', []);
    if (Array.isArray(sharedList)) {
      const match = sharedList.find((s) => String(s && s.code ? s.code : '').trim().toUpperCase() === normalized);
      if (match) {
        return {
          code: String(match.code).trim().toUpperCase(),
          title: match.title || 'Espacio compartido',
          course: match.course || 'Programación orientada a objetos',
          questions: Number(match.questions) || 3,
          participants: Number(match.participants) || 12,
          accuracy: Number(match.accuracy) || 75,
          avgTime: match.avgTime || '5m',
          masteredPct: Number(match.masteredPct) || 50,
          partialPct: Number(match.partialPct) || 30,
          needsHelpPct: Number(match.needsHelpPct) || 20,
          exerciseTitle: match.title || 'Espacio compartido',
          exercisePrompt: match.prompt || 'Analiza el caso planteado en este espacio y selecciona la mejor respuesta.',
          exerciseQuestions: Array.isArray(match.exerciseQuestions) && match.exerciseQuestions.length
            ? match.exerciseQuestions
            : SHARED_SPACES_DIRECTORY.NX4821.exerciseQuestions
        };
      }
    }
    return null;
  }

  const PRACTICE_EXERCISES = {
    herencia: {
      key: 'herencia',
      subtitle: 'Tema: Herencia · Aprende haciendo.',
      intro: 'Una clase «Vehículo» tiene un método llamado «moverse». Una clase «Auto» hereda de «Vehículo».',
      codeLang: 'PYTHON',
      codeLines: [
        'class Vehiculo:',
        '  def moverse(self): ...',
        'class Auto(Vehiculo): pass'
      ],
      question: '¿Qué ventaja ofrece esta relación?',
      options: [
        'La clase Auto puede reutilizar el método moverse',
        'La clase Vehículo se elimina automáticamente',
        'La clase Auto deja de ser una clase'
      ],
      umlParent: 'Vehículo',
      umlMethod: '+ moverse()',
      umlChild: 'Auto',
      umlChildMethod: 'Reutiliza moverse()',
      tipTitle: 'Piensa en reutilizar',
      tipText: 'No hace falta volver a escribir un comportamiento que la clase base ya tiene.'
    },
    polimorfismo: {
      key: 'polimorfismo',
      subtitle: 'Tema: Polimorfismo · Aprende haciendo.',
      intro: 'Las clases «Perro» y «Gato» heredan de «Animal» y cada una redefine el método «hablar()».',
      codeLang: 'PYTHON',
      codeLines: [
        'class Perro(Animal):',
        '  def hablar(self): return "Guau"',
        'class Gato(Animal):',
        '  def hablar(self): return "Miau"'
      ],
      question: '¿Qué ocurre al recorrer una lista de animales y llamar a animal.hablar()?',
      options: [
        'Cada objeto ejecuta su propia versión de hablar() en tiempo de ejecución',
        'Todos los objetos imprimen exactamente el mismo texto del padre',
        'El programa falla porque dos clases no pueden tener el mismo método'
      ],
      umlParent: 'Animal',
      umlMethod: '+ hablar()',
      umlChild: 'Perro / Gato',
      umlChildMethod: 'Sobreescribe hablar()',
      tipTitle: 'Un mensaje, varias formas',
      tipText: 'El polimorfismo permite tratar subclases de manera uniforme sin perder su comportamiento propio.'
    },
    mate: {
      key: 'mate',
      subtitle: 'Tema: Ecuaciones en diferencia · Matemática computacional.',
      intro: 'Un algoritmo recursivo cumple la recurrencia aₙ = 2·aₙ₋₁ + 1 con caso base a₀ = 0.',
      codeLang: 'RECURRENCIA',
      codeLines: [
        'a₀ = 0',
        'a₁ = 2(0) + 1 = 1',
        'a₂ = 2(1) + 1 = 3',
        'a₃ = 2(3) + 1 = 7'
      ],
      question: '¿Cuál es la forma cerrada que describe aₙ para todo n ≥ 0?',
      options: [
        'aₙ = 2ⁿ − 1',
        'aₙ = 2n + 1',
        'aₙ = n² − 1'
      ],
      umlParent: 'Recurrencia aₙ',
      umlMethod: '2·aₙ₋₁ + 1',
      umlChild: 'Solución cerrada',
      umlChildMethod: '2ⁿ − 1',
      tipTitle: 'Verifica con los primeros términos',
      tipText: 'Comprueba tu fórmula evaluando n = 0, 1, 2 y 3 para confirmar que coincide.'
    }
  };

  function getPracticeExercise(topicKey) {
    return PRACTICE_EXERCISES[topicKey] || PRACTICE_EXERCISES.herencia;
  }

  function validateUploadedFile(file, maxBytes) {
    if (!file || !file.name) {
      return { ok: false, error: 'Selecciona un archivo válido.' };
    }
    const lower = file.name.toLowerCase();
    const allowed = ['.pdf', '.doc', '.docx'];
    if (!allowed.some((ext) => lower.endsWith(ext))) {
      return { ok: false, error: 'Formato no compatible. Usa PDF, DOC o DOCX.' };
    }
    if (file.size > maxBytes) {
      return { ok: false, error: 'El archivo supera el límite permitido de 20 MB.' };
    }
    return { ok: true, name: file.name };
  }

  const PLAYBACK_SPEEDS = [1, 1.25, 1.5, 2];

  function cyclePlaybackSpeed(currentSpeed) {
    const idx = PLAYBACK_SPEEDS.indexOf(Number(currentSpeed));
    if (idx === -1) return PLAYBACK_SPEEDS[0];
    return PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length];
  }

  function seekMediaTime(currentSec, deltaSec, durationSec) {
    const next = Number(currentSec) + Number(deltaSec);
    return Math.max(0, Math.min(Number(durationSec), Math.round(next)));
  }

  function formatMediaTime(totalSec) {
    const safe = Math.max(0, Math.floor(Number(totalSec) || 0));
    const mm = String(Math.floor(safe / 60)).padStart(2, '0');
    const ss = String(safe % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function getVoicePromptSample(conceptIndex, courseId) {
    const course = COURSES_CATALOG[courseId] || COURSES_CATALOG.poo;
    const idx = Math.max(0, Math.min(course.concepts.length - 1, Number(conceptIndex) || 0));
    return course.concepts[idx].voicePrompt;
  }

  function createViewHistory(initialView) {
    const stack = [initialView || 'inicio-dashboard'];
    return {
      push(viewId) {
        if (!viewId || stack[stack.length - 1] === viewId) return;
        stack.push(viewId);
      },
      back() {
        if (stack.length <= 1) return null;
        stack.pop();
        return stack[stack.length - 1];
      },
      canGoBack() {
        return stack.length > 1;
      },
      current() {
        return stack[stack.length - 1];
      }
    };
  }

  function getSpaceExerciseQuestions(space) {
    if (!space) return [];
    if (space.code === 'NX4821') {
      return [
        space.exercise,
        {
          question: '¿Qué anotación o práctica ayuda a evitar errores de firma al sobreescribir un método?',
          options: [
            'A) Verificar que el nombre y los parámetros coincidan exactamente con la clase padre',
            'B) Cambiar el nombre del método en la subclase',
            'C) Eliminar la clase base antes de compilar',
            'D) Convertir todos los métodos en estáticos'
          ],
          codeLang: '</> JavaScript',
          codeLines: [
            'class Animal { hablar() { return "..."; } }',
            'class Perro extends Animal {',
            '  hablar() { return "Guau"; } // misma firma',
            '}'
          ],
          tipTitle: 'Cuida la firma del método',
          tipText: 'Para sobreescribir correctamente, la subclase debe respetar el nombre y los parámetros esperados.'
        },
        {
          question: '¿Cuándo conviene declarar una clase abstracta en un diseño orientado a objetos?',
          options: [
            'A) Cuando varias subclases comparten comportamiento parcial pero deben implementar métodos propios',
            'B) Cuando necesitas instanciar objetos directamente sin subclases',
            'C) Solo cuando el programa no tiene métodos',
            'D) Para evitar el uso de polimorfismo'
          ],
          codeLang: 'DISEÑO POO',
          codeLines: [
            'abstract class Figura {',
            '  abstract area();',
            '  describir() { return "Soy figura"; }',
            '}'
          ],
          tipTitle: 'Contrato + base compartida',
          tipText: 'Las clases abstractas combinan lógica común con métodos obligatorios para las subclases.'
        }
      ];
    }
    if (space.code === 'NX7392') {
      return [
        space.exercise,
        {
          question: 'Si dos resistencias de 6 Ω y 3 Ω se conectan en paralelo, ¿cuál es su resistencia equivalente?',
          options: [
            'A) 2 Ω',
            'B) 9 Ω',
            'C) 4.5 Ω',
            'D) 18 Ω'
          ],
          codeLang: 'PARALELO',
          codeLines: [
            '1 / R_eq = 1/6 + 1/3 = 3/6 = 1/2',
            'R_eq = 2 Ω'
          ],
          tipTitle: 'En paralelo R_eq siempre disminuye',
          tipText: 'La resistencia equivalente en paralelo siempre es menor que la menor de las resistencias.'
        },
        {
          question: 'Según la Ley de Ohm (V = I × R), si duplicas el voltaje manteniendo R constante, ¿qué ocurre con la corriente I?',
          options: [
            'A) La corriente se duplica',
            'B) La corriente se reduce a la mitad',
            'C) La corriente permanece igual',
            'D) La resistencia cae a cero'
          ],
          codeLang: 'LEY DE OHM',
          codeLines: [
            'I = V / R',
            'Si V → 2V y R constante ⇒ I → 2I'
          ],
          tipTitle: 'Relación proporcional',
          tipText: 'Con resistencia constante, corriente y voltaje son directamente proporcionales.'
        }
      ];
    }
    const base = space.exercise;
    return [
      base,
      {
        question: `¿Cómo aplicarías «${space.title}» en un escenario práctico de evaluación?`,
        options: [
          `A) Analizando un caso real con los principios de ${space.title}`,
          'B) Copiando una respuesta sin verificar condiciones',
          'C) Omitiendo los fundamentos del módulo',
          'D) Evitando comparar alternativas'
        ],
        codeLang: base.codeLang,
        codeLines: base.codeLines,
        tipTitle: 'Aplicación práctica',
        tipText: `Piensa en un ejemplo concreto donde ${space.title} resuelva un problema real.`
      },
      {
        question: `¿Qué error frecuente conviene evitar al estudiar «${space.title}»?`,
        options: [
          'A) Confundir los conceptos clave por falta de ejemplos comparativos',
          'B) Revisar la retroalimentación antes de la clase',
          'C) Usar flashcards para reforzar memoria',
          'D) Consultar dudas al Tutor IA'
        ],
        codeLang: base.codeLang,
        codeLines: base.codeLines,
        tipTitle: 'Cierre del espacio',
        tipText: 'Al finalizar podrás ver el análisis consolidado del grupo.'
      }
    ];
  }

  function getSpaceExerciseStep(space, currentIndex, delta) {
    const questions = getSpaceExerciseQuestions(space);
    const total = questions.length;
    const raw = Number(currentIndex) + Number(delta || 0);
    if (raw >= total) {
      return {
        index: total - 1,
        total,
        percent: 100,
        canPrev: total > 1,
        isLast: true,
        finished: true,
        question: questions[total - 1]
      };
    }
    const index = Math.max(0, raw);
    return {
      index,
      total,
      percent: Math.round(((index + 1) / total) * 100),
      canPrev: index > 0,
      isLast: index === total - 1,
      finished: false,
      question: questions[index]
    };
  }

  function resolveStudentDisplayName(storedUserJson) {
    if (!storedUserJson) return 'Estudiante NexIA';
    try {
      const parsed = JSON.parse(storedUserJson);
      const explicitName = String(parsed?.name || '').trim();
      if (explicitName && explicitName.toLowerCase() !== 'usuario') {
        return explicitName;
      }
      const email = String(parsed?.email || '').trim();
      if (email && email.includes('@')) {
        const prefix = email.split('@')[0].replace(/[._-]+/g, ' ').trim();
        if (prefix) {
          return prefix
            .split(/\s+/)
            .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
            .join(' ');
        }
      }
    } catch {
      return 'Estudiante NexIA';
    }
    return 'Estudiante NexIA';
  }

  function validateSimulationProposal(text) {
    const clean = String(text || '').trim();
    if (clean.length < 10) {
      return {
        ok: false,
        error: 'Escribe al menos una breve propuesta (mín. 10 caracteres) o graba una nota de voz antes de enviar.'
      };
    }
    return { ok: true, text: clean };
  }

  function parseLoginRoleParam(searchString) {
    const raw = String(searchString || '');
    if (!raw) return null;
    const params = new URLSearchParams(raw.startsWith('?') ? raw : `?${raw}`);
    const role = (params.get('role') || '').trim().toLowerCase();
    if (role === 'docente') {
      return {
        role: 'docente',
        defaultEmail: 'docente@gmail.com',
        subtitle: 'Acceso docente seleccionado · Ingresa tu contraseña para abrir el panel preclase.'
      };
    }
    if (role === 'estudiante') {
      return {
        role: 'estudiante',
        defaultEmail: '',
        subtitle: 'Acceso estudiante seleccionado · Ingresa con tu correo para abrir tu espacio.'
      };
    }
    return null;
  }

  const COURSE_BUNDLES = {
    poo: {
      courseId: 'poo',
      courseTitle: 'Programación orientada a objetos',
      audio: {
        title: 'Herencia y polimorfismo',
        trackTitle: 'Herencia, explicada para ti',
        quote: '«Una clase puede heredar lo que otra ya sabe hacer. Así evitas repetir código y mantienes tus programas organizados».'
      },
      video: {
        title: 'Herencia y polimorfismo',
        crumb: 'NexIA / PROGRAMACIÓN ORIENTADA A OBJETOS',
        frameTitle: 'Herencia en acción',
        diagramParent: 'Vehículo',
        diagramChildren: ['Auto', 'Moto'],
        caption: 'Un comportamiento. Muchas posibilidades.'
      },
      mindmap: {
        title: 'Mapa mental interactivo · POO',
        nodes: [
          { key: 'poo', label: 'POO', title: 'Programación Orientada a Objetos', desc: 'Paradigma que organiza el software en clases y objetos que encapsulan estado y comportamiento.' },
          { key: 'herencia', label: 'Herencia', title: 'Herencia', desc: 'Permite crear una clase hija que reutiliza atributos y métodos de una clase base sin duplicar código.' },
          { key: 'polimorfismo', label: 'Polimorfismo', title: 'Polimorfismo', desc: 'Capacidad de que un mismo método adopte comportamientos distintos según la subclase que lo ejecute.' },
          { key: 'encapsulamiento', label: 'Encapsulamiento', title: 'Encapsulamiento', desc: 'Protege el estado interno de un objeto exponiendo únicamente interfaces controladas.' },
          { key: 'abstraccion', label: 'Abstracción', title: 'Abstracción', desc: 'Modela solo las características esenciales de una entidad ocultando los detalles de implementación.' }
        ]
      },
      chat: {
        initialMessages: [
          { role: 'ai', text: '¡Hola! Vamos a descubrir cómo una clase puede aprovechar lo que ya sabe hacer otra.' },
          { role: 'user', text: '¿Heredar es lo mismo que copiar y pegar código?' },
          { role: 'ai-mint', text: 'No exactamente. Heredar conecta las clases: si mejoras Vehículo, Auto también recibe esa mejora.' }
        ],
        reply: 'Buena pregunta. En POO, la clase hija hereda los métodos de la clase base y además puede sobrescribirlos para especializar su comportamiento.'
      },
      summary: {
        title: 'Resumen clave de Herencia y polimorfismo',
        preview: 'Reutilización de atributos/métodos desde una clase base y especialización de comportamiento en subclases.',
        bullets: [
          'La herencia permite crear clases hijas a partir de una clase base reutilizando atributos y métodos.',
          'Conectar clases evita duplicar código: mejorar la clase padre beneficia a las subclases.',
          'Cada clase hija puede añadir o especializar su propio comportamiento (polimorfismo).'
        ]
      },
      seniors: [
        { id: 'poo-s1', author: 'Mateo R. · 8.º ciclo', text: 'Piensa en la herencia como un molde de galletas: Vehículo define la forma base y Auto solo agrega sus detalles sin rehacer todo.', votes: 14, voted: false },
        { id: 'poo-s2', author: 'Valeria C. · 7.º ciclo', text: 'Si dudas entre heredar o copiar código, pregúntate: ¿un Auto ES UN Vehículo? Si la respuesta es sí, usa herencia.', votes: 11, voted: false },
        { id: 'poo-s3', author: 'Diego M. · 9.º ciclo', text: 'En el parcial siempre preguntan sobreescritura: recuerda que la clase hija puede redefinir moverse() sin tocar la clase padre.', votes: 9, voted: false }
      ],
      poll: [
        { label: 'Herencia y clases base', votes: 8 },
        { label: 'Polimorfismo en casos reales', votes: 14 },
        { label: 'Diseño de clases abstractas', votes: 5 }
      ],
      doubts: [
        { topic: 'Herencia múltiple', meta: 'Sílabo · Bloque actual', summary: 'Permite que una clase herede atributos de más de una clase base; requiere cuidar el orden de resolución de métodos (MRO).' },
        { topic: 'Sobreescritura de métodos', meta: 'Sílabo · Bloque actual', summary: 'Una subclase redefine un método de la clase padre usando la misma firma para adaptar su comportamiento.' },
        { topic: 'Polimorfismo en ejecución', meta: 'Sílabo · Siguiente bloque', summary: 'El programa decide en tiempo de ejecución qué implementación de método invocar según el objeto real.' }
      ],
      quiz: {
        subtitle: 'Herencia y polimorfismo · Pon a prueba lo que sabes.',
        question: '¿Qué permite la herencia en programación orientada a objetos?',
        hint: 'Piensa en cómo una clase hija aprovecha el código de la clase base sin tener que escribirlo nuevamente.',
        options: [
          { letter: 'A', text: 'Reutilizar atributos y métodos de otra clase', correct: true },
          { letter: 'B', text: 'Eliminar automáticamente todos los objetos', correct: false },
          { letter: 'C', text: 'Ejecutar un programa sin clases', correct: false }
        ],
        correctExplain: 'Exacto. La herencia permite que una clase hija reutilice atributos y métodos de su clase base.',
        wrongExplain: 'La herencia no elimina objetos. Permite reutilizar los atributos y métodos de otra clase.',
        resultsSubtitle: 'Herencia y polimorfismo · Este es tu punto de partida.',
        resultsStrengths: ['Clases y objetos', 'Atributos y métodos'],
        resultsReinforce: [
          { name: 'Herencia', badge: 'Por reforzar' },
          { name: 'Polimorfismo', badge: 'Practicar' }
        ],
        resultsRecommend: 'Te recomendamos repasar los conceptos de herencia y polimorfismo con ejemplos prácticos antes de realizar otra evaluación.'
      }
    },
    fisica: {
      courseId: 'fisica',
      courseTitle: 'Física II',
      audio: {
        title: 'Campo magnético y fuerza de Lorentz',
        trackTitle: 'Campo magnético, explicado para ti',
        quote: '«Una carga en movimiento dentro de un campo magnético siente una fuerza perpendicular a su velocidad y al campo».'
      },
      video: {
        title: 'Campo magnético y fuerza de Lorentz',
        crumb: 'NexIA / FÍSICA II · ELECTROMAGNETISMO',
        frameTitle: 'Regla de la mano derecha en acción',
        diagramParent: 'F = q · (v × B)',
        diagramChildren: ['Velocidad (v)', 'Campo (B)'],
        caption: 'La fuerza magnética cambia la dirección de la partícula sin alterar su rapidez.'
      },
      mindmap: {
        title: 'Mapa mental interactivo · Física II',
        nodes: [
          { key: 'root', label: 'Magnetismo', title: 'Electromagnetismo', desc: 'Estudia los campos generados por cargas en movimiento y corrientes eléctricas.' },
          { key: 'campo', label: 'Campo B', title: 'Campo magnético (B)', desc: 'Campo vectorial medido en Teslas que actúa sobre cargas móviles e imanes.' },
          { key: 'lorentz', label: 'Lorentz', title: 'Fuerza de Lorentz', desc: 'F = q(E + v × B): combina la fuerza eléctrica y la fuerza magnética total.' },
          { key: 'biotsavart', label: 'Biot-Savart', title: 'Ley de Biot-Savart', desc: 'Permite calcular el campo magnético producido por un elemento de corriente I·dl.' },
          { key: 'flujo', label: 'Flujo Φ', title: 'Flujo magnético', desc: 'Mide cuántas líneas de campo atraviesan una superficie y origina la inducción electromagnética.' }
        ]
      },
      chat: {
        initialMessages: [
          { role: 'ai', text: '¡Hola! Exploremos cómo actúa el campo magnético sobre cargas en movimiento y conductores con corriente.' },
          { role: 'user', text: '¿Por qué una carga en reposo no siente fuerza magnética?' },
          { role: 'ai-mint', text: 'Porque en F = q · (v × B) la velocidad v es cero. Sin movimiento relativo al campo, la fuerza magnética es nula.' }
        ],
        reply: 'Excelente duda de Física II. Recuerda que F = q · (v × B) es siempre perpendicular a v y a B, por lo que desvía la trayectoria sin hacer trabajo mecánico.'
      },
      summary: {
        title: 'Resumen clave de Campo magnético',
        preview: 'Interacción de cargas móviles con campos B (F = q·v×B), fuerza de Lorentz y ley de Biot-Savart.',
        bullets: [
          'La fuerza magnética es perpendicular a la velocidad y al campo: |F| = |q|·v·B·sin(θ).',
          'La fuerza de Lorentz suma la acción eléctrica y magnética: F = q·(E + v × B).',
          'Las corrientes eléctricas generan campos magnéticos descritos por la ley de Biot-Savart.'
        ]
      },
      seniors: [
        { id: 'fis-s1', author: 'Camila V. · 6.º ciclo', text: 'Si la carga es negativa (como un electrón), aplica la regla de la mano derecha y al final invierte el sentido de la fuerza.', votes: 17, voted: false },
        { id: 'fis-s2', author: 'Jorge P. · 7.º ciclo', text: 'En problemas de trayectoria circular, iguala q·v·B = m·v²/r: te ahorra la mitad del examen parcial.', votes: 13, voted: false },
        { id: 'fis-s3', author: 'Lucía T. · 8.º ciclo', text: 'Nunca mezcles centímetros con Teslas: convierte todo a metros y amperios antes de calcular Biot-Savart.', votes: 10, voted: false }
      ],
      poll: [
        { label: 'Regla de la mano derecha y producto cruz', votes: 12 },
        { label: 'Trayectorias circulares con Fuerza de Lorentz', votes: 15 },
        { label: 'Cálculo de campos con Ley de Biot-Savart', votes: 9 }
      ],
      doubts: [
        { topic: 'Producto cruz v × B', meta: 'Sílabo Física II · Bloque actual', summary: 'Determina la dirección de la fuerza magnética usando la regla de la mano derecha y el ángulo θ entre v y B.' },
        { topic: 'Fuerza de Lorentz en selector de velocidades', meta: 'Sílabo Física II · Bloque actual', summary: 'Cuando qE = qvB, la partícula sigue en línea recta con velocidad v = E / B.' },
        { topic: 'Campo de un conductor recto infinito', meta: 'Sílabo Física II · Siguiente bloque', summary: 'Aplicando Biot-Savart se obtiene B = μ₀·I / (2π·r) con líneas circulares alrededor del cable.' }
      ],
      quiz: {
        subtitle: 'Campo magnético · Pon a prueba lo que sabes.',
        question: '¿Qué ocurre con la fuerza magnética sobre una carga eléctrica si se mueve paralela al campo magnético B?',
        hint: 'Observa el factor sin(θ) en la magnitud |F| = |q|·v·B·sin(θ) cuando θ = 0°.',
        options: [
          { letter: 'A', text: 'La fuerza magnética es cero porque sin(0°) = 0', correct: true },
          { letter: 'B', text: 'La fuerza alcanza su valor máximo posible', correct: false },
          { letter: 'C', text: 'La carga se detiene instantáneamente', correct: false }
        ],
        correctExplain: 'Exacto. Cuando v es paralela a B el ángulo es 0° y el producto cruz v × B se anula.',
        wrongExplain: 'Recuerda que |F| = |q|·v·B·sin(θ). Si v y B son paralelos, θ = 0° y la fuerza magnética es nula.',
        resultsSubtitle: 'Campo magnético · Este es tu punto de partida en Física II.',
        resultsStrengths: ['Dirección con mano derecha', 'Unidades en Teslas (SI)'],
        resultsReinforce: [
          { name: 'Fuerza de Lorentz', badge: 'Por reforzar' },
          { name: 'Ley de Biot-Savart', badge: 'Practicar' }
        ],
        resultsRecommend: 'Te recomendamos reforzar el cálculo del producto cruz v × B y ejercicios de Ley de Biot-Savart antes del laboratorio.'
      }
    },
    mate: {
      courseId: 'mate',
      courseTitle: 'Matemática computacional',
      audio: {
        title: 'Ecuaciones en diferencia',
        trackTitle: 'Recurrencias, explicadas para ti',
        quote: '«Una ecuación en diferencia conecta cada paso de un algoritmo con sus pasos anteriores para predecir su crecimiento».'
      },
      video: {
        title: 'Ecuaciones en diferencia',
        crumb: 'NexIA / MATEMÁTICA COMPUTACIONAL',
        frameTitle: 'De recurrencia a forma cerrada',
        diagramParent: 'aₙ = 2·aₙ₋₁ + 1',
        diagramChildren: ['Caso base a₀', 'Forma cerrada 2ⁿ−1'],
        caption: 'Resolver la recurrencia permite hallar la complejidad exacta sin iterar.'
      },
      mindmap: {
        title: 'Mapa mental interactivo · Matemática',
        nodes: [
          { key: 'root', label: 'Recurrencias', title: 'Ecuaciones en diferencia', desc: 'Relacionan términos de una sucesión discreta con valores previos.' },
          { key: 'homog', label: 'Homogéneas', title: 'Lineales homogéneas', desc: 'Se resuelven mediante el polinomio característico y sus raíces.' },
          { key: 'maestro', label: 'T. Maestro', title: 'Teorema Maestro', desc: 'Da cotas asintóticas rápidas para recurrencias de divide y vencerás.' },
          { key: 'base', label: 'Caso base', title: 'Condiciones iniciales', desc: 'Fijan las constantes c₁, c₂ para obtener una solución única.' },
          { key: 'complejidad', label: 'Complejidad', title: 'Análisis de algoritmos', desc: 'Permite comparar el crecimiento temporal O(n log n), O(n²), O(2ⁿ).' }
        ]
      },
      chat: {
        initialMessages: [
          { role: 'ai', text: '¡Hola! Veamos cómo resolver ecuaciones en diferencia y conectarlas con el análisis de algoritmos.' },
          { role: 'user', text: '¿Para qué sirve hallar la forma cerrada de una recurrencia?' },
          { role: 'ai-mint', text: 'Te permite calcular aₙ directamente para cualquier n y conocer su orden de crecimiento asintótico.' }
        ],
        reply: 'Buena pregunta de Matemática computacional. Verifica siempre las raíces del polinomio característico y sustituye las condiciones iniciales a₀ y a₁.'
      },
      summary: {
        title: 'Resumen clave de Ecuaciones en diferencia',
        preview: 'Recurrencias lineales, ecuación característica y relación con el Teorema Maestro en algoritmos.',
        bullets: [
          'Toda recurrencia necesita al menos un caso base para quedar completamente definida.',
          'En recurrencias lineales homogéneas, las raíces del polinomio característico dan la solución general.',
          'El Teorema Maestro resuelve rápidamente recurrencias tipo T(n) = a·T(n/b) + f(n).'
        ]
      },
      seniors: [
        { id: 'mat-s1', author: 'Sofía G. · 7.º ciclo', text: 'Siempre comprueba tu fórmula cerrada reemplazando n = 0, 1 y 2; en 10 segundos detectas errores de signo.', votes: 12, voted: false },
        { id: 'mat-s2', author: 'Andrés H. · 8.º ciclo', text: 'Si el polinomio característico tiene raíz doble r, recuerda multiplicar el segundo término por n: (c₁ + c₂·n)·rⁿ.', votes: 15, voted: false },
        { id: 'mat-s3', author: 'Renata M. · 9.º ciclo', text: 'Para Merge Sort identifica a=2, b=2, f(n)=n y aplica el caso 2 del Teorema Maestro directo.', votes: 8, voted: false }
      ],
      poll: [
        { label: 'Polinomio característico y raíces repetidas', votes: 11 },
        { label: 'Recurrencias no homogéneas', votes: 13 },
        { label: 'Aplicaciones del Teorema Maestro', votes: 7 }
      ],
      doubts: [
        { topic: 'Raíces repetidas', meta: 'Sílabo Matemática · Bloque actual', summary: 'Cuando una raíz r tiene multiplicidad 2, la solución incluye rⁿ y n·rⁿ.' },
        { topic: 'Condiciones iniciales', meta: 'Sílabo Matemática · Bloque actual', summary: 'Se forma un sistema lineal con a₀ y a₁ para despejar las constantes.' },
        { topic: 'Casos del Teorema Maestro', meta: 'Sílabo Matemática · Siguiente bloque', summary: 'Compara f(n) con n^(log_b a) para elegir el caso 1, 2 o 3.' }
      ],
      quiz: {
        subtitle: 'Ecuaciones en diferencia · Pon a prueba lo que sabes.',
        question: '¿Cuál es el polinomio característico de la recurrencia aₙ − 5·aₙ₋₁ + 6·aₙ₋₂ = 0?',
        hint: 'Sustituye aₙ = rⁿ y divide toda la ecuación por rⁿ⁻².',
        options: [
          { letter: 'A', text: 'r² − 5r + 6 = 0', correct: true },
          { letter: 'B', text: 'r² + 5r − 6 = 0', correct: false },
          { letter: 'C', text: '2r − 5 = 0', correct: false }
        ],
        correctExplain: 'Exacto. Al factorizar (r − 2)(r − 3) = 0 obtienes raíces r₁ = 2 y r₂ = 3.',
        wrongExplain: 'Al sustituir aₙ = rⁿ, los signos se conservan: r² − 5r + 6 = 0.',
        resultsSubtitle: 'Ecuaciones en diferencia · Punto de partida.',
        resultsStrengths: ['Casos base y sucesiones', 'Polinomio característico'],
        resultsReinforce: [
          { name: 'Raíces repetidas', badge: 'Por reforzar' },
          { name: 'Teorema Maestro', badge: 'Practicar' }
        ],
        resultsRecommend: 'Te recomendamos practicar 3 ejercicios de raíces repetidas y verificar con n = 0, 1, 2.'
      }
    }
  };

  function getCourseBundle(courseId) {
    return COURSE_BUNDLES[courseId] || COURSE_BUNDLES.poo;
  }

  function getSpaceDistribution(space) {
    const total = Math.max(1, Number(space?.participants) || 24);
    if (total === 1) {
      return {
        total: 1,
        mastered: 1,
        masteredPct: 100,
        partial: 0,
        partialPct: 0,
        needsHelp: 0,
        needsHelpPct: 0
      };
    }
    const mastered = Math.round(total * 0.33);
    const partial = Math.round(total * 0.42);
    const needsHelp = Math.max(0, total - mastered - partial);
    return {
      total,
      mastered,
      masteredPct: Math.round((mastered / total) * 100),
      partial,
      partialPct: Math.round((partial / total) * 100),
      needsHelp,
      needsHelpPct: Math.round((needsHelp / total) * 100)
    };
  }

  function createFlashcardDeck(cards) {
    const baseCards = Array.isArray(cards) ? cards : [];
    const queue = baseCards.map((card, idx) => ({
      card,
      key: card && card.id ? card.id : `card-${idx}`,
      isRetry: false
    }));
    const masteredKeys = new Set();
    const pendingRetryKeys = new Set();
    let position = 0;

    function getState() {
      const current = position < queue.length ? queue[position] : null;
      return {
        position,
        totalInQueue: queue.length,
        totalRemaining: Math.max(0, queue.length - position),
        uniqueTotal: baseCards.length,
        masteredCount: masteredKeys.size,
        pendingRetryCount: pendingRetryKeys.size,
        isComplete: queue.length > 0 && position >= queue.length,
        isRetry: current ? Boolean(current.isRetry) : false
      };
    }

    function getCurrent() {
      if (position < 0 || position >= queue.length) return null;
      return queue[position];
    }

    function rateCurrent(rating) {
      const current = getCurrent();
      if (!current) return getState();

      if (rating === 'forgot') {
        pendingRetryKeys.add(current.key);
        masteredKeys.delete(current.key);
        queue.push({ card: current.card, key: current.key, isRetry: true });
      } else {
        pendingRetryKeys.delete(current.key);
        masteredKeys.add(current.key);
      }

      position += 1;
      return getState();
    }

    function move(delta) {
      if (queue.length === 0) return getState();
      const nextPos = Math.max(0, Math.min(queue.length - 1, position + delta));
      position = nextPos;
      return getState();
    }

    function reset() {
      queue.length = 0;
      baseCards.forEach((card, idx) => {
        queue.push({
          card,
          key: card && card.id ? card.id : `card-${idx}`,
          isRetry: false
        });
      });
      masteredKeys.clear();
      pendingRetryKeys.clear();
      position = 0;
      return getState();
    }

    return {
      getCurrent,
      getState,
      rateCurrent,
      move,
      reset
    };
  }

  function generateContextualTutorReply(courseId, concept, rawMessage, tutorStyle) {
    const bundle = getCourseBundle(courseId);
    const courseTitle = bundle ? bundle.title : 'el curso actual';
    const cardTitle = concept && concept.title ? concept.title : 'esta tarjeta';
    const cardLead = concept && concept.lead ? concept.lead : '';
    const cardText = concept && concept.text ? concept.text : '';
    const cardCaption = concept && concept.caption ? concept.caption : '';
    const message = String(rawMessage || '').trim();
    const lower = message.toLowerCase();
    const rawStoredStyle = typeof localStorage !== 'undefined' ? localStorage.getItem('nexia_tutor_style') : '';
    let parsedStoredStyle = rawStoredStyle || '';
    if (parsedStoredStyle.startsWith('{')) {
      try {
        const obj = JSON.parse(parsedStoredStyle);
        parsedStoredStyle = obj && obj.style ? obj.style : '';
      } catch (_) {
        parsedStoredStyle = '';
      }
    }
    const activeStyle = String(tutorStyle || parsedStoredStyle || 'directo').toLowerCase();

    if (!message) {
      return {
        status: 'answered',
        reply: `Estoy enfocado en «${cardTitle}» (${courseTitle}). ${cardLead} ${cardText}`.trim()
      };
    }

    const homeworkPattern = /(hazme|redacta|red[aá]ctame|ensayo|monograf[ií]a|otro curso|otra materia|resuelve|resuelveme|resu[eé]lveme|completa|escribe todo|dame las respuestas|examen|evaluaci[oó]n completa|tarea completa|entregable|proyecto final)/i;
    if (homeworkPattern.test(lower)) {
      return {
        status: 'blocked_homework',
        reply: `No puedo resolver tareas ni exámenes por ti, solo puedo guiarte sobre «${cardTitle}». En esta tarjeta la idea clave es: ${cardText} ¿Qué parte específica quieres que analicemos paso a paso?`
      };
    }

    const otherCourseTerms = {
      poo: /(campo magn[eé]tico|lorentz|faraday|inducci[oó]n|biot|recurrencia|fibonacci|ecuaci[oó]n en diferencia)/i,
      fisica: /(herencia|polimorfismo|encapsulamiento|subclase|superclase|recurrencia|fibonacci|ecuaci[oó]n en diferencia)/i,
      mate: /(herencia|polimorfismo|encapsulamiento|campo magn[eé]tico|lorentz|faraday)/i
    };
    const offTopicPattern = /(receta|ceviche|f[uú]tbol|partido|clima|tiempo de hoy|chiste|pol[ií]tica|pel[ií]cula|m[uú]sica|hor[oó]scopo|novela|videojuego)/i;
    const crossCourseRegex = otherCourseTerms[bundle.id];

    if (offTopicPattern.test(lower) || (crossCourseRegex && crossCourseRegex.test(lower))) {
      return {
        status: 'blocked_offtopic',
        reply: `Esta consulta está fuera del contexto de la tarjeta actual («${cardTitle}» · ${courseTitle}). Solo respondo dudas sobre este concepto. ¿Quieres que repasemos «${cardLead || cardTitle}»?`
      };
    }

    if (activeStyle === 'socratico') {
      return {
        status: 'answered',
        style: 'socratico',
        reply: `[Método Socrático] Pensemos juntos sobre «${cardTitle}»: si partes de «${cardLead || cardTitle}», ¿qué pasaría si aplicamos esa regla en «${cardCaption || 'un ejemplo del material'}»? ¿Qué elemento crees que cambia y cuál se conserva?`
      };
    }

    if (activeStyle === 'minerva') {
      return {
        status: 'answered',
        style: 'minerva',
        reply: `[Enfoque Minerva] Llevemos «${cardTitle}» a un escenario práctico: ${cardText} Ahora intenta aplicar este caso en tu proyecto: ${cardCaption || cardLead}. ¿Qué decisión tomarías primero?`
      };
    }

    return {
      status: 'answered',
      style: 'directo',
      reply: `Sobre «${cardTitle}»: ${cardLead} En otras palabras, ${cardText} ${cardCaption ? `Por ejemplo: ${cardCaption}` : ''}`.trim()
    };
  }

  function getPreclaseLockState(storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!store || typeof store.getItem !== 'function') {
      return { isLocked: false, message: '' };
    }
    const disabledFlag = store.getItem('nexia_eval_submit_disabled') === 'true';
    const lockObj = readStorageJson(store, 'nexia_preclase_lock', null);
    const isLocked = disabledFlag || Boolean(lockObj && lockObj.isLocked);
    return {
      isLocked,
      message: isLocked
        ? 'El tiempo preclase ha concluido: el docente bloqueó el envío de la autoevaluación hasta otorgar tiempo adicional.'
        : ''
    };
  }

  function getCriticalCardReviewState(conceptId, studentScores, storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const thresholds = readStorageJson(store, 'nexia_cognitive_thresholds', {
      comprension: 60,
      aplicacion: 60,
      analisis: 60,
      recuerdo: 60
    });
    const policy = readStorageJson(store, 'nexia_critical_cards_policy', null);
    const minThreshold = Math.max(
      Number(thresholds.comprension) || 60,
      Number(thresholds.aplicacion) || 60
    );
    const scores = studentScores || { comprension: 55, aplicacion: 60 };
    const compScore = Number(scores.comprension);
    const belowThreshold = !Number.isNaN(compScore) && compScore < minThreshold;
    const listedInPolicy = Boolean(
      policy && Array.isArray(policy.criticalConcepts) && policy.criticalConcepts.some((c) => c === conceptId)
    );
    const isCritical = belowThreshold || listedInPolicy;
    return {
      isCritical,
      minThreshold,
      label: isCritical ? `Revisión prioritaria (umbral docente ${minThreshold}%)` : ''
    };
  }

  function recordModuleDifficulty(courseId, rating, comment, storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const list = readStorageJson(store, 'nexia_module_difficulty', []);
    const weightMap = { 'Fácil': 1, 'Regular': 2, 'Difícil': 3 };
    const entry = {
      courseId: courseId || 'poo',
      rating: rating || 'Regular',
      score: weightMap[rating] || 2,
      comment: String(comment || '').trim(),
      createdAt: new Date().toISOString()
    };
    const next = Array.isArray(list) ? [...list, entry] : [entry];
    if (store && typeof store.setItem === 'function') {
      store.setItem('nexia_module_difficulty', JSON.stringify(next));
    }
    return entry;
  }

  function getModuleDifficultySummary(courseId, storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const list = readStorageJson(store, 'nexia_module_difficulty', []);
    const filtered = Array.isArray(list)
      ? list.filter((item) => !courseId || item.courseId === courseId)
      : [];
    if (filtered.length === 0) {
      return { count: 0, averageScore: 0, averageLabel: 'Sin registros' };
    }
    const avg = filtered.reduce((acc, cur) => acc + (Number(cur.score) || 2), 0) / filtered.length;
    let averageLabel = 'Regular';
    if (avg <= 1.4) averageLabel = 'Fácil';
    else if (avg <= 2.2) averageLabel = 'Regular';
    else if (avg <= 2.6) averageLabel = 'Regular–Difícil';
    else averageLabel = 'Difícil';
    return {
      count: filtered.length,
      averageScore: Number(avg.toFixed(2)),
      averageLabel
    };
  }

  function getJoinedSpaces(storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const list = readStorageJson(store, 'nexia_joined_spaces', []);
    return Array.isArray(list) ? list : [];
  }

  function recordJoinedSpace(space, storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!space || !space.code) return getJoinedSpaces(store);
    const current = getJoinedSpaces(store);
    const normalizedCode = String(space.code).trim().toUpperCase();
    const exists = current.some((s) => String(s.code).trim().toUpperCase() === normalizedCode);
    const next = exists
      ? current
      : [
          ...current,
          {
            code: normalizedCode,
            title: space.title || 'Espacio compartido',
            course: space.course || 'Programación orientada a objetos',
            questions: Number(space.questions) || 3,
            joinedAt: new Date().toISOString()
          }
        ];
    if (store && typeof store.setItem === 'function') {
      store.setItem('nexia_joined_spaces', JSON.stringify(next));
    }
    return next;
  }

  function evaluateSpaceResults(spaceCode, answers) {
    const space = lookupSpaceByCode(spaceCode) || SHARED_SPACES_DIRECTORY.NX4821;
    const questions = Array.isArray(space.exerciseQuestions) ? space.exerciseQuestions : [];
    const ansList = Array.isArray(answers) ? answers : [];
    let correct = 0;
    const areaErrors = { Comprensión: 0, Aplicación: 0, Análisis: 0 };
    const areaKeys = ['Comprensión', 'Aplicación', 'Análisis'];

    questions.forEach((q, idx) => {
      const chosen = ansList[idx];
      if (chosen === q.correctIndex) {
        correct += 1;
      } else {
        const area = areaKeys[idx % areaKeys.length];
        areaErrors[area] += 1;
      }
    });

    const total = Math.max(1, questions.length);
    const pct = Math.round((correct / total) * 100);
    const weakAreas = Object.entries(areaErrors)
      .filter(([, errs]) => errs > 0)
      .map(([area]) => area);
    if (weakAreas.length === 0) {
      weakAreas.push('Síntesis avanzada (consolidación)');
    }

    return {
      code: space.code,
      title: space.title,
      correct,
      total,
      accuracyPct: pct,
      weakAreas
    };
  }

  const ROUTINE_DAY_KEYS = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'];

  function parseMinutes(hhmm) {
    const [h, m] = String(hhmm || '19:00').split(':').map((n) => Number(n));
    return (Number.isFinite(h) ? h : 19) * 60 + (Number.isFinite(m) ? m : 0);
  }

  function evaluateRoutineNotificationPolicy(routine, nowDate, progressPct) {
    const cfg = routine || { days: ['lun', 'mie', 'vie'], startTime: '19:00', endTime: '21:00', silenceOutside: true };
    const date = nowDate instanceof Date ? nowDate : new Date();
    const dayKey = ROUTINE_DAY_KEYS[date.getDay()];
    const nowMin = date.getHours() * 60 + date.getMinutes();
    const startMin = parseMinutes(cfg.startTime);
    const endMin = parseMinutes(cfg.endTime);
    const isDaySelected = Array.isArray(cfg.days) && cfg.days.includes(dayKey);
    const isInsideWindow = isDaySelected && nowMin >= startMin && nowMin <= endMin;
    const isSilenced = Boolean(cfg.silenceOutside) && !isInsideWindow;
    const diffToStart = startMin - nowMin;
    const pct = Number(progressPct) || 0;
    const shouldSendFiveMinReminder = isDaySelected && pct < 100 && diffToStart >= 0 && diffToStart <= 5;

    return {
      dayKey,
      isInsideWindow,
      isSilenced,
      shouldSendFiveMinReminder,
      reminderMessage: shouldSendFiveMinReminder
        ? `Tu bloque de estudio (${cfg.startTime}–${cfg.endTime}) inicia en ${diffToStart} min.`
        : ''
    };
  }

  function buildProcrastinationNotifications(progressPct, hoursRemaining, lastCardRef, routinePolicy) {
    const pct = Number(progressPct) || 0;
    if (pct >= 100) return [];
    if (routinePolicy && routinePolicy.isSilenced) return [];

    const hrs = Number(hoursRemaining);
    const card = lastCardRef || { courseId: 'poo', conceptIndex: 1, title: 'Herencia y polimorfismo' };
    const statusLabel = pct === 0 ? 'Sin iniciar' : `En proceso (${pct} %)`;
    const alerts = [];

    if (hrs <= 2) {
      alerts.push({
        id: 'notif-2h',
        urgency: '2h',
        courseId: card.courseId || 'poo',
        conceptIndex: Number.isFinite(Number(card.conceptIndex)) ? Number(card.conceptIndex) : 0,
        title: `Faltan 2 horas para la sesión · ${statusLabel}`,
        text: `Aún tienes tiempo antes de clase (2 h): retoma «${card.title || 'tu lectura'}».`
      });
    }
    if (hrs <= 24) {
      alerts.push({
        id: 'notif-24h',
        urgency: '24h',
        courseId: card.courseId || 'poo',
        conceptIndex: Number.isFinite(Number(card.conceptIndex)) ? Number(card.conceptIndex) : 0,
        title: `Recordatorio 24 horas antes · ${statusLabel}`,
        text: `Tienes material preclase pendiente (24 h antes): continúa en «${card.title || 'tu lectura'}».`
      });
    }
    return alerts;
  }

  function getSupportedPlaybackSpeeds() {
    return [0.75, 1, 1.25, 1.5, 2];
  }

  function recordLessonCardProgress(courseId, conceptIndex, totalConcepts, storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const all = readStorageJson(store, 'nexia_reading_progress', {});
    const cid = courseId || 'poo';
    const total = Math.max(1, Number(totalConcepts) || 5);
    const idx = Math.max(0, Math.min(total - 1, Number(conceptIndex) || 0));
    const currentSet = new Set(Array.isArray(all[cid]) ? all[cid] : []);
    currentSet.add(idx);
    all[cid] = [...currentSet].sort((a, b) => a - b);
    if (store && typeof store.setItem === 'function') {
      store.setItem('nexia_reading_progress', JSON.stringify(all));
    }
    const isLast = idx >= total - 1;
    const percent = isLast ? 100 : Math.min(100, Math.round((currentSet.size / total) * 100));
    return {
      courseId: cid,
      visitedCount: currentSet.size,
      total,
      percent,
      isComplete: percent >= 100 || isLast
    };
  }

  function searchCourseConcepts(rawQuery) {
    const q = String(rawQuery || '').trim().toLowerCase();
    if (!q) return [];
    const results = [];
    Object.values(COURSES_CATALOG).forEach((course) => {
      (course.concepts || []).forEach((concept, idx) => {
        const haystack = [
          course.title,
          concept.title,
          concept.lead,
          concept.text,
          concept.caption
        ].join(' ').toLowerCase();
        if (haystack.includes(q)) {
          results.push({
            courseId: course.id,
            courseTitle: course.title,
            conceptIndex: idx,
            conceptId: concept.id,
            title: concept.title,
            lead: concept.lead
          });
        }
      });
    });
    return results;
  }

  function getCourseQuizQuestions(courseId) {
    const bundle = getCourseBundle(courseId);
    const primary = bundle.quiz || {};
    const extraByCourse = {
      poo: [
        {
          skill: 'Polimorfismo',
          question: '¿Qué ventaja aporta el polimorfismo al invocar moverse() sobre distintos vehículos?',
          options: [
            { text: 'Cada subclase responde con su propio comportamiento sin cambiar la llamada', correct: true },
            { text: 'Impide crear subclases adicionales', correct: false },
            { text: 'Duplica el código de la clase base', correct: false }
          ],
          explain: 'El polimorfismo permite usar una misma interfaz para distintas implementaciones.'
        },
        {
          skill: 'Encapsulamiento',
          question: '¿Para qué sirve encapsular atributos internos de una clase?',
          options: [
            { text: 'Para proteger el estado interno y validar cambios mediante métodos', correct: true },
            { text: 'Para eliminar la herencia entre clases', correct: false },
            { text: 'Para ejecutar bucles más rápido', correct: false }
          ],
          explain: 'Encapsular oculta detalles internos y evita modificaciones inválidas directas.'
        }
      ],
      fisica: [
        {
          skill: 'Flujo magnético',
          question: '¿Cuándo es máximo el flujo magnético sobre una espira plana?',
          options: [
            { text: 'Cuando el campo B es perpendicular a la superficie (paralelo al vector área)', correct: true },
            { text: 'Cuando el campo B es paralelo al plano de la espira', correct: false },
            { text: 'Cuando el área de la espira es cero', correct: false }
          ],
          explain: 'Φ = B · A · cos(θ) alcanza su máximo cuando θ = 0° entre B y el vector normal.'
        },
        {
          skill: 'Ley de Faraday',
          question: '¿Qué origina una fuerza electromotriz inducida según Faraday?',
          options: [
            { text: 'La variación del flujo magnético en el tiempo', correct: true },
            { text: 'Un campo magnético constante y espira inmóvil', correct: false },
            { text: 'La ausencia total de corriente', correct: false }
          ],
          explain: 'Solo cuando cambia el flujo magnético respecto al tiempo se induce fem.'
        }
      ],
      mate: [
        {
          skill: 'Condiciones iniciales',
          question: '¿Por qué necesitamos condiciones iniciales en una recurrencia de orden 2?',
          options: [
            { text: 'Para determinar de forma única las constantes de la solución general', correct: true },
            { text: 'Para convertirla en una función constante', correct: false },
            { text: 'Para evitar calcular raíces características', correct: false }
          ],
          explain: 'Cada orden adicional introduce una constante arbitraria que requiere una condición inicial.'
        },
        {
          skill: 'Ecuación característica',
          question: '¿Qué tipo de raíces genera a_n = A·r₁ⁿ + B·r₂ⁿ?',
          options: [
            { text: 'Dos raíces reales distintas r₁ ≠ r₂', correct: true },
            { text: 'Una raíz nula únicamente', correct: false },
            { text: 'Ninguna raíz real ni compleja', correct: false }
          ],
          explain: 'Raíces distintas producen combinaciones lineales de potencias independientes.'
        }
      ]
    };

    const first = {
      skill: bundle.title || 'Concepto base',
      question: primary.question,
      options: (primary.options || []).map((o) => ({ text: o.text, correct: Boolean(o.correct) })),
      explain: primary.correctExplain || 'Concepto clave del material preclase.'
    };
    return [first, ...(extraByCourse[bundle.id] || extraByCourse.poo)];
  }

  function evaluateQuizResults(courseId, answersCorrect) {
    const qs = getCourseQuizQuestions(courseId);
    const list = Array.isArray(answersCorrect) ? answersCorrect : [];
    const total = Math.max(1, Math.min(qs.length, list.length || qs.length));
    let correct = 0;
    const achievedSkills = [];
    const reinforceSkills = [];

    for (let i = 0; i < total; i += 1) {
      const skill = qs[i] ? qs[i].skill : `Habilidad ${i + 1}`;
      if (list[i]) {
        correct += 1;
        achievedSkills.push(skill);
      } else {
        reinforceSkills.push(skill);
      }
    }
    const percent = Math.round((correct / total) * 100);
    return {
      correct,
      total,
      percent,
      achievedSkills: achievedSkills.length ? achievedSkills : ['Lectura base completada'],
      reinforceSkills: reinforceSkills.length ? reinforceSkills : ['Consolidación avanzada (sin brechas)']
    };
  }

  function updateWeeklyStreak(action, storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const current = readStorageJson(store, 'nexia_weekly_streak', { weeks: 4 });
    let weeks = Number(current && current.weeks);
    if (!Number.isFinite(weeks) || weeks < 0) weeks = 4;
    let celebrate = false;

    if (action === 'complete_preclass') {
      weeks += 1;
      celebrate = true;
    } else if (action === 'miss_deadline') {
      weeks = 0;
    }

    if (store && typeof store.setItem === 'function') {
      store.setItem('nexia_weekly_streak', JSON.stringify({ weeks, updatedAt: new Date().toISOString() }));
    }
    return { weeks, celebrate };
  }

  function checkVideoCheckpoint(currentSec, answeredCheckpoints) {
    const answered = answeredCheckpoints instanceof Set ? answeredCheckpoints : new Set(answeredCheckpoints || []);
    const sec = Number(currentSec) || 0;
    const checkpointSec = 20;
    const cpId = 'cp1';
    const hasAnswered = answered.has(cpId);
    const shouldPause = sec >= checkpointSec && !hasAnswered;
    return {
      checkpointId: cpId,
      checkpointSec,
      shouldPause,
      seekBlocked: shouldPause,
      isVideoCompleted: sec >= 95 && hasAnswered
    };
  }

  function evaluateSimulationDecision(optionId) {
    const key = String(optionId || '').toLowerCase();
    if (key === 'a') {
      return {
        isOptimal: true,
        consequence: 'Éxito: Al usar una clase base común con métodos polimórficos, el módulo acepta nuevos medios de pago sin duplicar condicionales.',
        explanation: 'El polimorfismo desacopla el flujo principal de las implementaciones concretas.',
        hint: ''
      };
    }
    if (key === 'b') {
      return {
        isOptimal: false,
        consequence: 'Consecuencia negativa: Copiar y pegar la lógica en cada clase genera duplicación y errores al actualizar tarifas.',
        explanation: 'Sin herencia ni polimorfismo, cada cambio obliga a editar múltiples archivos.',
        hint: 'Pista teórica: ¿Cómo puedes definir el método cobrar() una sola vez en una clase padre y redefinirlo solo donde cambie?'
      };
    }
    return {
      isOptimal: false,
      consequence: 'Consecuencia negativa: Un bloque if/else gigante se vuelve frágil cuando se agregan nuevos tipos de usuario.',
      explanation: 'Las condicionales rígidas rompen el principio abierto/cerrado.',
      hint: 'Pista teórica: Recuerda cómo Auto y Moto heredan de Vehículo y sobreescriben moverse().'
    };
  }

  function computeCompetencyRadar(storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const thresholds = readStorageJson(store, 'nexia_cognitive_thresholds', {
      comprension: 65,
      aplicacion: 65,
      analisis: 60,
      recuerdo: 60
    });
    const scores = readStorageJson(store, 'nexia_quiz_scores', {
      comprension: 78,
      aplicacion: 72,
      analisis: 68,
      sintesis: 82,
      razonamiento: 74
    });

    const cx = 180;
    const cy = 148;
    const maxR = 96;
    const angles = [-90, -18, 54, 126, 198].map((deg) => (deg * Math.PI) / 180);
    const vals = [
      Number(scores.comprension) || 75,
      Number(scores.aplicacion) || 70,
      Number(scores.analisis) || 68,
      Number(scores.sintesis) || 80,
      Number(scores.razonamiento) || 74
    ];
    const thVals = [
      Number(thresholds.comprension) || 65,
      Number(thresholds.aplicacion) || 65,
      Number(thresholds.analisis) || 60,
      Number(thresholds.recuerdo) || 60,
      Number(thresholds.comprension) || 65
    ];

    const toPoints = (arr) => arr
      .map((pct, i) => {
        const r = (Math.max(10, Math.min(100, pct)) / 100) * maxR;
        return `${Math.round(cx + r * Math.cos(angles[i]))},${Math.round(cy + r * Math.sin(angles[i]))}`;
      })
      .join(' ');

    return {
      scores: vals,
      thresholds: thVals,
      studentPoints: toPoints(vals),
      thresholdPoints: toPoints(thVals)
    };
  }

  function scheduleSpacedRepetitionSessions(topic, baseDay, storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const startDay = Number(baseDay) || 5;
    const offsets = [3, 7, 14];
    const sessions = offsets.map((offsetDays) => ({
      topic: topic || 'Repaso focalizado',
      offsetDays,
      day: Math.min(30, startDay + offsetDays),
      durationMin: 5,
      type: 'scheduled',
      tag: '5m'
    }));
    if (store && typeof store.setItem === 'function') {
      store.setItem('nexia_spaced_sessions', JSON.stringify(sessions));
    }
    return sessions;
  }

  function isDuringClassSchedule(storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!store || typeof store.getItem !== 'function') return false;
    if (store.getItem('nexia_class_in_session') === 'true') return true;
    const lockObj = readStorageJson(store, 'nexia_preclase_lock', null);
    return Boolean(lockObj && lockObj.isLocked);
  }

  function computeHoursToDeadline(storage, nowDate) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    const lockObj = readStorageJson(store, 'nexia_preclase_lock', null);
    const now = nowDate instanceof Date ? nowDate : new Date();
    if (lockObj && lockObj.deadlineIso) {
      const target = new Date(lockObj.deadlineIso);
      if (!Number.isNaN(target.getTime())) {
        return Math.max(0, (target.getTime() - now.getTime()) / 3600000);
      }
    }
    return 18;
  }

  function isPostclassUnlocked(storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!store || typeof store.getItem !== 'function') return true;
    const flag = store.getItem('nexia_postclass_unlocked');
    if (flag === 'false') return false;
    if (flag === 'true') return true;
    const lockObj = readStorageJson(store, 'nexia_preclase_lock', null);
    if (lockObj && lockObj.isLocked && !lockObj.classEnded) return false;
    return true;
  }

  return {
    LESSON_CONCEPTS,
    COURSES_CATALOG,
    COURSE_BUNDLES,
    getCourseBundle,
    getSpaceDistribution,
    getConceptStep,
    getCourseConceptStep,
    toggleConceptState,
    CALENDAR_MONTHS,
    navigateCalendarMonth,
    getScheduledSession,
    buildSpaceReportCsv,
    validateProfileUpdate,
    validatePasswordChange,
    PROGRESS_PERIODS,
    getProgressByPeriod,
    getNextPeriodKey,
    lookupSpaceByCode,
    registerSharedSpace,
    getAllSpaces,
    PRACTICE_EXERCISES,
    getPracticeExercise,
    createViewHistory,
    getSpaceExerciseStep,
    resolveStudentDisplayName,
    validateSimulationProposal,
    parseLoginRoleParam,
    validateUploadedFile,
    cyclePlaybackSpeed,
    seekMediaTime,
    formatMediaTime,
    getVoicePromptSample,
    createFlashcardDeck,
    generateContextualTutorReply,
    getPreclaseLockState,
    getCriticalCardReviewState,
    recordModuleDifficulty,
    getModuleDifficultySummary,
    getJoinedSpaces,
    recordJoinedSpace,
    evaluateSpaceResults,
    evaluateRoutineNotificationPolicy,
    buildProcrastinationNotifications,
    getSupportedPlaybackSpeeds,
    recordLessonCardProgress,
    searchCourseConcepts,
    getCourseQuizQuestions,
    evaluateQuizResults,
    updateWeeklyStreak,
    checkVideoCheckpoint,
    evaluateSimulationDecision,
    computeCompetencyRadar,
    scheduleSpacedRepetitionSessions,
    isDuringClassSchedule,
    isPostclassUnlocked,
    computeHoursToDeadline
  };
}));
