/**
 * Annotation Manager
 * Comprehensive annotation system for medical device data
 * Supports markers, notes, highlights, measurements, and event tagging
 */

export class AnnotationManager {
  constructor() {
    // Annotation storage
    this.annotations = [];
    this.nextId = 1;
    
    // Current annotation mode
    this.mode = null; // 'marker', 'note', 'highlight', 'measure', 'event'
    
    // Active annotation being created
    this.activeAnnotation = null;
    
    // Selection state
    this.selectionStart = null;
    this.selectionEnd = null;
    
    // Annotation types configuration
    this.annotationTypes = {
      marker: {
        icon: '📍',
        color: '#3b82f6',
        label: 'Marker'
      },
      note: {
        icon: '📝',
        color: '#10b981',
        label: 'Note'
      },
      highlight: {
        icon: '✨',
        color: '#f59e0b',
        label: 'Highlight'
      },
      measure: {
        icon: '📏',
        color: '#8b5cf6',
        label: 'Measurement'
      },
      event: {
        icon: '⚡',
        color: '#ef4444',
        label: 'Event'
      },
      artifact: {
        icon: '⚠️',
        color: '#f97316',
        label: 'Artifact'
      },
      trend: {
        icon: '📈',
        color: '#06b6d4',
        label: 'Trend'
      }
    };
    
    // Event tags
    this.eventTags = [
      'Normal', 'Arrhythmia', 'Artifact', 'Baseline Wander',
      'ST Elevation', 'ST Depression', 'T Wave Inversion',
      'PVC', 'PAC', 'Pause', 'Tachycardia', 'Bradycardia',
      'Hypoglycemia', 'Hyperglycemia', 'Meal Effect', 'Insulin Effect',
      'Hypertension', 'Hypotension', 'Motion Artifact', 'Poor Signal', 'Custom'
    ];
    
    // Collaboration features
    this.author = 'User';
    this.sessionId = this.generateSessionId();
    
    // Change tracking
    this.history = [];
    this.historyIndex = -1;
    
    // Callbacks
    this.onAnnotationAdded = null;
    this.onAnnotationUpdated = null;
    this.onAnnotationDeleted = null;
    this.onModeChanged = null;
  }

  setMode(mode) {
    if (this.annotationTypes[mode] || mode === null) {
      this.mode = mode;
      if (this.onModeChanged) this.onModeChanged(mode);
      console.log(`Annotation mode: ${mode || 'none'}`);
    }
  }

  getMode() {
    return this.mode;
  }

  createPointAnnotation(type, x, y, canvasWidth, canvasHeight, timestamp) {
    const annotation = {
      id: this.nextId++,
      type, shape: 'point',
      x, y, canvasWidth, canvasHeight, timestamp,
      text: '', tags: [],
      color: this.annotationTypes[type].color,
      author: this.author,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.annotations.push(annotation);
    this.addToHistory('add', annotation);
    if (this.onAnnotationAdded) this.onAnnotationAdded(annotation);
    return annotation;
  }

  createRegionAnnotation(type, startX, startY, endX, endY, canvasWidth, canvasHeight, startTime, endTime) {
    const annotation = {
      id: this.nextId++,
      type, shape: 'region',
      startX, startY, endX, endY,
      canvasWidth, canvasHeight,
      startTime, endTime,
      duration: endTime - startTime,
      text: '', tags: [],
      color: this.annotationTypes[type].color,
      author: this.author,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    if (type === 'measure') {
      annotation.measurements = this.calculateMeasurements(startX, startY, endX, endY, canvasWidth, canvasHeight);
    }
    
    this.annotations.push(annotation);
    this.addToHistory('add', annotation);
    if (this.onAnnotationAdded) this.onAnnotationAdded(annotation);
    return annotation;
  }

  calculateMeasurements(startX, startY, endX, endY, canvasWidth, canvasHeight) {
    const deltaX = Math.abs(endX - startX);
    const deltaY = Math.abs(endY - startY);
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    return {
      horizontalDistance: deltaX,
      verticalDistance: deltaY,
      totalDistance: distance,
      angle: Math.atan2(endY - startY, endX - startX) * (180 / Math.PI)
    };
  }

  updateAnnotationText(annotationId, text) {
    const annotation = this.getAnnotation(annotationId);
    if (annotation) {
      const oldText = annotation.text;
      annotation.text = text;
      annotation.updatedAt = new Date().toISOString();
      this.addToHistory('update', annotation, { oldText });
      if (this.onAnnotationUpdated) this.onAnnotationUpdated(annotation);
    }
  }

  addTag(annotationId, tag) {
    const annotation = this.getAnnotation(annotationId);
    if (annotation && !annotation.tags.includes(tag)) {
      annotation.tags.push(tag);
      annotation.updatedAt = new Date().toISOString();
      this.addToHistory('update', annotation);
      if (this.onAnnotationUpdated) this.onAnnotationUpdated(annotation);
    }
  }

  removeTag(annotationId, tag) {
    const annotation = this.getAnnotation(annotationId);
    if (annotation) {
      annotation.tags = annotation.tags.filter(t => t !== tag);
      annotation.updatedAt = new Date().toISOString();
      this.addToHistory('update', annotation);
      if (this.onAnnotationUpdated) this.onAnnotationUpdated(annotation);
    }
  }

  updateColor(annotationId, color) {
    const annotation = this.getAnnotation(annotationId);
    if (annotation) {
      annotation.color = color;
      annotation.updatedAt = new Date().toISOString();
      this.addToHistory('update', annotation);
      if (this.onAnnotationUpdated) this.onAnnotationUpdated(annotation);
    }
  }

  deleteAnnotation(annotationId) {
    const index = this.annotations.findIndex(a => a.id === annotationId);
    if (index !== -1) {
      const annotation = this.annotations[index];
      this.annotations.splice(index, 1);
      this.addToHistory('delete', annotation);
      if (this.onAnnotationDeleted) this.onAnnotationDeleted(annotation);
    }
  }

  getAnnotation(annotationId) {
    return this.annotations.find(a => a.id === annotationId);
  }

  getAllAnnotations() {
    return [...this.annotations];
  }

  getAnnotationsByType(type) {
    return this.annotations.filter(a => a.type === type);
  }

  getAnnotationsByTag(tag) {
    return this.annotations.filter(a => a.tags.includes(tag));
  }

  getAnnotationsInTimeRange(startTime, endTime) {
    return this.annotations.filter(a => {
      if (a.shape === 'point') {
        return a.timestamp >= startTime && a.timestamp <= endTime;
      } else if (a.shape === 'region') {
        return (a.startTime >= startTime && a.startTime <= endTime) ||
               (a.endTime >= startTime && a.endTime <= endTime) ||
               (a.startTime <= startTime && a.endTime >= endTime);
      }
      return false;
    });
  }

  clearAll() {
    const oldAnnotations = [...this.annotations];
    this.annotations = [];
    this.addToHistory('clear', null, { oldAnnotations });
    console.log('All annotations cleared');
  }

  exportAnnotations() {
    const exportData = {
      version: '1.0',
      sessionId: this.sessionId,
      author: this.author,
      exportedAt: new Date().toISOString(),
      annotationCount: this.annotations.length,
      annotations: this.annotations
    };
    return JSON.stringify(exportData, null, 2);
  }

  importAnnotations(jsonString) {
    try {
      const importData = JSON.parse(jsonString);
      if (!importData.annotations || !Array.isArray(importData.annotations)) {
        throw new Error('Invalid annotation data format');
      }
      this.clearAll();
      importData.annotations.forEach(a => {
        this.annotations.push({ ...a, id: this.nextId++ });
      });
      console.log(`Imported ${this.annotations.length} annotations`);
      return true;
    } catch (error) {
      console.error('Failed to import annotations:', error);
      return false;
    }
  }

  generateShareableData() {
    const shareData = {
      sessionId: this.sessionId,
      author: this.author,
      timestamp: new Date().toISOString(),
      annotations: this.annotations
    };
    return btoa(JSON.stringify(shareData));
  }

  importFromShareableData(encodedData) {
    try {
      const jsonString = atob(encodedData);
      return this.importAnnotations(jsonString);
    } catch (error) {
      console.error('Failed to import from shareable data:', error);
      return false;
    }
  }

  addToHistory(action, annotation, metadata = {}) {
    this.history = this.history.slice(0, this.historyIndex + 1);
    this.history.push({
      action, annotation: JSON.parse(JSON.stringify(annotation)),
      metadata, timestamp: new Date().toISOString()
    });
    this.historyIndex++;
    if (this.history.length > 100) {
      this.history.shift();
      this.historyIndex--;
    }
  }

  undo() {
    if (this.historyIndex < 0) return false;
    const historyItem = this.history[this.historyIndex];
    
    switch (historyItem.action) {
      case 'add':
        this.annotations = this.annotations.filter(a => a.id !== historyItem.annotation.id);
        break;
      case 'update':
        const index = this.annotations.findIndex(a => a.id === historyItem.annotation.id);
        if (index !== -1) this.annotations[index] = JSON.parse(JSON.stringify(historyItem.annotation));
        break;
      case 'delete':
        this.annotations.push(JSON.parse(JSON.stringify(historyItem.annotation)));
        break;
      case 'clear':
        if (historyItem.metadata.oldAnnotations) {
          this.annotations = JSON.parse(JSON.stringify(historyItem.metadata.oldAnnotations));
        }
        break;
    }
    this.historyIndex--;
    return true;
  }

  redo() {
    if (this.historyIndex >= this.history.length - 1) return false;
    this.historyIndex++;
    const historyItem = this.history[this.historyIndex];
    
    switch (historyItem.action) {
      case 'add':
        this.annotations.push(JSON.parse(JSON.stringify(historyItem.annotation)));
        break;
      case 'update':
        const index = this.annotations.findIndex(a => a.id === historyItem.annotation.id);
        if (index !== -1) this.annotations[index] = JSON.parse(JSON.stringify(historyItem.annotation));
        break;
      case 'delete':
        this.annotations = this.annotations.filter(a => a.id !== historyItem.annotation.id);
        break;
      case 'clear':
        this.annotations = [];
        break;
    }
    return true;
  }

  getStatistics() {
    const stats = {
      total: this.annotations.length,
      byType: {}, byAuthor: {},
      withNotes: 0, withTags: 0
    };
    
    this.annotations.forEach(a => {
      stats.byType[a.type] = (stats.byType[a.type] || 0) + 1;
      stats.byAuthor[a.author] = (stats.byAuthor[a.author] || 0) + 1;
      if (a.text && a.text.length > 0) stats.withNotes++;
      if (a.tags && a.tags.length > 0) stats.withTags++;
    });
    
    return stats;
  }

  generateSessionId() {
    return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  setAuthor(name) {
    this.author = name;
  }

  getEventTags() {
    return [...this.eventTags];
  }

  addCustomEventTag(tag) {
    if (!this.eventTags.includes(tag)) this.eventTags.push(tag);
  }
}

// Made with Bob
