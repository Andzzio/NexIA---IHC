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

  const SHARED_SPACES_DIRECTORY = {
    NX4821: {
      code: 'NX4821',
      title: 'Herencia y polimorfismo',
      course: 'Programación orientada a objetos',
      questions: 10
    },
    NX7392: {
      code: 'NX7392',
      title: 'Circuitos eléctricos',
      course: 'Física II',
      questions: 8
    }
  };

  function lookupSpaceByCode(rawCode) {
    const normalized = String(rawCode || '').trim().toUpperCase();
    return SHARED_SPACES_DIRECTORY[normalized] || null;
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

  function getVoicePromptSample(conceptIndex) {
    const idx = Math.max(0, Math.min(LESSON_CONCEPTS.length - 1, Number(conceptIndex) || 0));
    return LESSON_CONCEPTS[idx].voicePrompt;
  }

  return {
    LESSON_CONCEPTS,
    getConceptStep,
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
    validateUploadedFile,
    cyclePlaybackSpeed,
    seekMediaTime,
    formatMediaTime,
    getVoicePromptSample
  };
}));
