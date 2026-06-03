/**
 * LessonViewer.js
 * Component for displaying educational lesson content
 */

export class LessonViewer {
  constructor(container, educationManager) {
    this.container = container;
    this.educationManager = educationManager;
    this.currentContent = null;
  }

  /**
   * Load and display content for a device
   * @param {string} deviceType - Type of device
   */
  async loadDevice(deviceType) {
    this.currentContent = await this.educationManager.loadContent(deviceType);
    if (this.currentContent) {
      this.render();
    }
  }

  /**
   * Render the current section
   */
  render() {
    if (!this.currentContent) {
      this.container.innerHTML = '<p>No content loaded</p>';
      return;
    }

    const section = this.educationManager.getCurrentSection();
    if (!section) {
      this.container.innerHTML = '<p>Section not found</p>';
      return;
    }

    const isQuiz = section.id === 'quiz';
    const currentIndex = this.educationManager.currentSection;
    const totalSections = this.currentContent.sections.length;
    const progress = Math.round(((currentIndex + 1) / totalSections) * 100);

    this.container.innerHTML = `
      <div class="lesson-viewer">
        <!-- Header -->
        <div class="lesson-header">
          <div class="lesson-title-area">
            <h2>${section.title}</h2>
            ${section.duration ? `<span class="lesson-duration">⏱️ ${section.duration}</span>` : ''}
          </div>
          <div class="lesson-progress-bar">
            <div class="progress-fill" style="width: ${progress}%"></div>
          </div>
          <div class="lesson-progress-text">
            Section ${currentIndex + 1} of ${totalSections} (${progress}% complete)
          </div>
        </div>

        <!-- Content Area -->
        <div class="lesson-content">
          ${isQuiz ? this.renderQuiz(section) : this.renderContent(section)}
        </div>

        <!-- Navigation -->
        <div class="lesson-navigation">
          <button 
            class="btn-lesson-nav btn-previous" 
            ${currentIndex === 0 ? 'disabled' : ''}
            data-action="previous">
            ← Previous
          </button>
          
          <div class="lesson-nav-info">
            <span class="section-indicator">
              ${this.renderSectionIndicators(currentIndex, totalSections)}
            </span>
          </div>
          
          ${isQuiz ? `
            <button class="btn-lesson-nav btn-submit-quiz" data-action="submit-quiz">
              Submit Quiz
            </button>
          ` : `
            <button 
              class="btn-lesson-nav btn-next" 
              ${currentIndex >= totalSections - 1 ? 'disabled' : ''}
              data-action="next">
              Next →
            </button>
          `}
        </div>
      </div>
    `;

    this.attachEventListeners();
  }

  /**
   * Render regular content (non-quiz)
   * @param {Object} section - Section object
   * @returns {string} HTML string
   */
  renderContent(section) {
    return `
      <div class="lesson-text-content">
        ${section.content}
      </div>
    `;
  }

  /**
   * Render quiz content
   * @param {Object} section - Quiz section object
   * @returns {string} HTML string
   */
  renderQuiz(section) {
    if (!section.questions || section.questions.length === 0) {
      return '<p>No quiz questions available</p>';
    }

    return `
      <div class="quiz-container">
        <div class="quiz-intro">
          <h3>Test Your Knowledge</h3>
          <p>Answer all questions to complete this module. You need 70% or higher to pass.</p>
        </div>
        
        <div class="quiz-questions">
          ${section.questions.map((q, index) => this.renderQuestion(q, index)).join('')}
        </div>
      </div>
    `;
  }

  /**
   * Render a single quiz question
   * @param {Object} question - Question object
   * @param {number} index - Question index
   * @returns {string} HTML string
   */
  renderQuestion(question, index) {
    return `
      <div class="quiz-question" data-question-index="${index}">
        <div class="question-header">
          <span class="question-number">Question ${index + 1}</span>
        </div>
        <div class="question-text">${question.question}</div>
        <div class="question-options">
          ${question.options.map((option, optIndex) => `
            <label class="quiz-option">
              <input 
                type="radio" 
                name="question-${index}" 
                value="${optIndex}"
                data-question="${index}">
              <span class="option-text">${option}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `;
  }

  /**
   * Render section indicators (dots)
   * @param {number} current - Current section index
   * @param {number} total - Total sections
   * @returns {string} HTML string
   */
  renderSectionIndicators(current, total) {
    return Array.from({ length: total }, (_, i) => {
      const isActive = i === current;
      const isCompleted = i < current;
      const className = isActive ? 'active' : (isCompleted ? 'completed' : '');
      return `<span class="section-dot ${className}"></span>`;
    }).join('');
  }

  /**
   * Attach event listeners to navigation buttons
   */
  attachEventListeners() {
    const navButtons = this.container.querySelectorAll('.btn-lesson-nav');
    navButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const action = e.target.dataset.action;
        this.handleNavigation(action);
      });
    });
  }

  /**
   * Handle navigation actions
   * @param {string} action - Navigation action
   */
  handleNavigation(action) {
    switch (action) {
      case 'previous':
        if (this.educationManager.previousSection()) {
          this.render();
          this.scrollToTop();
        }
        break;
      
      case 'next':
        if (this.educationManager.nextSection()) {
          this.render();
          this.scrollToTop();
        }
        break;
      
      case 'submit-quiz':
        this.submitQuiz();
        break;
    }
  }

  /**
   * Submit quiz and show results
   */
  submitQuiz() {
    const section = this.educationManager.getCurrentSection();
    if (!section || !section.questions) return;

    // Collect answers
    const answers = [];
    let allAnswered = true;

    section.questions.forEach((_, index) => {
      const selected = this.container.querySelector(`input[name="question-${index}"]:checked`);
      if (selected) {
        answers.push(parseInt(selected.value));
      } else {
        answers.push(null);
        allAnswered = false;
      }
    });

    // Check if all questions are answered
    if (!allAnswered) {
      alert('Please answer all questions before submitting.');
      return;
    }

    // Submit to education manager
    const results = this.educationManager.submitQuiz(answers);
    
    // Show results
    this.showQuizResults(results);
  }

  /**
   * Display quiz results
   * @param {Object} results - Quiz results object
   */
  showQuizResults(results) {
    const passed = results.passed;
    const passClass = passed ? 'passed' : 'failed';

    const resultsHTML = `
      <div class="quiz-results ${passClass}">
        <div class="results-header">
          <div class="results-icon">${passed ? '🎉' : '📚'}</div>
          <h3>${passed ? 'Congratulations!' : 'Keep Learning!'}</h3>
          <div class="results-score">
            <span class="score-number">${results.score}%</span>
            <span class="score-text">${results.correctCount} of ${results.totalQuestions} correct</span>
          </div>
          <p class="results-message">
            ${passed 
              ? 'You passed! You can now move on to the next device or practice with the simulator.' 
              : 'You need 70% to pass. Review the material and try again.'}
          </p>
        </div>

        <div class="results-details">
          <h4>Question Review</h4>
          ${results.results.map((result, index) => `
            <div class="result-item ${result.isCorrect ? 'correct' : 'incorrect'}">
              <div class="result-header">
                <span class="result-icon">${result.isCorrect ? '✓' : '✗'}</span>
                <span class="result-question">Question ${index + 1}</span>
              </div>
              <p class="result-question-text">${result.question}</p>
              ${!result.isCorrect ? `
                <p class="result-your-answer">
                  <strong>Your answer:</strong> ${this.getOptionText(index, result.userAnswer)}
                </p>
                <p class="result-correct-answer">
                  <strong>Correct answer:</strong> ${this.getOptionText(index, result.correctAnswer)}
                </p>
              ` : ''}
              <p class="result-explanation">${result.explanation}</p>
            </div>
          `).join('')}
        </div>

        <div class="results-actions">
          ${passed ? `
            <button class="btn-results btn-continue" data-action="continue">
              Continue to Practice Mode →
            </button>
          ` : `
            <button class="btn-results btn-retry" data-action="retry">
              Review Material
            </button>
          `}
        </div>
      </div>
    `;

    this.container.querySelector('.lesson-content').innerHTML = resultsHTML;

    // Attach event listeners for result actions
    const actionButtons = this.container.querySelectorAll('.btn-results');
    actionButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const action = e.target.dataset.action;
        if (action === 'continue') {
          // Dispatch event to switch to practice mode
          this.container.dispatchEvent(new CustomEvent('switch-to-practice', {
            bubbles: true,
            detail: { deviceType: this.currentContent.id }
          }));
        } else if (action === 'retry') {
          // Go back to first section
          this.educationManager.goToSection(0);
          this.render();
          this.scrollToTop();
        }
      });
    });

    this.scrollToTop();
  }

  /**
   * Get option text for a question
   * @param {number} questionIndex - Question index
   * @param {number} optionIndex - Option index
   * @returns {string} Option text
   */
  getOptionText(questionIndex, optionIndex) {
    const section = this.educationManager.getCurrentSection();
    if (!section || !section.questions) return '';
    
    const question = section.questions[questionIndex];
    return question ? question.options[optionIndex] : '';
  }

  /**
   * Scroll to top of lesson viewer
   */
  scrollToTop() {
    this.container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /**
   * Get current device info
   * @returns {Object} Device info
   */
  getDeviceInfo() {
    if (!this.currentContent) return null;
    
    return {
      id: this.currentContent.id,
      title: this.currentContent.title,
      icon: this.currentContent.icon,
      description: this.currentContent.description
    };
  }

  /**
   * Destroy the lesson viewer
   */
  destroy() {
    this.container.innerHTML = '';
    this.currentContent = null;
  }
}

// Made with Bob
