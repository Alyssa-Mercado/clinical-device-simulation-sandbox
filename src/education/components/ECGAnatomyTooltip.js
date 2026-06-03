/**
 * ECGAnatomyTooltip.js
 * Displays tooltips and detailed modals for ECG components
 * Provides educational information when users interact with the ECG
 */

export class ECGAnatomyTooltip {
  constructor(container) {
    this.container = container;
    this.tooltip = null;
    this.modal = null;
    this.currentComponent = null;
    
    this.createTooltipElement();
    this.createModalElement();
  }

  /**
   * Create the tooltip element
   */
  createTooltipElement() {
    this.tooltip = document.createElement('div');
    this.tooltip.className = 'ecg-tooltip';
    this.tooltip.style.display = 'none';
    this.container.appendChild(this.tooltip);
  }

  /**
   * Create the modal element
   */
  createModalElement() {
    this.modal = document.createElement('div');
    this.modal.className = 'ecg-modal-overlay';
    this.modal.style.display = 'none';
    this.modal.innerHTML = `
      <div class="ecg-modal">
        <div class="ecg-modal-header">
          <h3 class="ecg-modal-title"></h3>
          <button class="ecg-modal-close" aria-label="Close">&times;</button>
        </div>
        <div class="ecg-modal-content"></div>
      </div>
    `;
    document.body.appendChild(this.modal);
    
    // Close button handler
    const closeBtn = this.modal.querySelector('.ecg-modal-close');
    closeBtn.addEventListener('click', () => this.hideModal());
    
    // Click outside to close
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) {
        this.hideModal();
      }
    });
    
    // ESC key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.style.display === 'flex') {
        this.hideModal();
      }
    });
  }

  /**
   * Show tooltip for a component
   * @param {Object} component - Component data
   * @param {number} x - X position
   * @param {number} y - Y position
   */
  showTooltip(component, x, y) {
    if (!component) {
      this.hideTooltip();
      return;
    }
    
    this.currentComponent = component;
    
    // Create tooltip content
    const content = `
      <div class="ecg-tooltip-header" style="border-left: 4px solid ${component.color}">
        <strong>${component.name}</strong>
      </div>
      <div class="ecg-tooltip-body">
        <p>${component.shortDescription}</p>
        <div class="ecg-tooltip-details">
          <div><strong>Duration:</strong> ${component.normalDuration}</div>
          ${component.normalAmplitude !== 'N/A (interval measurement)' ? 
            `<div><strong>Amplitude:</strong> ${component.normalAmplitude}</div>` : ''}
        </div>
        <div class="ecg-tooltip-hint">
          💡 Click for detailed information
        </div>
      </div>
    `;
    
    this.tooltip.innerHTML = content;
    this.tooltip.style.display = 'block';
    
    // Position tooltip
    this.positionTooltip(x, y);
  }

  /**
   * Position tooltip near cursor
   * @param {number} x - X position
   * @param {number} y - Y position
   */
  positionTooltip(x, y) {
    const tooltipRect = this.tooltip.getBoundingClientRect();
    const containerRect = this.container.getBoundingClientRect();
    
    // Calculate position relative to container
    let left = x - containerRect.left + 15;
    let top = y - containerRect.top + 15;
    
    // Adjust if tooltip would go off screen
    if (left + tooltipRect.width > containerRect.width) {
      left = x - containerRect.left - tooltipRect.width - 15;
    }
    
    if (top + tooltipRect.height > containerRect.height) {
      top = y - containerRect.top - tooltipRect.height - 15;
    }
    
    this.tooltip.style.left = `${left}px`;
    this.tooltip.style.top = `${top}px`;
  }

  /**
   * Hide tooltip
   */
  hideTooltip() {
    this.tooltip.style.display = 'none';
  }

  /**
   * Show detailed modal for a component
   * @param {Object} component - Component data
   */
  showModal(component) {
    if (!component) return;
    
    this.currentComponent = component;
    
    // Set modal title
    const title = this.modal.querySelector('.ecg-modal-title');
    title.textContent = component.name;
    title.style.borderLeft = `4px solid ${component.color}`;
    
    // Create modal content
    const content = this.createModalContent(component);
    const contentDiv = this.modal.querySelector('.ecg-modal-content');
    contentDiv.innerHTML = content;
    
    // Show modal
    this.modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  /**
   * Create detailed modal content
   * @param {Object} component - Component data
   * @returns {string} HTML content
   */
  createModalContent(component) {
    return `
      <div class="ecg-modal-section">
        <h4>📖 Description</h4>
        <p>${component.description}</p>
      </div>

      <div class="ecg-modal-section">
        <h4>📏 Normal Values</h4>
        <div class="ecg-modal-grid">
          <div class="ecg-modal-card">
            <strong>Duration</strong>
            <p>${component.normalDuration}</p>
          </div>
          <div class="ecg-modal-card">
            <strong>Amplitude</strong>
            <p>${component.normalAmplitude}</p>
          </div>
          <div class="ecg-modal-card">
            <strong>Morphology</strong>
            <p>${component.normalMorphology}</p>
          </div>
        </div>
      </div>

      <div class="ecg-modal-section">
        <h4>🏥 Clinical Significance</h4>
        <div class="ecg-modal-clinical">
          ${component.clinicalSignificance}
        </div>
      </div>

      ${component.abnormalPatterns && component.abnormalPatterns.length > 0 ? `
        <div class="ecg-modal-section">
          <h4>⚠️ Abnormal Patterns</h4>
          <div class="ecg-modal-patterns">
            ${component.abnormalPatterns.map(pattern => `
              <div class="ecg-pattern-card">
                <div class="ecg-pattern-header">
                  <strong>${pattern.name}</strong>
                </div>
                <div class="ecg-pattern-body">
                  <p><strong>Cause:</strong> ${pattern.cause}</p>
                  <p><strong>Appearance:</strong> ${pattern.appearance}</p>
                  <p><strong>Associated Conditions:</strong></p>
                  <ul>
                    ${pattern.conditions.map(cond => `<li>${cond}</li>`).join('')}
                  </ul>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${component.relatedConditions && component.relatedConditions.length > 0 ? `
        <div class="ecg-modal-section">
          <h4>🔗 Related Conditions</h4>
          <div class="ecg-modal-tags">
            ${component.relatedConditions.map(cond => 
              `<span class="ecg-condition-tag">${cond}</span>`
            ).join('')}
          </div>
        </div>
      ` : ''}

      ${component.measurements && component.measurements.length > 0 ? `
        <div class="ecg-modal-section">
          <h4>📐 How to Measure</h4>
          <div class="ecg-modal-measurements">
            ${component.measurements.map(measurement => `
              <div class="ecg-measurement-card">
                <strong>${measurement.name}</strong>
                <p><em>Method:</em> ${measurement.method}</p>
                <p><em>Normal:</em> ${measurement.normal}</p>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="ecg-modal-footer">
        <div class="ecg-modal-tip">
          💡 <strong>Tip:</strong> Always correlate ECG findings with clinical presentation and patient history.
        </div>
      </div>
    `;
  }

  /**
   * Hide modal
   */
  hideModal() {
    this.modal.style.display = 'none';
    document.body.style.overflow = ''; // Restore scrolling
  }

  /**
   * Update tooltip position (for mouse move)
   * @param {number} x - X position
   * @param {number} y - Y position
   */
  updateTooltipPosition(x, y) {
    if (this.tooltip.style.display === 'block') {
      this.positionTooltip(x, y);
    }
  }

  /**
   * Get current component
   * @returns {Object|null} Current component or null
   */
  getCurrentComponent() {
    return this.currentComponent;
  }

  /**
   * Check if modal is open
   * @returns {boolean} True if modal is open
   */
  isModalOpen() {
    return this.modal.style.display === 'flex';
  }

  /**
   * Destroy tooltip and modal
   */
  destroy() {
    if (this.tooltip && this.tooltip.parentNode) {
      this.tooltip.parentNode.removeChild(this.tooltip);
    }
    if (this.modal && this.modal.parentNode) {
      this.modal.parentNode.removeChild(this.modal);
    }
    this.tooltip = null;
    this.modal = null;
    this.currentComponent = null;
  }
}

// Made with Bob