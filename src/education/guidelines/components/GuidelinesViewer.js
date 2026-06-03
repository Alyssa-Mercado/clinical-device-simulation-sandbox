/**
 * GuidelinesViewer.js
 * Component for displaying and interacting with clinical guidelines
 * Provides search, filter, bookmark, and detailed view functionality
 */

export class GuidelinesViewer {
  constructor(container, guidelinesManager) {
    this.container = container;
    this.manager = guidelinesManager;
    this.currentFilter = {
      search: '',
      category: 'all',
      urgency: 'all',
      device: 'all'
    };
    this.currentView = 'list'; // 'list' or 'detail'
    this.currentReference = null;
  }

  /**
   * Render the guidelines viewer
   */
  render() {
    try {
      console.log('GuidelinesViewer.render() called, currentView:', this.currentView);
      if (this.currentView === 'detail' && this.currentReference) {
        this.renderDetail();
      } else {
        this.renderList();
      }
      console.log('GuidelinesViewer.render() completed successfully');
    } catch (error) {
      console.error('Error in GuidelinesViewer.render():', error);
      this.container.innerHTML = `
        <div style="padding: 20px; color: red;">
          <h3>Error loading guidelines</h3>
          <p>${error.message}</p>
          <pre>${error.stack}</pre>
        </div>
      `;
    }
  }

  /**
   * Render list view with search and filters
   */
  renderList() {
    console.log('GuidelinesViewer.renderList() called - rendering LIST VIEW');
    
    try {
      const references = this.getFilteredReferences();
      console.log('Filtered references:', references.length, references);
      
      const stats = this.manager.getStatistics();
      console.log('Statistics:', stats);
      
      const categories = this.manager.getAllCategories();
      console.log('Categories:', categories.length);
      
      const urgencyLevels = this.manager.getUrgencyLevels();
      console.log('Urgency levels:', urgencyLevels.length);

    this.container.innerHTML = `
      <div class="guidelines-viewer">
        <!-- Header -->
        <div class="guidelines-header">
          <h2>📚 Clinical Guidelines & Protocols</h2>
          <div class="guidelines-stats">
            <span class="stat-badge">${stats.totalReferences} Total</span>
            <span class="stat-badge critical">${stats.byUrgency.critical} Critical</span>
            <span class="stat-badge urgent">${stats.byUrgency.urgent} Urgent</span>
            <span class="stat-badge bookmarks">${stats.bookmarksCount} Bookmarked</span>
          </div>
        </div>

        <!-- Search Bar -->
        <div class="guidelines-search">
          <div class="search-input-wrapper">
            <span class="search-icon">🔍</span>
            <input 
              type="text" 
              class="search-input" 
              placeholder="Search guidelines, protocols, medications..."
              value="${this.currentFilter.search}"
              id="guidelines-search-input">
            ${this.currentFilter.search ? `
              <button class="search-clear" id="clear-search">✕</button>
            ` : ''}
          </div>
        </div>

        <!-- Filters -->
        <div class="guidelines-filters">
          <div class="filter-group">
            <label>Category:</label>
            <select class="filter-select" id="filter-category">
              <option value="all">All Categories</option>
              ${categories.map(cat => `
                <option value="${cat.id}" ${this.currentFilter.category === cat.id ? 'selected' : ''}>
                  ${cat.icon} ${cat.name}
                </option>
              `).join('')}
            </select>
          </div>

          <div class="filter-group">
            <label>Urgency:</label>
            <select class="filter-select" id="filter-urgency">
              <option value="all">All Levels</option>
              ${urgencyLevels.map(level => `
                <option value="${level.id}" ${this.currentFilter.urgency === level.id ? 'selected' : ''}>
                  ${level.name}
                </option>
              `).join('')}
            </select>
          </div>

          <div class="filter-group">
            <label>Device:</label>
            <select class="filter-select" id="filter-device">
              <option value="all">All Devices</option>
              <option value="patientMonitor" ${this.currentFilter.device === 'patientMonitor' ? 'selected' : ''}>Patient Monitor</option>
              <option value="glucoseMonitor" ${this.currentFilter.device === 'glucoseMonitor' ? 'selected' : ''}>Glucose Monitor</option>
              <option value="ecgPatch" ${this.currentFilter.device === 'ecgPatch' ? 'selected' : ''}>ECG Patch</option>
              <option value="bpCuff" ${this.currentFilter.device === 'bpCuff' ? 'selected' : ''}>BP Cuff</option>
              <option value="pacemaker" ${this.currentFilter.device === 'pacemaker' ? 'selected' : ''}>Pacemaker</option>
            </select>
          </div>

          <button class="filter-reset" id="reset-filters">Reset Filters</button>
        </div>

        <!-- Quick Access Tabs -->
        <div class="guidelines-tabs">
          <button class="tab-btn active" data-tab="all">All (${references.length})</button>
          <button class="tab-btn" data-tab="bookmarks">Bookmarks (${this.manager.getBookmarks().length})</button>
          <button class="tab-btn" data-tab="recent">Recent (${this.manager.getRecentlyViewed().length})</button>
        </div>

        <!-- Results -->
        <div class="guidelines-results">
          ${references.length > 0 ? `
            <div class="results-count">${references.length} guideline${references.length !== 1 ? 's' : ''} found</div>
            <div class="guidelines-list">
              ${references.map(ref => this.renderReferenceCard(ref)).join('')}
            </div>
          ` : `
            <div class="no-results">
              <div class="no-results-icon">📋</div>
              <h3>No guidelines found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          `}
        </div>
      </div>
    `;

      this.attachListEventListeners();
      console.log('GuidelinesViewer.renderList() completed successfully');
    } catch (error) {
      console.error('Error in GuidelinesViewer.renderList():', error);
      this.container.innerHTML = `
        <div style="padding: 20px; color: red; background: white;">
          <h3>Error loading guidelines list</h3>
          <p>${error.message}</p>
          <pre style="background: #f5f5f5; padding: 10px; overflow: auto;">${error.stack}</pre>
        </div>
      `;
    }
  }

  /**
   * Render a reference card
   * @param {Object} ref - Reference object
   * @returns {string} HTML string
   */
  renderReferenceCard(ref) {
    const isBookmarked = this.manager.isBookmarked(ref.id);
    const urgencyLevel = this.manager.getUrgencyLevels().find(l => l.id === ref.urgency);
    const urgencyColor = urgencyLevel ? urgencyLevel.color : '#64748b';

    return `
      <div class="guideline-card" data-id="${ref.id}">
        <div class="card-header">
          <div class="card-title-row">
            <h3 class="card-title">${ref.title}</h3>
            <button class="bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" 
                    data-id="${ref.id}" 
                    title="${isBookmarked ? 'Remove bookmark' : 'Add bookmark'}">
              ${isBookmarked ? '★' : '☆'}
            </button>
          </div>
          <div class="card-meta">
            <span class="meta-badge" style="background-color: ${urgencyColor}20; color: ${urgencyColor}">
              ${ref.urgency.toUpperCase()}
            </span>
            <span class="meta-badge">${ref.organization}</span>
            <span class="meta-badge">${ref.year}</span>
            ${ref.timeframe ? `<span class="meta-badge time">⏱️ ${ref.timeframe}</span>` : ''}
          </div>
        </div>

        <div class="card-body">
          <p class="card-summary">${ref.summary}</p>
          
          ${ref.tags && ref.tags.length > 0 ? `
            <div class="card-tags">
              ${ref.tags.slice(0, 4).map(tag => `
                <span class="tag">${tag}</span>
              `).join('')}
              ${ref.tags.length > 4 ? `<span class="tag">+${ref.tags.length - 4} more</span>` : ''}
            </div>
          ` : ''}
        </div>

        <div class="card-footer">
          <button class="card-btn view-btn" data-id="${ref.id}">
            View Details →
          </button>
          <div class="card-actions">
            <button class="icon-btn" data-action="export" data-id="${ref.id}" title="Export">
              📄
            </button>
            <button class="icon-btn" data-action="print" data-id="${ref.id}" title="Print">
              🖨️
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Render detail view for a specific reference
   */
  renderDetail() {
    if (!this.currentReference) {
      this.currentView = 'list';
      this.render();
      return;
    }

    const ref = this.currentReference;
    const isBookmarked = this.manager.isBookmarked(ref.id);
    const urgencyLevel = this.manager.getUrgencyLevels().find(l => l.id === ref.urgency);

    this.container.innerHTML = `
      <div class="guidelines-detail">
        <!-- Back Button -->
        <button class="back-btn" id="back-to-list">
          ← Back to Guidelines
        </button>

        <!-- Header -->
        <div class="detail-header">
          <div class="detail-title-row">
            <h1>${ref.title}</h1>
            <button class="bookmark-btn-large ${isBookmarked ? 'bookmarked' : ''}" 
                    data-id="${ref.id}">
              ${isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
            </button>
          </div>

          <div class="detail-meta">
            <span class="meta-badge large" style="background-color: ${urgencyLevel.color}20; color: ${urgencyLevel.color}">
              ${ref.urgency.toUpperCase()}
            </span>
            <span class="meta-badge large">${ref.organization} ${ref.year}</span>
            ${ref.timeframe ? `<span class="meta-badge large time">⏱️ ${ref.timeframe}</span>` : ''}
          </div>

          <p class="detail-summary">${ref.summary}</p>

          ${ref.deviceRelevance && ref.deviceRelevance.length > 0 ? `
            <div class="detail-devices">
              <strong>Relevant Devices:</strong>
              ${ref.deviceRelevance.map(d => `<span class="device-badge">${this.formatDeviceName(d)}</span>`).join('')}
            </div>
          ` : ''}
        </div>

        <!-- Content -->
        <div class="detail-content">
          ${this.renderDetailContent(ref.content)}
        </div>

        <!-- References -->
        ${ref.references && ref.references.length > 0 ? `
          <div class="detail-references">
            <h3>📚 References</h3>
            <ul>
              ${ref.references.map(r => `<li>${r}</li>`).join('')}
            </ul>
          </div>
        ` : ''}

        <!-- Actions -->
        <div class="detail-actions">
          <button class="action-btn" id="export-text">
            📄 Export as Text
          </button>
          <button class="action-btn" id="export-json">
            💾 Export as JSON
          </button>
          <button class="action-btn" id="print-guideline">
            🖨️ Print
          </button>
        </div>
      </div>
    `;

    // Mark as recently viewed
    this.manager.addToRecentlyViewed(ref.id);

    this.attachDetailEventListeners();
  }

  /**
   * Render detail content based on structure
   * @param {Object} content - Content object
   * @returns {string} HTML string
   */
  renderDetailContent(content) {
    if (!content) return '<p>No detailed content available.</p>';

    let html = '';

    // Handle different content structures
    if (content.sections) {
      content.sections.forEach(section => {
        html += `<div class="content-section">`;
        html += `<h3>${section.title}</h3>`;
        
        if (section.data) {
          html += `<div class="data-table">`;
          section.data.forEach(item => {
            html += `<div class="data-row">`;
            Object.entries(item).forEach(([key, value]) => {
              html += `<div class="data-cell"><strong>${key}:</strong> ${value}</div>`;
            });
            html += `</div>`;
          });
          html += `</div>`;
        }
        
        html += `</div>`;
      });
    }

    if (content.algorithm) {
      html += `<div class="content-section">`;
      html += `<h3>Algorithm Steps</h3>`;
      html += `<div class="algorithm-steps">`;
      content.algorithm.forEach(step => {
        html += `
          <div class="algorithm-step">
            <div class="step-number">Step ${step.step}</div>
            ${step.condition ? `<div class="step-condition">${step.condition}</div>` : ''}
            <div class="step-action"><strong>${step.action}</strong></div>
            <div class="step-details">${step.details.replace(/\n/g, '<br>')}</div>
          </div>
        `;
      });
      html += `</div></div>`;
    }

    if (content.medications) {
      html += `<div class="content-section">`;
      html += `<h3>💊 Medications</h3>`;
      html += `<div class="medications-list">`;
      content.medications.forEach(med => {
        html += `
          <div class="medication-card">
            <h4>${med.drug}</h4>
            <p><strong>Dose:</strong> ${med.dose}</p>
            <p><strong>Frequency:</strong> ${med.frequency}</p>
            <p><strong>Indication:</strong> ${med.indication}</p>
          </div>
        `;
      });
      html += `</div></div>`;
    }

    // Add more content type handlers as needed
    if (content.immediateActions) {
      html += this.renderContentList('Immediate Actions', content.immediateActions);
    }

    if (content.assessment) {
      html += this.renderContentList('Assessment', content.assessment);
    }

    if (content.treatment) {
      html += this.renderContentList('Treatment', content.treatment);
    }

    return html;
  }

  /**
   * Render a simple list (helper for detail content)
   * @param {string} title - Section title
   * @param {Array} items - List items
   * @returns {string} HTML string
   */
  renderContentList(title, items) {
    if (!items || !Array.isArray(items)) {
      console.warn('renderContentList called with invalid items:', items);
      return `
        <div class="content-section">
          <h3>${title}</h3>
          <p>No items available</p>
        </div>
      `;
    }
    
    return `
      <div class="content-section">
        <h3>${title}</h3>
        <ul class="content-list">
          ${items.map(item => `<li>${typeof item === 'string' ? item : JSON.stringify(item)}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  /**
   * Get filtered references based on current filters
   * @returns {Array} Filtered references
   */
  getFilteredReferences() {
    let references = this.manager.getAllReferences();

    // Apply search
    if (this.currentFilter.search) {
      references = this.manager.search(this.currentFilter.search);
    }

    // Apply category filter
    if (this.currentFilter.category !== 'all') {
      references = references.filter(ref => ref.category === this.currentFilter.category);
    }

    // Apply urgency filter
    if (this.currentFilter.urgency !== 'all') {
      references = references.filter(ref => ref.urgency === this.currentFilter.urgency);
    }

    // Apply device filter
    if (this.currentFilter.device !== 'all') {
      references = references.filter(ref => 
        ref.deviceRelevance && ref.deviceRelevance.includes(this.currentFilter.device)
      );
    }

    return references;
  }

  /**
   * Attach event listeners for list view
   */
  attachListEventListeners() {
    // Search input
    const searchInput = document.getElementById('guidelines-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.currentFilter.search = e.target.value;
        this.render();
      });
    }

    // Clear search
    const clearBtn = document.getElementById('clear-search');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        this.currentFilter.search = '';
        this.render();
      });
    }

    // Filter selects
    ['category', 'urgency', 'device'].forEach(filterType => {
      const select = document.getElementById(`filter-${filterType}`);
      if (select) {
        select.addEventListener('change', (e) => {
          this.currentFilter[filterType] = e.target.value;
          this.render();
        });
      }
    });

    // Reset filters
    const resetBtn = document.getElementById('reset-filters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.currentFilter = { search: '', category: 'all', urgency: 'all', device: 'all' };
        this.render();
      });
    }

    // View buttons
    this.container.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        this.showDetail(id);
      });
    });

    // Bookmark buttons
    this.container.querySelectorAll('.bookmark-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = e.target.dataset.id;
        this.toggleBookmark(id);
      });
    });

    // Action buttons
    this.container.querySelectorAll('.icon-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = e.target.dataset.action;
        const id = e.target.dataset.id;
        this.handleAction(action, id);
      });
    });
  }

  /**
   * Attach event listeners for detail view
   */
  attachDetailEventListeners() {
    // Back button
    const backBtn = document.getElementById('back-to-list');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        this.currentView = 'list';
        this.currentReference = null;
        this.render();
      });
    }

    // Bookmark button
    const bookmarkBtn = this.container.querySelector('.bookmark-btn-large');
    if (bookmarkBtn) {
      bookmarkBtn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        this.toggleBookmark(id);
      });
    }

    // Export/Print buttons
    const exportTextBtn = document.getElementById('export-text');
    if (exportTextBtn) {
      exportTextBtn.addEventListener('click', () => {
        this.handleAction('export', this.currentReference.id);
      });
    }

    const exportJsonBtn = document.getElementById('export-json');
    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', () => {
        const json = this.manager.exportAsJSON(this.currentReference.id);
        this.downloadFile(json, `${this.currentReference.id}.json`, 'application/json');
      });
    }

    const printBtn = document.getElementById('print-guideline');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        this.handleAction('print', this.currentReference.id);
      });
    }
  }

  /**
   * Show detail view for a reference
   * @param {string} id - Reference ID
   */
  showDetail(id) {
    this.currentReference = this.manager.getReferenceById(id);
    this.currentView = 'detail';
    this.render();
    this.container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /**
   * Toggle bookmark
   * @param {string} id - Reference ID
   */
  toggleBookmark(id) {
    if (this.manager.isBookmarked(id)) {
      this.manager.removeBookmark(id);
    } else {
      this.manager.addBookmark(id);
    }
    this.render();
  }

  /**
   * Handle action buttons
   * @param {string} action - Action type
   * @param {string} id - Reference ID
   */
  handleAction(action, id) {
    switch (action) {
      case 'export':
        const text = this.manager.exportAsText(id);
        this.downloadFile(text, `${id}.txt`, 'text/plain');
        break;
      case 'print':
        this.manager.printReference(id);
        break;
    }
  }

  /**
   * Download file
   * @param {string} content - File content
   * @param {string} filename - File name
   * @param {string} mimeType - MIME type
   */
  downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  /**
   * Format device name for display
   * @param {string} deviceType - Device type
   * @returns {string} Formatted name
   */
  formatDeviceName(deviceType) {
    const names = {
      patientMonitor: 'Patient Monitor',
      glucoseMonitor: 'Glucose Monitor',
      ecgPatch: 'ECG Patch',
      bpCuff: 'BP Cuff',
      pacemaker: 'Pacemaker'
    };
    return names[deviceType] || deviceType;
  }

  /**
   * Destroy the viewer
   */
  destroy() {
    this.container.innerHTML = '';
  }
}

// Made with Bob