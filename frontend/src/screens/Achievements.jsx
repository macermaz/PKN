import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy } from 'lucide-react';

export default function Achievements() {
  const navigate = useNavigate();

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
          <h1 className="text-2xl font-bold">Logros</h1>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <Trophy size={48} className="mx-auto text-yellow-500 mb-4" />
          <h2 className="text-xl font-semibold mb-4">Próximamente</h2>
          <p className="text-gray-600">
            Aquí podrás ver tus logros y progreso.
          </p>
        </div>
      </div>
    </div>
  );
}