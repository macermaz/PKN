// Prueba simple con curl
const { execSync } = require('child_process');

console.log('🔄 Probando webhook con curl...');

const payload = JSON.stringify({
  prompt: "Hola, ¿cómo te sientes hoy?"
});

const command = `curl -X POST http://localhost:5678/webhook/ask -H "Content-Type: application/json" -d '${payload}'`;

try {
  const result = execSync(command, { encoding: 'utf8' });
  console.log('✅ Respuesta:', result);
} catch (error) {
  console.error('❌ Error:', error.message);
}