/**
 * Device Data Simulation Sandbox
 * Main Application Entry Point
 */

import { ECGSimulator } from './simulators/ECGSimulator.js';
import { VitalSignsSimulator } from './simulators/VitalSignsSimulator.js';
import { GlucoseMonitorSimulator } from './simulators/GlucoseMonitorSimulator.js';
import { ECGPatchSimulator } from './simulators/ECGPatchSimulator.js';
import { BloodPressureCuffSimulator } from './simulators/BloodPressureCuffSimulator.js';
import { PacemakerSimulator } from './simulators/PacemakerSimulator.js';
import { AnnotationManager } from './utils/AnnotationManager.js';
import { AnnotationRenderer } from './components/AnnotationRenderer.js';
import { EducationManager } from './education/EducationManager.js';
import { LessonViewer } from './education/components/LessonViewer.js';
import { InteractiveECG } from './education/components/InteractiveECG.js';
import { GuidelinesManager } from './education/guidelines/GuidelinesManager.js';
import { GuidelinesViewer } from './education/guidelines/components/GuidelinesViewer.js';
import { CertificationManager } from './education/certification/CertificationManager.js';
import { CertProgressTracker } from './education/certification/components/CertProgressTracker.js';
import {
  SCENARIOS,
  SIMULATION_CONFIG,
  COLORS,
  getAlarmLevel,
  generatePatientId
} from './utils/constants.js';

class SimulationApp {
  constructor() {
    // Current device type
    this.currentDevice = 'monitor'; // 'monitor', 'glucose', 'ecgPatch', 'bpCuff', 'pacemaker'
    
    // Simulators - Patient Monitor
    this.ecgSimulator = new ECGSimulator();
    this.vitalSignsSimulator = new VitalSignsSimulator();
    
    // Simulators - Specialized Devices
    this.glucoseSimulator = new GlucoseMonitorSimulator();
    this.ecgPatchSimulator = new ECGPatchSimulator();
    this.bpCuffSimulator = new BloodPressureCuffSimulator();
    this.pacemakerSimulator = new PacemakerSimulator();
    
    // Device-specific data storage
    this.glucoseHistory = [];
    this.maxGlucoseHistory = 288; // 24 hours at 5-minute intervals
    
    // Annotation system
    this.annotationManager = new AnnotationManager();
    this.annotationRenderer = null; // Will be set after canvas is ready
    this.annotationModeActive = false;
    this.currentAnnotationType = null;
    this.currentAnnotationId = null;
    
    // For region annotations (drag)
    this.isDragging = false;
    this.dragStart = null;
    
    // State
    this.isRunning = false;
    this.currentScenario = 'stable';
    this.simulationSpeed = 1.0;
    this.elapsedTime = 0;
    this.patientId = generatePatientId();
    
    // Canvas contexts
    this.ecgCanvas = null;
    this.ecgCtx = null;
    this.trendsCanvas = null;
    this.trendsCtx = null;
    
    // Data storage
    this.ecgBuffer = [];
    this.trendData = {
      timestamps: [],
      heartRate: [],
      systolic: [],
      diastolic: [],
      spo2: [],
      respRate: [],
      temperature: []
    };
    this.maxTrendPoints = 900; // 15 minutes at 1 Hz
    
    // Animation
    this.lastFrameTime = 0;
    this.animationId = null;
    
    
    // Education Module
    this.currentMode = 'practice'; // 'learn' or 'practice'
    this.educationManager = new EducationManager();
    this.lessonViewer = null;
    
    // Enhanced Education Components
    this.interactiveECG = null;
    this.guidelinesManager = new GuidelinesManager();
    this.guidelinesViewer = null;
    this.certificationManager = new CertificationManager();
    this.certProgressTracker = null;
    this.currentView = 'devices'; // 'devices', 'ecg', 'guidelines', 'certification'
    
    // Initialize
    this.init();
  }

  /**
   * Initialize application
   */
  init() {
    console.log('🏥 Initializing Device Data Simulation Sandbox...');
    
    // Setup canvases
    this.setupCanvases();
    
    // Setup event listeners
    this.setupEventListeners();
    
    // Load initial scenario
    this.loadScenario(this.currentScenario);
    
    // Initial render
    this.render();
    
    console.log('✅ Initialization complete');
  }

  /**
   * Setup canvas elements
   */
  setupCanvases() {
    // ECG Canvas
    this.ecgCanvas = document.getElementById('ecgCanvas');
    this.ecgCtx = this.ecgCanvas.getContext('2d');
    
    // Trends Canvas
    this.trendsCanvas = document.getElementById('trendsCanvas');
    this.trendsCtx = this.trendsCanvas.getContext('2d');
    
    // Set canvas sizes
    this.resizeCanvases();
    window.addEventListener('resize', () => this.resizeCanvases());
    
    // Initialize annotation renderer
    this.annotationRenderer = new AnnotationRenderer(
      this.ecgCanvas,
      this.annotationManager
    );
    
    // Setup annotation handlers
    this.setupAnnotationHandlers();
  }

  /**
   * Resize canvases to fit containers
   */
  resizeCanvases() {
    // ECG Canvas
    const ecgContainer = this.ecgCanvas.parentElement;
    this.ecgCanvas.width = ecgContainer.clientWidth;
    this.ecgCanvas.height = ecgContainer.clientHeight;
    
    // Trends Canvas
    const trendsContainer = this.trendsCanvas.parentElement;
    this.trendsCanvas.width = trendsContainer.clientWidth;
    this.trendsCanvas.height = trendsContainer.clientHeight;
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Mode toggle buttons
    document.getElementById('learnModeBtn')?.addEventListener('click', () => this.switchToLearnMode());
    document.getElementById('practiceModeBtn')?.addEventListener('click', () => this.switchToPracticeMode());
    
    // Playback controls
    document.getElementById('playBtn').addEventListener('click', () => this.play());
    document.getElementById('pauseBtn').addEventListener('click', () => this.pause());
    document.getElementById('resetBtn').addEventListener('click', () => this.reset());
    
    // Scenario selection
    document.getElementById('scenarioSelect').addEventListener('change', (e) => {
      this.loadScenario(e.target.value);
    });
    
    // Speed control
    document.getElementById('speedSelect').addEventListener('change', (e) => {
      this.simulationSpeed = parseFloat(e.target.value);
    });
    
    // Export button
    document.getElementById('exportBtn').addEventListener('click', () => this.exportData());
    
    // Device-specific annotation mode select dropdowns
    const annotationSelects = [
      'ecgAnnotationSelect',
      'glucoseAnnotationSelect',
      'ecgPatchAnnotationSelect',
      'bpCuffAnnotationSelect'
    ];
    
    annotationSelects.forEach(selectId => {
      document.getElementById(selectId)?.addEventListener('change', (e) => {
        const mode = e.target.value;
        if (mode) {
          this.toggleAnnotationMode(mode);
          // Sync all other annotation dropdowns
          annotationSelects.forEach(otherId => {
            if (otherId !== selectId) {
              const otherSelect = document.getElementById(otherId);
              if (otherSelect) otherSelect.value = mode;
            }
          });
        }
      });
    });
    
    // Annotation action buttons
    document.getElementById('undoAnnotation')?.addEventListener('click', () => {
      this.annotationManager.undo();
      this.updateAnnotationList();
      this.updateAnnotationCount();
    });
    
    document.getElementById('redoAnnotation')?.addEventListener('click', () => {
      this.annotationManager.redo();
      this.updateAnnotationList();
      this.updateAnnotationCount();
    });
    
    document.getElementById('clearAnnotations')?.addEventListener('click', () => {
      if (confirm('Clear all annotations?')) {
        this.annotationManager.clearAll();
        this.updateAnnotationList();
        this.updateAnnotationCount();
      }
    });
    
    document.getElementById('exportAnnotations')?.addEventListener('click', () => {
      this.exportAnnotations();
    });
    
    document.getElementById('importAnnotations')?.addEventListener('click', () => {
      this.importAnnotations();
    });
    
    document.getElementById('shareAnnotations')?.addEventListener('click', () => {
      this.shareAnnotations();
    });
    
    
    // Modal controls
    document.getElementById('settingsBtn').addEventListener('click', () => {
      document.getElementById('settingsModal').removeAttribute('hidden');
    });
    
    document.getElementById('helpBtn').addEventListener('click', () => {
      document.getElementById('helpModal').removeAttribute('hidden');
    });
    
    // Close modals
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.target.closest('.modal').setAttribute('hidden', '');
      });
    });
    
    // Close modal on background click
    document.querySelectorAll('.modal').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.setAttribute('hidden', '');
        }
      });
    });
    
    // Trend range buttons
    document.querySelectorAll('.trend-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.trend-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        // TODO: Implement trend range change
      });
    });
    
    // Device selector buttons
    document.querySelectorAll('.device-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const deviceType = e.currentTarget.dataset.device;
        this.switchDevice(deviceType);
      });
    });
    
    // Device-specific controls
    this.setupDeviceControls();
  }
  
  /**
   * Setup device-specific control event listeners
   */
  setupDeviceControls() {
    // Glucose Monitor controls
    document.getElementById('glucosePattern')?.addEventListener('change', (e) => {
      this.glucoseSimulator.setPattern(e.target.value);
    });
    
    document.getElementById('simulateMeal')?.addEventListener('click', () => {
      this.glucoseSimulator.simulateMeal(60); // 60g carbs
      console.log('Meal simulated: 60g carbs');
    });
    
    document.getElementById('simulateInsulin')?.addEventListener('click', () => {
      this.glucoseSimulator.simulateInsulin(5); // 5 units
      console.log('Insulin simulated: 5 units');
    });
    
    // ECG Patch controls
    document.getElementById('activityLevel')?.addEventListener('change', (e) => {
      this.ecgPatchSimulator.setActivity(e.target.value);
    });
    
    // BP Cuff controls
    document.getElementById('bpPattern')?.addEventListener('change', (e) => {
      this.setBPPattern(e.target.value);
    });
    
    document.getElementById('startMeasurement')?.addEventListener('click', () => {
      this.bpCuffSimulator.startMeasurement();
    });
    
    // Pacemaker controls
    document.getElementById('pacemakerMode')?.addEventListener('change', (e) => {
      this.pacemakerSimulator.setMode(e.target.value);
    });
    
    document.getElementById('lowerRateInput')?.addEventListener('change', (e) => {
      const lower = parseInt(e.target.value);
      const upper = parseInt(document.getElementById('upperRateInput').value);
      this.pacemakerSimulator.setRateLimits(lower, upper);
    });
    
    document.getElementById('upperRateInput')?.addEventListener('change', (e) => {
      const lower = parseInt(document.getElementById('lowerRateInput').value);
      const upper = parseInt(e.target.value);
      this.pacemakerSimulator.setRateLimits(lower, upper);
    });
    
    document.getElementById('toggleMagnet')?.addEventListener('click', () => {
      this.pacemakerSimulator.toggleMagnet();
    });
    
    document.getElementById('toggleRateResponse')?.addEventListener('click', () => {
      this.pacemakerSimulator.toggleRateResponse();
    });
    
    document.getElementById('resetCounters')?.addEventListener('click', () => {
      this.pacemakerSimulator.resetCounters();
    });
  }
  
  /**
   * Switch between device types
   */
  switchDevice(deviceType) {
    console.log(`Switching to device: ${deviceType}`);
    
    // Update active state
    document.querySelectorAll('.device-card').forEach(card => {
      card.classList.remove('active');
      if (card.dataset.device === deviceType) {
        card.classList.add('active');
      }
    });
    
    // Hide all device-specific displays
    const allDisplays = ['glucoseDisplay', 'ecgPatchDisplay', 'bpCuffDisplay', 'pacemakerDisplay'];
    allDisplays.forEach(displayId => {
      const display = document.getElementById(displayId);
      if (display) {
        display.setAttribute('hidden', '');
      }
    });
    
    // Show/hide main monitor section
    const monitorSection = document.querySelector('.monitor-section');
    if (deviceType === 'monitor') {
      monitorSection.style.display = 'block';
    } else {
      monitorSection.style.display = 'none';
    }
    
    // Show selected device display
    const deviceDisplayMap = {
      'glucose': 'glucoseDisplay',
      'ecgPatch': 'ecgPatchDisplay',
      'bpCuff': 'bpCuffDisplay',
      'pacemaker': 'pacemakerDisplay'
    };
    
    if (deviceDisplayMap[deviceType]) {
      const display = document.getElementById(deviceDisplayMap[deviceType]);
      if (display) {
        display.removeAttribute('hidden');
      }
    }
    
    // Show/hide pacemaker controls in right column
    const pacemakerControlsSection = document.querySelector('.pacemaker-controls-section');
    if (pacemakerControlsSection) {
      if (deviceType === 'pacemaker') {
        pacemakerControlsSection.style.display = 'block';
      } else {
        pacemakerControlsSection.style.display = 'none';
      }
    }
    
    // Update current device
    this.currentDevice = deviceType;
    
    // Reset and initialize device
    this.initializeDevice(deviceType);
    
    // Auto-start simulation for the new device
    if (!this.isRunning) {
      this.play();
    }
  }
  
  /**
   * Initialize device-specific settings
   */
  initializeDevice(deviceType) {
    switch (deviceType) {
      case 'monitor':
        // Already initialized
        break;
      case 'glucose':
        this.glucoseSimulator.setPattern('normal');
        // Initialize with some historical data for immediate graph display
        this.glucoseHistory = [];
        const baseGlucose = 100;
        for (let i = 0; i < 20; i++) {
          this.glucoseHistory.push(baseGlucose + (Math.random() - 0.5) * 10);
        }
        break;
      case 'ecgPatch':
        this.ecgPatchSimulator.setActivity('resting');
        this.ecgPatchSimulator.reset();
        break;
      case 'bpCuff':
        this.bpCuffSimulator.setBaseline(120, 80);
        this.bpCuffSimulator.reset();
        break;
      case 'pacemaker':
        this.pacemakerSimulator.setMode('DDD');
        this.pacemakerSimulator.reset();
        break;
    }
  }
  
  /**
   * Set BP pattern
   */
  setBPPattern(pattern) {
    const patterns = {
      'normal': { systolic: 120, diastolic: 80 },
      'elevated': { systolic: 130, diastolic: 80 },
      'hypertension_stage1': { systolic: 135, diastolic: 88 },
      'hypertension_stage2': { systolic: 155, diastolic: 100 },
      'hypotension': { systolic: 90, diastolic: 60 }
    };
    
    const values = patterns[pattern] || patterns.normal;
    this.bpCuffSimulator.setBaseline(values.systolic, values.diastolic);
  }

  /**
   * Load a scenario
   */
  loadScenario(scenarioId) {
    const scenario = SCENARIOS[scenarioId];
    if (!scenario) {
      console.error('Scenario not found:', scenarioId);
      return;
    }
    
    console.log('📋 Loading scenario:', scenario.name);
    
    this.currentScenario = scenarioId;
    
    // Update patient info
    document.getElementById('patientId').textContent = this.patientId;
    document.getElementById('patientAge').textContent = scenario.patientInfo.age;
    document.getElementById('patientSex').textContent = scenario.patientInfo.sex;
    document.getElementById('scenarioName').textContent = scenario.name;
    document.getElementById('scenarioDesc').textContent = scenario.description;
    
    // Configure simulators
    this.vitalSignsSimulator.setBaseline(scenario.vitals);
    this.ecgSimulator.setHeartRate(scenario.vitals.heartRate.baseline);
    this.ecgSimulator.setRhythm(scenario.rhythm);
    
    if (scenario.ecgChanges?.stElevation) {
      this.ecgSimulator.setSTElevation(scenario.ecgChanges.stElevation);
    }
    
    // Reset data
    this.reset();
  }

  /**
   * Start simulation
   */
  play() {
    if (this.isRunning) return;
    
    console.log('▶️ Starting simulation');
    this.isRunning = true;
    
    document.getElementById('playBtn').disabled = true;
    document.getElementById('pauseBtn').disabled = false;
    
    this.lastFrameTime = performance.now();
    this.animate();
  }

  /**
   * Pause simulation
   */
  pause() {
    if (!this.isRunning) return;
    
    console.log('⏸️ Pausing simulation');
    this.isRunning = false;
    
    document.getElementById('playBtn').disabled = false;
    document.getElementById('pauseBtn').disabled = true;
    
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  /**
   * Reset simulation
   */
  reset() {
    console.log('🔄 Resetting simulation');
    
    this.pause();
    
    this.elapsedTime = 0;
    this.ecgSimulator.reset();
    this.vitalSignsSimulator.reset();
    
    // Clear data
    this.ecgBuffer = [];
    this.trendData = {
      timestamps: [],
      heartRate: [],
      systolic: [],
      diastolic: [],
      spo2: [],
      respRate: [],
      temperature: []
    };
    
    // Update display
    this.updateTimeDisplay();
    this.render();
  }

  /**
   * Main animation loop
   */
  animate() {
    if (!this.isRunning) return;
    
    const currentTime = performance.now();
    const deltaTime = (currentTime - this.lastFrameTime) / 1000; // Convert to seconds
    this.lastFrameTime = currentTime;
    
    // Apply simulation speed
    const adjustedDelta = deltaTime * this.simulationSpeed;
    
    // Update simulation
    this.update(adjustedDelta);
    
    // Render
    this.render();
    
    // Continue animation
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  /**
   * Update simulation state
   */
  update(deltaTime) {
    this.elapsedTime += deltaTime;
    
    // Update based on current device
    switch (this.currentDevice) {
      case 'monitor':
        this.updatePatientMonitor(deltaTime);
        break;
      case 'glucose':
        this.updateGlucoseMonitor(deltaTime);
        break;
      case 'ecgPatch':
        this.updateECGPatch(deltaTime);
        break;
      case 'bpCuff':
        this.updateBPCuff(deltaTime);
        break;
      case 'pacemaker':
        this.updatePacemaker(deltaTime);
        break;
    }
    
    // Always update time display
    this.updateTimeDisplay();
  }
  
  /**
   * Update patient monitor
   */
  updatePatientMonitor(deltaTime) {
    // Update simulators
    const ecgValue = this.ecgSimulator.getValue(deltaTime);
    const vitals = this.vitalSignsSimulator.update(deltaTime);
    
    // Store ECG data
    this.ecgBuffer.push(ecgValue);
    if (this.ecgBuffer.length > 500) {
      this.ecgBuffer.shift();
    }
    
    // Update trend data (every second)
    if (Math.floor(this.elapsedTime) > this.trendData.timestamps.length) {
      this.trendData.timestamps.push(this.elapsedTime);
      this.trendData.heartRate.push(vitals.heartRate);
      this.trendData.systolic.push(vitals.systolic);
      this.trendData.diastolic.push(vitals.diastolic);
      this.trendData.spo2.push(vitals.spo2);
      this.trendData.respRate.push(vitals.respRate);
      this.trendData.temperature.push(vitals.temperature);
      
      // Limit data points
      if (this.trendData.timestamps.length > this.maxTrendPoints) {
        Object.keys(this.trendData).forEach(key => {
          this.trendData[key].shift();
        });
      }
    }
    
    // Update displays
    this.updateVitalDisplays(vitals);
    this.checkAlarms(vitals);
  }
  
  /**
   * Update glucose monitor
   */
  updateGlucoseMonitor(deltaTime) {
    const reading = this.glucoseSimulator.update(deltaTime);
    
    // Store glucose history (every 30 seconds for faster visualization)
    if (Math.floor(this.elapsedTime / 30) > Math.floor((this.elapsedTime - deltaTime) / 30)) {
      this.glucoseHistory.push(reading.glucose);
      if (this.glucoseHistory.length > this.maxGlucoseHistory) {
        this.glucoseHistory.shift();
      }
    }
    
    // Update display
    this.updateGlucoseDisplay(reading);
  }
  
  /**
   * Update ECG patch
   */
  updateECGPatch(deltaTime) {
    const ecgValue = this.ecgPatchSimulator.getValue(deltaTime);
    const status = this.ecgPatchSimulator.getStatus();
    const arrhythmia = this.ecgPatchSimulator.getArrhythmiaSummary();
    
    // Store ECG data
    this.ecgBuffer.push(ecgValue);
    if (this.ecgBuffer.length > 500) {
      this.ecgBuffer.shift();
    }
    
    // Update display
    this.updateECGPatchDisplay(status, arrhythmia);
  }
  
  /**
   * Update BP cuff
   */
  updateBPCuff(deltaTime) {
    const measurementStatus = this.bpCuffSimulator.update(deltaTime);
    const reading = this.bpCuffSimulator.getReading();
    const stats = this.bpCuffSimulator.getStatistics();
    const category = this.bpCuffSimulator.getCategory();
    
    // Update display
    this.updateBPCuffDisplay(reading, stats, category, measurementStatus);
  }

  /**
   * Update pacemaker
   */
  updatePacemaker(deltaTime) {
    const status = this.pacemakerSimulator.update(deltaTime);
    const params = this.pacemakerSimulator.getProgrammingParams();
    const counters = this.pacemakerSimulator.getEventCounters();
    
    // Update display
    this.updatePacemakerDisplay(status, params, counters);
  }

  /**
   * Render graphics
   */
  render() {
    switch (this.currentDevice) {
      case 'monitor':
        this.renderECG();
        this.renderTrends();
        break;
      case 'glucose':
        this.renderGlucoseGraph();
        break;
      case 'ecgPatch':
        this.renderECGPatch();
        break;
      case 'bpCuff':
        // BP cuff doesn't need continuous rendering
        break;
    }
    
    // Render annotations on top
    if (this.annotationRenderer) {
      this.annotationRenderer.render();
    }
  }
  
  /**
   * Render glucose graph
   */
  renderGlucoseGraph() {
    const canvas = document.getElementById('glucoseCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.parentElement.clientWidth;
    const height = canvas.height = canvas.parentElement.clientHeight;
    
    // Clear canvas
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, width, height);
    
    if (this.glucoseHistory.length < 2) return;
    
    // Draw target range
    ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';
    const minY = this.glucoseToY(180, height);
    const maxY = this.glucoseToY(70, height);
    ctx.fillRect(0, minY, width, maxY - minY);
    
    // Draw glucose line
    ctx.strokeStyle = COLORS.spo2;
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    this.glucoseHistory.forEach((glucose, index) => {
      const x = (index / this.glucoseHistory.length) * width;
      const y = this.glucoseToY(glucose, height);
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    
    ctx.stroke();
    
    // Draw reference lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    [70, 100, 140, 180].forEach(value => {
      const y = this.glucoseToY(value, height);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
      
      // Label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.font = '12px sans-serif';
      ctx.fillText(value + ' mg/dL', 5, y - 5);
    });
  }
  
  /**
   * Convert glucose value to Y coordinate
   */
  glucoseToY(glucose, height) {
    const min = 40;
    const max = 400;
    const normalized = (glucose - min) / (max - min);
    return height - (normalized * height * 0.9) - (height * 0.05);
  }
  
  /**
   * Render ECG patch waveform
   */
  renderECGPatch() {
    const canvas = document.getElementById('ecgPatchCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.parentElement.clientWidth;
    const height = canvas.height = canvas.parentElement.clientHeight;
    
    // Clear canvas
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, width, height);
    
    // Draw grid
    this.drawGrid(ctx, width, height);
    
    // Draw ECG waveform
    if (this.ecgBuffer.length > 1) {
      ctx.strokeStyle = COLORS.ecg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      const centerY = height / 2;
      const scale = height / 4;
      
      this.ecgBuffer.forEach((value, index) => {
        const x = (index / this.ecgBuffer.length) * width;
        const y = centerY - (value * scale);
        
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      
      ctx.stroke();
    }
  }

  /**
   * Render ECG waveform
   */
  renderECG() {
    const ctx = this.ecgCtx;
    const width = this.ecgCanvas.width;
    const height = this.ecgCanvas.height;
    
    // Clear canvas
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, width, height);
    
    // Draw grid
    this.drawGrid(ctx, width, height);
    
    // Draw ECG waveform
    if (this.ecgBuffer.length > 1) {
      ctx.strokeStyle = COLORS.ecg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      const centerY = height / 2;
      const scale = height / 4; // Scale factor for waveform
      
      this.ecgBuffer.forEach((value, index) => {
        const x = (index / this.ecgBuffer.length) * width;
        const y = centerY - (value * scale);
        
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      
      ctx.stroke();
    }
  }

  /**
   * Draw grid on canvas
   */
  drawGrid(ctx, width, height) {
    ctx.strokeStyle = COLORS.grid;
    ctx.lineWidth = 0.5;
    
    const gridSize = 20; // pixels
    
    // Vertical lines
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  /**
   * Render trend graphs
   */
  renderTrends() {
    const ctx = this.trendsCtx;
    const width = this.trendsCanvas.width;
    const height = this.trendsCanvas.height;
    
    // Clear canvas
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, width, height);
    
    if (this.trendData.timestamps.length < 2) return;
    
    // Draw trends for each vital sign
    const vitals = ['heartRate', 'systolic', 'spo2'];
    const colors = [COLORS.ecg, COLORS.bp, COLORS.spo2];
    const ranges = [
      { min: 40, max: 160 },
      { min: 60, max: 200 },
      { min: 85, max: 100 }
    ];
    
    vitals.forEach((vital, vitalIndex) => {
      const data = this.trendData[vital];
      const color = colors[vitalIndex];
      const range = ranges[vitalIndex];
      
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      data.forEach((value, index) => {
        const x = (index / data.length) * width;
        const normalizedValue = (value - range.min) / (range.max - range.min);
        const y = height - (normalizedValue * height * 0.8) - (height * 0.1);
        
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      
      ctx.stroke();
    });
    
    // Draw legend
    ctx.font = '12px sans-serif';
    vitals.forEach((vital, index) => {
      ctx.fillStyle = colors[index];
      ctx.fillText(vital, 10, 20 + (index * 20));
    });
  }

  /**
   * Update vital sign displays
   */
  updateVitalDisplays(vitals) {
    document.getElementById('heartRate').textContent = vitals.heartRate;
    document.getElementById('systolic').textContent = vitals.systolic;
    document.getElementById('diastolic').textContent = vitals.diastolic;
    document.getElementById('map').textContent = vitals.map;
    document.getElementById('spo2').textContent = vitals.spo2;
    document.getElementById('perfusionIndex').textContent = vitals.perfusionIndex.toFixed(1);
    document.getElementById('respRate').textContent = vitals.respRate;
    document.getElementById('temperature').textContent = vitals.temperature.toFixed(1);
  }

  /**
   * Update time display
   */
  updateTimeDisplay() {
    const hours = Math.floor(this.elapsedTime / 3600);
    const minutes = Math.floor((this.elapsedTime % 3600) / 60);
    const seconds = Math.floor(this.elapsedTime % 60);
    
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('elapsedTime').textContent = timeString;
  }

  /**
   * Check for alarms
   */
  checkAlarms(vitals) {
    const alarms = [];
    
    // Check each vital sign
    Object.keys(vitals).forEach(vital => {
      if (['heartRate', 'systolic', 'diastolic', 'spo2', 'respRate', 'temperature'].includes(vital)) {
        const level = getAlarmLevel(vital, vitals[vital]);
        if (level === 'critical') {
          alarms.push({ vital, level: 'critical' });
        } else if (level === 'warning') {
          alarms.push({ vital, level: 'warning' });
        }
      }
    });
    
    // Update alarm display
    const alarmStatus = document.getElementById('alarmStatus');
    const alarmIndicator = alarmStatus.querySelector('.alarm-indicator');
    
    if (alarms.length === 0) {
      alarmIndicator.textContent = '✓ All Normal';
      alarmIndicator.className = 'alarm-indicator';
    } else {
      const criticalAlarms = alarms.filter(a => a.level === 'critical');
      if (criticalAlarms.length > 0) {
        alarmIndicator.textContent = `⚠️ ${criticalAlarms.length} Critical Alarm(s)`;
        alarmIndicator.className = 'alarm-indicator danger';
      } else {
        alarmIndicator.textContent = `⚠️ ${alarms.length} Warning(s)`;
        alarmIndicator.className = 'alarm-indicator warning';
      }
    }
  }

  /**
   * Export data to JSON
   */
  exportData() {
    const exportData = {
      metadata: {
        patientId: this.patientId,
        scenario: this.currentScenario,
        scenarioName: SCENARIOS[this.currentScenario].name,
        duration: this.elapsedTime,
        exportTime: new Date().toISOString()
      },
      trendData: this.trendData,
      currentVitals: this.vitalSignsSimulator.getVitals()
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `simulation-${this.patientId}-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    
    console.log('📥 Data exported');
  }

  /**
   * Setup annotation canvas handlers
   */
  setupAnnotationHandlers() {
    // Define which annotation types use which interaction
    const pointTypes = ['marker', 'note', 'event', 'artifact'];
    const regionTypes = ['highlight', 'measure', 'trend'];
    
    // Handle canvas clicks for point annotations
    this.ecgCanvas.addEventListener('click', (e) => {
      if (!this.annotationModeActive) return;
      if (!pointTypes.includes(this.currentAnnotationType)) return;
      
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
      
      console.log(`Created ${this.currentAnnotationType} annotation at (${x.toFixed(0)}, ${y.toFixed(0)})`);
      
      // Show text input
      this.showAnnotationTextInput(annotation);
      this.updateAnnotationList();
      this.updateAnnotationCount();
    });
    
    // Handle drag for region annotations
    this.ecgCanvas.addEventListener('mousedown', (e) => {
      if (!this.annotationModeActive) return;
      if (!regionTypes.includes(this.currentAnnotationType)) return;
      
      const rect = this.ecgCanvas.getBoundingClientRect();
      this.isDragging = true;
      this.dragStart = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        time: this.elapsedTime
      };
      
      console.log(`Starting ${this.currentAnnotationType} region at (${this.dragStart.x.toFixed(0)}, ${this.dragStart.y.toFixed(0)})`);
      
      // Change cursor
      this.ecgCanvas.style.cursor = 'crosshair';
      
      // Prevent text selection while dragging
      e.preventDefault();
    });
    
    this.ecgCanvas.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      
      // Could draw preview here
      this.ecgCanvas.style.cursor = 'crosshair';
    });
    
    this.ecgCanvas.addEventListener('mouseup', (e) => {
      if (!this.isDragging) return;
      
      const rect = this.ecgCanvas.getBoundingClientRect();
      const endX = e.clientX - rect.left;
      const endY = e.clientY - rect.top;
      const endTime = this.elapsedTime;
      
      console.log(`Ending ${this.currentAnnotationType} region at (${endX.toFixed(0)}, ${endY.toFixed(0)})`);
      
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
      this.ecgCanvas.style.cursor = 'crosshair'; // Keep crosshair since mode is still active
      
      // Show text input
      this.showAnnotationTextInput(annotation);
      this.updateAnnotationList();
      this.updateAnnotationCount();
    });
    
    // Cancel drag on mouse leave
    this.ecgCanvas.addEventListener('mouseleave', () => {
      if (this.isDragging) {
        console.log('Drag cancelled - mouse left canvas');
        this.isDragging = false;
        this.dragStart = null;
        this.ecgCanvas.style.cursor = this.annotationModeActive ? 'crosshair' : 'default';
      }
    });
  }

  /**
   * Toggle annotation mode
   */
  toggleAnnotationMode(mode) {
    console.log(`toggleAnnotationMode called with: ${mode}`);
    console.log(`Current mode before toggle: ${this.currentAnnotationType}, active: ${this.annotationModeActive}`);
    
    // Toggle mode on/off
    if (this.currentAnnotationType === mode) {
      this.annotationModeActive = false;
      this.currentAnnotationType = null;
      this.annotationManager.setMode(null);
      this.ecgCanvas.style.cursor = 'default';
      console.log('Mode deactivated');
    } else {
      this.annotationModeActive = true;
      this.currentAnnotationType = mode;
      this.annotationManager.setMode(mode);
      this.ecgCanvas.style.cursor = 'crosshair';
      console.log(`Mode activated: ${mode}`);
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
    
    console.log(`Final state - mode: ${this.currentAnnotationType}, active: ${this.annotationModeActive}`);
  }

  /**
   * Show text input for annotation
   */
  showAnnotationTextInput(annotation) {
    const text = prompt('Enter annotation note (optional):');
    
    if (text) {
      this.annotationManager.updateAnnotationText(annotation.id, text);
    }
  }

  /**
   * Update annotation list display
   */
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

  /**
   * Get icon for annotation type
   */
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

  /**
   * Format time in MM:SS
   */
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  /**
   * Update annotation count display
   */
  updateAnnotationCount() {
    const count = this.annotationManager.getAllAnnotations().length;
    document.getElementById('annotationCount').textContent = count;
  }

  /**
   * Edit annotation
   */
  editAnnotation(annotationId) {
    const annotation = this.annotationManager.getAnnotation(annotationId);
    if (!annotation) return;
    
    this.currentAnnotationId = annotationId;
    
    // Show modal
    const modal = document.getElementById('annotationModal');
    modal.removeAttribute('hidden');
    
    // Populate form
    document.getElementById('annotationText').value = annotation.text || '';
    document.getElementById('annotationColor').value = annotation.color;
    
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
    const saveBtn = document.getElementById('saveAnnotation');
    saveBtn.onclick = () => {
      const text = document.getElementById('annotationText').value;
      const color = document.getElementById('annotationColor').value;
      
      this.annotationManager.updateAnnotationText(annotationId, text);
      this.annotationManager.updateColor(annotationId, color);
      
      modal.setAttribute('hidden', '');
      this.updateAnnotationList();
      this.currentAnnotationId = null;
    };
    
    // Setup delete button
    const deleteBtn = document.getElementById('deleteAnnotation');
    deleteBtn.onclick = () => {
      if (confirm('Delete this annotation?')) {
        this.annotationManager.deleteAnnotation(annotationId);
        modal.setAttribute('hidden', '');
        this.updateAnnotationList();
        this.updateAnnotationCount();
        this.currentAnnotationId = null;
      }
    };
  }

  /**
   * Export annotations to JSON file
   */
  exportAnnotations() {
    const json = this.annotationManager.exportAnnotations();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `annotations-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    
    console.log('📥 Annotations exported');
  }

  /**
   * Import annotations from JSON file
   */
  importAnnotations() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const json = event.target.result;
          this.annotationManager.importAnnotations(json);
          this.updateAnnotationList();
          this.updateAnnotationCount();
          console.log('📤 Annotations imported');
        } catch (error) {
          console.error('Failed to import annotations:', error);
          alert('Failed to import annotations. Please check the file format.');
        }
      };
      reader.readAsText(file);
    };
    
    input.click();
  }

  /**
   * Share annotations via link
   */
  shareAnnotations() {
    const link = this.annotationManager.generateShareableLink();
    
    // Show share modal
    const modal = document.getElementById('shareModal');
    modal.removeAttribute('hidden');
    
    const linkInput = document.getElementById('shareLink');
    linkInput.value = link;
    
    // Setup copy button
    const copyBtn = document.getElementById('copyShareLink');
    copyBtn.onclick = () => {
      linkInput.select();
      document.execCommand('copy');
      copyBtn.textContent = '✓ Copied!';
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 2000);
    };
  }
  
  /**
   * Update glucose monitor display
   */
  updateGlucoseDisplay(reading) {
    document.getElementById('glucoseValue').textContent = reading.glucose;
    document.getElementById('glucoseTrend').textContent = this.getGlucoseTrendArrow(reading.trend);
    
    // Update status
    let status = 'In Range';
    if (reading.isHypoglycemic) {
      status = 'Low';
    } else if (reading.isHyperglycemic) {
      status = 'High';
    }
    document.getElementById('glucoseStatus').textContent = status;
    
    // Update statistics
    const stats = this.glucoseSimulator.getTimeInRange(this.glucoseHistory);
    if (stats) {
      document.getElementById('timeInRange').textContent = stats.inRange;
      document.getElementById('avgGlucose').textContent = stats.average;
    }
  }
  
  /**
   * Get glucose trend arrow
   */
  getGlucoseTrendArrow(trend) {
    const arrows = {
      'rising': '↑',
      'falling': '↓',
      'stable': '→'
    };
    return arrows[trend] || '→';
  }
  
  /**
   * Update ECG patch display
   */
  updateECGPatchDisplay(status, arrhythmia) {
    document.getElementById('patchHeartRate').textContent = this.ecgPatchSimulator.getHeartRate();
    document.getElementById('patchBattery').textContent = status.batteryLevel;
    document.getElementById('patchSignal').textContent = status.signalQuality > 80 ? 'Good' : status.signalQuality > 50 ? 'Fair' : 'Poor';
    document.getElementById('patchWearTime').textContent = status.wearTime;
    document.getElementById('patchActivity').textContent = status.activityLevel.charAt(0).toUpperCase() + status.activityLevel.slice(1);
    document.getElementById('pvcCount').textContent = arrhythmia.pvcs;
    document.getElementById('pauseCount').textContent = arrhythmia.pauses;
  }
  
  /**
   * Update BP cuff display
   */
  updateBPCuffDisplay(reading, stats, category, measurementStatus) {
    // Update current reading
    document.getElementById('cuffSystolic').textContent = reading.systolic;
    document.getElementById('cuffDiastolic').textContent = reading.diastolic;
    document.getElementById('cuffMAP').textContent = reading.map;
    document.getElementById('cuffPulse').textContent = reading.heartRate;
    
    // Update category
    const categoryBadge = document.getElementById('bpCategory');
    categoryBadge.textContent = category.category;
    categoryBadge.style.backgroundColor = category.color;
    
    // Update measurement progress
    const progressBar = document.getElementById('measurementProgress');
    if (reading.isMeasuring && measurementStatus) {
      progressBar.removeAttribute('hidden');
      const fill = progressBar.querySelector('.progress-fill');
      const text = progressBar.querySelector('.progress-text');
      fill.style.width = measurementStatus.progress + '%';
      text.textContent = measurementStatus.phase.charAt(0).toUpperCase() + measurementStatus.phase.slice(1) + '...';
    } else {
      progressBar.setAttribute('hidden', '');
    }
    
    // Update time since last measurement
    const minutes = Math.floor(reading.timeSinceLastMeasurement / 60);
    const seconds = reading.timeSinceLastMeasurement % 60;
    document.getElementById('timeSinceMeasurement').textContent =
      `${minutes}m ${seconds}s`;
    
    // Update statistics
    if (stats) {
      document.getElementById('avgSystolic').textContent = stats.systolic.average;
      document.getElementById('avgDiastolic').textContent = stats.diastolic.average;
      document.getElementById('measurementCount').textContent = stats.count;
    }
  }

  /**
   * Update pacemaker display
   */
  updatePacemakerDisplay(status, params, counters) {
    // Update main status
    document.getElementById('pacingMode').textContent = status.mode;
    document.getElementById('currentPacingRate').textContent = status.currentRate;
    
    // Update pacing status
    document.getElementById('atrialPacingStatus').textContent = status.atrialPacing ? 'ON' : 'OFF';
    document.getElementById('ventricularPacingStatus').textContent = status.ventricularPacing ? 'ON' : 'OFF';
    
    // Update pacing icons
    const atrialIcon = document.getElementById('atrialPacingIcon');
    const ventricularIcon = document.getElementById('ventricularPacingIcon');
    atrialIcon.style.color = status.atrialPacing ? '#10b981' : '#64748b';
    ventricularIcon.style.color = status.ventricularPacing ? '#10b981' : '#64748b';
    
    // Update magnet indicator
    const magnetIndicator = document.getElementById('magnetIndicator');
    if (status.magnetApplied) {
      magnetIndicator.removeAttribute('hidden');
    } else {
      magnetIndicator.setAttribute('hidden', '');
    }
    
    // Update battery
    document.getElementById('batteryVoltage').textContent = status.batteryVoltage;
    document.getElementById('batteryPercent').textContent = status.batteryPercentage;
    document.getElementById('batteryLongevity').textContent = status.estimatedLongevity;
    document.getElementById('batteryFill').style.width = status.batteryPercentage + '%';
    
    // Update battery color based on level
    const batteryFill = document.getElementById('batteryFill');
    if (status.batteryPercentage < 20) {
      batteryFill.style.background = '#ef4444';
    } else if (status.batteryPercentage < 40) {
      batteryFill.style.background = '#f59e0b';
    } else {
      batteryFill.style.background = 'linear-gradient(90deg, #10b981 0%, #06b6d4 100%)';
    }
    
    // Update lead impedance
    document.getElementById('atrialImpedance').textContent = status.atrialImpedance;
    document.getElementById('ventricularImpedance').textContent = status.ventricularImpedance;
    
    // Update programming parameters
    document.getElementById('lowerRate').textContent = params.lowerRateLimit;
    document.getElementById('upperRate').textContent = params.upperRateLimit;
    document.getElementById('avDelay').textContent = params.avDelay;
    document.getElementById('rateResponse').textContent = params.rateResponseEnabled ? 'ON' : 'OFF';
    document.getElementById('modeSwitch').textContent = params.modeSwitchEnabled ? 'ON' : 'OFF';
    
    // Update activity level
    document.getElementById('activityLevel').textContent = status.activityLevel + '/7';
    document.getElementById('activityFill').style.width = (status.activityLevel / 7 * 100) + '%';
    
    // Update event counters
    document.getElementById('atrialPacedCount').textContent = counters.atrialPaced;
    document.getElementById('atrialSensedCount').textContent = counters.atrialSensed;
    document.getElementById('ventricularPacedCount').textContent = counters.ventricularPaced;
    document.getElementById('ventricularSensedCount').textContent = counters.ventricularSensed;
    document.getElementById('modeSwitchCount').textContent = counters.modeSwitchEvents;
    document.getElementById('atrialPacingPercent').textContent = counters.atrialPacingPercent;
    document.getElementById('ventricularPacingPercent').textContent = counters.ventricularPacingPercent;
    
    // Update arrhythmia detection
    document.getElementById('pvcCount').textContent = status.pvcs;
    document.getElementById('pvcBurden').textContent = status.pvcBurden;
    document.getElementById('atrialTachyCount').textContent = status.atrialTachyEpisodes;
    
    // Update mode switch active indicator
    const modeSwitchActive = document.getElementById('modeSwitchActive');
    if (status.modeSwitchActive) {
      modeSwitchActive.removeAttribute('hidden');
    } else {
      modeSwitchActive.setAttribute('hidden', '');
    }
  }

  /**
   * Switch to Learn Mode
   */
  switchToLearnMode() {
    this.currentMode = 'learn';
    
    // Update button states
    document.getElementById('learnModeBtn')?.classList.add('active');
    document.getElementById('learnModeBtn')?.classList.remove('btn-secondary');
    document.getElementById('learnModeBtn')?.classList.add('btn-primary');
    document.getElementById('practiceModeBtn')?.classList.remove('active');
    document.getElementById('practiceModeBtn')?.classList.add('btn-secondary');
    document.getElementById('practiceModeBtn')?.classList.remove('btn-primary');
    
    // Show learn mode container, hide practice mode
    const learnContainer = document.getElementById('learnModeContainer');
    const practiceContainer = document.getElementById('practiceModeContainer');
    
    if (learnContainer) {
      learnContainer.removeAttribute('hidden');
      learnContainer.style.display = '';
    }
    
    if (practiceContainer) {
      practiceContainer.setAttribute('hidden', '');
      practiceContainer.style.display = 'none';
    }
    
    // Hide annotation toolbar in learn mode
    const annotationToolbar = document.getElementById('annotationToolbar');
    if (annotationToolbar) {
      annotationToolbar.style.display = 'none';
    }
    
    // Hide annotation panel in learn mode
    const annotationPanel = document.getElementById('annotationPanel');
    if (annotationPanel) {
      annotationPanel.style.display = 'none';
    }
    
    // Pause simulation if running
    if (this.isRunning) {
      this.pause();
    }
    
    // Show device selection for learning
    this.showDeviceSelection();
  }

  /**
   * Switch to Practice Mode
   */
  switchToPracticeMode() {
    this.currentMode = 'practice';
    
    // Update button states
    document.getElementById('practiceModeBtn')?.classList.add('active');
    document.getElementById('practiceModeBtn')?.classList.remove('btn-secondary');
    document.getElementById('practiceModeBtn')?.classList.add('btn-primary');
    document.getElementById('learnModeBtn')?.classList.remove('active');
    document.getElementById('learnModeBtn')?.classList.add('btn-secondary');
    document.getElementById('learnModeBtn')?.classList.remove('btn-primary');
    
    // Hide learn mode container, show practice mode
    const learnContainer = document.getElementById('learnModeContainer');
    const practiceContainer = document.getElementById('practiceModeContainer');
    
    if (learnContainer) {
      learnContainer.setAttribute('hidden', '');
      learnContainer.style.display = 'none';
    }
    
    if (practiceContainer) {
      practiceContainer.removeAttribute('hidden');
      practiceContainer.style.display = 'block';
      practiceContainer.style.visibility = 'visible';
    }
    
    // Show annotation toolbar in practice mode
    const annotationToolbar = document.getElementById('annotationToolbar');
    if (annotationToolbar) {
      annotationToolbar.style.display = '';
    }
    
    // Show annotation panel in practice mode
    const annotationPanel = document.getElementById('annotationPanel');
    if (annotationPanel) {
      annotationPanel.style.display = '';
    }
    
    // Clean up lesson viewer if exists
    if (this.lessonViewer) {
      this.lessonViewer.destroy();
      this.lessonViewer = null;
    }
  }

  /**
   * Show Interactive ECG View
   */
  showInteractiveECG() {
    this.currentView = 'ecg';
    const container = document.getElementById('educationContent');
    
    if (!container) return;
    
    // Clear container
    container.innerHTML = `
      <div class="enhanced-education-header">
        <button class="btn-back" id="backToDevices">← Back to Devices</button>
        <h2>Interactive ECG Anatomy</h2>
      </div>
      <div id="interactiveECGContainer"></div>
    `;
    
    // Initialize Interactive ECG
    const ecgContainer = document.getElementById('interactiveECGContainer');
    if (ecgContainer) {
      this.interactiveECG = new InteractiveECG(ecgContainer);
      this.interactiveECG.render();
    }
    
    // Add back button listener
    document.getElementById('backToDevices')?.addEventListener('click', () => {
      this.showDeviceSelection();
    });
  }

  /**
   * Show Clinical Guidelines View
   */
  showGuidelines() {
    this.currentView = 'guidelines';
    const container = document.getElementById('educationContent');
    
    if (!container) {
      console.error('educationContent container not found');
      return;
    }
    
    console.log('Showing guidelines view');
    
    // Clear container
    container.innerHTML = `
      <div class="enhanced-education-header">
        <button class="btn-back" id="backToDevices">← Back to Devices</button>
        <h2>Clinical Guidelines & Protocols</h2>
      </div>
      <div id="guidelinesContainer"></div>
    `;
    
    // Initialize Guidelines Viewer
    const guidelinesContainer = document.getElementById('guidelinesContainer');
    if (guidelinesContainer) {
      console.log('Initializing GuidelinesViewer');
      this.guidelinesViewer = new GuidelinesViewer(guidelinesContainer, this.guidelinesManager);
      this.guidelinesViewer.render();
      console.log('GuidelinesViewer rendered');
    } else {
      console.error('guidelinesContainer not found');
    }
    
    // Add back button listener
    const backBtn = document.getElementById('backToDevices');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        console.log('Back button clicked');
        this.showDeviceSelection();
      });
    } else {
      console.error('Back button not found');
    }
  }

  /**
   * Show Certification Prep View
   */
  showCertification() {
    this.currentView = 'certification';
    const container = document.getElementById('educationContent');
    
    if (!container) return;
    
    // Clear container
    container.innerHTML = `
      <div class="enhanced-education-header">
        <button class="btn-back" id="backToDevices">← Back to Devices</button>
        <h2>Certification Prep Center</h2>
      </div>
      <div id="certificationContainer"></div>
    `;
    
    // Initialize Certification Progress Tracker
    const certContainer = document.getElementById('certificationContainer');
    if (certContainer) {
      this.certProgressTracker = new CertProgressTracker(certContainer, this.certificationManager);
      this.certProgressTracker.render();
    }
    
    // Add back button listener
    document.getElementById('backToDevices')?.addEventListener('click', () => {
      this.showDeviceSelection();
    });
  }

  /**
   * Show device selection screen in learn mode
   */
  showDeviceSelection() {
    const container = document.getElementById('educationContent');
    if (!container) return;

    const devices = [
      {
        id: 'patientMonitor',
        icon: '🏥',
        title: 'Patient Monitor',
        description: 'Learn about continuous vital signs monitoring in clinical settings'
      },
      {
        id: 'glucoseMonitor',
        icon: '📊',
        title: 'Continuous Glucose Monitor',
        description: 'Learn about continuous glucose monitoring for diabetes management'
      },
      {
        id: 'ecgPatch',
        icon: '💓',
        title: 'Wearable ECG Patch',
        description: 'Learn about continuous cardiac monitoring with wearable ECG technology'
      },
      {
        id: 'bpCuff',
        icon: '🩺',
        title: 'Blood Pressure Cuff',
        description: 'Learn about blood pressure measurement and interpretation'
      },
      {
        id: 'pacemaker',
        icon: '⚡',
        title: 'Cardiac Pacemaker',
        description: 'Learn about advanced cardiac pacing devices and their operation'
      }
    ];

    // Enhanced education features
    const enhancedFeatures = [
      {
        id: 'interactiveECG',
        icon: '📈',
        title: 'Interactive ECG Anatomy',
        description: 'Explore ECG waveforms with interactive annotations and detailed explanations',
        badge: 'NEW'
      },
      {
        id: 'guidelines',
        icon: '📋',
        title: 'Clinical Guidelines',
        description: 'Access AHA guidelines and emergency protocols for evidence-based practice',
        badge: 'NEW'
      },
      {
        id: 'certification',
        icon: '🎓',
        title: 'Certification Prep',
        description: 'Practice ACLS, BLS, and PALS certification exams with detailed feedback',
        badge: 'NEW'
      }
    ];

    container.innerHTML = `
      <div class="device-selection">
        <div class="device-selection-header">
          <h2>Choose a Device to Learn About</h2>
          <p>Select a medical device to start your educational journey</p>
        </div>
        <div class="device-grid">
          ${devices.map(device => `
            <div class="device-card" data-device-id="${device.id}">
              <div class="device-card-icon">${device.icon}</div>
              <h3 class="device-card-title">${device.title}</h3>
              <p class="device-card-description">${device.description}</p>
              <div class="device-card-progress">
                <div class="progress-label">
                  <span>Progress</span>
                  <span>${this.educationManager.getProgress(device.id)}%</span>
                </div>
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${this.educationManager.getProgress(device.id)}%"></div>
                </div>
              </div>
              ${this.getQuizCheckpoint(device.id)}
            </div>
          `).join('')}
        </div>

        <div class="device-selection-header" style="margin-top: 3rem;">
          <h2>Enhanced Learning Tools</h2>
          <p>Advanced educational resources for deeper understanding</p>
        </div>
        <div class="device-grid">
          ${enhancedFeatures.map(feature => `
            <div class="device-card enhanced-feature-card" data-feature-id="${feature.id}">
              ${feature.badge ? `<div class="feature-badge">${feature.badge}</div>` : ''}
              <div class="device-card-icon">${feature.icon}</div>
              <h3 class="device-card-title">${feature.title}</h3>
              <p class="device-card-description">${feature.description}</p>
              <div class="feature-cta">
                <span class="cta-arrow">→</span>
                <span>Explore Now</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Add click handlers for device cards
    container.querySelectorAll('.device-card:not(.enhanced-feature-card)').forEach(card => {
      card.addEventListener('click', () => {
        const deviceId = card.dataset.deviceId;
        this.loadDeviceLesson(deviceId);
      });
    });

    // Add click handlers for enhanced feature cards
    container.querySelectorAll('.enhanced-feature-card').forEach(card => {
      card.addEventListener('click', () => {
        const featureId = card.dataset.featureId;
        switch(featureId) {
          case 'interactiveECG':
            this.showInteractiveECG();
            break;
          case 'guidelines':
            this.showGuidelines();
            break;
          case 'certification':
            this.showCertification();
            break;
        }
      });
    });

    // Listen for switch to practice mode from lesson viewer
    container.addEventListener('switch-to-practice', (e) => {
      this.switchToPracticeMode();
      // Optionally switch to the device that was just learned
      if (e.detail && e.detail.deviceType) {
        const deviceMap = {
          'patientMonitor': 'monitor',
          'glucoseMonitor': 'glucose',
          'ecgPatch': 'ecgPatch',
          'bpCuff': 'bpCuff'
        };
        const practiceDevice = deviceMap[e.detail.deviceType];
        if (practiceDevice) {
          this.switchDevice(practiceDevice);
        }
      }
    });
  }

  /**
   * Get device statistics for display
   */
  getDeviceStats(deviceId) {
    const quizScore = this.educationManager.getQuizScore(deviceId);
    const progress = this.educationManager.getProgress(deviceId);
    
    let stats = [];
    
    if (progress > 0) {
      stats.push(`<div class="stat-item"><span class="stat-icon">📖</span> ${progress}% Complete</div>`);
    }
    
    if (quizScore) {
      const icon = quizScore.score >= 70 ? '✅' : '📝';
      stats.push(`<div class="stat-item"><span class="stat-icon">${icon}</span> Quiz: ${quizScore.score}%</div>`);
    }
    
    return stats.join('');
  }

  /**
   * Get quiz checkpoint display for device card
   */
  getQuizCheckpoint(deviceId) {
    const quizScore = this.educationManager.getQuizScore(deviceId);
    
    if (!quizScore) {
      return `
        <div class="quiz-checkpoint quiz-not-started">
          <div class="quiz-checkpoint-icon">📝</div>
          <div class="quiz-checkpoint-content">
            <div class="quiz-checkpoint-title">Quiz Not Started</div>
            <div class="quiz-checkpoint-subtitle">Complete the lesson to unlock the quiz</div>
          </div>
        </div>
      `;
    }
    
    const isPassed = quizScore.score >= 70;
    const statusClass = isPassed ? 'quiz-passed' : 'quiz-failed';
    const icon = isPassed ? '✅' : '⚠️';
    const statusText = isPassed ? 'Passed' : 'Needs Improvement';
    const attempts = quizScore.attempts || 1;
    const lastAttempt = quizScore.date ? new Date(quizScore.date).toLocaleDateString() : 'Unknown';
    
    return `
      <div class="quiz-checkpoint ${statusClass}">
        <div class="quiz-checkpoint-icon">${icon}</div>
        <div class="quiz-checkpoint-content">
          <div class="quiz-checkpoint-title">Quiz ${statusText}</div>
          <div class="quiz-checkpoint-score">${quizScore.score}%</div>
          <div class="quiz-checkpoint-details">
            <span>Attempts: ${attempts}</span>
            <span>Last: ${lastAttempt}</span>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Load educational content for a specific device
   */
  async loadDeviceLesson(deviceId) {
    const container = document.getElementById('educationContent');
    if (!container) return;

    // Show loading state
    container.innerHTML = '<div style="text-align: center; padding: 50px; color: white;"><h2>Loading lesson...</h2></div>';

    try {
      // Create lesson viewer if it doesn't exist
      if (!this.lessonViewer) {
        this.lessonViewer = new LessonViewer(container, this.educationManager);
      }

      // Load the device content
      await this.lessonViewer.loadDevice(deviceId);
    } catch (error) {
      console.error('Failed to load lesson:', error);
      container.innerHTML = `
        <div style="text-align: center; padding: 50px; color: white;">
          <h2>Error Loading Lesson</h2>
          <p>Failed to load educational content. Please try again.</p>
          <button onclick="window.app.showDeviceSelection()" class="btn btn-primary" style="margin-top: 20px;">
            Back to Device Selection
          </button>
        </div>
      `;
    }
  }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.app = new SimulationApp();
  });
} else {
  window.app = new SimulationApp();
}

// Made with Bob
