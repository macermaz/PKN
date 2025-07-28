import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import cases from '../config/cases.json';

export default function ConsultationRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'entrenamiento';

  const [messages, setMessages] = useState([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [currentInput, setCurrentInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [caseData, setCaseData] = useState(null);

  useEffect(() => {
    // Cargar caso activo o crear uno nuevo
    const savedCases = JSON.parse(localStorage.getItem('activeCases') || '[]');
    const existingCase = savedCases.find(c => c.id === id);

    if (existingCase) {
      // Reanudar caso existente
      setCaseData(existingCase);
      setMessages(existingCase.messages || []);
      setQuestionCount(existingCase.questionCount || 0);
    } else {
      // Nuevo caso
      const randomCase = cases[Math.floor(Math.random() * cases.length)];
      const newCaseData = {
        id,
        mode,
        patientName: `Paciente ${Math.floor(Math.random() * 1000)}`,
        disorder: "Por determinar",
        questionCount: 0,
        messages: [
          {
            text: "Hola doctor, gracias por recibirme. Últimamente no me siento bien...",
            isUser: false,
            timestamp: new Date().toISOString()
          }
        ]
      };
      
      setCaseData(newCaseData);
      setMessages(newCaseData.messages);
      
      // Guardar en casos activos
      const updatedCases = [...savedCases, newCaseData];
      localStorage.setItem('activeCases', JSON.stringify(updatedCases));
    }
  }, [id, mode]);

  const saveCase = (updatedCase) => {
    const savedCases = JSON.parse(localStorage.getItem('activeCases') || '[]');
    const index = savedCases.findIndex(c => c.id === id);
    if (index >= 0) {
      savedCases[index] = updatedCase;
      localStorage.setItem('activeCases', JSON.stringify(savedCases));
    }
  };

  const sendMessage = async () => {
    if (!currentInput.trim() || questionCount >= 4) return;

    const userMessage = {
      text: currentInput,
      isUser: true,
      timestamp: new Date().toISOString()
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setCurrentInput('');
    setLoading(true);

    // Simular respuesta del paciente (luego conectar con n8n)
    setTimeout(() => {
      const patientResponse = {
        text: `Respuesta simulada a: "${currentInput}"`,
        isUser: false,
        timestamp: new Date().toISOString()
      };

      const finalMessages = [...newMessages, patientResponse];
      setMessages(finalMessages);
      
      const newQuestionCount = questionCount + 1;
      setQuestionCount(newQuestionCount);

      // Actualizar caso guardado
      const updatedCase = {
        ...caseData,
        messages: finalMessages,
        questionCount: newQuestionCount
      };
      setCaseData(updatedCase);
      saveCase(updatedCase);
      
      setLoading(false);
    }, 1000);
  };

  const endSession = () => {
    navigate(`/post/${id}`);
  };

  if (!caseData) return <div className="p-4">Cargando...</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={() => navigate('/')}
            className="mr-4 p-2 bg-gray-200 rounded-full"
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
        {questionCount >= 4 && (
          <button
            onClick={endSession}
            className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm"
          >
            Finalizar
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="bg-white px-4 pb-2">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-purple-600 h-2 rounded-full transition-all"
            style={{ width: `${(questionCount / 4) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xl ${
                message.isUser
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-gray-800 shadow-sm'
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 px-4 py-2 rounded-xl shadow-sm">
              Escribiendo...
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
              questionCount >= 4 
                ? "Sesión completa - Pulsa Finalizar" 
                : "Escribe tu pregunta..."
            }
            disabled={questionCount >= 4 || loading}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
          />
          <button
            onClick={sendMessage}
            disabled={questionCount >= 4 || loading || !currentInput.trim()}
            className="bg-purple-600 text-white p-2 rounded-lg disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}