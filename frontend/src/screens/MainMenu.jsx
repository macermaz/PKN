import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Trophy, Clock, Settings } from 'lucide-react';

export default function MainMenu() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-600 to-blue-600 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">PSYKAT 2.0</h1>
        <p className="text-purple-200">Tu simulador de entrevistas clínicas</p>
      </div>

      <div className="space-y-4 w-full max-w-sm">
        <button
          onClick={() => navigate('/mode-selection')}
          className="w-full flex items-center justify-center space-x-3 bg-white text-purple-600 py-4 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
        >
          <Play size={24} />
          <span>Nuevo Caso</span>
        </button>

        <button
          onClick={() => navigate('/active-cases')}
          className="w-full flex items-center justify-center space-x-3 bg-purple-500 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:bg-purple-400 transition-all"
        >
          <Clock size={24} />
          <span>Casos Activos</span>
        </button>

        <button
          onClick={() => navigate('/achievements')}
          className="w-full flex items-center justify-center space-x-3 bg-purple-500 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:bg-purple-400 transition-all"
        >
          <Trophy size={24} />
          <span>Logros</span>
        </button>

        <button
          onClick={() => navigate('/settings')}
          className="w-full flex items-center justify-center space-x-3 bg-purple-500 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:bg-purple-400 transition-all"
        >
          <Settings size={24} />
          <span>Ajustes</span>
        </button>
      </div>
    </div>
  );
}