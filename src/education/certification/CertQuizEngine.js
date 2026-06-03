/**
 * Certification Quiz Engine
 * Advanced quiz system with multiple modes, scoring, and analytics
 */

export class CertQuizEngine {
  constructor(questions, options = {}) {
    this.allQuestions = questions;
    this.options = {
      mode: options.mode || 'practice', // practice, exam, study
      questionCount: options.questionCount || 10,
      timeLimit: options.timeLimit || null, // seconds, null for unlimited
      passingScore: options.passingScore || 80, // percentage
      showExplanations: options.showExplanations !== false,
      shuffleQuestions: options.shuffleQuestions !== false,
      shuffleAnswers: options.shuffleAnswers !== false,
      allowReview: options.allowReview !== false,
      ...options
    };

    this.currentQuestions = [];
    this.currentQuestionIndex = 0;
    this.answers = [];
    this.startTime = null;
    this.endTime = null;
    this.timeRemaining = null;
    this.timerInterval = null;
    this.isPaused = false;
    this.isComplete = false;
  }

  /**
   * Initialize quiz with selected questions
   */
  initialize(filters = {}) {
    let questions = [...this.allQuestions];

    // Apply filters
    if (filters.category) {
      questions = questions.filter(q => q.category === filters.category);
    }
    if (filters.difficulty) {
      questions = questions.filter(q => q.difficulty === filters.difficulty);
    }
    if (filters.tags && filters.tags.length > 0) {
      questions = questions.filter(q => 
        filters.tags.some(tag => q.tags.includes(tag))
      );
    }

    // Shuffle if enabled
    if (this.options.shuffleQuestions) {
      questions = this.shuffleArray(questions);
    }

    // Select question count
    this.currentQuestions = questions.slice(0, this.options.questionCount);

    // Shuffle answers if enabled
    if (this.options.shuffleAnswers) {
      this.currentQuestions = this.currentQuestions.map(q => this.shuffleAnswers(q));
    }

    // Initialize answers array
    this.answers = new Array(this.currentQuestions.length).fill(null).map(() => ({
      selectedAnswer: null,
      isCorrect: null,
      timeSpent: 0,
      flagged: false,
      attempts: 0
    }));

    this.currentQuestionIndex = 0;
    this.startTime = Date.now();
    this.isComplete = false;

    // Start timer if time limit set
    if (this.options.timeLimit) {
      this.timeRemaining = this.options.timeLimit;
      this.startTimer();
    }

    return {
      totalQuestions: this.currentQuestions.length,
      timeLimit: this.options.timeLimit,
      mode: this.options.mode
    };
  }

  /**
   * Get current question
   */
  getCurrentQuestion() {
    if (this.currentQuestionIndex >= this.currentQuestions.length) {
      return null;
    }

    const question = this.currentQuestions[this.currentQuestionIndex];
    const answer = this.answers[this.currentQuestionIndex];

    return {
      ...question,
      questionNumber: this.currentQuestionIndex + 1,
      totalQuestions: this.currentQuestions.length,
      selectedAnswer: answer.selectedAnswer,
      flagged: answer.flagged,
      isAnswered: answer.selectedAnswer !== null
    };
  }

  /**
   * Submit answer for current question
   */
  submitAnswer(answerIndex) {
    if (this.isComplete) {
      throw new Error('Quiz is already complete');
    }

    const question = this.currentQuestions[this.currentQuestionIndex];
    const answer = this.answers[this.currentQuestionIndex];

    answer.selectedAnswer = answerIndex;
    answer.isCorrect = answerIndex === question.correctAnswer;
    answer.attempts++;

    const result = {
      isCorrect: answer.isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: this.options.showExplanations ? question.explanation : null,
      reference: this.options.showExplanations ? question.reference : null
    };

    return result;
  }

  /**
   * Navigate to next question
   */
  nextQuestion() {
    if (this.currentQuestionIndex < this.currentQuestions.length - 1) {
      this.currentQuestionIndex++;
      return true;
    }
    return false;
  }

  /**
   * Navigate to previous question
   */
  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
      return true;
    }
    return false;
  }

  /**
   * Jump to specific question
   */
  goToQuestion(index) {
    if (index >= 0 && index < this.currentQuestions.length) {
      this.currentQuestionIndex = index;
      return true;
    }
    return false;
  }

  /**
   * Toggle flag on current question
   */
  toggleFlag() {
    const answer = this.answers[this.currentQuestionIndex];
    answer.flagged = !answer.flagged;
    return answer.flagged;
  }

  /**
   * Get quiz progress
   */
  getProgress() {
    const answered = this.answers.filter(a => a.selectedAnswer !== null).length;
    const correct = this.answers.filter(a => a.isCorrect === true).length;
    const flagged = this.answers.filter(a => a.flagged).length;

    return {
      current: this.currentQuestionIndex + 1,
      total: this.currentQuestions.length,
      answered,
      unanswered: this.currentQuestions.length - answered,
      correct,
      incorrect: answered - correct,
      flagged,
      percentComplete: (answered / this.currentQuestions.length) * 100,
      percentCorrect: answered > 0 ? (correct / answered) * 100 : 0
    };
  }

  /**
   * Complete quiz and calculate results
   */
  completeQuiz() {
    this.isComplete = true;
    this.endTime = Date.now();
    this.stopTimer();

    const results = this.calculateResults();
    return results;
  }

  /**
   * Calculate detailed results
   */
  calculateResults() {
    const totalQuestions = this.currentQuestions.length;
    const answered = this.answers.filter(a => a.selectedAnswer !== null).length;
    const correct = this.answers.filter(a => a.isCorrect === true).length;
    const incorrect = answered - correct;
    const unanswered = totalQuestions - answered;

    const score = (correct / totalQuestions) * 100;
    const passed = score >= this.options.passingScore;
    const timeSpent = this.endTime - this.startTime;

    // Category breakdown
    const categoryStats = {};
    this.currentQuestions.forEach((q, i) => {
      if (!categoryStats[q.category]) {
        categoryStats[q.category] = { total: 0, correct: 0 };
      }
      categoryStats[q.category].total++;
      if (this.answers[i].isCorrect) {
        categoryStats[q.category].correct++;
      }
    });

    // Difficulty breakdown
    const difficultyStats = {
      easy: { total: 0, correct: 0 },
      medium: { total: 0, correct: 0 },
      hard: { total: 0, correct: 0 }
    };
    this.currentQuestions.forEach((q, i) => {
      difficultyStats[q.difficulty].total++;
      if (this.answers[i].isCorrect) {
        difficultyStats[q.difficulty].correct++;
      }
    });

    // Questions to review (incorrect or flagged)
    const reviewQuestions = [];
    this.currentQuestions.forEach((q, i) => {
      if (!this.answers[i].isCorrect || this.answers[i].flagged) {
        reviewQuestions.push({
          ...q,
          questionNumber: i + 1,
          selectedAnswer: this.answers[i].selectedAnswer,
          correctAnswer: q.correctAnswer,
          flagged: this.answers[i].flagged
        });
      }
    });

    return {
      totalQuestions,
      answered,
      correct,
      incorrect,
      unanswered,
      score: Math.round(score * 10) / 10,
      passed,
      passingScore: this.options.passingScore,
      timeSpent,
      averageTimePerQuestion: timeSpent / totalQuestions,
      categoryStats,
      difficultyStats,
      reviewQuestions,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Get review data for all questions
   */
  getReviewData() {
    return this.currentQuestions.map((q, i) => ({
      ...q,
      questionNumber: i + 1,
      selectedAnswer: this.answers[i].selectedAnswer,
      correctAnswer: q.correctAnswer,
      isCorrect: this.answers[i].isCorrect,
      flagged: this.answers[i].flagged,
      attempts: this.answers[i].attempts
    }));
  }

  /**
   * Timer management
   */
  startTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }

    this.timerInterval = setInterval(() => {
      if (!this.isPaused && this.timeRemaining > 0) {
        this.timeRemaining--;
        
        if (this.timeRemaining === 0) {
          this.completeQuiz();
        }
      }
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  pauseTimer() {
    this.isPaused = true;
  }

  resumeTimer() {
    this.isPaused = false;
  }

  getTimeRemaining() {
    if (!this.options.timeLimit) {
      return null;
    }
    return this.timeRemaining;
  }

  getTimeElapsed() {
    if (!this.startTime) {
      return 0;
    }
    const endTime = this.endTime || Date.now();
    return endTime - this.startTime;
  }

  /**
   * Utility functions
   */
  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  shuffleAnswers(question) {
    const indices = question.options.map((_, i) => i);
    const shuffledIndices = this.shuffleArray(indices);
    
    return {
      ...question,
      options: shuffledIndices.map(i => question.options[i]),
      correctAnswer: shuffledIndices.indexOf(question.correctAnswer),
      _originalOrder: shuffledIndices
    };
  }

  /**
   * Export results
   */
  exportResults(format = 'json') {
    const results = this.calculateResults();
    
    if (format === 'json') {
      return JSON.stringify(results, null, 2);
    }
    
    if (format === 'text') {
      return this.formatResultsAsText(results);
    }
    
    return results;
  }

  formatResultsAsText(results) {
    let text = `CERTIFICATION QUIZ RESULTS\n`;
    text += `${'='.repeat(50)}\n\n`;
    text += `Score: ${results.score}% (${results.correct}/${results.totalQuestions})\n`;
    text += `Status: ${results.passed ? 'PASSED' : 'FAILED'}\n`;
    text += `Passing Score: ${results.passingScore}%\n`;
    text += `Time: ${Math.floor(results.timeSpent / 60000)}:${String(Math.floor((results.timeSpent % 60000) / 1000)).padStart(2, '0')}\n\n`;
    
    text += `BREAKDOWN\n`;
    text += `${'-'.repeat(50)}\n`;
    text += `Correct: ${results.correct}\n`;
    text += `Incorrect: ${results.incorrect}\n`;
    text += `Unanswered: ${results.unanswered}\n\n`;
    
    text += `BY CATEGORY\n`;
    text += `${'-'.repeat(50)}\n`;
    Object.entries(results.categoryStats).forEach(([category, stats]) => {
      const percent = Math.round((stats.correct / stats.total) * 100);
      text += `${category}: ${stats.correct}/${stats.total} (${percent}%)\n`;
    });
    
    text += `\nBY DIFFICULTY\n`;
    text += `${'-'.repeat(50)}\n`;
    Object.entries(results.difficultyStats).forEach(([difficulty, stats]) => {
      if (stats.total > 0) {
        const percent = Math.round((stats.correct / stats.total) * 100);
        text += `${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}: ${stats.correct}/${stats.total} (${percent}%)\n`;
      }
    });
    
    if (results.reviewQuestions.length > 0) {
      text += `\nQUESTIONS TO REVIEW: ${results.reviewQuestions.length}\n`;
      text += `${'-'.repeat(50)}\n`;
      results.reviewQuestions.forEach(q => {
        text += `Q${q.questionNumber}: ${q.question}\n`;
      });
    }
    
    return text;
  }

  /**
   * Save/Load state
   */
  saveState() {
    return {
      currentQuestions: this.currentQuestions,
      currentQuestionIndex: this.currentQuestionIndex,
      answers: this.answers,
      startTime: this.startTime,
      timeRemaining: this.timeRemaining,
      options: this.options
    };
  }

  loadState(state) {
    this.currentQuestions = state.currentQuestions;
    this.currentQuestionIndex = state.currentQuestionIndex;
    this.answers = state.answers;
    this.startTime = state.startTime;
    this.timeRemaining = state.timeRemaining;
    this.options = state.options;

    if (this.options.timeLimit && this.timeRemaining > 0) {
      this.startTimer();
    }
  }
}

/**
 * Quiz Mode Presets
 */
export const QuizModes = {
  PRACTICE: {
    mode: 'practice',
    showExplanations: true,
    allowReview: true,
    timeLimit: null,
    shuffleQuestions: true,
    shuffleAnswers: true
  },
  EXAM: {
    mode: 'exam',
    showExplanations: false,
    allowReview: false,
    timeLimit: 3600, // 60 minutes
    shuffleQuestions: true,
    shuffleAnswers: true
  },
  STUDY: {
    mode: 'study',
    showExplanations: true,
    allowReview: true,
    timeLimit: null,
    shuffleQuestions: false,
    shuffleAnswers: false
  },
  QUICK: {
    mode: 'quick',
    questionCount: 5,
    showExplanations: true,
    allowReview: true,
    timeLimit: null,
    shuffleQuestions: true,
    shuffleAnswers: true
  }
};

// Made with Bob
