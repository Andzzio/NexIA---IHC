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

  function lookupSpaceByCode(rawCode) {
    const normalized = String(rawCode || '').trim().toUpperCase();
    return SHARED_SPACES_DIRECTORY[normalized] || null;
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

  return {
    LESSON_CONCEPTS,
    COURSES_CATALOG,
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
    getVoicePromptSample
  };
}));
