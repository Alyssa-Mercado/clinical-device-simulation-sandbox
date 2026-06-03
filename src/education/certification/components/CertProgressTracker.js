/**
 * Certification Progress Tracker Component
 * UI for displaying progress, statistics, and quiz interface
 */

import { CertQuizEngine, QuizModes } from '../CertQuizEngine.js';

export class CertProgressTracker {
  constructor(container, certificationManager) {
    this.container = container;
    this.manager = certificationManager;
    this.currentQuiz = null;
    this.currentCertType = null;
  }

  /**
   * Render main certification dashboard
   */
  render() {
    const certifications = this.manager.getAllCertifications();
    const bestScores = this.manager.getAllBestScores();
    const achievements = this.manager.getAchievements();
    const totalPoints = this.manager.getTotalPoints();

    this.container.innerHTML = `
      <div class="cert-dashboard">
        <div class="cert-header">
          <h2>🎓 Certification Prep Center</h2>
          <div class="cert-stats-summary">
            <div class="stat-badge">
              <span class="stat-icon">🏆</span>
              <span class="stat-value">${achievements.length}</span>
              <span class="stat-label">Achievements</span>
            </div>
            <div class="stat-badge">
              <span class="stat-icon">⭐</span>
              <span class="stat-value">${totalPoints}</span>
              <span class="stat-label">Points</span>
            </div>
          </div>
        </div>

        <div class="cert-grid">
          ${certifications.map(cert => this.renderCertCard(cert, bestScores[cert.abbreviation])).join('')}
        </div>

        <div class="cert-achievements">
          <h3>🏅 Recent Achievements</h3>
          <div class="achievements-list">
            ${achievements.length > 0 
              ? achievements.slice(-5).reverse().map(a => this.renderAchievement(a)).join('')
              : '<p class="no-achievements">Complete quizzes to unlock achievements!</p>'
            }
          </div>
        </div>
      </div>
    `;

    this.attachDashboardListeners();
  }

  renderCertCard(cert, bestScore) {
    const stats = this.manager.getStatistics(cert.abbreviation);
    const recommendations = this.manager.getStudyRecommendations(cert.abbreviation);
    const topRecommendation = recommendations[0];

    return `
      <div class="cert-card" data-cert="${cert.abbreviation}">
        <div class="cert-card-header">
          <h3>${cert.name}</h3>
          <span class="cert-abbr">${cert.abbreviation}</span>
        </div>
        <p class="cert-description">${cert.description}</p>
        
        <div class="cert-progress">
          <div class="progress-item">
            <span class="progress-label">Best Score</span>
            <span class="progress-value ${bestScore >= cert.passingScore ? 'passed' : ''}">${bestScore}%</span>
          </div>
          <div class="progress-item">
            <span class="progress-label">Attempts</span>
            <span class="progress-value">${stats.totalAttempts}</span>
          </div>
          <div class="progress-item">
            <span class="progress-label">Pass Rate</span>
            <span class="progress-value">${stats.passRate}%</span>
          </div>
        </div>

        ${topRecommendation ? `
          <div class="cert-recommendation ${topRecommendation.priority}">
            <strong>💡 Tip:</strong> ${topRecommendation.suggestion}
          </div>
        ` : ''}

        <div class="cert-actions">
          <button class="btn btn-primary start-quiz" data-cert="${cert.abbreviation}" data-mode="practice">
            Practice Quiz
          </button>
          <button class="btn btn-secondary view-stats" data-cert="${cert.abbreviation}">
            View Stats
          </button>
          <button class="btn btn-exam start-quiz" data-cert="${cert.abbreviation}" data-mode="exam">
            Take Exam
          </button>
        </div>
      </div>
    `;
  }

  renderAchievement(achievement) {
    const date = new Date(achievement.unlockedAt).toLocaleDateString();
    return `
      <div class="achievement-item">
        <span class="achievement-icon">${achievement.icon}</span>
        <div class="achievement-info">
          <strong>${achievement.name}</strong>
          <p>${achievement.description}</p>
          <span class="achievement-date">${date} • ${achievement.points} pts</span>
        </div>
      </div>
    `;
  }

  /**
   * Render detailed statistics view
   */
  renderStatistics(certType) {
    const cert = this.manager.getCertification(certType);
    const stats = this.manager.getStatistics(certType);
    const history = this.manager.getQuizHistory(certType);

    this.container.innerHTML = `
      <div class="cert-statistics">
        <div class="stats-header">
          <button class="btn-back">← Back to Dashboard</button>
          <h2>${cert.name} Statistics</h2>
        </div>

        <div class="stats-overview">
          <div class="stat-card">
            <h3>Overall Performance</h3>
            <div class="stat-grid">
              <div class="stat-item">
                <span class="stat-label">Total Attempts</span>
                <span class="stat-value">${stats.totalAttempts}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Average Score</span>
                <span class="stat-value">${stats.averageScore}%</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Best Score</span>
                <span class="stat-value">${stats.bestScore}%</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Pass Rate</span>
                <span class="stat-value">${stats.passRate}%</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Improvement</span>
                <span class="stat-value ${stats.improvementTrend >= 0 ? 'positive' : 'negative'}">
                  ${stats.improvementTrend >= 0 ? '+' : ''}${stats.improvementTrend}%
                </span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Avg Time</span>
                <span class="stat-value">${Math.floor(stats.averageTimePerAttempt / 60000)}:${String(Math.floor((stats.averageTimePerAttempt % 60000) / 1000)).padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          <div class="stat-card">
            <h3>Category Performance</h3>
            <div class="category-bars">
              ${Object.entries(stats.categoryPerformance || {}).map(([category, score]) => `
                <div class="category-bar">
                  <span class="category-name">${category}</span>
                  <div class="bar-container">
                    <div class="bar-fill" style="width: ${score}%"></div>
                    <span class="bar-value">${Math.round(score)}%</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="stat-card">
            <h3>Recent Performance</h3>
            <div class="performance-chart">
              ${stats.recentPerformance.map((perf, i) => `
                <div class="perf-bar ${perf.passed ? 'passed' : 'failed'}" 
                     style="height: ${perf.score}%"
                     title="${new Date(perf.date).toLocaleDateString()}: ${perf.score}%">
                  <span class="perf-score">${perf.score}%</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="stats-history">
          <h3>Quiz History</h3>
          <div class="history-table">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Score</th>
                  <th>Result</th>
                  <th>Time</th>
                  <th>Correct</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${history.slice().reverse().map((attempt, i) => `
                  <tr>
                    <td>${new Date(attempt.date).toLocaleDateString()}</td>
                    <td>${attempt.score}%</td>
                    <td><span class="badge ${attempt.passed ? 'badge-pass' : 'badge-fail'}">${attempt.passed ? 'PASS' : 'FAIL'}</span></td>
                    <td>${Math.floor(attempt.timeSpent / 60000)}:${String(Math.floor((attempt.timeSpent % 60000) / 1000)).padStart(2, '0')}</td>
                    <td>${attempt.correct}/${attempt.totalQuestions}</td>
                    <td><button class="btn-small view-review" data-index="${history.length - 1 - i}">Review</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    this.attachStatisticsListeners(certType);
  }

  /**
   * Render quiz interface
   */
  renderQuiz(certType, mode = 'practice') {
    this.currentCertType = certType;
    const cert = this.manager.getCertification(certType);
    const quizOptions = mode === 'exam' ? {
      ...QuizModes.EXAM,
      questionCount: cert.questions.length,
      timeLimit: cert.timeLimit,
      passingScore: cert.passingScore
    } : {
      ...QuizModes.PRACTICE,
      passingScore: cert.passingScore
    };

    this.currentQuiz = new CertQuizEngine(cert.questions, quizOptions);
    this.currentQuiz.initialize();

    this.renderQuizQuestion();
  }

  renderQuizQuestion() {
    const question = this.currentQuiz.getCurrentQuestion();
    const progress = this.currentQuiz.getProgress();
    const timeRemaining = this.currentQuiz.getTimeRemaining();

    if (!question) {
      this.renderQuizResults();
      return;
    }

    this.container.innerHTML = `
      <div class="cert-quiz">
        <div class="quiz-header">
          <button class="btn-back quiz-exit">← Exit Quiz</button>
          <div class="quiz-progress">
            <span>Question ${question.questionNumber} of ${question.totalQuestions}</span>
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${progress.percentComplete}%"></div>
            </div>
          </div>
          ${timeRemaining !== null ? `
            <div class="quiz-timer ${timeRemaining < 300 ? 'timer-warning' : ''}">
              ⏱️ ${Math.floor(timeRemaining / 60)}:${String(timeRemaining % 60).padStart(2, '0')}
            </div>
          ` : ''}
        </div>

        <div class="quiz-content">
          <div class="question-card">
            <div class="question-header">
              <span class="question-category">${question.category}</span>
              <span class="question-difficulty difficulty-${question.difficulty}">${question.difficulty}</span>
              <button class="btn-flag ${question.flagged ? 'flagged' : ''}" title="Flag for review">🚩</button>
            </div>
            
            <h3 class="question-text">${question.question}</h3>
            
            <div class="answer-options">
              ${question.options.map((option, index) => `
                <button class="answer-option ${question.selectedAnswer === index ? 'selected' : ''}" 
                        data-index="${index}">
                  <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                  <span class="option-text">${option}</span>
                </button>
              `).join('')}
            </div>

            <div class="quiz-feedback" style="display: none;"></div>
          </div>

          <div class="quiz-navigation">
            <button class="btn btn-secondary" id="prev-question" ${progress.current === 1 ? 'disabled' : ''}>
              ← Previous
            </button>
            <button class="btn btn-primary" id="submit-answer" ${question.selectedAnswer === null ? 'disabled' : ''}>
              Submit Answer
            </button>
            <button class="btn btn-secondary" id="next-question" style="display: none;">
              Next →
            </button>
            <button class="btn btn-success" id="finish-quiz" style="display: none;">
              Finish Quiz
            </button>
          </div>

          <div class="quiz-sidebar">
            <h4>Question Navigator</h4>
            <div class="question-grid">
              ${Array.from({ length: question.totalQuestions }, (_, i) => {
                const answer = this.currentQuiz.answers[i];
                let className = 'question-nav-item';
                if (answer.selectedAnswer !== null) className += ' answered';
                if (answer.flagged) className += ' flagged';
                if (i === this.currentQuiz.currentQuestionIndex) className += ' current';
                
                return `<button class="question-nav-item ${className}" data-index="${i}">${i + 1}</button>`;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    this.attachQuizListeners();
  }

  renderQuizResults() {
    const results = this.currentQuiz.completeQuiz();
    this.manager.saveQuizResult(this.currentCertType, results);

    const cert = this.manager.getCertification(this.currentCertType);

    this.container.innerHTML = `
      <div class="quiz-results">
        <div class="results-header">
          <h2>Quiz Complete!</h2>
          <div class="results-score ${results.passed ? 'passed' : 'failed'}">
            <span class="score-value">${results.score}%</span>
            <span class="score-label">${results.passed ? '✅ PASSED' : '❌ FAILED'}</span>
          </div>
        </div>

        <div class="results-summary">
          <div class="summary-card">
            <h3>Performance</h3>
            <div class="summary-stats">
              <div class="summary-item">
                <span class="summary-label">Correct</span>
                <span class="summary-value correct">${results.correct}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">Incorrect</span>
                <span class="summary-value incorrect">${results.incorrect}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">Unanswered</span>
                <span class="summary-value">${results.unanswered}</span>
              </div>
              <div class="summary-item">
                <span class="summary-label">Time</span>
                <span class="summary-value">${Math.floor(results.timeSpent / 60000)}:${String(Math.floor((results.timeSpent % 60000) / 1000)).padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          <div class="summary-card">
            <h3>By Category</h3>
            <div class="category-results">
              ${Object.entries(results.categoryStats).map(([category, stats]) => {
                const percent = Math.round((stats.correct / stats.total) * 100);
                return `
                  <div class="category-result">
                    <span class="category-name">${category}</span>
                    <span class="category-score">${stats.correct}/${stats.total} (${percent}%)</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="summary-card">
            <h3>By Difficulty</h3>
            <div class="difficulty-results">
              ${Object.entries(results.difficultyStats).filter(([_, stats]) => stats.total > 0).map(([difficulty, stats]) => {
                const percent = Math.round((stats.correct / stats.total) * 100);
                return `
                  <div class="difficulty-result">
                    <span class="difficulty-name">${difficulty}</span>
                    <span class="difficulty-score">${stats.correct}/${stats.total} (${percent}%)</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        ${results.reviewQuestions.length > 0 ? `
          <div class="results-review">
            <h3>Questions to Review (${results.reviewQuestions.length})</h3>
            <div class="review-list">
              ${results.reviewQuestions.map(q => `
                <div class="review-item">
                  <div class="review-header">
                    <span class="review-number">Q${q.questionNumber}</span>
                    <span class="review-category">${q.category}</span>
                    ${q.flagged ? '<span class="review-flag">🚩</span>' : ''}
                  </div>
                  <p class="review-question">${q.question}</p>
                  <div class="review-answers">
                    <p class="review-your-answer">Your answer: ${q.selectedAnswer !== null ? q.options[q.selectedAnswer] : 'Not answered'}</p>
                    <p class="review-correct-answer">Correct answer: ${q.options[q.correctAnswer]}</p>
                    <p class="review-explanation">${q.explanation}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : '<p class="perfect-message">🎉 Perfect! You got all questions correct!</p>'}

        <div class="results-actions">
          <button class="btn btn-primary" id="retake-quiz">Retake Quiz</button>
          <button class="btn btn-secondary" id="view-stats-btn">View Statistics</button>
          <button class="btn btn-secondary" id="back-dashboard">Back to Dashboard</button>
        </div>
      </div>
    `;

    this.attachResultsListeners();
  }

  /**
   * Event listeners
   */
  attachDashboardListeners() {
    this.container.querySelectorAll('.start-quiz').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const certType = e.currentTarget.dataset.cert;
        const mode = e.currentTarget.dataset.mode;
        this.renderQuiz(certType, mode);
      });
    });

    this.container.querySelectorAll('.view-stats').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const certType = e.currentTarget.dataset.cert;
        this.renderStatistics(certType);
      });
    });
  }

  attachStatisticsListeners(certType) {
    const backBtn = this.container.querySelector('.btn-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => this.render());
    }
  }

  attachQuizListeners() {
    // Answer selection
    this.container.querySelectorAll('.answer-option').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.currentTarget.dataset.index);
        this.selectAnswer(index);
      });
    });

    // Submit answer
    const submitBtn = this.container.querySelector('#submit-answer');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => this.submitCurrentAnswer());
    }

    // Navigation
    const prevBtn = this.container.querySelector('#prev-question');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        this.currentQuiz.previousQuestion();
        this.renderQuizQuestion();
      });
    }

    const nextBtn = this.container.querySelector('#next-question');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.currentQuiz.nextQuestion()) {
          this.renderQuizQuestion();
        } else {
          this.renderQuizResults();
        }
      });
    }

    // Flag
    const flagBtn = this.container.querySelector('.btn-flag');
    if (flagBtn) {
      flagBtn.addEventListener('click', () => {
        this.currentQuiz.toggleFlag();
        flagBtn.classList.toggle('flagged');
      });
    }

    // Question navigator
    this.container.querySelectorAll('.question-nav-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.currentTarget.dataset.index);
        this.currentQuiz.goToQuestion(index);
        this.renderQuizQuestion();
      });
    });

    // Exit
    const exitBtn = this.container.querySelector('.quiz-exit');
    if (exitBtn) {
      exitBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to exit? Your progress will be lost.')) {
          this.render();
        }
      });
    }

    // Finish quiz
    const finishBtn = this.container.querySelector('#finish-quiz');
    if (finishBtn) {
      finishBtn.addEventListener('click', () => this.renderQuizResults());
    }
  }

  attachResultsListeners() {
    const retakeBtn = this.container.querySelector('#retake-quiz');
    if (retakeBtn) {
      retakeBtn.addEventListener('click', () => {
        this.renderQuiz(this.currentCertType, this.currentQuiz.options.mode);
      });
    }

    const statsBtn = this.container.querySelector('#view-stats-btn');
    if (statsBtn) {
      statsBtn.addEventListener('click', () => {
        this.renderStatistics(this.currentCertType);
      });
    }

    const dashboardBtn = this.container.querySelector('#back-dashboard');
    if (dashboardBtn) {
      dashboardBtn.addEventListener('click', () => this.render());
    }
  }

  selectAnswer(index) {
    // Update UI
    this.container.querySelectorAll('.answer-option').forEach(btn => {
      btn.classList.remove('selected');
    });
    this.container.querySelector(`[data-index="${index}"]`).classList.add('selected');

    // Enable submit button
    const submitBtn = this.container.querySelector('#submit-answer');
    if (submitBtn) {
      submitBtn.disabled = false;
    }
  }

  submitCurrentAnswer() {
    const question = this.currentQuiz.getCurrentQuestion();
    const result = this.currentQuiz.submitAnswer(question.selectedAnswer);

    // Show feedback
    const feedbackDiv = this.container.querySelector('.quiz-feedback');
    feedbackDiv.style.display = 'block';
    feedbackDiv.className = `quiz-feedback ${result.isCorrect ? 'correct' : 'incorrect'}`;
    feedbackDiv.innerHTML = `
      <div class="feedback-result">
        ${result.isCorrect ? '✅ Correct!' : '❌ Incorrect'}
      </div>
      ${this.currentQuiz.options.showExplanations ? `
        <div class="feedback-explanation">
          <strong>Explanation:</strong> ${result.explanation}
        </div>
        <div class="feedback-reference">
          <strong>Reference:</strong> ${result.reference}
        </div>
      ` : ''}
    `;

    // Update buttons
    this.container.querySelector('#submit-answer').style.display = 'none';
    
    const progress = this.currentQuiz.getProgress();
    if (progress.current < progress.total) {
      this.container.querySelector('#next-question').style.display = 'block';
    } else {
      this.container.querySelector('#finish-quiz').style.display = 'block';
    }

    // Disable answer options
    this.container.querySelectorAll('.answer-option').forEach(btn => {
      btn.disabled = true;
      const index = parseInt(btn.dataset.index);
      if (index === result.correctAnswer) {
        btn.classList.add('correct-answer');
      }
    });
  }
}

// Made with Bob
