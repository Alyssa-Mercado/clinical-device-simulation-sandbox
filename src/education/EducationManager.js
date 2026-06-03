/**
 * EducationManager.js
 * Manages educational content, progress tracking, and quiz functionality
 */

export class EducationManager {
  constructor() {
    this.currentDevice = null;
    this.currentSection = 0;
    this.progress = this.loadProgress();
    this.quizScores = this.loadQuizScores();
    this.content = null;
  }

  /**
   * Load educational content for a specific device
   * @param {string} deviceType - Type of device (patientMonitor, glucoseMonitor, etc.)
   * @returns {Object} Content object for the device
   */
  async loadContent(deviceType) {
    this.currentDevice = deviceType;
    this.currentSection = 0;

    // Dynamically import the content module
    try {
      const contentModule = await import(`./content/${deviceType}.js`);
      this.content = contentModule.default;
      return this.content;
    } catch (error) {
      console.error(`Failed to load content for ${deviceType}:`, error);
      return null;
    }
  }

  /**
   * Get the current section content
   * @returns {Object} Current section object
   */
  getCurrentSection() {
    if (!this.content || !this.content.sections) {
      return null;
    }
    return this.content.sections[this.currentSection];
  }

  /**
   * Navigate to the next section
   * @returns {boolean} True if navigation was successful
   */
  nextSection() {
    if (!this.content || this.currentSection >= this.content.sections.length - 1) {
      return false;
    }
    this.currentSection++;
    this.updateProgress();
    return true;
  }

  /**
   * Navigate to the previous section
   * @returns {boolean} True if navigation was successful
   */
  previousSection() {
    if (this.currentSection <= 0) {
      return false;
    }
    this.currentSection--;
    return true;
  }

  /**
   * Jump to a specific section
   * @param {number} index - Section index
   * @returns {boolean} True if navigation was successful
   */
  goToSection(index) {
    if (!this.content || index < 0 || index >= this.content.sections.length) {
      return false;
    }
    this.currentSection = index;
    return true;
  }

  /**
   * Submit quiz answers and calculate score
   * @param {Array} answers - Array of selected answer indices
   * @returns {Object} Quiz results with score and feedback
   */
  submitQuiz(answers) {
    const quizSection = this.content.sections.find(s => s.id === 'quiz');
    if (!quizSection || !quizSection.questions) {
      return null;
    }

    const questions = quizSection.questions;
    let correctCount = 0;
    const results = [];

    questions.forEach((question, index) => {
      const userAnswer = answers[index];
      const isCorrect = userAnswer === question.correct;
      
      if (isCorrect) {
        correctCount++;
      }

      results.push({
        question: question.question,
        userAnswer: userAnswer,
        correctAnswer: question.correct,
        isCorrect: isCorrect,
        explanation: question.explanation
      });
    });

    const score = Math.round((correctCount / questions.length) * 100);
    
    // Save quiz score
    this.quizScores[this.currentDevice] = {
      score: score,
      date: new Date().toISOString(),
      attempts: (this.quizScores[this.currentDevice]?.attempts || 0) + 1
    };
    this.saveQuizScores();

    // Mark device as completed if score is high enough
    if (score >= 70) {
      this.markDeviceCompleted(this.currentDevice);
    }

    return {
      score: score,
      correctCount: correctCount,
      totalQuestions: questions.length,
      results: results,
      passed: score >= 70
    };
  }

  /**
   * Get progress for a specific device
   * @param {string} deviceType - Type of device
   * @returns {number} Progress percentage (0-100)
   */
  getProgress(deviceType) {
    return this.progress[deviceType] || 0;
  }

  /**
   * Update progress for current device
   */
  updateProgress() {
    if (!this.content || !this.currentDevice) {
      return;
    }

    const totalSections = this.content.sections.length;
    const completedSections = this.currentSection + 1;
    const progressPercent = Math.round((completedSections / totalSections) * 100);

    this.progress[this.currentDevice] = Math.max(
      this.progress[this.currentDevice] || 0,
      progressPercent
    );

    this.saveProgress();
  }

  /**
   * Mark a device as completed
   * @param {string} deviceType - Type of device
   */
  markDeviceCompleted(deviceType) {
    this.progress[deviceType] = 100;
    this.saveProgress();
  }

  /**
   * Get quiz score for a device
   * @param {string} deviceType - Type of device
   * @returns {Object|null} Quiz score object or null
   */
  getQuizScore(deviceType) {
    return this.quizScores[deviceType] || null;
  }

  /**
   * Get overall completion statistics
   * @returns {Object} Statistics object
   */
  getStatistics() {
    const devices = ['patientMonitor', 'glucoseMonitor', 'ecgPatch', 'bpCuff'];
    let totalProgress = 0;
    let completedDevices = 0;
    let totalQuizzes = 0;
    let passedQuizzes = 0;

    devices.forEach(device => {
      const progress = this.progress[device] || 0;
      totalProgress += progress;
      
      if (progress === 100) {
        completedDevices++;
      }

      const quizScore = this.quizScores[device];
      if (quizScore) {
        totalQuizzes++;
        if (quizScore.score >= 70) {
          passedQuizzes++;
        }
      }
    });

    return {
      overallProgress: Math.round(totalProgress / devices.length),
      completedDevices: completedDevices,
      totalDevices: devices.length,
      totalQuizzes: totalQuizzes,
      passedQuizzes: passedQuizzes
    };
  }

  /**
   * Reset progress for a specific device
   * @param {string} deviceType - Type of device
   */
  resetDevice(deviceType) {
    delete this.progress[deviceType];
    delete this.quizScores[deviceType];
    this.saveProgress();
    this.saveQuizScores();
  }

  /**
   * Reset all progress
   */
  resetAll() {
    this.progress = {};
    this.quizScores = {};
    this.saveProgress();
    this.saveQuizScores();
  }

  /**
   * Load progress from localStorage
   * @returns {Object} Progress object
   */
  loadProgress() {
    try {
      const saved = localStorage.getItem('education_progress');
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error('Failed to load progress:', error);
      return {};
    }
  }

  /**
   * Save progress to localStorage
   */
  saveProgress() {
    try {
      localStorage.setItem('education_progress', JSON.stringify(this.progress));
    } catch (error) {
      console.error('Failed to save progress:', error);
    }
  }

  /**
   * Load quiz scores from localStorage
   * @returns {Object} Quiz scores object
   */
  loadQuizScores() {
    try {
      const saved = localStorage.getItem('education_quiz_scores');
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error('Failed to load quiz scores:', error);
      return {};
    }
  }

  /**
   * Save quiz scores to localStorage
   */
  saveQuizScores() {
    try {
      localStorage.setItem('education_quiz_scores', JSON.stringify(this.quizScores));
    } catch (error) {
      console.error('Failed to save quiz scores:', error);
    }
  }
}

// Made with Bob
