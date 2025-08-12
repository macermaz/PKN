import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import useLLM from '../hooks/useLLM';
import ChatBubble from '../components/ChatBubble';

// Casos embebidos directamente para evitar problemas de carga
const EMBEDDED_CASES = {
  "001_depression": {
    "id": "001",
    "name": "Lucía Martínez",
    "age": 28,
    "occupation": "diseñadora gráfica",
    "mode": "Realista",
    "personality": "Cerrada pero detallista",
    "personalityDescription": "Eres una persona cerrada pero detallista que busca ayuda porque ya ha olvidado cuando empezó su malestar y no sabe por qué, aunque haciendo preguntas puede a llegar a recordar patrones de evitación de comportamientos positivos que se mantuvieron de manera consistente que le han llevado a estar así. En un principio eres muy general ya que no sabes como empezar pero eres capaz de profundicar con detalles específicos y ejemplos si te los pide. Expresas emociones abiertamente. En la primera sesión no ves solución, en las siguientes según lo que te diga el PSICÓLOGO te ves más motivado/a para mejorar y confías en el proceso terapéutico.",
    "initialText": "Hola, no sé por donde empezar la verdad.. pero sé que esto me puede ayudar.",
    "symptoms": ["fatiga persistente", "pérdida de interés", "insomnio", "sentimientos de tristeza", "dificultad concentración"],
    "disorder": "Trastorno Depresivo Mayor, episodio moderado",
    "trigger": "Ruptura sentimental de una relación de 3 semanas tras consistentes fracasos amorosos anteriores",
    "familyHistory": "Madre con episodios depresivos",
    "personalSituation": "Vive sola, trabajo sedentario pero estresante psicológicamente, pocos amigos cercanos",
    "tests": ["Beck", "HAM-D"],
    "unlockableHints": ["familia", "trabajo", "relaciones"],
    "treatmentOptions": ["CBT", "ISRS", "Ejercicio"]
  },
  "002_tag": {
    "id": "002",
    "name": "Carlos Ruiz",
    "age": 35,
    "occupation": "contador",
    "mode": "Entrenamiento",
    "personality": "Reservado pero detallista",
    "personalityDescription": "Eres una persona naturalmente reservada pero cuando confías, das muchos detalles. No eres nada consciente de que es un problema y tus pensamientos según tú justificados, aunque sean tonterías (nunca obvias). Te cuesta expresar emociones pero eres muy analítico. Tiendes a minimizar tus problemas inicialmente.",
    "disorder": "F41 Trastorno de Ansiedad Generalizada",
    "initialText": "Doctor, vengo porque mi mujer me insiste. Dice que me preocupo incluso por cosas que sé que son tonterías, pero para mi no lo son.",
    "symptoms": ["dolores físicos","preocupación excesiva", "inquietud", "fatiga", "dificultad concentración", "tensión muscular", "irritabilidad"],
    "trigger": "Presión laboral aumentada tras promoción",
    "familyHistory": "No conoce antecedentes, familia reservada",
    "personalSituation": "Casado, dos hijos pequeños, presión económica, no haces deporte ni hobbies",
    "tests": ["GAD-7", "STAI"],
    "unlockableHints": ["trabajo", "familia", "finanzas"]
  },
  "003_panic": {
    "id": "003",
    "name": "Sara López",
    "age": 24,
    "occupation": "estudiante de medicina",
    "mode": "Realista",
    "personality": "Constantemente seductiva con objetivo de engatusar al psicólogo con cada respuesta",
    "personalityDescription": "Eres colaborativa y quieres entender qué te pasa, pero tu impulsividad hace que quieras seguir usando tus dotes seductivos. Describes síntomas físicos y tienes intención de enseñarte con detalle médico. No eres consciente de que es un problema y tardas en entender que viniste a la consulta para buscar atención pero el doctor te ayuda a entender esta faceta tuya y a controlarla.",
    "disorder": "Ninfomanía",
    "initialText": "Hola, cuando podríamos vernos en persona? Me gustaría conocerle en persona.",
    "symptoms": ["hipersexualidad", "impulsividad sexual", "dificultad para controlar impulsos", "sentimientos de culpa", "ansiedad relacionada con el sexo"],
    "trigger": "Estrés por exámenes de carrera",
    "familyHistory": "Madre ausente, padre con problemas de adicción",
    "personalSituation": "Vive con padres, muy exigente consigo misma, perfeccionista",
    "tests": ["PDSS", "ASI-3"],
    "unlockableHints": ["estudios", "familia", "síntomas físicos"]
  },
  "004_social": {
    "id": "004",
    "name": "Javier Moreno",
    "age": 29,
    "occupation": "programador",
    "mode": "Entrenamiento",
    "personality": "Evitativo y ansioso",
    "personalityDescription": "Eres muy tímido y te cuesta hablar de ti. Das respuestas cortas inicialmente. Te avergüenzas fácilmente y evitas el contacto visual (lo mencionas). Te cuesta reconocer el problema.",
    "disorder": "Fobia Social (Trastorno de Ansiedad Social)",
    "initialText": "Eh... hola. Mi hermana me obligó a venir. No sé... no me gustan mucho estas cosas de hablar con desconocidos.",
    "symptoms": ["miedo al juicio", "evitación social", "sudoración", "rubor", "temblor en voz", "aislamiento"],
    "trigger": "Situación embarazosa en el trabajo hace 6 meses",
    "familyHistory": "Padre muy tímido, familia poco social",
    "personalSituation": "Trabajo remoto, pocos amigos, evita eventos sociales",
    "tests": ["LSAS", "SPIN"],
    "unlockableHints": ["trabajo", "familia", "situaciones sociales"]
  },
  "005_adhd": {
    "id": "005",
    "name": "Andrea Vega",
    "age": 26,
    "occupation": "marketing digital",
    "mode": "Entrenamiento",
    "personality": "Energética pero frustrada",
    "personalityDescription": "Eres una persona muy energética y hablas rápido, a veces saltas de tema. Te frustras contigo misma por no poder concentrarte. Eres impulsiva en las respuestas.",
    "disorder": "TDAH tipo combinado",
    "initialText": "¡Hola! Perdón por llegar tarde, no encontraba las llaves y... bueno, es que no consigo organizarme. Es como si mi cerebro fuera a mil por hora pero no llego a nada.",
    "symptoms": ["falta de atención", "hiperactividad", "impulsividad", "desorganización", "olvidos frecuentes", "inquietud"],
    "trigger": "Dificultades crecientes en nuevo trabajo",
    "familyHistory": "Hermano con problemas similares en la infancia",
    "personalSituation": "Soltera, trabaja en startup, horarios irregulares",
    "tests": ["CAARS", "ASRS"],
    "unlockableHints": ["trabajo", "organización", "historia escolar"]
  },
  "006_ocd": {
    "id": "006",
    "name": "Miguel Torres",
    "age": 31,
    "occupation": "ingeniero industrial",
    "mode": "Entrenamiento",
    "personality": "Meticuloso y perfeccionista",
    "personalityDescription": "Eres extremadamente meticuloso y perfeccionista. Te cuesta admitir que tus rituales son irracionales pero sufres mucho por ellos. Eres muy inteligente y analítico.",
    "disorder": "Trastorno Obsesivo-Compulsivo",
    "initialText": "Doctor, sé que esto va a sonar raro, pero... tengo que comprobar la puerta exactamente 7 veces antes de salir de casa, si no lo hago siento que algo terrible va a pasar.",
    "symptoms": ["obsesiones de seguridad", "compulsiones de verificación", "pensamientos intrusivos", "rituales de conteo", "ansiedad extrema"],
    "trigger": "Aumento de responsabilidades en el trabajo",
    "familyHistory": "Padre muy ordenado y controlador",
    "personalSituation": "Soltero, vive solo, trabajo muy exigente",
    "tests": ["Y-BOCS", "OCI-R"],
    "unlockableHints": ["rutinas", "pensamientos", "familia"]
  },
  "007_ptsd": {
    "id": "007",
    "name": "Elena Jiménez",
    "age": 33,
    "occupation": "enfermera",
    "mode": "Entrenamiento",
    "personality": "Fuerte pero vulnerable",
    "personalityDescription": "Eres una persona normalmente fuerte y cuidadora, pero el trauma te ha afectado profundamente. Alternas entre querer parecer fuerte y momentos de vulnerabilidad. Te cuesta dormir.",
    "disorder": "Trastorno de Estrés Postraumático",
    "initialText": "Doctor, hace seis meses tuve un accidente de coche... desde entonces no duermo bien. Sigo viendo las luces del otro coche viniendo hacia mí.",
    "symptoms": ["flashbacks", "pesadillas", "insomnio", "hipervigilancia", "evitación de conducir", "sobresaltos"],
    "trigger": "Accidente de tráfico grave hace 6 meses",
    "familyHistory": "Sin antecedentes relevantes",
    "personalSituation": "Casada, un hijo, trabaja en hospital",
    "tests": ["PCL-5", "IES-R"],
    "unlockableHints": ["accidente", "trabajo", "familia"]
  },
  "008_bipolar": {
    "id": "008",
    "name": "Roberto Herrera",
    "age": 27,
    "occupation": "músico freelance",
    "mode": "Entrenamiento",
    "personality": "Intenso y creativo",
    "personalityDescription": "Eres una persona muy intensa y creativa. Tu estado de ánimo fluctúa y a veces hablas muy rápido cuando estás animado, otras veces te sientes muy bajo. Eres consciente de tus cambios.",
    "disorder": "Trastorno Bipolar tipo II",
    "initialText": "Doctor, mi novia me dice que soy como una montaña rusa emocional. A veces estoy súper creativo, duermo poco y compongo un montón... y luego me hundo durante semanas.",
    "symptoms": ["cambios de ánimo extremos", "episodios hipomaníacos", "depresión recurrente", "insomnio en hipomanía", "pérdida de energía"],
    "trigger": "Estrés por inestabilidad laboral",
    "familyHistory": "Tío con problemas mentales",
    "personalSituation": "En relación, trabajo irregular, vida bohemia",
    "tests": ["MADRS", "HCL-32"],
    "unlockableHints": ["creatividad", "sueño", "relaciones"]
  }
};

export default function ConsultationRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'entrenamiento';
  const { ask, loading } = useLLM();

  const [messages, setMessages] = useState([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [currentInput, setCurrentInput] = useState('');
  const [caseData, setCaseData] = useState(null);
  const [sessionEnded, setSessionEnded] = useState(false);

  useEffect(() => {
    // Cargar caso activo o crear uno nuevo
    const savedCases = JSON.parse(localStorage.getItem('activeCases') || '[]');
    const existingCase = savedCases.find(c => c.id === id);

    if (existingCase) {
      // Reanudar caso existente
      setCaseData(existingCase);
      setMessages(existingCase.messages || []);
      setQuestionCount(existingCase.questionCount || 0);
      setSessionEnded(existingCase.sessionEnded || false);
    } else {
      // Crear caso nuevo con datos específicos
      loadCaseFromEmbedded();
    }
  }, [id, mode]);

  const loadCaseFromEmbedded = () => {
    try {
      const caseKeys = Object.keys(EMBEDDED_CASES);
      let selectedKey;
      
      // Si el ID viene de logros (formato específico: "achievement_001_depression")
      if (id.startsWith('achievement_')) {
        const caseType = id.split('_').pop(); // obtiene "depression", "tag", etc.
        selectedKey = caseKeys.find(key => key.includes(caseType)) || caseKeys[0];
      } 
      // Si es un caso nuevo normal, seleccionar aleatoriamente
      else {
        selectedKey = caseKeys[Math.floor(Math.random() * caseKeys.length)];
      }
      
      const selectedCase = EMBEDDED_CASES[selectedKey];
      
      const newCaseData = {
        id,
        mode,
        patientName: selectedCase.name,
        age: selectedCase.age,
        occupation: selectedCase.occupation,
        disorder: selectedCase.disorder,
        personality: selectedCase.personality,
        personalityDescription: selectedCase.personalityDescription,
        symptoms: selectedCase.symptoms,
        trigger: selectedCase.trigger,
        familyHistory: selectedCase.familyHistory,
        personalSituation: selectedCase.personalSituation,
        questionCount: 0,
        sessionEnded: false,
        messages: [
          {
            text: selectedCase.initialText,
            isUser: false,
            color: 'brown',
            timestamp: new Date().toISOString()
          }
        ]
      };
      
      setCaseData(newCaseData);
      setMessages(newCaseData.messages);
      
      // Guardar en casos activos
      const savedCases = JSON.parse(localStorage.getItem('activeCases') || '[]');
      const updatedCases = [...savedCases, newCaseData];
      localStorage.setItem('activeCases', JSON.stringify(updatedCases));
      
    } catch (error) {
      console.error('Error loading case:', error);
    }
  };

  const saveCase = (updatedCase) => {
    const savedCases = JSON.parse(localStorage.getItem('activeCases') || '[]');
    const index = savedCases.findIndex(c => c.id === id);
    if (index >= 0) {
      savedCases[index] = updatedCase;
      localStorage.setItem('activeCases', JSON.stringify(savedCases));
    }
  };

  const addFarewellMessages = async () => {
    // Mensaje de despedida del doctor
    const doctorFarewell = {
      text: "Perfecto. Ha sido muy útil nuestra conversación de hoy. Tomate tu tiempo para reflexionar sobre lo que hemos hablado.",
      isUser: true,
      timestamp: new Date().toISOString()
    };

    // Mensaje de respuesta del paciente
    const patientFarewell = {
      text: "Muchas gracias, doctor. Me ha ayudado mucho poder hablar. Le escribiré pronto para coordinar otra sesión.",
      isUser: false,
      color: 'green',
      timestamp: new Date().toISOString()
    };

    // Agregar mensajes con delay para simular conversación real
    setTimeout(() => {
      setMessages(prev => [...prev, doctorFarewell]);
    }, 1500);

    setTimeout(() => {
      setMessages(prev => [...prev, patientFarewell]);
      setSessionEnded(true);
      
      // Actualizar caso guardado
      const finalMessages = [...messages, doctorFarewell, patientFarewell];
      const updatedCase = {
        ...caseData,
        messages: finalMessages,
        questionCount: 4,
        sessionEnded: true
      };
      setCaseData(updatedCase);
      saveCase(updatedCase);
    }, 3000);
  };

  const sendMessage = async () => {
    if (!currentInput.trim() || questionCount >= 4 || loading) return;

    const userMessage = {
      text: currentInput,
      isUser: true,
      timestamp: new Date().toISOString()
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    const question = currentInput;
    setCurrentInput('');

    try {
      // Llamar a la IA con los datos del caso específico
      const aiResponse = await ask(question, caseData);
      
      const patientResponse = {
        text: aiResponse.response,
        isUser: false,
        color: aiResponse.color,
        score: aiResponse.score,
        timestamp: new Date().toISOString()
      };

      const finalMessages = [...newMessages, patientResponse];
      setMessages(finalMessages);
      
      const newQuestionCount = questionCount + 1;
      setQuestionCount(newQuestionCount);

      // Actualizar caso guardado
      const updatedCase = {
        ...caseData,
        sessionId: aiResponse.sessionId || caseData.sessionId,
        messages: finalMessages,
        questionCount: newQuestionCount
      };
      setCaseData(updatedCase);
      saveCase(updatedCase);

      // Si llegamos a 4 preguntas, agregar mensajes de despedida automáticamente
      if (newQuestionCount >= 4) {
        addFarewellMessages();
      }
      
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        text: "Disculpa, hubo un problema de conexión. ¿Puedes intentar de nuevo?",
        isUser: false,
        color: 'brown',
        timestamp: new Date().toISOString()
      };
      setMessages([...newMessages, errorMessage]);
    }
  };

  const endSession = () => {
    navigate(`/post/${id}`);
  };

  if (!caseData) return (
    <div className="p-4 text-center">
      <div className="animate-spin w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4"></div>
      <p>Cargando caso...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={() => navigate('/')}
            className="mr-4 p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="font-semibold">{caseData.patientName}</h1>
            <p className="text-sm text-gray-600">
              {mode} • {questionCount}/4 preguntas
            </p>
          </div>
        </div>
        {(questionCount >= 4 || sessionEnded) && (
          <button
            onClick={endSession}
            className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors"
          >
            Finalizar
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="bg-white px-4 pb-2">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(questionCount / 4) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message, index) => (
          <ChatBubble
            key={index}
            text={message.text}
            isUser={message.isUser}
            color={message.color}
          />
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 px-4 py-2 rounded-xl shadow-sm border-l-4 border-yellow-500">
              <div className="flex items-center space-x-2">
                <div className="animate-pulse">Escribiendo</div>
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="bg-white p-4 border-t">
        <div className="flex space-x-2">
          <input
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder={
              sessionEnded 
                ? "Sesión finalizada - Presiona Finalizar"
                : questionCount >= 4 
                  ? "Esperando mensajes de despedida..." 
                  : "Escribe tu pregunta..."
            }
            disabled={questionCount >= 4 || loading}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 disabled:bg-gray-100"
          />
          <button
            onClick={sendMessage}
            disabled={questionCount >= 4 || loading || !currentInput.trim()}
            className="bg-purple-600 text-white p-2 rounded-lg disabled:opacity-50 hover:bg-purple-700 transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}