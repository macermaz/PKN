// Servicio para cargar y gestionar casos clínicos

const CASE_DATABASE = {
  "depression": [
    {
      id: "dep_001",
      name: "María",
      disorder: "Trastorno Depresivo Mayor - Episodio Moderado",
      personality: "colaborativa",
      age: 34,
      occupation: "Profesora",
      initialText: "Doctora, llevo tres meses que me cuesta muchísimo levantarme por las mañanas. Todo me parece gris y sin sentido, como si hubiera perdido el color de la vida.",
      symptoms: ["anhedonia", "fatiga matutina", "insomnio terminal", "sentimientos de culpa", "dificultad concentración"],
      contextualClues: [
        "Antes disfrutaba mucho leyendo, pero ahora los libros 'no me dicen nada'",
        "Me despierto automáticamente a las 4:30 AM con una sensación horrible en el pecho",
        "Siento que no estuve ahí para mi madre cuando me necesitaba",
        "Mis estudiantes me han preguntado si estoy bien, noto que estoy más distante"
      ],
      backstory: {
        trigger: "Fallecimiento de su madre hace 4 meses tras enfermedad prolongada",
        family_history: "Madre tuvo episodios depresivos en el pasado",
        relationship_status: "Casada hace 12 años, dos hijos (8 y 10 años)"
      }
    },
    {
      id: "dep_002",
      name: "Andrés",
      disorder: "Trastorno Depresivo Mayor - Episodio Severo",
      personality: "reservado",
      age: 28,
      occupation: "Programador",
      initialText: "Vengo porque mi novia me dijo que tenía que venir... No sé si esto va a servir de algo.",
      symptoms: ["apatía severa", "aislamiento social", "ideación suicida pasiva", "pérdida de peso"],
      contextualClues: [
        "Responde con monosílabos inicialmente",
        "Menciona que 'no vale la pena' hacer cosas",
        "Ha bajado 8 kilos sin intentarlo",
        "A veces piensa que 'estaría mejor muerto' pero niega planes específicos"
      ],
      backstory: {
        trigger: "Despido laboral hace 6 meses",
        family_history: "Padre alcohólico",
        relationship_status: "En pareja hace 2 años"
      }
    }
  ],
  "anxiety": [
    {
      id: "anx_001",
      name: "Laura",
      disorder: "Trastorno de Ansiedad Generalizada",
      personality: "colaborativa",
      age: 42,
      occupation: "Contadora",
      initialText: "Doctor, llevo meses sin poder parar de preocuparme. Desde que mis hijos empezaron la universidad hasta si pagué correctamente todas las facturas... es agotador vivir así.",
      symptoms: ["preocupación excesiva", "tensión muscular", "fatiga por ansiedad", "irritabilidad"],
      contextualClues: [
        "Hago listas de todo pero aún así sigo preocupándome",
        "Tengo dolores constantes en el cuello y hombros por la tensión",
        "Reviso los emails del trabajo incluso los fines de semana",
        "Me molesto cuando mi familia no sigue mis 'sistemas'"
      ],
      backstory: {
        trigger: "Hijos mayores comenzaron universidad",
        family_history: "Madre era muy ansiosa y controladora",
        relationship_status: "Casada hace 20 años, tres hijos"
      }
    }
  ],
  "panic": [
    {
      id: "pan_001",
      name: "Diego",
      disorder: "Trastorno de Pánico",
      personality: "colaborativa",
      age: 26,
      occupation: "Vendedor",
      initialText: "Doctor, me dan ataques terribles donde literalmente siento que me voy a morir. El corazón se me dispara, sudo muchísimo y es como si no pudiera respirar.",
      symptoms: ["ataques de pánico", "agorafobia leve", "ansiedad anticipatoria", "evitación situacional"],
      contextualClues: [
        "El primer ataque fue en el metro a las 8 de la mañana, ahora evito el transporte público",
        "He ido tres veces a urgencias porque estaba convencido de que era un infarto",
        "Siempre llevo agua y un ventilador portátil por si me da otro ataque",
        "Googleo constantemente mis síntomas, lo que me pone más nervioso"
      ],
      backstory: {
        trigger: "Período de estrés laboral intenso con metas inalcanzables",
        family_history: "Padre tiene hipertensión",
        relationship_status: "Soltero, vive con roommates"
      }
    }
  ],
  "adhd": [
    {
      id: "adhd_001",
      name: "Ana",
      disorder: "TDAH - Presentación Combinada",
      personality: "colaborativa",
      age: 29,
      occupation: "Diseñadora Gráfica",
      initialText: "¡Hola doctor! Perdón, llegué súper tarde... se me olvidó completamente la cita. Vengo porque es imposible concentrarme en nada y siempre dejo todo a medias, es desesperante.",
      symptoms: ["inatención severa", "hiperactividad", "impulsividad", "desorganización crónica"],
      contextualClues: [
        "Empiezo mil proyectos personales pero nunca termino ninguno",
        "Interrumpo a la gente sin darme cuenta, me siento terrible después",
        "Pierdo las llaves o el móvil literalmente todos los días",
        "En reuniones largas tengo que levantarme o mover las piernas constantemente"
      ],
      backstory: {
        trigger: "Nuevo trabajo que requiere mucha más organización",
        family_history: "Hermano menor diagnosticado con TDAH hace dos años",
        relationship_status: "Soltera, relaciones que no duran mucho"
      }
    }
  ],
  "ocd": [
    {
      id: "ocd_001",
      name: "Roberto",
      disorder: "Trastorno Obsesivo-Compulsivo",
      personality: "reservado",
      age: 35,
      occupation: "Ingeniero",
      initialText: "Doctor... esto me da muchísima vergüenza contarlo, pero tengo que hacer ciertas cosas exactamente siete veces antes de salir de casa, o siento que algo terrible le va a pasar a mi familia.",
      symptoms: ["obsesiones numéricas", "compulsiones de verificación", "rituales de limpieza"],
      contextualClues: [
        "Tengo que contar hasta siete antes de cerrar cualquier puerta",
        "Verifico las cerraduras exactamente siete veces antes de irme",
        "Me lavo las manos hasta que se me irritan",
        "Tengo pensamientos horribles sobre que algo malo les pase a mi esposa e hijo"
      ],
      backstory: {
        trigger: "Nacimiento de su primer hijo hace 8 meses",
        family_history: "Abuela materna era muy supersticiosa",
        relationship_status: "Casado hace 3 años, padre primerizo"
      }
    }
  ]
};

class CaseLoaderService {
  constructor() {
    this.loadedCases = new Map();
    this.caseHistory = [];
  }

  // Cargar un caso aleatorio
  getRandomCase(mode = 'entrenamiento', excludeRecent = true) {
    const allCases = this.getAllCases();
    
    // Filtrar casos recientes si se solicita
    let availableCases = allCases;
    if (excludeRecent && this.caseHistory.length > 0) {
      const recentIds = this.caseHistory.slice(-3).map(c => c.id);
      availableCases = allCases.filter(c => !recentIds.includes(c.id));
    }
    
    if (availableCases.length === 0) {
      availableCases = allCases; // Fallback si todos están recientes
    }
    
    const selectedCase = availableCases[Math.floor(Math.random() * availableCases.length)];
    return this.enhanceCase(selectedCase, mode);
  }

  // Cargar caso por trastorno específico
  getCaseByDisorder(disorder, mode = 'entrenamiento') {
    const disorderKey = disorder.toLowerCase();
    const cases = CASE_DATABASE[disorderKey];
    
    if (!cases || cases.length === 0) {
      throw new Error(`No hay casos disponibles para el trastorno: ${disorder}`);
    }
    
    const selectedCase = cases[Math.floor(Math.random() * cases.length)];
    return this.enhanceCase(selectedCase, mode);
  }

  // Obtener todos los casos disponibles
  getAllCases() {
    return Object.values(CASE_DATABASE).flat();
  }

  // Mejorar caso con metadata adicional
  enhanceCase(baseCase, mode) {
    const enhancedCase = {
      ...baseCase,
      id: `${baseCase.id}_${Date.now()}`,
      mode,
      createdAt: new Date().toISOString(),
      sessionNumber: 1,
      questionCount: 0,
      messages: [
        {
          text: baseCase.initialText,
          isUser: false,
          color: this.getInitialColor(baseCase.personality),
          timestamp: new Date().toISOString()
        }
      ],
      // Generar variaciones dinámicas
      responseStyle: this.generateResponseStyle(baseCase.personality),
      contextualDepth: this.generateContextualDepth(baseCase.disorder),
      difficultyModifiers: this.getDifficultyModifiers(mode, baseCase.personality)
    };

    // Guardar en historial
    this.caseHistory.push({
      id: enhancedCase.id,
      originalId: baseCase.id,
      disorder: baseCase.disorder,
      timestamp: new Date().toISOString()
    });

    // Mantener solo los últimos 10 casos en el historial
    if (this.caseHistory.length > 10) {
      this.caseHistory = this.caseHistory.slice(-10);
    }

    return enhancedCase;
  }

  // Generar estilo de respuesta basado en personalidad
  generateResponseStyle(personality) {
    const styles = {
      colaborativa: {
        openness: 0.8,
        detail_level: 0.7,
        emotional_expression: 0.8,
        cooperation: 0.9
      },
      reservado: {
        openness: 0.4,
        detail_level: 0.3,
        emotional_expression: 0.3,
        cooperation: 0.6
      },
      ocultista: {
        openness: 0.2,
        detail_level: 0.2,
        emotional_expression: 0.1,
        cooperation: 0.3
      }
    };
    
    return styles[personality] || styles.colaborativa;
  }

  // Generar contexto profundo por trastorno
  generateContextualDepth(disorder) {
    const contexts = {
      "Trastorno Depresivo Mayor": {
        focus_areas: ["estado de ánimo", "sueño", "apetito", "energía", "autoestima"],
        trigger_topics: ["pérdidas", "cambios vitales", "estrés crónico"],
        avoidance_patterns: ["minimiza síntomas inicialmente", "evita hablar de desesperanza"]
      },
      "Trastorno de Ansiedad Generalizada": {
        focus_areas: ["preocupaciones", "control", "perfeccionismo", "síntomas físicos"],
        trigger_topics: ["responsabilidades", "incertidumbre", "cambios"],
        avoidance_patterns: ["racionaliza preocupaciones", "minimiza impacto físico"]
      },
      "Trastorno de Pánico": {
        focus_areas: ["síntomas físicos", "miedos", "evitación", "anticipación"],
        trigger_topics: ["primer ataque", "lugares específicos", "sensaciones corporales"],
        avoidance_patterns: ["hipervigilancia corporal", "catastrofización"]
      },
      "TDAH": {
        focus_areas: ["atención", "organización", "impulsividad", "relaciones"],
        trigger_topics: ["trabajo", "estudios", "relaciones interpersonales"],
        avoidance_patterns: ["minimiza problemas", "culpa externa"]
      },
      "Trastorno Obsesivo-Compulsivo": {
        focus_areas: ["pensamientos", "rituales", "ansiedad", "control"],
        trigger_topics: ["contenido obsesiones", "tiempo rituales", "interferencia"],
        avoidance_patterns: ["vergüenza extrema", "racionalización rituales"]
      }
    };
    
    // Buscar por coincidencia parcial si no hay coincidencia exacta
    for (const [key, context] of Object.entries(contexts)) {
      if (disorder.includes(key.split(' ')[0])) {
        return context;
      }
    }
    
    return contexts["Trastorno Depresivo Mayor"]; // Fallback
  }

  // Modificadores de dificultad según modo
  getDifficultyModifiers(mode, personality) {
    const base = {
      hint_frequency: mode === 'entrenamiento' ? 0.7 : 0.3,
      symptom_clarity: mode === 'entrenamiento' ? 0.8 : 0.5,
      cooperation_bonus: mode === 'entrenamiento' ? 0.2 : 0
    };

    // Ajustar según personalidad
    if (personality === 'reservado') {
      base.hint_frequency *= 0.7;
      base.symptom_clarity *= 0.8;
    } else if (personality === 'ocultista') {
      base.hint_frequency *= 0.5;
      base.symptom_clarity *= 0.6;
    }

    return base;
  }

  // Color inicial basado en personalidad
  getInitialColor(personality) {
    const colors = {
      colaborativa: 'green',
      reservado: 'brown', 
      ocultista: 'purple'
    };
    return colors[personality] || 'brown';
  }

  // Obtener estadísticas de uso
  getUsageStats() {
    const disorderCount = {};
    this.caseHistory.forEach(case_item => {
      const disorder = case_item.disorder.split(' ')[0]; // Primera palabra
      disorderCount[disorder] = (disorderCount[disorder] || 0) + 1;
    });

    return {
      totalCases: this.caseHistory.length,
      disorderDistribution: disorderCount,
      recentCases: this.caseHistory.slice(-5)
    };
  }

  // Limpiar historial
  clearHistory() {
    this.caseHistory = [];
    this.loadedCases.clear();
  }
}

// Instancia singleton
const caseLoader = new CaseLoaderService();

export default caseLoader;

// Funciones de utilidad para compatibilidad con el código existente
export const loadRandomCase = (mode = 'entrenamiento') => {
  return caseLoader.getRandomCase(mode);
};

export const loadCaseByDisorder = (disorder, mode = 'entrenamiento') => {
  return caseLoader.getCaseByDisorder(disorder, mode);
};

export const getAvailableDisorders = () => {
  return Object.keys(CASE_DATABASE);
};