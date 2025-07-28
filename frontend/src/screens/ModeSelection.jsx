import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Zap, Brain } from 'lucide-react';

export default function ModeSelection() {
  const navigate = useNavigate();

  const startCase = (mode) => {
    const caseId = `${mode}_${Date.now()}`;
    navigate(`/case/${caseId}?mode=${mode}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-md mx-auto">
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate('/')}
            className="mr-4 p-2 bg-gray-200 rounded-full"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold">Seleccionar Modo</h1>
        </div>

        <div className="space-y-4">
          <div
            onClick={() => startCase('entrenamiento')}
            className="bg-white p-6 rounded-xl shadow-lg cursor-pointer hover:shadow-xl transition-all border-2 border-transparent hover:border-green-400"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-green-100 rounded-full">
                <Zap className="text-green-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Modo Entrenamiento</h3>
                <p className="text-gray-600 text-sm">
                  Casos básicos para practicar. Sin comorbilidades.
                </p>
                <p className="text-green-600 text-xs font-medium mt-1">
                  4 preguntas • 1-2 sesiones
                </p>
              </div>
            </div>
          </div>

          <div
            onClick={() => startCase('realista')}
            className="bg-white p-6 rounded-xl shadow-lg cursor-pointer hover:shadow-xl transition-all border-2 border-transparent hover:border-purple-400"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-purple-100 rounded-full">
                <Brain className="text-purple-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Modo Realista</h3>
                <p className="text-gray-600 text-sm">
                  Casos complejos con comorbilidades y múltiples sesiones.
                </p>
                <p className="text-purple-600 text-xs font-medium mt-1">
                  Sin límite • Sesiones ilimitadas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}