# 🎯 Annotation System - Simple Integration Guide

## Quick Start: Adding Annotations to Your Canvas

This guide shows exactly how to integrate the annotation system so users can click on charts to add annotations.

---

## Step 1: Import Required Modules

```javascript
import { AnnotationManager } from './utils/AnnotationManager.js';
import { AnnotationRenderer } from './components/AnnotationRenderer.js';
```

---

## Step 2: Initialize in Your App

```javascript
class SimulationApp {
  constructor() {
    // ... existing code ...
    
    // Initialize annotation system
    this.annotationManager = new AnnotationManager();
    this.annotationRenderer = null; // Will be set after canvas is ready
    
    // Track if annotation mode is active
    this.annotationModeActive = false;
    this.currentAnnotationType = null;
    
    // For region annotations (drag)
    this.isDragging = false;
    this.dragStart = null;
  }
  
  setupCanvases() {
    // ... existing canvas setup ...
    
    // Initialize annotation renderer for ECG canvas
    this.annotationRenderer = new AnnotationRenderer(
      this.ecgCanvas, 
      this.annotationManager
    );
    
    // Setup annotation click handler
    this.setupAnnotationHandlers();
  }
}
```

---

## Step 3: Setup Click Handlers

```javascript
setupAnnotationHandlers() {
  // Handle canvas clicks for annotations
  this.ecgCanvas.addEventListener('click', (e) => {
    if (!this.annotationModeActive) return;
    
    const rect = this.ecgCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const timestamp = this.elapsedTime;
    
    // Create point annotation
    const annotation = this.annotationManager.createPointAnnotation(
      this.currentAnnotationType,
      x, y,
      this.ecgCanvas.width,
      this.ecgCanvas.height,
      timestamp
    );
    
    // Show text input popup
    this.showAnnotationTextInput(annotation);
  });
  
  // Handle drag for region annotations
  this.ecgCanvas.addEventListener('mousedown', (e) => {
    if (!this.annotationModeActive) return;
    if (!['highlight', 'measure', 'trend'].includes(this.currentAnnotationType)) return;
    
    const rect = this.ecgCanvas.getBoundingClientRect();
    this.isDragging = true;
    this.dragStart = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      time: this.elapsedTime
    };
  });
  
  this.ecgCanvas.addEventListener('mouseup', (e) => {
    if (!this.isDragging) return;
    
    const rect = this.ecgCanvas.getBoundingClientRect();
    const endX = e.clientX - rect.left;
    const endY = e.clientY - rect.top;
    const endTime = this.elapsedTime;
    
    // Create region annotation
    const annotation = this.annotationManager.createRegionAnnotation(
      this.currentAnnotationType,
      this.dragStart.x, this.dragStart.y,
      endX, endY,
      this.ecgCanvas.width,
      this.ecgCanvas.height,
      this.dragStart.time,
      endTime
    );
    
    this.isDragging = false;
    this.dragStart = null;
    
    // Show text input popup
    this.showAnnotationTextInput(annotation);
  });
}
```

---

## Step 4: Show Text Input Popup

```javascript
showAnnotationTextInput(annotation) {
  // Simple prompt for now (can be replaced with modal)
  const text = prompt('Enter annotation note (optional):');
  
  if (text) {
    this.annotationManager.updateAnnotationText(annotation.id, text);
  }
  
  // Update display
  this.updateAnnotationList();
  this.updateAnnotationCount();
}
```

---

## Step 5: Setup Toolbar Buttons

```javascript
setupEventListeners() {
  // ... existing event listeners ...
  
  // Annotation tool buttons
  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const mode = e.currentTarget.dataset.mode;
      this.toggleAnnotationMode(mode);
    });
  });
  
  // Annotation action buttons
  document.getElementById('undoAnnotation')?.addEventListener('click', () => {
    this.annotationManager.undo();
    this.updateAnnotationList();
  });
  
  document.getElementById('redoAnnotation')?.addEventListener('click', () => {
    this.annotationManager.redo();
    this.updateAnnotationList();
  });
  
  document.getElementById('clearAnnotations')?.addEventListener('click', () => {
    if (confirm('Clear all annotations?')) {
      this.annotationManager.clearAll();
      this.updateAnnotationList();
    }
  });
  
  document.getElementById('exportAnnotations')?.addEventListener('click', () => {
    this.exportAnnotations();
  });
}
```

---

## Step 6: Toggle Annotation Mode

```javascript
toggleAnnotationMode(mode) {
  // Toggle mode on/off
  if (this.currentAnnotationType === mode) {
    this.annotationModeActive = false;
    this.currentAnnotationType = null;
    this.annotationManager.setMode(null);
  } else {
    this.annotationModeActive = true;
    this.currentAnnotationType = mode;
    this.annotationManager.setMode(mode);
  }
  
  // Update UI
  document.querySelectorAll('.tool-btn').forEach(btn => {
    if (btn.dataset.mode === mode && this.annotationModeActive) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  // Update mode display
  document.getElementById('currentMode').textContent = 
    this.annotationModeActive ? mode : 'None';
}
```

---

## Step 7: Render Annotations

```javascript
render() {
  // ... existing rendering code ...
  
  // Render ECG waveform
  this.renderECG();
  
  // Render annotations on top
  if (this.annotationRenderer) {
    this.annotationRenderer.render();
  }
}
```

---

## Step 8: Update Annotation List

```javascript
updateAnnotationList() {
  const listElement = document.getElementById('annotationList');
  const annotations = this.annotationManager.getAllAnnotations();
  
  if (annotations.length === 0) {
    listElement.innerHTML = `
      <div class="empty-state">
        <p>No annotations yet</p>
        <p class="empty-hint">Click on a tool and then click on the waveform</p>
      </div>
    `;
    return;
  }
  
  listElement.innerHTML = annotations.map(ann => `
    <div class="annotation-item" data-id="${ann.id}" style="border-left-color: ${ann.color}">
      <div class="annotation-item-header">
        <span class="annotation-type">
          ${this.getAnnotationIcon(ann.type)} ${ann.type}
        </span>
        <span class="annotation-time">${this.formatTime(ann.timestamp || ann.startTime)}</span>
      </div>
      ${ann.text ? `<div class="annotation-text">${ann.text}</div>` : ''}
      ${ann.tags.length > 0 ? `
        <div class="annotation-tags">
          ${ann.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      ` : ''}
    </div>
  `).join('');
  
  // Add click handlers to annotation items
  listElement.querySelectorAll('.annotation-item').forEach(item => {
    item.addEventListener('click', () => {
      const id = parseInt(item.dataset.id);
      this.editAnnotation(id);
    });
  });
}

getAnnotationIcon(type) {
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

formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
```

---

## Step 9: Edit Annotation

```javascript
editAnnotation(annotationId) {
  const annotation = this.annotationManager.getAnnotation(annotationId);
  if (!annotation) return;
  
  // Show modal
  const modal = document.getElementById('annotationModal');
  modal.removeAttribute('hidden');
  
  // Populate form
  document.getElementById('annotationText').value = annotation.text || '';
  document.getElementById('annotationColor').value = annotation.color;
  
  // Populate tags
  this.updateTagDisplay(annotation);
  
  // Show measurements if applicable
  if (annotation.measurements) {
    document.getElementById('measurementInfo').removeAttribute('hidden');
    document.getElementById('measureHorizontal').textContent = 
      annotation.measurements.horizontalDistance.toFixed(1) + 'px';
    document.getElementById('measureVertical').textContent = 
      annotation.measurements.verticalDistance.toFixed(1) + 'px';
    document.getElementById('measureDistance').textContent = 
      annotation.measurements.totalDistance.toFixed(1) + 'px';
    document.getElementById('measureAngle').textContent = 
      annotation.measurements.angle.toFixed(1) + '°';
  } else {
    document.getElementById('measurementInfo').setAttribute('hidden', '');
  }
  
  // Setup save button
  document.getElementById('saveAnnotation').onclick = () => {
    const text = document.getElementById('annotationText').value;
    const color = document.getElementById('annotationColor').value;
    
    this.annotationManager.updateAnnotationText(annotationId, text);
    this.annotationManager.updateColor(annotationId, color);
    
    modal.setAttribute('hidden', '');
    this.updateAnnotationList();
  };
  
  // Setup delete button
  document.getElementById('deleteAnnotation').onclick = () => {
    if (confirm('Delete this annotation?')) {
      this.annotationManager.deleteAnnotation(annotationId);
      modal.setAttribute('hidden', '');
      this.updateAnnotationList();
    }
  };
}
```

---

## Step 10: Export Annotations

```javascript
exportAnnotations() {
  const json = this.annotationManager.exportAnnotations();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `annotations-${Date.now()}.json`;
  link.click();
  
  URL.revokeObjectURL(url);
}
```

---

## Complete Workflow

### User Experience:

1. **User clicks "Marker" button** → Annotation mode activates
2. **User clicks on ECG waveform** → Marker appears at that point
3. **Popup asks for note** → User enters "PVC detected"
4. **Annotation is saved** → Appears in sidebar list
5. **Waveform re-renders** → Shows colored dot with vertical line
6. **User hovers over marker** → Tooltip shows note
7. **User clicks marker** → Edit modal opens
8. **User adds tags** → "Arrhythmia", "PVC"
9. **User clicks "Export"** → JSON file downloads

### Visual Elements:

- **Small colored dots** at annotation points
- **Vertical dashed lines** through the waveform
- **Speech bubble labels** showing text
- **Icons** when hovered
- **Hover tooltips** with full details

---

## That's It!

With these 10 steps, your annotation system is fully integrated and working. Users can:

✅ Click to add annotations
✅ See visual markers on charts
✅ Add text notes
✅ View in sidebar
✅ Edit and delete
✅ Export and share

The system handles all the complexity internally - you just need to call the methods at the right times!