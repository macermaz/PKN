import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Home, Stethoscope, RotateCcw, MessageCircle, TestTube, FileText } from 'lucide-react';

export default function PostGame() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [caseData, setCaseData] = useState(null);
  const [sessionSummary, setSessionSummary] = useState(null);

  useEffect(() => {
    // Cargar datos del caso actual
    const savedCases = JSON.parse(localStorage.getItem('activeCases') || '[]');
    const currentCase = savedCases.find(c => c.id === id);
    if (currentCase) {
      setCaseData(currentCase);
      generateSessionSummary(currentCase);
    }
  }, [id]);

  const generateSessionSummary = (caseData) => {
    const messages = caseData.messages || [];
    const userMessages = messages.filter(m => m.isUser);
    const patientMessages = messages.filter(m => !m.isUser);
    
    // Analizar tipos de preguntas realizadas
    const questionTypes = analyzeQuestionTypes(userMessages);
    
    // Calcular puntuación de sesión
    const sessionScore = calculateSessionScore(userMessages, patientMessages, caseData);
    
    const summary = {
      totalQuestions: userMessages.length,
      sessionNumber: caseData.sessionNumber || 1,
      questionTypes,
      sessionScore,
      patientResponsiveness: calculateResponsiveness(patientMessages),
      areasExplored: identifyAreasExplored(userMessages),
      suggestedNextSteps: generateSuggestions(questionTypes, caseData)
    };
    
    setSessionSummary(summary);
  };

  const analyzeQuestionTypes = (userMessages) => {
    const types = {
      exploratory: 0,    // "¿Cómo te sientes cuando...?"
      temporal: 0,       // "¿Cuándo comenzó...?"
      severity: 0,       // "¿Qué tan intenso...?"
      functional: 0,     // "¿Cómo afecta tu trabajo...?"
      personal: 0,       // "¿Tu familia...?"
      symptoms: 0        // "¿Tienes problemas para...?"
    };
    
    userMessages.forEach(msg => {
      const text = msg.text.toLowerCase();
      if (text.includes('cómo') || text.includes('como')) types.exploratory++;
      if (text.includes('cuándo') || text.includes('cuando')) types.temporal++;
      if (text.includes('qué tan') || text.includes('intensidad')) types.severity++;
      if (text.includes('trabajo') || text.includes('estudio') || text.includes('diario')) types.functional++;
      if (text.includes('familia') || text.includes('pareja') || text.includes('amigos')) types.personal++;
      if (text.includes('sientes') || text.includes('síntoma') || text.includes('problema')) types.symptoms++;
    });
    
    return types;
  };

  const calculateSessionScore = (userMessages, patientMessages, caseData) => {
    let score = 50; // Base score
    
    // Bonificación por variedad de preguntas
    const questionTypes = analyzeQuestionTypes(userMessages);
    const varietyScore = Object.values(questionTypes).filter(count => count > 0).length * 5;
    score += varietyScore;
    
    // Bonificación por seguimiento lógico
    if (userMessages.length >= 3) score += 15;
    
    // Bonificación por uso eficiente de preguntas
    if (userMessages.length === 4) score += 10;
    
    return Math.min(100, score);
  };

  const calculateResponsiveness = (patientMessages) => {
    const avgLength = patientMessages.reduce((sum, msg) => sum + msg.text.length, 0) / patientMessages.length;
    if (avgLength > 100) return 'Alta';
    if (avgLength > 50) return 'Media';
    return 'Baja';
  };

  const identifyAreasExplored = (userMessages) => {
    const areas = [];
    const allText = userMessages.map(m => m.text.toLowerCase()).join(' ');
    
    if (allText.includes('familia') || allText.includes('padres')) areas.push('Historia Familiar');
    if (allText.includes('trabajo') || allText.includes('laboral')) areas.push('Vida Laboral');
    if (allText.includes('sueño') || allText.includes('dormir')) areas.push('Patrones de Sueño');
    if (allText.includes('sientes') || allText.includes('emociones')) areas.push('Estado Emocional');
    if (allText.includes('cuando') || allText.includes('comenzó')) areas.push('Historia de Síntomas');
    if (allText.includes('amigos') || allText.includes('social')) areas.push('Relaciones Sociales');
    
    return areas;
  };

  const generateSuggestions = (questionTypes, caseData) => {
    const suggestions = [];
    
    if (questionTypes.temporal === 0) {
      suggestions.push('Explorar el inicio y evolución de los síntomas');
    }
    if (questionTypes.functional === 0) {
      suggestions.push('Investigar el impacto en la vida diaria');
    }
    if (questionTypes.personal === 0) {
      suggestions.push('Indagar sobre relaciones y apoyo social');
    }
    if (questionTypes.severity === 0) {
      suggestions.push('Evaluar la intensidad de los síntomas');
    }
    
    return suggestions;
  };

  const goToDiagnostic = () => {
    navigate(`/diagnostic/${id}`);
  };

  const goHome = () => {
    // Remover de casos activos
    const savedCases = JSON.parse(localStorage.getItem('activeCases') || '[]');
    const updatedCases = savedCases.filter(c => c.id !== id);
    localStorage.setItem('activeCases', JSON.stringify(updatedCases));
    
    navigate('/');
  };

  const continueCase = () => {
  // Restaurar flags de nueva sesión
  const savedCases = JSON.parse(localStorage.getItem('activeCases') || '[]');
  const index = savedCases.findIndex(c => c.id === id);
  if (index >= 0) {
    savedCases[index].questionCount = 0;
    savedCases[index].sessionEnded = false;
    // Puedes decidir si reiniciar los mensajes también:
    // savedCases[index].messages = [savedCases[index].messages[0]];
    localStorage.setItem('activeCases', JSON.stringify(savedCases));
  }

    navigate(`/case/${id}`);
  };

  const runPsychTests = () => {
    // Placeholder para tests psicológicos
    alert('Tests psicológicos - Próximamente disponible');
  };

  const viewNotes = () => {
    // Placeholder para ver notas de la sesión
    alert('Notas de sesión - Próximamente disponible');
  };

  if (!caseData) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header con resumen de sesión */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold text-gray-800">Sesión Completada</h1>
            <p className="text-gray-600">
              Paciente: <span className="font-semibold">{caseData.patientName}</span>
            </p>
          </div>
          
          {sessionSummary && (
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {sessionSummary.totalQuestions}
                </div>
                <div className="text-sm text-gray-600">Preguntas Realizadas</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {sessionSummary.sessionScore}%
                </div>
                <div className="text-sm text-gray-600">Puntuación de Sesión</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {sessionSummary.areasExplored.length}
                </div>
                <div className="text-sm text-gray-600">Áreas Exploradas</div>
              </div>
            </div>
          )}
        </div>

        {/* Opciones principales */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h2 className="text-lg font-semibold mb-4 text-center">¿Qué te gustaría hacer?</h2>
            
            <div className="grid md:grid-cols-2 gap-3">
              <button
                onClick={goToDiagnostic}
                className="flex items-center justify-center space-x-3 bg-green-600 text-white py-4 px-4 rounded-lg font-semibold hover:bg-green-700 transition-all shadow-md"
              >
                <Stethoscope size={20} />
                <span>Herramienta Diagnóstico</span>
              </button>

              <button
                onClick={continueCase}
                className="flex items-center justify-center space-x-3 bg-purple-600 text-white py-4 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-all shadow-md"
              >
                <MessageCircle size={20} />
                <span>Nueva Sesión</span>
              </button>

              <button
                onClick={runPsychTests}
                className="flex items-center justify-center space-x-3 bg-blue-600 text-white py-4 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md"
              >
                <TestTube size={20} />
                <span>Tests Psicológicos</span>
              </button>

              <button
                onClick={viewNotes}
                className="flex items-center justify-center space-x-3 bg-yellow-600 text-white py-4 px-4 rounded-lg font-semibold hover:bg-yellow-700 transition-all shadow-md"
              >
                <FileText size={20} />
                <span>Ver Notas</span>
              </button>
            </div>
          </div>

          {/* Resumen detallado */}
          {sessionSummary && sessionSummary.areasExplored.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg p-4">
              <h3 className="font-semibold mb-3">Áreas Exploradas</h3>
              <div className="flex flex-wrap gap-2">
                {sessionSummary.areasExplored.map((area, index) => (
                  <span 
                    key={index}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sugerencias para próxima sesión */}
          {sessionSummary && sessionSummary.suggestedNextSteps.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg p-4">
              <h3 className="font-semibold mb-3">💡 Sugerencias para próxima sesión</h3>
              <ul className="space-y-2">
                {sessionSummary.suggestedNextSteps.map((suggestion, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-yellow-500 mt-1">•</span>
                    <span className="text-gray-700 text-sm">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Finalizar caso */}
          <button
            onClick={goHome}
            className="w-full flex items-center justify-center space-x-3 bg-gray-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-gray-700 transition-all"
          >
            <Home size={20} />
            <span>Finalizar y Volver al Inicio</span>
          </button>
        </div>
      </div>
    </div>
  );
}