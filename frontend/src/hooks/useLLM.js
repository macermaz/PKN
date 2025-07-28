import { useState, useRef } from 'react';

export default function useLLM() {
  const [loading, setLoading] = useState(false);
  const abortControllerRef = useRef(null);

  const ask = async (prompt, caseData = {}) => {
    setLoading(true);

    // Cancelar petición anterior si existe
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    const payload = {
      prompt,
      personality: caseData?.personality || 'colaborativo',
      symptoms: caseData?.symptoms || [],
      disorder: caseData?.disorder || 'general'
    };

    try {
      const res = await fetch(`${import.meta.env.VITE_N8N_WEBHOOK}/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload),
        signal: abortControllerRef.current.signal
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();

      // Validación manual
      const response = typeof data.response === 'string' ? data.response.trim() : '...';
      const score = Number.isInteger(data.score) ? Math.max(0, Math.min(100, data.score)) : 0;
      const color = ['brown', 'green', 'blue', 'purple'].includes(data.color) ? data.color : 'brown';

      return { response, score, color };

    } catch (error) {
      if (error.name === 'AbortError') {
        return { response: 'Petición cancelada', score: 0, color: 'brown' };
      }

      console.error('Error detallado:', {
        message: error.message,
        payload,
        timestamp: new Date().toISOString()
      });

      return {
        response: 'Error de conexión. Verifica que n8n esté en http://localhost:5678',
        score: 0,
        color: 'brown'
      };
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  return { ask, loading };
}