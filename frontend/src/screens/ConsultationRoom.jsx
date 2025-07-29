import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import useLLM from '../hooks/useLLM';
import ChatBubble from '../components/ChatBubble';
import cases from '../config/cases.json';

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
      // Crear caso desde los archivos JSON
      loadCaseFromFiles();
    }
  }, [id, mode]);

  const loadCaseFromFiles = async () => {
    try {
      // Seleccionar caso aleatorio de la lista
      const randomCaseFile = cases[Math.floor(Math.random() * cases.length)];
      
      // Cargar el archivo JSON del caso
      const response = await fetch(`/cases/${randomCaseFile}.json`);
      if (!response.ok) {
        throw new Error('No se pudo cargar el caso');
      }
      const caseFileData = await response.json();
      
      const newCaseData = {
        id,
        mode,
        patientName: caseFileData.name,
        disorder: caseFileData.disorder,
        personality: caseFileData.personality,
        symptoms: caseFileData.symptoms,
        questionCount: 0,
        messages: [
          {
            text: caseFileData.initialText,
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
      // Fallback caso genérico
      const fallbackCase = {
        id,
        mode,
        patientName: `Paciente ${Math.floor(Math.random() * 1000)}`,
        disorder: "Por determinar",
        personality: "colaborativo",
        symptoms: ["malestar general"],
        questionCount: 0,
        messages: [
          {
            text: "Hola doctor, gracias por recibirme. Últimamente no me siento bien...",
            isUser: false,
            color: 'brown',
            timestamp: new Date().toISOString()
          }
        ]
      };
      setCaseData(fallbackCase);
      setMessages(fallbackCase.messages);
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
      // Llamar a la IA con los datos del caso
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

      // Actualizar caso guardado con sessionId
      const updatedCase = {
        ...caseData,
        sessionId: aiResponse.sessionId || caseData.sessionId, // Guardar sessionId
        messages: finalMessages,
        questionCount: newQuestionCount
      };
      setCaseData(updatedCase);
      saveCase(updatedCase);
      
    } catch (error) {
      console.error('Error sending message:', error);
      // Agregar mensaje de error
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
        {questionCount >= 4 && (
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
              questionCount >= 4 
                ? "Sesión completa - Pulsa Finalizar" 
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