import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Zap, Brain, Users, Scroll } from 'lucide-react';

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
                  Casos básicos simples. Pacientes muy colaborativos.
                </p>
                <p className="text-green-600 text-xs font-medium mt-1">
                  4 preguntas • Diagnósticos claros • Sin comorbilidades
                </p>
              </div>
            </div>
          </div>

          <div
            onClick={() => startCase('normal')}
            className="bg-white p-6 rounded-xl shadow-lg cursor-pointer hover:shadow-xl transition-all border-2 border-transparent hover:border-blue-400"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Users className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Modo Normal</h3>
                <p className="text-gray-600 text-sm">
                  Casos estándar. Pacientes abiertos que comparten información.
                </p>
                <p className="text-blue-600 text-xs font-medium mt-1">
                  6 preguntas • Complejidad media • Diagnóstico principal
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
                  Casos complejos. Pacientes reservados que requieren crear vínculo.
                </p>
                <p className="text-purple-600 text-xs font-medium mt-1">
                  Sin límite • Comorbilidades • Necesita rapport
                </p>
              </div>
            </div>
          </div>

          <div
            onClick={() => navigate('/historical-cases')}
            className="bg-white p-6 rounded-xl shadow-lg cursor-pointer hover:shadow-xl transition-all border-2 border-transparent hover:border-amber-400"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-amber-100 rounded-full">
                <Scroll className="text-amber-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Casos Históricos</h3>
                <p className="text-gray-600 text-sm">
                  Personajes históricos. Descubre su identidad progresivamente.
                </p>
                <p className="text-amber-600 text-xs font-medium mt-1">
                  6 preguntas • Revelación de identidad • Educativo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}