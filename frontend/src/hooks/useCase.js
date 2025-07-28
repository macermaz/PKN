import { useState, useEffect } from 'react';

export default function useCase(id = 'random') {
  const [caseData, setCaseData] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await fetch(`${import.meta.env.VITE_N8N_WEBHOOK}/new-case`);
      const data = await res.json();
      setCaseData(data);
    };
    load();
  }, []);

  return caseData;
}