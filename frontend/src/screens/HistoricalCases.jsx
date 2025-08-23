import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, User, Star, Lock, Crown, Scroll } from 'lucide-react';

export default function HistoricalCases() {
  const navigate = useNavigate();
  const [historicalCases, setHistoricalCases] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedEra, setSelectedEra] = useState('all');
  const [completedCases, setCompletedCases] = useState([]);

  // 50 personajes históricos con contexto completo
  const EMBEDDED_HISTORICAL_CASES = [
    {
      id: 'h001_van_gogh',
      hiddenName: 'Pintor Postimpresionista',
      realName: 'Vincent van Gogh',
      era: '1800s',
      profession: 'Artista',
      difficulty: 'medium',
      personality: 'Apasionado y melancólico',
      initialText: 'Las campanas del pueblo me martillan la cabeza, doctor. Pinto para no caer en el vacío.',
      symptoms: ['hipomanía', 'depresión', 'alcoholismo', 'ideas suicidas'],
      disorder: 'Trastorno Bipolar + Abuso de sustancias',
      trigger: 'Rechazo social y depresión crónica',
      familyHistory: 'Madre con episodios depresivos',
      personalSituation: 'Vive solo, dependencia del alcohol, relaciones fallidas',
      unlocked: true,
      completed: false
    },
    {
  "id": "h002_hemingway",
  "hiddenName": "Novelista atormentado",
  "realName": "Ernest Hemingway",
  "era": "1900s",
  "profession": "Escritor",
  "difficulty": "hard",
  "personality": "Valiente pero autodestructivo",
  "initialText": "Doctor, me despierto cada noche con el rugido de las balas aún en mi cabeza.",
  "symptoms": ["TEPT", "depresión", "abuso de alcohol", "insomnio"],
  "disorder": "TEPT + Depresión + Alcoholismo",
  "trigger": "Recuerdos de guerra y pérdidas personales",
  "familyHistory": "Padre con suicidio",
  "personalSituation": "Viajes constantes, aislamiento emocional, dependencia del alcohol",
  "unlocked": true,
  "completed": false
  },
  {
  "id": "h003_woolf",
  "hiddenName": "Narradora de corrientes internas",
  "realName": "Virginia Woolf",
  "era": "1900s",
  "profession": "Escritora",
  "difficulty": "medium",
  "personality": "Sensible e introspectiva",
  "initialText": "Las voces de mi mente son más fuertes que el murmullo del río.",
  "symptoms": ["episodios maníacos", "depresión severa", "alucinaciones", "ideas suicidas"],
  "disorder": "Trastorno Bipolar",
  "trigger": "Estrés creativo y presiones familiares",
  "familyHistory": "Antecedentes de enfermedad mental en la familia",
  "personalSituation": "Matrimonio estable, pero con recaídas frecuentes",
  "unlocked": true,
  "completed": false
  },
  {
  "id": "h004_kafka",
  "hiddenName": "Funcionario atormentado",
  "realName": "Franz Kafka",
  "era": "1900s",
  "profession": "Escritor",
  "difficulty": "medium",
  "personality": "Perfeccionista y ansioso",
  "initialText": "A veces siento que mi cuerpo es un insecto extraño, incapaz de encajar en el mundo.",
  "symptoms": ["ansiedad", "TOC", "hipocondría", "aislamiento social"],
  "disorder": "Ansiedad + Trastorno Obsesivo-Compulsivo",
  "trigger": "Conflictos familiares y laborales",
  "familyHistory": "Relación conflictiva con el padre",
  "personalSituation": "Empleado público, solitario, enfermo de tuberculosis",
  "unlocked": true,
  "completed": false
},{
  "id": "h005_lincoln",
  "hiddenName": "Político de gran sombrero",
  "realName": "Abraham Lincoln",
  "era": "1800s",
  "profession": "Político",
  "difficulty": "medium",
  "personality": "Reflexivo y melancólico",
  "initialText": "A menudo me asalta una tristeza tan profunda que apenas puedo moverme.",
  "symptoms": ["abatimiento", "insomnio", "ideas suicidas", "fatiga"],
  "disorder": "Depresión Mayor",
  "trigger": "Pérdidas personales y presión política",
  "familyHistory": "Madre fallecida en la infancia",
  "personalSituation": "Presidente en tiempos de guerra, alto estrés, episodios depresivos",
  "unlocked": true,
  "completed": false
},
{
  "id": "h006_darwin",
  "hiddenName": "Naturalista de los mares",
  "realName": "Charles Darwin",
  "era": "1800s",
  "profession": "Científico",
  "difficulty": "medium",
  "personality": "Curioso pero hipocondríaco",
  "initialText": "Mi corazón late como si un monstruo invisible me persiguiera.",
  "symptoms": ["ataques de pánico", "náuseas", "mareos", "ansiedad"],
  "disorder": "Trastorno de Pánico",
  "trigger": "Estrés por investigación y viajes",
  "familyHistory": "Varios familiares con síntomas nerviosos",
  "personalSituation": "Vive aislado en Down House, preocupado por su salud",
  "unlocked": true,
  "completed": false
},
{
  "id": "h007_tesla",
  "hiddenName": "Inventor de la electricidad",
  "realName": "Nikola Tesla",
  "era": "1900s",
  "profession": "Inventor",
  "difficulty": "hard",
  "personality": "Excéntrico y obsesivo",
  "initialText": "La luz me habla, doctor, y yo debo obedecerla.",
  "symptoms": ["TOC", "fobia social", "insomnio", "obsesiones con la higiene"],
  "disorder": "Trastorno Obsesivo-Compulsivo + Ansiedad Social",
  "trigger": "Fracaso económico y aislamiento",
  "familyHistory": "Padre estricto, madre inventora autodidacta",
  "personalSituation": "Vive solo en hoteles, sin estabilidad financiera",
  "unlocked": true,
  "completed": false
},
{
  "id": "h008_poe",
  "hiddenName": "Poeta oscuro",
  "realName": "Edgar Allan Poe",
  "era": "1800s",
  "profession": "Escritor",
  "difficulty": "medium",
  "personality": "Romántico y sombrío",
  "initialText": "El cuervo nunca me deja, doctor, su graznido es eterno.",
  "symptoms": ["episodios maníacos", "depresión", "alcoholismo", "alucinaciones"],
  "disorder": "Trastorno Bipolar + Abuso de Alcohol",
  "trigger": "Muerte de seres queridos y pobreza",
  "familyHistory": "Padres fallecidos en su infancia",
  "personalSituation": "Vive entre trabajos precarios, deudas y adicciones",
  "unlocked": true,
  "completed": false
},
{
  "id": "h009_mozart",
  "hiddenName": "Genio del Clasicismo",
  "realName": "Wolfgang Amadeus Mozart",
  "era": "1700s",
  "profession": "Compositor",
  "difficulty": "hard",
  "personality": "Impulsivo y excéntrico",
  "initialText": "No puedo dejar de escuchar la música, incluso en mis sueños.",
  "symptoms": ["hiperactividad", "TDAH", "hipomanía", "impulsividad"],
  "disorder": "TDAH + Hipomanía",
  "trigger": "Presión económica y artística",
  "familyHistory": "Padre exigente y controlador",
  "personalSituation": "Problemas financieros, exceso de trabajo",
  "unlocked": true,
  "completed": false
},
{
  "id": "h010_dickinson",
  "hiddenName": "Poetisa enclaustrada",
  "realName": "Emily Dickinson",
  "era": "1800s",
  "profession": "Poetisa",
  "difficulty": "medium",
  "personality": "Reservada y profunda",
  "initialText": "El mundo exterior me aterra, doctor, aquí encuentro mi paz.",
  "symptoms": ["ansiedad social", "aislamiento", "temor al juicio externo"],
  "disorder": "Trastorno de Personalidad Evitativa",
  "trigger": "Pérdida de seres queridos",
  "familyHistory": "Ambiente familiar rígido",
  "personalSituation": "Recluida en su casa, escribe poesía en secreto",
  "unlocked": true,
  "completed": false
},
{
  "id": "h011_hughes",
  "hiddenName": "Magnate paranoico",
  "realName": "Howard Hughes",
  "era": "1900s",
  "profession": "Empresario",
  "difficulty": "hard",
  "personality": "Visionario y obsesivo",
  "initialText": "La suciedad es una amenaza que nadie más ve.",
  "symptoms": ["TOC severo", "aislamiento", "rituales compulsivos"],
  "disorder": "Trastorno Obsesivo-Compulsivo",
  "trigger": "Fracaso sentimental y presión mediática",
  "familyHistory": "Padre exitoso empresario",
  "personalSituation": "Aislado en hoteles, obsesionado con gérmenes",
  "unlocked": true,
  "completed": false
},
{
  "id": "h012_plath",
  "hiddenName": "Poetisa de la campana",
  "realName": "Sylvia Plath",
  "era": "1900s",
  "profession": "Poetisa",
  "difficulty": "medium",
  "personality": "Creativa y vulnerable",
  "initialText": "Doctor, siento que vivo bajo un cristal que me ahoga.",
  "symptoms": ["depresión", "ideación suicida", "intentos previos"],
  "disorder": "Depresión Mayor + Trastorno Límite",
  "trigger": "Matrimonio conflictivo y presión social",
  "familyHistory": "Padre fallecido en su infancia",
  "personalSituation": "Maternidad difícil, conflictos conyugales",
  "unlocked": true,
  "completed": false
},
{
  "id": "h013_churchill",
  "hiddenName": "El León Británico",
  "realName": "Winston Churchill",
  "era": "1900s",
  "profession": "Político",
  "difficulty": "medium",
  "personality": "Determinado pero sombrío",
  "initialText": "Mi enemigo más constante no fueron los nazis, sino el perro negro.",
  "symptoms": ["depresión", "alcoholismo", "insomnio"],
  "disorder": "Depresión Mayor + Alcoholismo",
  "trigger": "Presión bélica y liderazgo",
  "familyHistory": "Madre con personalidad excéntrica",
  "personalSituation": "Alto estrés político, dependencia del alcohol",
  "unlocked": true,
  "completed": false
},
{
  "id": "h014_kahlo",
  "hiddenName": "Artista del dolor",
  "realName": "Frida Kahlo",
  "era": "1900s",
  "profession": "Artista",
  "difficulty": "medium",
  "personality": "Fuerte y apasionada",
  "initialText": "Cada pincelada es un grito de dolor.",
  "symptoms": ["dolor crónico", "depresión", "aislamiento"],
  "disorder": "Depresión + Dolor Crónico",
  "trigger": "Accidente y problemas de salud",
  "familyHistory": "Padre con epilepsia",
  "personalSituation": "Relación turbulenta con Diego Rivera",
  "unlocked": true,
  "completed": false
},
{
  "id": "h015_cobain",
  "hiddenName": "Voz del grunge",
  "realName": "Kurt Cobain",
  "era": "1900s",
  "profession": "Músico",
  "difficulty": "hard",
  "personality": "Rebelde y sensible",
  "initialText": "Mi guitarra habla lo que mi voz calla.",
  "symptoms": ["depresión", "adicciones", "ideas suicidas"],
  "disorder": "Depresión + Trastorno por Sustancias",
  "trigger": "Fama y presión mediática",
  "familyHistory": "Divorcio de los padres",
  "personalSituation": "Problemas de pareja, drogodependencia",
  "unlocked": true,
  "completed": false
},
{
  "id": "h016_williams",
  "hiddenName": "Payaso triste",
  "realName": "Robin Williams",
  "era": "2000s",
  "profession": "Actor",
  "difficulty": "medium",
  "personality": "Carismático pero vulnerable",
  "initialText": "Hacer reír me salva, aunque yo no ría.",
  "symptoms": ["depresión", "demencia temprana", "ansiedad"],
  "disorder": "Depresión + Demencia con cuerpos de Lewy",
  "trigger": "Enfermedad neurológica",
  "familyHistory": "Sin antecedentes claros",
  "personalSituation": "Problemas de salud, sentimiento de inutilidad",
  "unlocked": true,
  "completed": false
},
{
  "id": "h017_beethoven",
  "hiddenName": "Sordo genial",
  "realName": "Ludwig van Beethoven",
  "era": "1700s",
  "profession": "Compositor",
  "difficulty": "hard",
  "personality": "Tempestuoso y apasionado",
  "initialText": "La música resuena en mí aunque el mundo esté en silencio.",
  "symptoms": ["bipolaridad", "cambios de ánimo", "aislamiento"],
  "disorder": "Trastorno Bipolar",
  "trigger": "Pérdida de audición",
  "familyHistory": "Padre alcohólico",
  "personalSituation": "Enfermedad progresiva, soledad",
  "unlocked": true,
  "completed": false
},
{
  "id": "h018_michelangelo",
  "hiddenName": "Genio del Renacimiento",
  "realName": "Michelangelo Buonarroti",
  "era": "1500s",
  "profession": "Artista",
  "difficulty": "medium",
  "personality": "Obsesivo y perfeccionista",
  "initialText": "El mármol me habla, pero me consume.",
  "symptoms": ["ansiedad", "depresión", "obsesiones creativas"],
  "disorder": "Depresión + Ansiedad",
  "trigger": "Exigencias artísticas",
  "familyHistory": "Familia noble empobrecida",
  "personalSituation": "Aislamiento social, obsesión con su obra",
  "unlocked": true,
  "completed": false
},
{
  "id": "h019_wilde",
  "hiddenName": "Dandi literario",
  "realName": "Oscar Wilde",
  "era": "1800s",
  "profession": "Escritor",
  "difficulty": "medium",
  "personality": "Irónico y melancólico",
  "initialText": "La vida imita al arte, incluso en su tragedia.",
  "symptoms": ["depresión", "adicciones", "humor cambiante"],
  "disorder": "Depresión + Adicciones",
  "trigger": "Condena social y cárcel",
  "familyHistory": "Padres cultos y exigentes",
  "personalSituation": "Rechazado por su orientación sexual, encarcelado",
  "unlocked": true,
  "completed": false
},
{
  "id": "h020_monroe",
  "hiddenName": "Estrella trágica",
  "realName": "Marilyn Monroe",
  "era": "1900s",
  "profession": "Actriz",
  "difficulty": "medium",
  "personality": "Seductora pero frágil",
  "initialText": "Doctor, la soledad me persigue incluso bajo los reflectores.",
  "symptoms": ["trastorno límite", "adicciones", "inestabilidad emocional"],
  "disorder": "TLP + Trastorno por Sustancias",
  "trigger": "Fama, abuso de fármacos, relaciones fallidas",
  "familyHistory": "Madre con esquizofrenia",
  "personalSituation": "Problemas con la fama, dependencia de pastillas",
  "unlocked": true,
  "completed": false
},
  ];

  // Épocas disponibles
  const eras = [
    { id: 'all', name: 'Todas las Épocas', icon: '🌍' },
    { id: '1800s', name: 'Siglo XIX', icon: '🎨' },
    { id: '1900s', name: 'Siglo XX', icon: '✍️' },
    { id: '2000s', name: 'Siglo XXI', icon: '🎬' },
    { id: 'ancient', name: 'Época Clásica', icon: '🏛️' }
  ];

  useEffect(() => {
    // Carga directa desde el array embebido (evitando fetch)
    setHistoricalCases(EMBEDDED_HISTORICAL_CASES);
    setCompletedCases(JSON.parse(localStorage.getItem('completedHistoricalCases') || '[]'));
    setLoading(false);
  }, []);

  const filteredCases = selectedEra === 'all' 
    ? historicalCases 
    : historicalCases.filter(c => c.era === selectedEra);

  const startHistoricalCase = (caseData) => {
    if (!caseData.unlocked) return;
    const caseId = `historical_${caseData.id}_${Date.now()}`;
    navigate(`/case/${caseId}?mode=historical&historicalId=${caseData.id}`);
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: 'text-green-600 bg-green-100',
      medium: 'text-yellow-600 bg-yellow-100',
      hard: 'text-red-600 bg-red-100',
      expert: 'text-purple-600 bg-purple-100'
    };
    return colors[difficulty] || 'text-gray-600 bg-gray-100';
  };

  const getDifficultyIcon = (difficulty) => {
    const icons = {
      easy: '⭐',
      medium: '⭐⭐',
      hard: '⭐⭐⭐',
      expert: '👑'
    };
    return icons[difficulty] || '⭐';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate('/mode-selection')}
            className="mr-4 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-3xl font-bold flex items-center">
              <Scroll className="mr-3 text-amber-600" size={32} />
              Casos Históricos
            </h1>
            <p className="text-gray-600 mt-1">Entrevista a personajes históricos y descubre sus secretos</p>
          </div>
        </div>

        {/* Era Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {eras.map(era => (
              <button
                key={era.id}
                onClick={() => setSelectedEra(era.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedEra === era.id
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-amber-100 shadow-md'
                }`}
              >
                <span className="text-lg">{era.icon}</span>
                <span className="font-medium">{era.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Cases Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCases.map((caseData) => (
            <div
              key={caseData.id}
              className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 ${
                caseData.unlocked
                  ? 'hover:shadow-xl cursor-pointer transform hover:-translate-y-1'
                  : 'opacity-60 cursor-not-allowed'
              }`}
              onClick={() => startHistoricalCase(caseData)}
            >
              {/* Header Card */}
              <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg">{caseData.hiddenName}</h3>
                  {!caseData.unlocked && <Lock size={18} />}
                </div>
                <div className="flex items-center space-x-2 text-amber-100">
                  <Clock size={14} />
                  <span className="text-sm">{eras.find(e => e.id === caseData.era)?.name}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5">
                <div className="flex items-center space-x-2 mb-3">
                  <User size={16} className="text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">{caseData.profession}</span>
                </div>

                <p className="text-gray-700 text-sm mb-4 italic leading-relaxed">
                  "{caseData.initialText.substring(0, 120)}..."
                </p>

                {/* Symptoms Preview */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {caseData.symptoms.slice(0, 3).map(symptom => (
                      <span key={symptom} className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs">
                        {symptom}
                      </span>
                    ))}
                    {caseData.symptoms.length > 3 && (
                      <span className="text-orange-600 text-xs px-2 py-1">
                        +{caseData.symptoms.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Status & Difficulty */}
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(caseData.difficulty)}`}>
                    {getDifficultyIcon(caseData.difficulty)} {caseData.difficulty}
                  </span>

                  {caseData.completed ? (
                    <div className="flex items-center space-x-1">
                      <Star className="text-yellow-500 fill-current" size={16} />
                      <span className="text-sm font-medium text-green-600">Completado</span>
                    </div>
                  ) : caseData.unlocked ? (
                    <span className="text-sm font-medium text-blue-600">Disponible</span>
                  ) : (
                    <span className="text-sm text-gray-500">Bloqueado</span>
                  )}
                </div>

                {/* Unlock Condition */}
                {!caseData.unlocked && caseData.unlockRequirement && (
                  <div className="mt-3 p-2 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600">
                      <Lock size={12} className="inline mr-1" />
                      {caseData.unlockRequirement}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-8 bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-200 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <Crown className="text-amber-600 mt-1" size={24} />
            <div>
              <h3 className="font-semibold text-amber-800 mb-2">Sobre los Casos Históricos</h3>
              <p className="text-amber-700 text-sm mb-2">
                Estos casos están basados en evidencia histórica y testimonios documentados de personajes famosos. 
                La identidad del paciente se revelará al final de la sesión.
              </p>
              <p className="text-amber-600 text-xs">
                * Los diagnósticos son interpretaciones modernas basadas en criterios DSM-5 actuales
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}