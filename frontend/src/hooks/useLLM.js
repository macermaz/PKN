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

    // Construir el prompt completo para el paciente con datos específicos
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
        symptoms: caseData.symptoms,
        age: caseData.age,
        occupation: caseData.occupation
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

// Función para construir el prompt del paciente con contexto específico
function buildPatientPrompt(doctorQuestion, caseData) {
  const patientName = caseData.patientName || 'Paciente';
  const age = caseData.age || 30;
  const occupation = caseData.occupation || 'trabajador';
  const personality = caseData.personalityDescription || caseData.personality || 'colaborativo';
  const symptoms = caseData.symptoms || ['malestar general'];
  const disorder = caseData.disorder?.replace('Trastorno', '').trim() || 'ansiedad y estrés';
  const trigger = caseData.trigger || 'Estrés general';
  const familyHistory = caseData.familyHistory || 'Sin antecedentes conocidos';
  const personalSituation = caseData.personalSituation || 'Información personal';
  
  // Convertir síntomas a descripción más natural
  const symptomsDescription = symptoms.length > 3 ? 
    symptoms.slice(0, 3).join(', ') + ' entre otros' : 
    symptoms.join(', ');
  
  return `CONTEXTO DEL PACIENTE:
Nombre: ${patientName}
Edad: ${age}
Ocupación: ${occupation}
Diagnóstico (NO REVELAR): ${disorder}

PERSONALIDAD Y FORMA DE RESPONDER:
${personality}

SÍNTOMAS ACTUALES (responder de forma coherente):
Síntomas principales que experimentas: ${symptomsDescription}

TRASFONDO PERSONAL:
Desencadenante de tus síntomas: ${trigger}
Historia familiar relevante: ${familyHistory}
Situación personal: ${personalSituation}

IMPORTANTE: Solo menciona estos aspectos si el doctor pregunta directamente sobre ellos.

INSTRUCCIONES ESPECÍFICAS:
1. Responde como ${patientName}, un paciente real de ${age} años
2. NO reveles tu diagnóstico específico - el doctor debe descubrirlo
3. Sé coherente con tus síntomas y personalidad
4. Si el doctor pregunta sobre algo relacionado con tus síntomas, proporciona pistas sutiles
5. Responde en primera persona, como en una consulta real
6. Mantén la coherencia con conversaciones anteriores

PREGUNTA DEL DOCTOR: "${doctorQuestion}"

RESPUESTA DEL PACIENTE (máximo 2-3 frases, natural y coherente):`;
}