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

    // Construir el prompt completo para el paciente
    const fullPrompt = buildPatientPrompt(prompt, caseData);
    
    // Generar o recuperar sessionId
    const sessionId = caseData.sessionId || `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const payload = {
      prompt: fullPrompt,
      sessionId: sessionId,
      caseData: {
        patientName: caseData.patientName,
        disorder: caseData.disorder,
        personality: caseData.personality,
        symptoms: caseData.symptoms
      }
    };

    try {
      const res = await fetch('http://localhost:5678/webhook-test/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload),
        signal: abortControllerRef.current.signal,
        timeout: 15000 // 15 segundos de timeout
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();
      console.log('Respuesta n8n:', data);

      // Extraer la respuesta
      const response = data.response || data.content || '...';
      
      // Simular score y color por ahora (luego lo calcularás en n8n)
      const score = data.score || Math.floor(Math.random() * 100);
      const colors = ['brown', 'green', 'blue', 'purple'];
      const color = data.color || colors[Math.floor(Math.random() * colors.length)];

      return { 
        response: response.trim(), 
        score, 
        color,
        sessionId: sessionId // Devolver el sessionId para guardarlo
      };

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

// Función para construir el prompt del paciente
function buildPatientPrompt(doctorQuestion, caseData) {
  const personality = caseData.personality || 'colaborativo';
  const symptoms = caseData.symptoms || [];
  const disorder = caseData.disorder || 'TDAH, TOC,n Depresión';
  
  return `Eres un paciente con ${disorder}. Tu personalidad es ${personality}. Tus síntomas principales son: ${symptoms.join(', ')}.

IMPORTANTE: Responde como un paciente real, no reveles tu diagnóstico, sé coherente con tus síntomas.

Psicólogo: "${doctorQuestion}"
Paciente:`;
}