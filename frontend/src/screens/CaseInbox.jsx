import React from 'react';
import { useNavigate } from 'react-router-dom';
import cases from '../config/cases.json';

export default function CaseInbox() {
  const navigate = useNavigate();

  const handleRandom = () => {
    const random = cases[Math.floor(Math.random() * cases.length)];
    navigate(`/case/${random.replace('.json', '')}`);
  };

  return (
    <div className="p-4">
      <button
        onClick={handleRandom}
        className="mb-4 px-4 py-2 bg-green-600 text-white rounded"
      >
        🎲 Caso aleatorio
      </button>
      <ul>
        {cases.map((file) => (
          <li key={file}>
            <button
              onClick={() => navigate(`/case/${file.replace('.json', '')}`)}
              className="block mb-2 underline"
            >
              {file.replace('.json', '').replace(/^\d{3}_/, '')}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}