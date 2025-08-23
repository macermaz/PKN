import { useState, useRef } from 'react';

export default function useLLM() {
  const [loading, setLoading] = useState(false);
  const abortControllerRef = useRef(null);

  const ask = async (prompt, caseData = {}) => {
    setLoading(true);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    const fullPrompt = buildPatientPrompt(prompt, caseData);
    const sessionId = caseData.sessionId || `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const payload = {
      prompt: fullPrompt,
      sessionId: sessionId,
      caseData: {
        patientName: caseData.patientName,
        disorder: caseData.disorder,
        personality: caseData.personality,
        symptoms: caseData.symptoms,
        mode: caseData.mode,
        isHistorical: caseData.isHistorical
      }
    };

    try {
      const res = await fetch('http://localhost:5678/webhook/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload),
        signal: abortControllerRef.current.signal,
        timeout: 15000
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();
      console.log('Respuesta n8n:', data);

      const response = data.response || data.content || '...';
      const score = data.score || Math.floor(Math.random() * 100);
      const colors = ['brown', 'green', 'blue', 'purple'];
      const color = data.color || colors[Math.floor(Math.random() * colors.length)];

      return { 
        response: response.trim(), 
        score, 
        color,
        sessionId: sessionId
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

function buildPatientPrompt(doctorQuestion, caseData) {
  const personality = caseData.personality || 'colaborativo';
  const symptoms = caseData.symptoms || [];
  const disorder = caseData.disorder || 'Trastorno por determinar';
  const mode = caseData.mode || 'normal';
  
  // Instrucciones base según personalidad
  const personalityInstructions = {
    'muy_colaborativo': 'Eres muy abierto y proporcionas información detallada fácilmente. Compartes síntomas específicos y contexto personal.',
    'colaborativo': 'Eres cooperativo pero no excesivamente detallado. Respondes las preguntas directamente.',
    'reservado': 'Eres cauteloso al compartir información personal. Necesitas que el doctor genere confianza antes de abrirte. Das respuestas breves inicialmente.',
    'intense': 'Tienes una personalidad intensa y emocional. Tus respuestas son dramáticas y expresivas.',
    'ocultista': 'Evitas revelar información importante. Minimizas síntomas o cambias de tema.',
    'complejo': 'Tu comportamiento es impredecible. Alternas entre colaborativo y defensivo.'
  };

  // Instrucciones según modo
  const modeInstructions = {
    'entrenamiento': 'Este es un caso de práctica. Sé directo y claro con los síntomas.',
    'normal': 'Responde de manera realista pero sin complicaciones excesivas.',
    'realista': 'Eres un paciente real con resistencias naturales. Requieres que el terapeuta genere rapport antes de revelar información sensible. No eres consciente de tu diagnóstico y no usas palabras como ansiedad porque no sabes lo que significa, solo tienes consciencia de tus fallas, tus malos habitos, tus malas reacciones o incapacidad para controlarte y la parte fisiológica y conductual, consecuencias de los síntomas.',
    'historical': 'Mantén el contexto histórico de tu época. No uses terminología médica moderna.'
  };

  const baseInstruction = personalityInstructions[personality] || personalityInstructions['colaborativo'];
  const modeInstruction = modeInstructions[mode] || '';

  return `Eres un paciente con ${disorder}. ${baseInstruction} ${modeInstruction}

Tus síntomas principales son: ${symptoms.join(', ')}.

IMPORTANTE: 
- Responde como un paciente real en primera persona
- NO reveles directamente tu diagnóstico
- Sé coherente con tu personalidad y síntomas
- Usa lenguaje natural, no técnico
${caseData.isHistorical ? '- Mantén el contexto de tu época histórica' : ''}

Psicólogo: "${doctorQuestion}"
Paciente:`;
}