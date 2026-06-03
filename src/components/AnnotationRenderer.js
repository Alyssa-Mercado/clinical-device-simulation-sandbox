/**
 * Annotation Renderer
 * Handles visual rendering of annotations on canvas
 */

export class AnnotationRenderer {
  constructor(canvas, annotationManager) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.annotationManager = annotationManager;
    this.hoveredAnnotation = null;
    this.tooltipElement = null;
    
    // Create tooltip element
    this.createTooltip();
    
    // Bind mouse events
    this.setupMouseEvents();
  }

  /**
   * Create tooltip element for hover
   */
  createTooltip() {
    this.tooltipElement = document.createElement('div');
    this.tooltipElement.className = 'annotation-tooltip';
    this.tooltipElement.style.display = 'none';
    document.body.appendChild(this.tooltipElement);
  }

  /**
   * Setup mouse event handlers
   */
  setupMouseEvents() {
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Check if hovering over any annotation
      const annotation = this.findAnnotationAt(x, y);
      
      if (annotation) {
        this.hoveredAnnotation = annotation;
        this.showTooltip(annotation, e.clientX, e.clientY);
        this.canvas.style.cursor = 'pointer';
      } else {
        this.hoveredAnnotation = null;
        this.hideTooltip();
        this.canvas.style.cursor = 'default';
      }
    });
    
    this.canvas.addEventListener('mouseleave', () => {
      this.hoveredAnnotation = null;
      this.hideTooltip();
    });
  }

  /**
   * Find annotation at coordinates
   */
  findAnnotationAt(x, y) {
    const annotations = this.annotationManager.getAllAnnotations();
    const hitRadius = 10; // pixels
    
    for (let i = annotations.length - 1; i >= 0; i--) {
      const ann = annotations[i];
      
      if (ann.shape === 'point') {
        const distance = Math.sqrt(
          Math.pow(x - ann.x, 2) + Math.pow(y - ann.y, 2)
        );
        if (distance <= hitRadius) {
          return ann;
        }
      } else if (ann.shape === 'region') {
        if (x >= Math.min(ann.startX, ann.endX) &&
            x <= Math.max(ann.startX, ann.endX) &&
            y >= Math.min(ann.startY, ann.endY) &&
            y <= Math.max(ann.startY, ann.endY)) {
          return ann;
        }
      }
    }
    
    return null;
  }

  /**
   * Show tooltip
   */
  showTooltip(annotation, x, y) {
    let content = `<div class="tooltip-type">${this.getTypeIcon(annotation.type)} ${annotation.type}</div>`;
    
    if (annotation.text) {
      content += `<div class="tooltip-text">${annotation.text}</div>`;
    }
    
    if (annotation.tags && annotation.tags.length > 0) {
      content += `<div class="tooltip-tags">${annotation.tags.join(', ')}</div>`;
    }
    
    if (annotation.measurements) {
      content += `<div class="tooltip-measure">Distance: ${annotation.measurements.totalDistance.toFixed(1)}px</div>`;
    }
    
    this.tooltipElement.innerHTML = content;
    this.tooltipElement.style.display = 'block';
    this.tooltipElement.style.left = (x + 10) + 'px';
    this.tooltipElement.style.top = (y + 10) + 'px';
  }

  /**
   * Hide tooltip
   */
  hideTooltip() {
    this.tooltipElement.style.display = 'none';
  }

  /**
   * Get icon for annotation type
   */
  getTypeIcon(type) {
    const icons = {
      marker: '📍',
      note: '📝',
      highlight: '✨',
      measure: '📏',
      event: '⚡',
      artifact: '⚠️',
      trend: '📈'
    };
    return icons[type] || '📌';
  }

  /**
   * Render all annotations
   */
  render() {
    const annotations = this.annotationManager.getAllAnnotations();
    
    annotations.forEach(annotation => {
      if (annotation.shape === 'point') {
        this.renderPointAnnotation(annotation);
      } else if (annotation.shape === 'region') {
        this.renderRegionAnnotation(annotation);
      }
    });
  }

  /**
   * Render point annotation (dot, flag, icon)
   */
  renderPointAnnotation(annotation) {
    const ctx = this.ctx;
    const isHovered = this.hoveredAnnotation?.id === annotation.id;
    const size = isHovered ? 12 : 8;
    
    // Draw vertical dashed line
    ctx.save();
    ctx.strokeStyle = annotation.color;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(annotation.x, 0);
    ctx.lineTo(annotation.x, this.canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw colored dot
    ctx.fillStyle = annotation.color;
    ctx.beginPath();
    ctx.arc(annotation.x, annotation.y, size, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw white border
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Draw icon if hovered
    if (isHovered) {
      ctx.font = '16px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.getTypeIcon(annotation.type), annotation.x, annotation.y);
    }
    
    // Draw speech bubble if has text
    if (annotation.text && !isHovered) {
      this.drawSpeechBubble(annotation);
    }
    
    ctx.restore();
  }

  /**
   * Draw speech bubble label
   */
  drawSpeechBubble(annotation) {
    const ctx = this.ctx;
    const text = annotation.text.substring(0, 30) + (annotation.text.length > 30 ? '...' : '');
    const padding = 8;
    const bubbleX = annotation.x + 15;
    const bubbleY = annotation.y - 25;
    
    // Measure text
    ctx.font = '12px Arial';
    const textWidth = ctx.measureText(text).width;
    const bubbleWidth = textWidth + padding * 2;
    const bubbleHeight = 20;
    
    // Draw bubble background
    ctx.fillStyle = 'rgba(30, 41, 59, 0.95)';
    ctx.beginPath();
    ctx.roundRect(bubbleX, bubbleY, bubbleWidth, bubbleHeight, 4);
    ctx.fill();
    
    // Draw pointer
    ctx.beginPath();
    ctx.moveTo(bubbleX, bubbleY + bubbleHeight / 2);
    ctx.lineTo(annotation.x + 8, annotation.y);
    ctx.lineTo(bubbleX, bubbleY + bubbleHeight / 2 + 5);
    ctx.fill();
    
    // Draw text
    ctx.fillStyle = '#f1f5f9';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bubbleX + padding, bubbleY + bubbleHeight / 2);
  }

  /**
   * Render region annotation (highlight, measurement)
   */
  renderRegionAnnotation(annotation) {
    const ctx = this.ctx;
    const isHovered = this.hoveredAnnotation?.id === annotation.id;
    
    const x = Math.min(annotation.startX, annotation.endX);
    const y = Math.min(annotation.startY, annotation.endY);
    const width = Math.abs(annotation.endX - annotation.startX);
    const height = Math.abs(annotation.endY - annotation.startY);
    
    ctx.save();
    
    if (annotation.type === 'highlight') {
      // Draw semi-transparent highlight
      ctx.fillStyle = annotation.color + (isHovered ? '40' : '20');
      ctx.fillRect(x, y, width, height);
      
      // Draw border
      ctx.strokeStyle = annotation.color;
      ctx.lineWidth = isHovered ? 3 : 2;
      ctx.strokeRect(x, y, width, height);
      
    } else if (annotation.type === 'measure') {
      // Draw measurement line
      ctx.strokeStyle = annotation.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(annotation.startX, annotation.startY);
      ctx.lineTo(annotation.endX, annotation.endY);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Draw endpoints
      ctx.fillStyle = annotation.color;
      ctx.beginPath();
      ctx.arc(annotation.startX, annotation.startY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(annotation.endX, annotation.endY, 5, 0, Math.PI * 2);
      ctx.fill();
      
      // Draw measurement label
      if (annotation.measurements) {
        const midX = (annotation.startX + annotation.endX) / 2;
        const midY = (annotation.startY + annotation.endY) / 2;
        const distance = annotation.measurements.totalDistance.toFixed(1);
        
        ctx.fillStyle = 'rgba(30, 41, 59, 0.95)';
        ctx.font = '12px Arial';
        const textWidth = ctx.measureText(distance + 'px').width;
        ctx.fillRect(midX - textWidth / 2 - 4, midY - 10, textWidth + 8, 20);
        
        ctx.fillStyle = '#f1f5f9';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(distance + 'px', midX, midY);
      }
      
    } else {
      // Draw generic region
      ctx.fillStyle = annotation.color + '20';
      ctx.fillRect(x, y, width, height);
      ctx.strokeStyle = annotation.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, width, height);
    }
    
    ctx.restore();
  }

  /**
   * Clear canvas (call before rendering)
   */
  clear() {
    // Annotations are rendered on top of existing canvas content
    // No need to clear
  }

  /**
   * Cleanup
   */
  destroy() {
    if (this.tooltipElement && this.tooltipElement.parentNode) {
      this.tooltipElement.parentNode.removeChild(this.tooltipElement);
    }
  }
}

// Made with Bob
