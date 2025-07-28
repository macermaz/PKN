import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, User } from 'lucide-react';

export default function ActiveCases() {
  const navigate = useNavigate();
  const [activeCases, setActiveCases] = useState([]);

  useEffect(() => {
    // Cargar casos activos del localStorage
    const saved = localStorage.getItem('activeCases');
    if (saved) {
      setActiveCases(JSON.parse(saved));
    }
  }, []);

  const resumeCase = (caseId) => {
    navigate(`/case/${caseId}`);
  };

  const deleteCase = (caseId) => {
    const updated = activeCases.filter(c => c.id !== caseId);
    setActiveCases(updated);
    localStorage.setItem('activeCases', JSON.stringify(updated));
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
          <h1 className="text-2xl font-bold">Casos Activos</h1>
        </div>

        {activeCases.length === 0 ? (
          <div className="text-center py-12">
            <Clock size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">No tienes casos activos</p>
            <button
              onClick={() => navigate('/mode-selection')}
              className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg"
            >
              Iniciar nuevo caso
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {activeCases.map((case_item) => (
              <div
                key={case_item.id}
                className="bg-white p-4 rounded-xl shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-100 rounded-full">
                      <User className="text-purple-600" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold">{case_item.patientName}</h3>
                      <p className="text-sm text-gray-600">
                        {case_item.mode} • {case_item.questionCount}/4 preguntas
                      </p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => resumeCase(case_item.id)}
                      className="bg-purple-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Continuar
                    </button>
                    <button
                      onClick={() => deleteCase(case_item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}