/**
 * InteractiveECG.js
 * Main component for interactive ECG waveform with clickable regions
 * Combines ECGWaveAnnotator and ECGAnatomyTooltip for educational experience
 */

import { ECGWaveAnnotator } from './ECGWaveAnnotator.js';
import { ECGAnatomyTooltip } from './ECGAnatomyTooltip.js';
import { ECG_ANATOMY_DATA } from '../data/ecg-anatomy-data.js';

export class InteractiveECG {
  constructor(container, options = {}) {
    this.container = container;
    this.options = {
      width: options.width || 800,
      height: options.height || 400,
      showGrid: options.showGrid !== false,
      showLabels: options.showLabels !== false,
      interactive: options.interactive !== false,
      heartRate: options.heartRate || 75,
      ...options
    };
    
    this.canvas = null;
    this.ctx = null;
    this.annotator = null;
    this.tooltip = null;
    this.animationId = null;
    this.isAnimating = false;
    
    this.init();
  }

  /**
   * Initialize the interactive ECG
   */
  init() {
    this.createCanvas();
    this.annotator = new ECGWaveAnnotator(this.canvas);
    this.tooltip = new ECGAnatomyTooltip(this.container);
    
    if (this.options.interactive) {
      this.attachEventListeners();
    }
    
    this.render();
  }

  /**
   * Create canvas element
   */
  createCanvas() {
    // Create canvas wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'interactive-ecg-wrapper';
    
    // Create canvas
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'interactive-ecg-canvas';
    this.canvas.width = this.options.width;
    this.canvas.height = this.options.height;
    this.ctx = this.canvas.getContext('2d');
    
    // Add canvas to wrapper
    wrapper.appendChild(this.canvas);
    
    // Add legend
    if (this.options.showLabels) {
      const legend = this.createLegend();
      wrapper.appendChild(legend);
    }
    
    // Add to container
    this.container.appendChild(wrapper);
  }

  /**
   * Create legend showing ECG components
   * @returns {HTMLElement} Legend element
   */
  createLegend() {
    const legend = document.createElement('div');
    legend.className = 'interactive-ecg-legend';
    legend.innerHTML = `
      <div class="ecg-legend-title">ECG Components (Click to Learn)</div>
      <div class="ecg-legend-items">
        ${ECG_ANATOMY_DATA.waveComponents.map(comp => `
          <div class="ecg-legend-item" data-component-id="${comp.id}">
            <span class="ecg-legend-color" style="background-color: ${comp.color}"></span>
            <span class="ecg-legend-name">${comp.name}</span>
          </div>
        `).join('')}
      </div>
    `;
    
    // Add click handlers to legend items
    legend.querySelectorAll('.ecg-legend-item').forEach(item => {
      item.addEventListener('click', () => {
        const componentId = item.dataset.componentId;
        const componentData = this.annotator.getComponentData(componentId);
        if (componentData) {
          this.tooltip.showModal(componentData);
        }
      });
    });
    
    return legend;
  }

  /**
   * Attach event listeners for interactivity
   */
  attachEventListeners() {
    // Mouse move for hover effects
    this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    
    // Mouse leave to hide tooltip
    this.canvas.addEventListener('mouseleave', () => this.handleMouseLeave());
    
    // Click to show detailed modal
    this.canvas.addEventListener('click', (e) => this.handleClick(e));
    
    // Touch support for mobile
    this.canvas.addEventListener('touchstart', (e) => this.handleTouch(e));
    
    // Resize handler
    window.addEventListener('resize', () => this.handleResize());
  }

  /**
   * Handle mouse move event
   * @param {MouseEvent} e - Mouse event
   */
  handleMouseMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Hit test to find component under cursor
    const component = this.annotator.hitTest(x, y);
    
    if (component) {
      // Show tooltip
      this.tooltip.showTooltip(component, e.clientX, e.clientY);
      this.annotator.setHoveredComponent(component);
      this.canvas.style.cursor = 'pointer';
      
      // Re-render with highlight
      this.render();
    } else {
      // Hide tooltip
      this.tooltip.hideTooltip();
      this.annotator.setHoveredComponent(null);
      this.canvas.style.cursor = 'default';
      
      // Re-render without highlight
      this.render();
    }
  }

  /**
   * Handle mouse leave event
   */
  handleMouseLeave() {
    this.tooltip.hideTooltip();
    this.annotator.setHoveredComponent(null);
    this.canvas.style.cursor = 'default';
    this.render();
  }

  /**
   * Handle click event
   * @param {MouseEvent} e - Mouse event
   */
  handleClick(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Hit test to find component
    const component = this.annotator.hitTest(x, y);
    
    if (component) {
      // Show detailed modal
      this.tooltip.showModal(component);
      this.annotator.setSelectedComponent(component);
    }
  }

  /**
   * Handle touch event for mobile
   * @param {TouchEvent} e - Touch event
   */
  handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = this.canvas.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    
    // Hit test to find component
    const component = this.annotator.hitTest(x, y);
    
    if (component) {
      // Show detailed modal
      this.tooltip.showModal(component);
    }
  }

  /**
   * Handle window resize
   */
  handleResize() {
    // Recalculate regions
    this.annotator.handleResize();
    this.render();
  }

  /**
   * Render the ECG waveform
   */
  render() {
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw grid if enabled
    if (this.options.showGrid) {
      this.drawGrid();
    }
    
    // Draw ECG waveform
    this.drawECGWaveform();
    
    // Draw hover highlight
    const hoveredComponent = this.annotator.getHoveredComponent();
    if (hoveredComponent) {
      this.annotator.drawHighlight(hoveredComponent, hoveredComponent.color, 0.2);
      this.annotator.drawOutline(hoveredComponent, hoveredComponent.color, 3);
    }
  }

  /**
   * Draw ECG grid background
   */
  drawGrid() {
    const gridSize = 5; // 5mm squares
    const largeGridSize = gridSize * 5; // 25mm squares
    
    this.ctx.save();
    
    // Draw small grid lines
    this.ctx.strokeStyle = '#ffcccc';
    this.ctx.lineWidth = 0.5;
    
    for (let x = 0; x < this.canvas.width; x += gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.canvas.height);
      this.ctx.stroke();
    }
    
    for (let y = 0; y < this.canvas.height; y += gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.canvas.width, y);
      this.ctx.stroke();
    }
    
    // Draw large grid lines
    this.ctx.strokeStyle = '#ff9999';
    this.ctx.lineWidth = 1;
    
    for (let x = 0; x < this.canvas.width; x += largeGridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.canvas.height);
      this.ctx.stroke();
    }
    
    for (let y = 0; y < this.canvas.height; y += largeGridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.canvas.width, y);
      this.ctx.stroke();
    }
    
    this.ctx.restore();
  }

  /**
   * Draw ECG waveform
   */
  drawECGWaveform() {
    const baseline = this.canvas.height / 2;
    const complexes = this.annotator.getECGComplexes();
    
    this.ctx.save();
    this.ctx.strokeStyle = '#000000';
    this.ctx.lineWidth = 2;
    this.ctx.lineJoin = 'round';
    this.ctx.lineCap = 'round';
    
    // Draw each ECG complex
    complexes.forEach(complex => {
      this.drawECGComplex(complex.offsetX, baseline);
    });
    
    this.ctx.restore();
  }

  /**
   * Draw a single ECG complex
   * @param {number} offsetX - X offset for this complex
   * @param {number} baseline - Y position of baseline
   */
  drawECGComplex(offsetX, baseline) {
    this.ctx.beginPath();
    
    // Baseline before P wave
    this.ctx.moveTo(offsetX - 20, baseline);
    this.ctx.lineTo(offsetX, baseline);
    
    // P wave
    this.ctx.quadraticCurveTo(offsetX + 20, baseline - 25, offsetX + 40, baseline);
    
    // PR segment
    this.ctx.lineTo(offsetX + 90, baseline);
    
    // Q wave
    this.ctx.lineTo(offsetX + 95, baseline + 15);
    
    // R wave
    this.ctx.lineTo(offsetX + 115, baseline - 70);
    
    // S wave
    this.ctx.lineTo(offsetX + 135, baseline + 20);
    
    // ST segment
    this.ctx.lineTo(offsetX + 140, baseline);
    this.ctx.lineTo(offsetX + 200, baseline);
    
    // T wave
    this.ctx.quadraticCurveTo(offsetX + 230, baseline - 45, offsetX + 260, baseline);
    
    // Baseline after T wave
    this.ctx.lineTo(offsetX + 280, baseline);
    
    this.ctx.stroke();
  }

  /**
   * Start animation (optional feature)
   */
  startAnimation() {
    if (this.isAnimating) return;
    
    this.isAnimating = true;
    let offset = 0;
    
    const animate = () => {
      if (!this.isAnimating) return;
      
      offset += 2;
      if (offset > this.canvas.width) {
        offset = 0;
      }
      
      this.render();
      this.animationId = requestAnimationFrame(animate);
    };
    
    animate();
  }

  /**
   * Stop animation
   */
  stopAnimation() {
    this.isAnimating = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  /**
   * Update heart rate
   * @param {number} heartRate - New heart rate in BPM
   */
  setHeartRate(heartRate) {
    this.options.heartRate = heartRate;
    this.render();
  }

  /**
   * Toggle grid visibility
   * @param {boolean} show - Whether to show grid
   */
  toggleGrid(show) {
    this.options.showGrid = show;
    this.render();
  }

  /**
   * Toggle labels visibility
   * @param {boolean} show - Whether to show labels
   */
  toggleLabels(show) {
    this.options.showLabels = show;
    const legend = this.container.querySelector('.interactive-ecg-legend');
    if (legend) {
      legend.style.display = show ? 'block' : 'none';
    }
  }

  /**
   * Export canvas as image
   * @returns {string} Data URL of canvas image
   */
  exportImage() {
    return this.canvas.toDataURL('image/png');
  }

  /**
   * Destroy the interactive ECG
   */
  destroy() {
    this.stopAnimation();
    
    if (this.tooltip) {
      this.tooltip.destroy();
    }
    
    if (this.canvas) {
      this.canvas.remove();
    }
    
    this.container.innerHTML = '';
  }
}

// Made with Bob