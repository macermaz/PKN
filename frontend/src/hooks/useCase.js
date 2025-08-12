import { useState, useEffect } from 'react';

// Base de datos de casos expandida
const ENHANCED_CASES = {
  depression: [
    {
      id: "dep_001",
      name: "María", 
      disorder: "Trastorno Depresivo Mayor - Episodio Moderado",
      personality: "colaborativa",
      age: 34,
      occupation: "Profesora",
      initialText: "Doctora, llevo tres meses que me cuesta levantarme por las mañanas. Todo me parece gris y sin sentido.",
      symptoms: ["anhedonia", "fatiga matutina", "insomnio terminal", "sentimientos de culpa", "dificultad concentración"],
      backstory: {
        trigger: "Muerte de su madre hace 4 meses",
        family_history: "Madre tuvo depresión",
        relationship_status: "Casada, 2 hijos"
      },
      contextualClues: [
        "Menciona que antes disfrutaba leer pero ahora los libros 'no le dicen nada'",
        "Se despierta automáticamente a las 4 AM con sensación de angustia",
        "Expresa culpa por 'no estar ahí' para su madre",
        "Sus estudiantes han notado que está más distante"
      ]
    },
    {
      id: "dep_002",
      name: "Carlos",
      disorder: "Trastorno Depresivo Mayor - Episodio Severo", 
      personality: "reservado",
      age: 28,
      occupation: "Programador",
      initialText: "Vengo porque mi novia me dijo que tenía que venir... No sé si esto va a servir de algo.",
      symptoms: ["apatía severa", "aislamiento social", "ideación suicida pasiva", "pérdida de peso"],
      backstory: {
        trigger: "Despido laboral hace 6 meses",
        family_history: "Padre alcohólico",
        relationship_status: "En pareja hace 2 años"
      },
      contextualClues: [
        "Responde con monosílabos inicialmente",
        "Menciona que 'no vale la pena' hacer cosas",
        "Ha bajado 8 kilos sin intentarlo",
        "A veces piensa que 'estaría mejor muerto' pero niega planes específicos"
      ]
    }
  ],
  anxiety: [
    {
      id: "anx_001", 
      name: "Laura",
      disorder: "Trastorno de Ansiedad Generalizada",
      personality: "colaborativa",
      age: 42,
      occupation: "Contadora",
      initialText: "Doctor, llevo meses preocupándome por todo. Desde que mis hijos vayan bien hasta si pagué todas las cuentas correctamente.",
      symptoms: ["preocupación excesiva", "tensión muscular", "fatiga", "irritabilidad"],
      backstory: {
        trigger: "Hijos empezaron universidad",
        family_history: "Madre muy ansiosa",
        relationship_status: "Casada hace 20 años"
      },
      contextualClues: [
        "Hace listas de todo pero sigue preocupándose",
        "Dolores de cuello por tensión constante",
        "Revisa emails del trabajo fuera de horario",
        "Se molesta cuando su familia no sigue sus 'sistemas'"
      ]
    }
  ],
  panic: [
    {
      id: "pan_001",
      name: "Diego", 
      disorder: "Trastorno de Pánico",
      personality: "colaborativa",
      age: 26,
      occupation: "Vendedor",
      initialText: "Doctor, me dan ataques donde siento que me voy a morir. El corazón se me acelera muchísimo y no puedo respirar.",
      symptoms: ["ataques de pánico", "agorafobia leve", "ansiedad anticipatoria"],
      backstory: {
        trigger: "Período de estrés laboral intenso",
        family_history: "Padre hipertenso",
        relationship_status: "Soltero"
      },
      contextualClues: [
        "Primer ataque fue en el metro, ahora lo evita",
        "Ha ido 3 veces a urgencias creyendo que era infarto",
        "Lleva siempre agua y ventilador portátil",
        "Google síntomas constantemente"
      ]
    }
  ],
  adhd: [
    {
      id: "adhd_001",
      name: "Ana",
      disorder: "TDAH - Presentación Combinada", 
      personality: "colaborativa",
      age: 29,
      occupation: "Diseñadora Gráfica",
      initialText: "¡Hola doctor! Disculpe, llegué tarde... se me olvidó por completo. Vengo porque no consigo concentrarme en nada y siempre dejo todo a medias.",
      symptoms: ["inatención", "hiperactividad", "impulsividad", "desorganización"],
      backstory: {
        trigger: "Trabajo nuevo más estructurado",
        family_history: "Hermano con TDAH",
        relationship_status: "Soltera"
      },
      contextualClues: [
        "Interrumpe sin darse cuenta",
        "Pierde las llaves/móvil diariamente",
        "Inicia proyectos pero no los termina",
        "No puede estar quieta en reuniones largas"
      ]
    }
  ],
  ocd: [
    {
      id: "ocd_001",
      name: "Roberto",
      disorder: "Trastorno Obsesivo-Compulsivo",
      personality: "reservado", 
      age: 35,
      occupation: "Ingeniero",
      initialText: "Doctor... esto me da mucha vergüenza, pero tengo que hacer ciertas cosas exactamente siete veces o siento que algo terrible va a pasar.",
      symptoms: ["obsesiones numéricas", "compulsiones de verificación", "rituales de limpieza"],
      backstory: {
        trigger: "Nacimiento de su primer hijo",
        family_history: "Abuela muy supersticiosa", 
        relationship_status: "Casado, padre reciente"
      },
      contextualClues: [
        "Cuenta hasta 7 antes de salir de casa",
        "Verifica cerraduras múltiples veces",
        "Se lava las manos hasta irritarlas",
        "Pensamientos intrusivos sobre daño a su familia"
      ]
    }
  ]
};

// Generador de variaciones dinámicas
const generateCaseVariation = (baseCase) => {
  const variations = {
    personalityVariants: {
      colaborativa: ["muy abierta", "comunicativa", "busca ayuda activamente"],
      reservado: ["cauteloso", "necesita confianza", "respuestas cortas inicialmente"], 
      ocultista: ["defensivo", "minimiza síntomas", "evita detalles personales"]
    },
    severityVariants: {
      leve: "síntomas interfieren ocasionalmente",
      moderado: "síntomas interfieren regularmente", 
      severo: "síntomas interfieren significativamente"
    },
    triggerVariants: {
      recent: "síntomas comenzaron recientemente",
      chronic: "síntomas presentes por largo tiempo",
      episodic: "síntomas van y vienen por episodios"
    }
  };

  // Seleccionar variación aleatoria
  const personalityVar = variations.personalityVariants[baseCase.personality] || [];
  const personalityTrait = personalityVar[Math.floor(Math.random() * personalityVar.length)];

  return {
    ...baseCase,
    id: `${baseCase.id}_var_${Date.now()}`,
    personalityVariation: personalityTrait,
    generatedAt: new Date().toISOString(),
    // Añadir variaciones contextuales basadas en la personalidad
    responseStyle: generateResponseStyle(baseCase.personality),
    contextualDepth: generateContextualDepth(baseCase.disorder)
  };
};

const generateResponseStyle = (personality) => {
  const styles = {
    colaborativa: {
      openness: "alta",
      detail_level: "proporciona información específica y ejemplos",
      emotional_expression: "expresa emociones abiertamente",
      question_response: "responde directamente y elabora"
    },
    reservado: {
      openness: "media-baja",
      detail_level: "respuestas inicialmente vagas, más específico con confianza",
      emotional_expression: "contiene emociones, expresión limitada",
      question_response: "respuestas cortas que requieren seguimiento"
    },
    ocultista: {
      openness: "baja",
      detail_level: "información muy limitada, minimiza síntomas",
      emotional_expression: "evita mostrar vulnerabilidad",
      question_response: "evasivo, puede dar información contradictoria"
    }
  };
  return styles[personality] || styles.colaborativa;
};

const generateContextualDepth = (disorder) => {
  const contexts = {
    "Trastorno Depresivo Mayor": {
      focus_areas: ["estado de ánimo", "actividades placenteras", "sueño", "apetito", "energía", "autoestima"],
      avoidance_topics: ["puede evitar hablar de sentimientos de culpa o desesperanza"],
      physical_symptoms: ["fatiga", "cambios de apetito", "problemas de sueño"],
      social_impact: ["aislamiento", "problemas laborales/académicos", "tensión familiar"]
    },
    "Trastorno de Ansiedad Generalizada": {
      focus_areas: ["preocupaciones", "tensión física", "evitación", "perfeccionismo"],
      avoidance_topics: ["puede minimizar el impacto en su vida diaria"],
      physical_symptoms: ["tensión muscular", "fatiga", "problemas digestivos"],
      social_impact: ["hipervigilancia social", "necesidad de control", "irritabilidad"]
    },
    "Trastorno de Pánico": {
      focus_areas: ["ataques de pánico", "síntomas físicos", "evitación", "miedo al miedo"],
      avoidance_topics: ["puede evitar hablar del miedo a volverse loco"],
      physical_symptoms: ["palpitaciones", "sudoración", "mareos", "despersonalización"],
      social_impact: ["evitación de lugares", "dependencia de otros", "cambios laborales"]
    },
    "TDAH": {
      focus_areas: ["atención", "impulsividad", "organización", "relaciones"],
      avoidance_topics: ["puede minimizar problemas de relación"],
      physical_symptoms: ["inquietud", "fatiga por sobreestimulación"],
      social_impact: ["problemas laborales", "relaciones interpersonales", "autoestima"]
    },
    "Trastorno Obsesivo-Compulsivo": {
      focus_areas: ["pensamientos intrusivos", "rituales", "evitación", "vergüenza"],
      avoidance_topics: ["gran vergüenza sobre contenido de obsesiones"],
      physical_symptoms: ["fatiga por rituales", "lesiones por compulsiones"],
      social_impact: ["ocultamiento", "problemas familiares", "limitaciones laborales"]
    }
  };
  return contexts[disorder] || contexts["Trastorno Depresivo Mayor"];
};

export default function useCase(mode = 'entrenamiento', specificDisorder = null) {
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCase = async () => {
      try {
        setLoading(true);
        setError(null);

        let selectedCase;

        if (specificDisorder) {
          // Cargar trastorno específico
          const disorderCases = ENHANCED_CASES[specificDisorder.toLowerCase()];
          if (disorderCases && disorderCases.length > 0) {
            selectedCase = disorderCases[Math.floor(Math.random() * disorderCases.length)];
          }
        } else {
          // Seleccionar caso aleatorio de todos los disponibles
          const allCases = Object.values(ENHANCED_CASES).flat();
          selectedCase = allCases[Math.floor(Math.random() * allCases.length)];
        }

        if (!selectedCase) {
          throw new Error('No se encontraron casos disponibles');
        }

        // Generar variación dinámica del caso
        const enhancedCase = generateCaseVariation(selectedCase);
        
        // Añadir metadata del modo de juego
        const finalCase = {
          ...enhancedCase,
          mode,
          difficulty: mode === 'entrenamiento' ? 'basic' : 'advanced',
          sessionLimit: mode === 'entrenamiento' ? 4 : null,
          hintsAvailable: mode === 'entrenamiento',
          testsAvailable: true,
          createdAt: new Date().toISOString()
        };

        setCaseData(finalCase);

      } catch (err) {
        console.error('Error loading case:', err);
        setError(err.message);
        
        // Fallback a caso básico
        setCaseData({
          id: 'fallback_001',
          name: 'Paciente',
          disorder: 'Ninfomanía - Episodio Grave',
          personality: 'colaborativa',
          initialText: 'Hola doctor, me siento incomoda, tengo que quitarme la ropa para hablar de esto, pero necesito ayuda.',
          symptoms: ['intención de seducir al doctor', 'hipersexualidad', 'baja autoestima', 'dificultad en relaciones'],
          mode,
          backstory: {
            trigger: 'Situación de estrés',
            family_history: 'Sin antecedentes conocidos',
            relationship_status: 'Información por determinar'
          }
        });
      } finally {
        setLoading(false);
      }
    };

    loadCase();
  }, [mode, specificDisorder]);

  const regenerateCase = () => {
    setCaseData(null);
    setLoading(true);
    // Re-trigger useEffect
    setTimeout(() => {
      const loadCase = async () => {
        const allCases = Object.values(ENHANCED_CASES).flat();
        const selectedCase = allCases[Math.floor(Math.random() * allCases.length)];
        const enhancedCase = generateCaseVariation(selectedCase);
        setCaseData({ ...enhancedCase, mode });
        setLoading(false);
      };
      loadCase();
    }, 100);
  };

  return {
    caseData,
    loading,
    error,
    regenerateCase,
    availableDisorders: Object.keys(ENHANCED_CASES)
  };
}