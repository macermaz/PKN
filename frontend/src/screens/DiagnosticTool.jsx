import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Circle, Brain, Target } from 'lucide-react';

const SYMPTOM_CATEGORIES = {
  cognitivos: {
    name: "Síntomas Cognitivos",
    color: "blue",
    symptoms: [
      "Dificultad de concentración",
      "Problemas de memoria",
      "Pensamientos repetitivos",
      "Indecisión",
      "Pensamientos catastróficos",
      "Confusión mental",
      "Pérdida de atención",
      "Rumiación"
    ]
  },
  emocionales: {
    name: "Síntomas Emocionales", 
    color: "purple",
    symptoms: [
      "Tristeza persistente",
      "Ansiedad",
      "Irritabilidad",
      "Miedo intenso",
      "Anhedonia (pérdida de placer)",
      "Desesperanza",
      "Culpa excesiva",
      "Cambios de humor",
      "Apatía",
      "Nerviosismo"
    ]
  },
  conductuales: {
    name: "Síntomas Conductuales",
    color: "green", 
    symptoms: [
      "Evitación social",
      "Compulsiones",
      "Aislamiento",
      "Agitación psicomotriz",
      "Inquietud motora", 
      "Comportamientos repetitivos",
      "Procrastinación extrema",
      "Hiperactividad",
      "Impulsividad"
    ]
  },
  fisicos: {
    name: "Síntomas Físicos",
    color: "red",
    symptoms: [
      "Insomnio",
      "Fatiga",
      "Palpitaciones",
      "Sudoración",
      "Tensión muscular",
      "Dolores de cabeza",
      "Problemas digestivos",
      "Temblores",
      "Mareos",
      "Falta de aire"
    ]
  }
};

const DISORDER_DATABASE = {
  "Trastorno Depresivo Mayor": {
    symptoms: ["Tristeza persistente", "Anhedonia (pérdida de placer)", "Fatiga", "Insomnio", "Dificultad de concentración", "Culpa excesiva", "Desesperanza"],
    code: "F32.x",
    confidence: 0
  },
  "Trastorno de Ansiedad Generalizada": {
    symptoms: ["Ansiedad", "Preocupación excesiva", "Inquietud motora", "Fatiga", "Dificultad de concentración", "Irritabilidad", "Tensión muscular"],
    code: "F41.1", 
    confidence: 0
  },
  "Trastorno de Pánico": {
    symptoms: ["Miedo intenso", "Palpitaciones", "Sudoración", "Temblores", "Falta de aire", "Mareos", "Despersonalización"],
    code: "F41.0",
    confidence: 0
  },
  "TDAH": { 
    symptoms: ["Dificultad de concentración", "Hiperactividad", "Impulsividad", "Pérdida de atención", "Inquietud motora", "Procrastinación extrema"],
    code: "F90.x",
    confidence: 0
  },
  "Trastorno Obsesivo-Compulsivo": {
    symptoms: ["Pensamientos repetitivos", "Compulsiones", "Ansiedad", "Comportamientos repetitivos", "Rumiación"],
    code: "F42",
    confidence: 0
  },
  "Trastorno de Estrés Postraumático": {
    symptoms: ["Flashbacks", "Evitación social", "Hipervigilancia", "Insomnio", "Irritabilidad", "Pensamientos intrusivos"],
    code: "F43.1",
    confidence: 0
  },
  "Trastorno Límite de Personalidad": {
    symptoms: ["Cambios de humor", "Miedo al abandono", "Impulsividad", "Irritabilidad", "Aislamiento", "Inestabilidad emocional"],
    code: "F60.3", 
    confidence: 0
  },
  "Fobia Social": {
    symptoms: ["Miedo intenso", "Evitación social", "Sudoración", "Palpitaciones", "Ansiedad", "Aislamiento"],
    code: "F40.1",
    confidence: 0
  },
  "Trastorno Bipolar": {
    symptoms: ["Cambios de humor", "Episodios maníacos", "Episodios depresivos", "Insomnio", "Hiperactividad", "Impulsividad"],
    code: "F31.x",
    confidence: 0
  },
  "Trastorno del Espectro Autista": {
    symptoms: ["Dificultades sociales", "Comportamientos repetitivos", "Rigidez cognitiva", "Hipersensibilidad sensorial"],
    code: "F84.0", 
    confidence: 0
  }
};

export default function DiagnosticTool() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [caseData, setCaseData] = useState(null);

  useEffect(() => {
    // Cargar datos del caso
    const savedCases = JSON.parse(localStorage.getItem('activeCases') || '[]');
    const currentCase = savedCases.find(c => c.id === id);
    if (currentCase) {
      setCaseData(currentCase);
    }
  }, [id]);

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
    setShowResults(false);
  };

  const calculateDiagnosis = () => {
    const diagnoses = Object.entries(DISORDER_DATABASE).map(([disorder, data]) => {
      const matchCount = data.symptoms.filter(symptom => 
        selectedSymptoms.some(selected => 
          selected.toLowerCase().includes(symptom.toLowerCase()) ||
          symptom.toLowerCase().includes(selected.toLowerCase())
        )
      ).length;
      
      const confidence = Math.min(95, (matchCount / data.symptoms.length) * 100);
      
      return {
        disorder,
        code: data.code,
        confidence: Math.round(confidence),
        matchedSymptoms: matchCount,
        totalSymptoms: data.symptoms.length
      };
    }).filter(d => d.confidence > 10)
      .sort((a, b) => b.confidence - a.confidence);

    setResults(diagnoses);
    setShowResults(true);
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return "text-green-600 bg-green-100";
    if (confidence >= 60) return "text-yellow-600 bg-yellow-100"; 
    if (confidence >= 40) return "text-orange-600 bg-orange-100";
    return "text-red-600 bg-red-100";
  };

  const getConfidenceLabel = (confidence) => {
    if (confidence >= 80) return "Alta";
    if (confidence >= 60) return "Moderada";
    if (confidence >= 40) return "Baja";
    return "Muy Baja";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate(`/post/${id}`)}
            className="mr-4 p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold flex items-center">
              <Brain className="mr-2 text-purple-600" size={28} />
              Herramienta Diagnóstica
            </h1>
            {caseData && (
              <p className="text-gray-600">Caso: {caseData.patientName}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Selección de Síntomas */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4">Selecciona los síntomas observados</h2>
            
            {Object.entries(SYMPTOM_CATEGORIES).map(([key, category]) => (
              <div key={key} className="bg-white rounded-xl shadow-lg p-4">
                <h3 className={`font-semibold mb-3 text-${category.color}-600 flex items-center`}>
                  <div className={`w-3 h-3 bg-${category.color}-500 rounded-full mr-2`}></div>
                  {category.name}
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {category.symptoms.map(symptom => (
                    <button
                      key={symptom}
                      onClick={() => toggleSymptom(symptom)}
                      className={`flex items-center p-2 rounded-lg text-left transition-all ${
                        selectedSymptoms.includes(symptom)
                          ? `bg-${category.color}-100 border-2 border-${category.color}-500`
                          : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                      }`}
                    >
                      {selectedSymptoms.includes(symptom) ? (
                        <CheckCircle size={18} className={`text-${category.color}-600 mr-2`} />
                      ) : (
                        <Circle size={18} className="text-gray-400 mr-2" />
                      )}
                      <span className="text-sm">{symptom}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Botón de Análisis */}
            <button
              onClick={calculateDiagnosis}
              disabled={selectedSymptoms.length === 0}
              className="w-full bg-purple-600 text-white py-3 px-4 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-700 transition-colors flex items-center justify-center"
            >
              <Target className="mr-2" size={20} />
              Analizar Síntomas ({selectedSymptoms.length})
            </button>
          </div>

          {/* Resultados */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Hipótesis Diagnósticas</h2>
            
            {!showResults ? (
              <div className="text-center py-12 text-gray-500">
                <Brain size={48} className="mx-auto mb-4 opacity-50" />
                <p>Selecciona síntomas y pulsa "Analizar" para ver las hipótesis diagnósticas.</p>
              </div>
            ) : results.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No se encontraron coincidencias significativas con los síntomas seleccionados.</p>
                <p className="text-sm mt-2">Intenta seleccionar más síntomas específicos.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {results.map((result, index) => (
                  <div 
                    key={result.disorder}
                    className={`p-4 rounded-lg border-2 ${
                      index === 0 ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-800">{result.disorder}</h3>
                        <p className="text-sm text-gray-600">{result.code}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getConfidenceColor(result.confidence)}`}>
                        {result.confidence}% • {getConfidenceLabel(result.confidence)}
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      Coincidencias: {result.matchedSymptoms}/{result.totalSymptoms} criterios
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div
                        className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${result.confidence}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
                
                {/* Disclaimer */}
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Nota:</strong> Esta herramienta es solo para entrenamiento. 
                    Los resultados no constituyen un diagnóstico médico real y deben ser 
                    validados por un profesional cualificado.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="flex justify-center space-x-4 mt-8">
          <button
            onClick={() => navigate(`/case/${id}`)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Nueva Sesión
          </button>
          <button
            onClick={() => navigate('/')}
            className="bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
          >
            Finalizar Caso
          </button>
        </div>
      </div>
    </div>
  );
}