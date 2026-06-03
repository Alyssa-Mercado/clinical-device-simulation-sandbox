/**
 * GuidelinesManager.js
 * Manages clinical guidelines, emergency protocols, and quick reference data
 * Provides search, filter, and bookmark functionality
 */

import { 
  AHA_GUIDELINES, 
  getGuidelinesByCategory,
  getGuidelinesByDevice,
  getGuidelinesByUrgency,
  searchGuidelines,
  getGuidelineById,
  GUIDELINE_CATEGORIES,
  URGENCY_LEVELS
} from './data/aha-guidelines.js';

import {
  EMERGENCY_PROTOCOLS,
  getProtocolsByCategory,
  getProtocolsByUrgency,
  getProtocolsByDevice,
  searchProtocols,
  getProtocolById,
  PROTOCOL_CATEGORIES
} from './data/emergency-protocols.js';

export class GuidelinesManager {
  constructor() {
    this.guidelines = AHA_GUIDELINES;
    this.protocols = EMERGENCY_PROTOCOLS;
    this.bookmarks = this.loadBookmarks();
    this.recentlyViewed = this.loadRecentlyViewed();
    this.currentView = null;
  }

  /**
   * Get all guidelines and protocols combined
   * @returns {Array} Combined array of all references
   */
  getAllReferences() {
    return [...this.guidelines, ...this.protocols];
  }

  /**
   * Search across all guidelines and protocols
   * @param {string} query - Search query
   * @returns {Array} Matching references
   */
  search(query) {
    if (!query || query.trim() === '') {
      return this.getAllReferences();
    }

    const guidelineResults = searchGuidelines(query);
    const protocolResults = searchProtocols(query);
    
    return [...guidelineResults, ...protocolResults];
  }

  /**
   * Filter by category
   * @param {string} category - Category ID
   * @returns {Array} Filtered references
   */
  filterByCategory(category) {
    const guidelineResults = getGuidelinesByCategory(category);
    const protocolResults = getProtocolsByCategory(category);
    
    return [...guidelineResults, ...protocolResults];
  }

  /**
   * Filter by device relevance
   * @param {string} deviceType - Device type
   * @returns {Array} Filtered references
   */
  filterByDevice(deviceType) {
    const guidelineResults = getGuidelinesByDevice(deviceType);
    const protocolResults = getProtocolsByDevice(deviceType);
    
    return [...guidelineResults, ...protocolResults];
  }

  /**
   * Filter by urgency level
   * @param {string} urgency - Urgency level (critical, urgent, routine, reference)
   * @returns {Array} Filtered references
   */
  filterByUrgency(urgency) {
    const guidelineResults = getGuidelinesByUrgency(urgency);
    const protocolResults = getProtocolsByUrgency(urgency);
    
    return [...guidelineResults, ...protocolResults];
  }

  /**
   * Get reference by ID
   * @param {string} id - Reference ID
   * @returns {Object|null} Reference object or null
   */
  getReferenceById(id) {
    return getGuidelineById(id) || getProtocolById(id);
  }

  /**
   * Get contextual guidelines for current device and situation
   * @param {string} deviceType - Current device type
   * @param {Object} vitalSigns - Current vital signs (optional)
   * @returns {Array} Relevant guidelines
   */
  getContextualGuidelines(deviceType, vitalSigns = null) {
    let relevant = this.filterByDevice(deviceType);

    // If vital signs provided, prioritize based on abnormalities
    if (vitalSigns) {
      const urgent = [];
      const routine = [];

      relevant.forEach(ref => {
        if (this.isUrgentForVitals(ref, vitalSigns)) {
          urgent.push(ref);
        } else {
          routine.push(ref);
        }
      });

      return [...urgent, ...routine];
    }

    // Sort by urgency
    return relevant.sort((a, b) => {
      const urgencyOrder = { critical: 0, urgent: 1, routine: 2, reference: 3 };
      return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
    });
  }

  /**
   * Check if guideline is urgent based on vital signs
   * @param {Object} reference - Guideline/protocol object
   * @param {Object} vitalSigns - Vital signs object
   * @returns {boolean} True if urgent
   */
  isUrgentForVitals(reference, vitalSigns) {
    // Check for critical vital signs
    if (vitalSigns.heartRate < 40 || vitalSigns.heartRate > 150) {
      return reference.tags?.includes('bradycardia') || 
             reference.tags?.includes('tachycardia') ||
             reference.tags?.includes('ACLS');
    }

    if (vitalSigns.systolicBP > 180 || vitalSigns.systolicBP < 90) {
      return reference.category === 'emergency' ||
             reference.tags?.includes('hypertension') ||
             reference.tags?.includes('hypotension');
    }

    if (vitalSigns.glucose < 70 || vitalSigns.glucose > 250) {
      return reference.tags?.includes('glucose') ||
             reference.tags?.includes('diabetes') ||
             reference.tags?.includes('hypoglycemia');
    }

    return false;
  }

  /**
   * Add bookmark
   * @param {string} id - Reference ID
   * @returns {boolean} Success status
   */
  addBookmark(id) {
    if (!this.bookmarks.includes(id)) {
      this.bookmarks.push(id);
      this.saveBookmarks();
      return true;
    }
    return false;
  }

  /**
   * Remove bookmark
   * @param {string} id - Reference ID
   * @returns {boolean} Success status
   */
  removeBookmark(id) {
    const index = this.bookmarks.indexOf(id);
    if (index > -1) {
      this.bookmarks.splice(index, 1);
      this.saveBookmarks();
      return true;
    }
    return false;
  }

  /**
   * Check if reference is bookmarked
   * @param {string} id - Reference ID
   * @returns {boolean} True if bookmarked
   */
  isBookmarked(id) {
    return this.bookmarks.includes(id);
  }

  /**
   * Get all bookmarked references
   * @returns {Array} Bookmarked references
   */
  getBookmarks() {
    return this.bookmarks
      .map(id => this.getReferenceById(id))
      .filter(ref => ref !== null);
  }

  /**
   * Add to recently viewed
   * @param {string} id - Reference ID
   */
  addToRecentlyViewed(id) {
    // Remove if already exists
    const index = this.recentlyViewed.indexOf(id);
    if (index > -1) {
      this.recentlyViewed.splice(index, 1);
    }

    // Add to beginning
    this.recentlyViewed.unshift(id);

    // Keep only last 10
    if (this.recentlyViewed.length > 10) {
      this.recentlyViewed = this.recentlyViewed.slice(0, 10);
    }

    this.saveRecentlyViewed();
  }

  /**
   * Get recently viewed references
   * @param {number} limit - Maximum number to return
   * @returns {Array} Recently viewed references
   */
  getRecentlyViewed(limit = 5) {
    return this.recentlyViewed
      .slice(0, limit)
      .map(id => this.getReferenceById(id))
      .filter(ref => ref !== null);
  }

  /**
   * Get all categories (combined)
   * @returns {Array} All categories
   */
  getAllCategories() {
    return [...GUIDELINE_CATEGORIES, ...PROTOCOL_CATEGORIES];
  }

  /**
   * Get urgency levels
   * @returns {Array} Urgency levels
   */
  getUrgencyLevels() {
    return URGENCY_LEVELS;
  }

  /**
   * Get statistics
   * @returns {Object} Statistics object
   */
  getStatistics() {
    return {
      totalGuidelines: this.guidelines.length,
      totalProtocols: this.protocols.length,
      totalReferences: this.getAllReferences().length,
      bookmarksCount: this.bookmarks.length,
      categoriesCount: this.getAllCategories().length,
      byUrgency: {
        critical: this.filterByUrgency('critical').length,
        urgent: this.filterByUrgency('urgent').length,
        routine: this.filterByUrgency('routine').length,
        reference: this.filterByUrgency('reference').length
      },
      byCategory: this.getAllCategories().reduce((acc, cat) => {
        acc[cat.id] = this.filterByCategory(cat.id).length;
        return acc;
      }, {})
    };
  }

  /**
   * Export reference as text
   * @param {string} id - Reference ID
   * @returns {string} Formatted text
   */
  exportAsText(id) {
    const ref = this.getReferenceById(id);
    if (!ref) return '';

    let text = `${ref.title}\n`;
    text += `${'='.repeat(ref.title.length)}\n\n`;
    text += `Organization: ${ref.organization}\n`;
    text += `Year: ${ref.year}\n`;
    text += `Category: ${ref.category}\n`;
    text += `Urgency: ${ref.urgency}\n\n`;
    text += `Summary:\n${ref.summary}\n\n`;
    
    if (ref.content) {
      text += `Content:\n`;
      text += JSON.stringify(ref.content, null, 2);
    }

    if (ref.references) {
      text += `\n\nReferences:\n`;
      ref.references.forEach(r => {
        text += `- ${r}\n`;
      });
    }

    return text;
  }

  /**
   * Export reference as JSON
   * @param {string} id - Reference ID
   * @returns {string} JSON string
   */
  exportAsJSON(id) {
    const ref = this.getReferenceById(id);
    return JSON.stringify(ref, null, 2);
  }

  /**
   * Print reference
   * @param {string} id - Reference ID
   */
  printReference(id) {
    const text = this.exportAsText(id);
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Clinical Guideline</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            pre { white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <pre>${text}</pre>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  }

  /**
   * Load bookmarks from localStorage
   * @returns {Array} Bookmarks array
   */
  loadBookmarks() {
    try {
      const saved = localStorage.getItem('guidelines_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Failed to load bookmarks:', error);
      return [];
    }
  }

  /**
   * Save bookmarks to localStorage
   */
  saveBookmarks() {
    try {
      localStorage.setItem('guidelines_bookmarks', JSON.stringify(this.bookmarks));
    } catch (error) {
      console.error('Failed to save bookmarks:', error);
    }
  }

  /**
   * Load recently viewed from localStorage
   * @returns {Array} Recently viewed array
   */
  loadRecentlyViewed() {
    try {
      const saved = localStorage.getItem('guidelines_recently_viewed');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Failed to load recently viewed:', error);
      return [];
    }
  }

  /**
   * Save recently viewed to localStorage
   */
  saveRecentlyViewed() {
    try {
      localStorage.setItem('guidelines_recently_viewed', JSON.stringify(this.recentlyViewed));
    } catch (error) {
      console.error('Failed to save recently viewed:', error);
    }
  }

  /**
   * Clear all bookmarks
   */
  clearBookmarks() {
    this.bookmarks = [];
    this.saveBookmarks();
  }

  /**
   * Clear recently viewed
   */
  clearRecentlyViewed() {
    this.recentlyViewed = [];
    this.saveRecentlyViewed();
  }
}

// Made with Bob