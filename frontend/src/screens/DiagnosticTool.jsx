import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Brain, Target, Award } from 'lucide-react';

export default function DiagnosticTool() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1); // 1: Síntomas, 2: Diagnóstico, 3: Resultados
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [selectedDiagnosis, setSelectedDiagnosis] = useState('');
  const [confidence, setConfidence] = useState(50);
  const [caseData, setCaseData] = useState(null);
  const [results, setResults] = useState(null);

  // Síntomas categorizados
  const symptomCategories = {
    'Estado de Ánimo': [
      'tristeza persistente', 'anhedonia', 'desesperanza', 'culpabilidad',
      'irritabilidad', 'labilidad emocional', 'euforia', 'grandiosidad'
    ],
    'Ansiedad': [
      'preocupación excesiva', 'nerviosismo', 'tensión muscular', 'inquietud',
      'taquicardia', 'sudoración', 'temblores', 'sensación de ahogo'
    ],
    'Cognitivo': [
      'dificultad concentración', 'olvidos frecuentes', 'indecisión', 'pensamientos intrusivos',
      'rumiación', 'ideas de referencia', 'paranoia', 'alucinaciones'
    ],
    'Conductual': [
      'evitación', 'compulsiones', 'impulsividad', 'agitación psicomotriz',
      'aislamiento social', 'rituales', 'hiperactividad', 'tics'
    ],
    'Fisiológico': [
      'insomnio', 'hipersomnia', 'fatiga', 'pérdida apetito',
      'aumento apetito', 'dolores inexplicables', 'mareos', 'náuseas'
    ],
    'Social': [
      'dificultad relaciones', 'miedo al rechazo', 'conflictos interpersonales',
      'dependencia emocional', 'manipulación', 'aislamiento'
    ]
  };

  // Diagnósticos disponibles
  const diagnosisOptions = [
    'F32 - Episodio Depresivo Mayor',
    'F41.1 - Trastorno de Ansiedad Generalizada',
    'F41.0 - Trastorno de Pánico',
    'F40.1 - Fobia Social',
    'F90 - Trastorno por Déficit de Atención e Hiperactividad',
    'F42 - Trastorno Obsesivo-Compulsivo',
    'F43.1 - Trastorno de Estrés Postraumático',
    'F60.3 - Trastorno Límite de la Personalidad',
    'F10.2 - Trastorno por Uso de Alcohol',
    'F84.0 - Trastorno del Espectro Autista',
    'F25 - Trastorno Esquizoafectivo',
    'F31 - Trastorno Bipolar'
  ];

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
  };

  const calculateDiagnosticScore = () => {
    if (!caseData) return { total: 0, breakdown: {} };

    const actualSymptoms = caseData.symptoms || [];
    const actualDisorder = caseData.disorder || '';

    // Puntuación por síntomas (40%)
    const symptomMatches = selectedSymptoms.filter(s => 
      actualSymptoms.some(as => as.toLowerCase().includes(s.toLowerCase()) || 
                              s.toLowerCase().includes(as.toLowerCase()))
    ).length;
    const symptomScore = Math.min((symptomMatches / Math.max(actualSymptoms.length, 1)) * 40, 40);

    // Puntuación por diagnóstico (50%)
    const diagnosisMatch = selectedDiagnosis.toLowerCase().includes(actualDisorder.toLowerCase()) ||
                          actualDisorder.toLowerCase().includes(selectedDiagnosis.toLowerCase());
    const diagnosisScore = diagnosisMatch ? 50 : 0;

    // Puntuación por confianza (10%)
    const confidenceScore = confidence >= 70 ? 10 : (confidence / 70) * 10;

    const total = Math.round(symptomScore + diagnosisScore + confidenceScore);

    return {
      total,
      breakdown: {
        symptoms: Math.round(symptomScore),
        diagnosis: diagnosisScore,
        confidence: Math.round(confidenceScore),
        symptomMatches,
        totalSymptoms: actualSymptoms.length
      }
    };
  };

  const submitDiagnosis = () => {
    const score = calculateDiagnosticScore();
    setResults(score);
    setStep(3);

    // Guardar resultado en localStorage para estadísticas
    const diagnosticResults = JSON.parse(localStorage.getItem('diagnosticResults') || '[]');
    diagnosticResults.push({
      caseId: id,
      patientName: caseData?.patientName,
      score: score.total,
      selectedSymptoms,
      selectedDiagnosis,
      confidence,
      actualDisorder: caseData?.disorder,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('diagnosticResults', JSON.stringify(diagnosticResults));
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = (score) => {
    if (score >= 90) return '¡Excelente diagnóstico!';
    if (score >= 80) return 'Muy buen diagnóstico';
    if (score >= 70) return 'Diagnóstico aceptable';
    if (score >= 60) return 'Diagnóstico mejorable';
    return 'Necesitas más práctica';
  };

  if (!caseData) {
    return (
      <div className="min-h-screen bg-gray-100 p-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p>Cargando herramienta diagnóstica...</p>
        </div>
      </div>
    );
  }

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
              <Brain className="mr-2 text-purple-600" size={24} />
              Herramienta Diagnóstica
            </h1>
            <p className="text-gray-600">Paciente: {caseData.patientName}</p>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            <div className={`flex items-center ${step >= 1 ? 'text-purple-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-purple-600 text-white' : 'bg-gray-300'}`}>
                1
              </div>
              <span className="ml-2 font-medium">Síntomas</span>
            </div>
            <div className={`w-16 h-1 ${step >= 2 ? 'bg-purple-600' : 'bg-gray-300'} rounded`}></div>
            <div className={`flex items-center ${step >= 2 ? 'text-purple-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-purple-600 text-white' : 'bg-gray-300'}`}>
                2
              </div>
              <span className="ml-2 font-medium">Diagnóstico</span>
            </div>
            <div className={`w-16 h-1 ${step >= 3 ? 'bg-purple-600' : 'bg-gray-300'} rounded`}></div>
            <div className={`flex items-center ${step >= 3 ? 'text-purple-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-purple-600 text-white' : 'bg-gray-300'}`}>
                3
              </div>
              <span className="ml-2 font-medium">Resultados</span>
            </div>
          </div>
        </div>

        {/* Step 1: Symptom Selection */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <CheckCircle className="mr-2 text-green-600" size={20} />
              Selecciona los síntomas observados
            </h2>
            <p className="text-gray-600 mb-6">
              Marca todos los síntomas que identificaste durante la entrevista con {caseData.patientName}
            </p>

            <div className="space-y-6">
              {Object.entries(symptomCategories).map(([category, symptoms]) => (
                <div key={category} className="border rounded-lg p-4">
                  <h3 className="font-semibold text-lg mb-3 text-purple-700">{category}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {symptoms.map(symptom => (
                      <label key={symptom} className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input
                          type="checkbox"
                          checked={selectedSymptoms.includes(symptom)}
                          onChange={() => toggleSymptom(symptom)}
                          className="text-purple-600 focus:ring-purple-500"
                        />
                        <span className="text-sm">{symptom}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-between items-center">
              <div className="text-sm text-gray-600">
                Síntomas seleccionados: <span className="font-semibold">{selectedSymptoms.length}</span>
              </div>
              <button
                onClick={() => setStep(2)}
                disabled={selectedSymptoms.length === 0}
                className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Siguiente: Diagnóstico
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Diagnosis Selection */}
        {step === 2 && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Target className="mr-2 text-blue-600" size={20} />
              Establece tu diagnóstico
            </h2>
            <p className="text-gray-600 mb-6">
              Basándote en los síntomas observados, selecciona el diagnóstico más probable
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Diagnóstico Principal
                </label>
                <select
                  value={selectedDiagnosis}
                  onChange={(e) => setSelectedDiagnosis(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Selecciona un diagnóstico...</option>
                  {diagnosisOptions.map(diagnosis => (
                    <option key={diagnosis} value={diagnosis}>{diagnosis}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nivel de Confianza: {confidence}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={confidence}
                  onChange={(e) => setConfidence(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #ef4444 0%, #f59e0b 50%, #10b981 100%)`
                  }}
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Muy incierto</span>
                  <span>Moderado</span>
                  <span>Muy seguro</span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-800 mb-2">Síntomas seleccionados:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map(symptom => (
                    <span key={symptom} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                      {symptom}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Volver a Síntomas
              </button>
              <button
                onClick={submitDiagnosis}
                disabled={!selectedDiagnosis}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Finalizar Diagnóstico
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Results */}
        {step === 3 && results && (
          <div className="space-y-6">
            {/* Score Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Award className={`mx-auto mb-4 ${getScoreColor(results.total)}`} size={48} />
              <h2 className="text-2xl font-bold mb-2">Puntuación Final</h2>
              <div className={`text-4xl font-bold mb-2 ${getScoreColor(results.total)}`}>
                {results.total}/100
              </div>
              <p className={`text-lg ${getScoreColor(results.total)}`}>
                {getScoreMessage(results.total)}
              </p>
            </div>

            {/* Detailed Breakdown */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Desglose de Puntuación</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span>Identificación de Síntomas ({results.breakdown.symptomMatches}/{results.breakdown.totalSymptoms})</span>
                  <span className="font-bold">{results.breakdown.symptoms}/40 pts</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span>Precisión Diagnóstica</span>
                  <span className="font-bold">{results.breakdown.diagnosis}/50 pts</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span>Nivel de Confianza</span>
                  <span className="font-bold">{results.breakdown.confidence}/10 pts</span>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Comparación</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Tu Diagnóstico:</h4>
                  <p className="text-lg">{selectedDiagnosis}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Diagnóstico Correcto:</h4>
                  <p className="text-lg text-green-600 font-medium">{caseData.disorder}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-4">
              <button
                onClick={() => navigate('/')}
                className="flex-1 bg-gray-600 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Volver al Inicio
              </button>
              <button
                onClick={() => navigate('/mode-selection')}
                className="flex-1 bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Nuevo Caso
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}