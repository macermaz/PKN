import React from 'react';
import { useNavigate } from 'react-router-dom';
import cases from '../config/cases.json';

export default function HomeHub() {
  const navigate = useNavigate();

  const startRandomCase = () => {
    const random = cases[Math.floor(Math.random() * cases.length)];
    navigate(`/case/${random.replace('.json', '')}`);
  };

  return (
    <div className="p-4 flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold mb-6">PSYKAT 2.0</h1>
      <button
        onClick={startRandomCase}
        className="px-6 py-3 bg-[var(--primary)] text-white rounded-lg text-xl"
      >
        Nuevo caso aleatorio
      </button>
    </div>
  );
}