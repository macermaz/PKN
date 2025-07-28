export const buildPrompt = (personality, symptoms, question) =>
  `Eres un paciente psiquiátrico con personalidad ${personality}. Tus síntomas son: ${symptoms.join(
    ', '
  )}. El psicólogo pregunta: "${question}". Responde como paciente, sin revelar diagnóstico.`;