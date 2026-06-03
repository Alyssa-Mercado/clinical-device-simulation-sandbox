/**
 * ECGWaveAnnotator.js
 * Handles detection of which ECG component the user is interacting with
 * Provides hit testing and region management for clickable ECG areas
 */

import { ECG_ANATOMY_DATA } from '../data/ecg-anatomy-data.js';

export class ECGWaveAnnotator {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.components = ECG_ANATOMY_DATA.waveComponents;
    this.hoveredComponent = null;
    this.selectedComponent = null;
    this.ecgComplexes = []; // Store multiple ECG complexes for realistic display
    
    // Calculate regions based on canvas size
    this.calculateRegions();
  }

  /**
   * Calculate clickable regions for ECG components
   * Creates multiple ECG complexes across the canvas
   */
  calculateRegions() {
    const canvasWidth = this.canvas.width;
    const canvasHeight = this.canvas.height;
    const baseline = canvasHeight / 2;
    
    // Number of ECG complexes to display
    const numComplexes = 3;
    const complexWidth = canvasWidth / numComplexes;
    
    this.ecgComplexes = [];
    
    for (let i = 0; i < numComplexes; i++) {
      const offsetX = i * complexWidth + 50;
      const complex = {
        offsetX: offsetX,
        components: this.calculateComplexRegions(offsetX, baseline)
      };
      this.ecgComplexes.push(complex);
    }
  }

  /**
   * Calculate regions for a single ECG complex
   * @param {number} offsetX - X offset for this complex
   * @param {number} baseline - Y position of baseline
   * @returns {Array} Array of component regions
   */
  calculateComplexRegions(offsetX, baseline) {
    const regions = [];
    
    // P Wave
    regions.push({
      id: 'p-wave',
      name: 'P Wave',
      path: this.createPWavePath(offsetX, baseline),
      bounds: {
        x: offsetX,
        y: baseline - 30,
        width: 40,
        height: 50
      }
    });
    
    // PR Interval (horizontal line)
    regions.push({
      id: 'pr-interval',
      name: 'PR Interval',
      path: this.createPRIntervalPath(offsetX, baseline),
      bounds: {
        x: offsetX,
        y: baseline - 5,
        width: 90,
        height: 10
      }
    });
    
    // QRS Complex
    regions.push({
      id: 'qrs-complex',
      name: 'QRS Complex',
      path: this.createQRSPath(offsetX + 90, baseline),
      bounds: {
        x: offsetX + 90,
        y: baseline - 80,
        width: 50,
        height: 140
      }
    });
    
    // ST Segment
    regions.push({
      id: 'st-segment',
      name: 'ST Segment',
      path: this.createSTSegmentPath(offsetX + 140, baseline),
      bounds: {
        x: offsetX + 140,
        y: baseline - 5,
        width: 60,
        height: 10
      }
    });
    
    // T Wave
    regions.push({
      id: 't-wave',
      name: 'T Wave',
      path: this.createTWavePath(offsetX + 200, baseline),
      bounds: {
        x: offsetX + 200,
        y: baseline - 50,
        width: 60,
        height: 70
      }
    });
    
    // QT Interval (spans from QRS to end of T wave)
    regions.push({
      id: 'qt-interval',
      name: 'QT Interval',
      path: this.createQTIntervalPath(offsetX + 90, baseline),
      bounds: {
        x: offsetX + 90,
        y: baseline + 40,
        width: 170,
        height: 10
      }
    });
    
    return regions;
  }

  /**
   * Create path for P wave
   */
  createPWavePath(x, y) {
    const path = new Path2D();
    path.moveTo(x, y);
    path.quadraticCurveTo(x + 20, y - 25, x + 40, y);
    return path;
  }

  /**
   * Create path for PR interval
   */
  createPRIntervalPath(x, y) {
    const path = new Path2D();
    path.rect(x, y - 5, 90, 10);
    return path;
  }

  /**
   * Create path for QRS complex
   */
  createQRSPath(x, y) {
    const path = new Path2D();
    // Q wave (small downward deflection)
    path.moveTo(x, y);
    path.lineTo(x + 5, y + 15);
    // R wave (tall upward spike)
    path.lineTo(x + 25, y - 70);
    // S wave (downward deflection)
    path.lineTo(x + 45, y + 20);
    path.lineTo(x + 50, y);
    // Close the path for hit detection
    path.lineTo(x + 50, y + 60);
    path.lineTo(x, y + 60);
    path.closePath();
    return path;
  }

  /**
   * Create path for ST segment
   */
  createSTSegmentPath(x, y) {
    const path = new Path2D();
    path.rect(x, y - 5, 60, 10);
    return path;
  }

  /**
   * Create path for T wave
   */
  createTWavePath(x, y) {
    const path = new Path2D();
    path.moveTo(x, y);
    path.quadraticCurveTo(x + 30, y - 45, x + 60, y);
    // Add area for hit detection
    path.lineTo(x + 60, y + 20);
    path.lineTo(x, y + 20);
    path.closePath();
    return path;
  }

  /**
   * Create path for QT interval
   */
  createQTIntervalPath(x, y) {
    const path = new Path2D();
    path.rect(x, y + 40, 170, 10);
    return path;
  }

  /**
   * Test if a point is inside any component region
   * @param {number} x - X coordinate
   * @param {number} y - Y coordinate
   * @returns {Object|null} Component data if hit, null otherwise
   */
  hitTest(x, y) {
    // Test each ECG complex
    for (const complex of this.ecgComplexes) {
      // Test each component in the complex
      for (const region of complex.components) {
        // First do a quick bounds check
        if (this.isPointInBounds(x, y, region.bounds)) {
          // Then do precise path check
          if (this.ctx.isPointInPath(region.path, x, y)) {
            // Return the full component data
            const componentData = this.components.find(c => c.id === region.id);
            return {
              ...componentData,
              region: region,
              complexOffset: complex.offsetX
            };
          }
        }
      }
    }
    return null;
  }

  /**
   * Quick bounds check for optimization
   * @param {number} x - X coordinate
   * @param {number} y - Y coordinate
   * @param {Object} bounds - Bounding box
   * @returns {boolean} True if point is in bounds
   */
  isPointInBounds(x, y, bounds) {
    return x >= bounds.x &&
           x <= bounds.x + bounds.width &&
           y >= bounds.y &&
           y <= bounds.y + bounds.height;
  }

  /**
   * Get the currently hovered component
   * @returns {Object|null} Hovered component or null
   */
  getHoveredComponent() {
    return this.hoveredComponent;
  }

  /**
   * Set the hovered component
   * @param {Object|null} component - Component to set as hovered
   */
  setHoveredComponent(component) {
    this.hoveredComponent = component;
  }

  /**
   * Get the currently selected component
   * @returns {Object|null} Selected component or null
   */
  getSelectedComponent() {
    return this.selectedComponent;
  }

  /**
   * Set the selected component
   * @param {Object|null} component - Component to set as selected
   */
  setSelectedComponent(component) {
    this.selectedComponent = component;
  }

  /**
   * Clear selection
   */
  clearSelection() {
    this.selectedComponent = null;
  }

  /**
   * Get all ECG complexes with their regions
   * @returns {Array} Array of ECG complexes
   */
  getECGComplexes() {
    return this.ecgComplexes;
  }

  /**
   * Draw highlight for a component
   * @param {Object} component - Component to highlight
   * @param {string} color - Highlight color
   * @param {number} alpha - Opacity (0-1)
   */
  drawHighlight(component, color = '#3b82f6', alpha = 0.3) {
    if (!component || !component.region) return;
    
    this.ctx.save();
    this.ctx.globalAlpha = alpha;
    this.ctx.fillStyle = color;
    this.ctx.fill(component.region.path);
    this.ctx.restore();
  }

  /**
   * Draw outline for a component
   * @param {Object} component - Component to outline
   * @param {string} color - Outline color
   * @param {number} lineWidth - Line width
   */
  drawOutline(component, color = '#3b82f6', lineWidth = 2) {
    if (!component || !component.region) return;
    
    this.ctx.save();
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = lineWidth;
    this.ctx.stroke(component.region.path);
    this.ctx.restore();
  }

  /**
   * Get component color from data
   * @param {string} componentId - Component ID
   * @returns {string} Color hex code
   */
  getComponentColor(componentId) {
    const component = this.components.find(c => c.id === componentId);
    return component ? component.color : '#3b82f6';
  }

  /**
   * Resize handler - recalculate regions when canvas size changes
   */
  handleResize() {
    this.calculateRegions();
  }

  /**
   * Get all component IDs
   * @returns {Array} Array of component IDs
   */
  getAllComponentIds() {
    return this.components.map(c => c.id);
  }

  /**
   * Get component data by ID
   * @param {string} id - Component ID
   * @returns {Object|null} Component data or null
   */
  getComponentData(id) {
    return this.components.find(c => c.id === id) || null;
  }
}

// Made with Bob