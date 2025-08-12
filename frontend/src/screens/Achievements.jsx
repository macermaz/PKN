// Sistema de gestión de logros
class AchievementManager {
  constructor() {
    this.achievements = this.loadAchievements();
  }

  loadAchievements() {
    return JSON.parse(localStorage.getItem('unlockedAchievements') || '[]');
  }

  saveAchievements() {
    localStorage.setItem('unlockedAchievements', JSON.stringify(this.achievements));
  }

  unlockAchievement(achievementId) {
    if (!this.achievements.includes(achievementId)) {
      this.achievements.push(achievementId);
      this.saveAchievements();
      
      // Mostrar notificación de logro desbloqueado
      this.showAchievementNotification(achievementId);
      
      return true; // Logro desbloqueado
    }
    return false; // Ya estaba desbloqueado
  }

  showAchievementNotification(achievementId) {
    // Crear notificación visual (se puede mejorar con una librería de notificaciones)
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.innerHTML = `
      <div class="flex items-center space-x-3">
        <div class="text-2xl">🏆</div>
        <div>
          <div class="font-bold">¡Logro Desbloqueado!</div>
          <div class="text-sm">${this.getAchievementName(achievementId)}</div>
        </div>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animación de entrada
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remover después de 3 segundos
    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  getAchievementName(achievementId) {
    const names = {
      'first_diagnosis': 'Primer Diagnóstico',
      'depression_master': 'Detective de la Depresión',
      'anxiety_expert': 'Experto en Ansiedad',
      'panic_specialist': 'Especialista en Pánico',
      'social_detective': 'Detective Social',
      'adhd_pro': 'Experto TDAH',
      'perfectionist': 'Analista Perfeccionista',
      'session_master': 'Maestro de Sesiones'
    };
    return names[achievementId] || 'Logro Desconocido';
  }

  checkSessionCompletion(caseData, questionCount) {
    // Verificar primer diagnóstico
    if (questionCount >= 4) {
      this.unlockAchievement('first_diagnosis');
    }

    // Verificar logros específicos por trastorno
    if (questionCount >= 4 && caseData.disorder) {
      const disorder = caseData.disorder.toLowerCase();
      
      if (disorder.includes('depres')) {
        this.unlockAchievement('depression_master');
      } else if (disorder.includes('ansiedad')) {
        this.unlockAchievement('anxiety_expert');
      } else if (disorder.includes('pánico')) {
        this.unlockAchievement('panic_specialist');
      } else if (disorder.includes('social')) {
        this.unlockAchievement('social_detective');
      } else if (disorder.includes('tdah')) {
        this.unlockAchievement('adhd_pro');
      }
    }

    // Verificar maestro de sesiones (5 casos completados)
    this.checkSessionMaster();
  }

  checkDiagnosticCorrectness(selectedSymptoms, correctDisorder) {
    // Verificar si el diagnóstico es correcto basado en síntomas seleccionados
    // Esta función se llamará desde la herramienta de diagnóstico
    const accuracy = this.calculateDiagnosticAccuracy(selectedSymptoms, correctDisorder);
    
    if (accuracy >= 0.8) { // 80% de precisión
      this.unlockAchievement('perfectionist');
    }
    
    return accuracy;
  }

  calculateDiagnosticAccuracy(selectedSymptoms, correctDisorder) {
    // Mapeo de síntomas correctos por trastorno
    const correctSymptoms = {
      'depresión': ['fatiga persistente', 'pérdida de interés', 'insomnio', 'sentimientos de tristeza'],
      'ansiedad': ['preocupación excesiva', 'inquietud', 'tensión muscular', 'irritabilidad'],
      'pánico': ['palpitaciones', 'sudoración', 'temblores', 'miedo a morir'],
      'social': ['miedo al juicio', 'evitación social', 'rubor', 'aislamiento'],
      'tdah': ['falta de atención', 'hiperactividad', 'impulsividad', 'desorganización']
    };

    const disorderKey = Object.keys(correctSymptoms).find(key => 
      correctDisorder.toLowerCase().includes(key)
    );

    if (!disorderKey) return 0;

    const expectedSymptoms = correctSymptoms[disorderKey];
    const matches = selectedSymptoms.filter(symptom => 
      expectedSymptoms.some(expected => 
        expected.toLowerCase().includes(symptom.toLowerCase()) ||
        symptom.toLowerCase().includes(expected.toLowerCase())
      )
    ).length;

    return matches / expectedSymptoms.length;
  }

  checkSessionMaster() {
    // Contar casos completados únicos
    const completedCases = JSON.parse(localStorage.getItem('completedCases') || '[]');
    if (completedCases.length >= 5) {
      this.unlockAchievement('session_master');
    }
  }

  addCompletedCase(caseData) {
    const completedCases = JSON.parse(localStorage.getItem('completedCases') || '[]');
    
    // Evitar duplicados por nombre de paciente
    const isAlreadyCompleted = completedCases.some(
      completed => completed.patientName === caseData.patientName
    );

    if (!isAlreadyCompleted) {
      completedCases.push({
        patientName: caseData.patientName,
        disorder: caseData.disorder,
        completedAt: new Date().toISOString()
      });
      
      localStorage.setItem('completedCases', JSON.stringify(completedCases));
      this.checkSessionMaster();
    }
  }

  getProgress() {
    const totalAchievements = 8; // Número total de logros definidos
    const unlockedCount = this.achievements.length;
    
    return {
      unlocked: unlockedCount,
      total: totalAchievements,
      percentage: Math.round((unlockedCount / totalAchievements) * 100)
    };
  }

  isUnlocked(achievementId) {
    return this.achievements.includes(achievementId);
  }
}

// Singleton instance
const achievementManager = new AchievementManager();

export default achievementManager;