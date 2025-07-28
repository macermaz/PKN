import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Home, Stethoscope, RotateCcw } from 'lucide-react';

export default function PostGame() {
  const { id } = useParams();
  const navigate = useNavigate();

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
    navigate(`/case/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-4">Sesión Completada</h1>
        <p className="text-gray-600 mb-8">
          Has realizado 4 preguntas. ¿Qué te gustaría hacer?
        </p>

        <div className="space-y-3">
          <button
            onClick={goToDiagnostic}
            className="w-full flex items-center justify-center space-x-3 bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-all"
          >
            <Stethoscope size={20} />
            <span>Herramienta Diagnóstico</span>
          </button>

          <button
            onClick={continueCase}
            className="w-full flex items-center justify-center space-x-3 bg-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-all"
          >
            <RotateCcw size={20} />
            <span>Continuar Conversación</span>
          </button>

          <button
            onClick={goHome}
            className="w-full flex items-center justify-center space-x-3 bg-gray-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-gray-700 transition-all"
          >
            <Home size={20} />
            <span>Volver al Inicio</span>
          </button>
        </div>
      </div>
    </div>
  );
}