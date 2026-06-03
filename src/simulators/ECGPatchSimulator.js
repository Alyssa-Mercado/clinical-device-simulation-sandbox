/**
 * ECG Patch Simulator
 * Simulates wearable ECG patch devices (like Holter monitors or smart patches)
 * Focuses on long-term monitoring with arrhythmia detection
 */

import { ECG_CONFIG, RHYTHM_TYPES } from '../utils/constants.js';

export class ECGPatchSimulator {
  constructor() {
    // Inherits basic ECG generation but adds patch-specific features
    this.heartRate = 75;
    this.rhythm = 'sinus';
    this.time = 0;
    this.lastRWaveTime = 0;
    this.rrInterval = 60 / this.heartRate;
    
    // Patch-specific features
    this.batteryLevel = 100; // Percentage
    this.signalQuality = 95; // Percentage (0-100)
    this.isAttached = true;
    this.skinContact = true;
    
    // Activity detection
    this.activityLevel = 'resting'; // 'resting', 'walking', 'running', 'sleeping'
    this.movementArtifacts = false;
    
    // Arrhythmia detection
    this.arrhythmiaEvents = [];
    this.pvcs = 0; // Premature ventricular contractions count
    this.pauses = 0; // Cardiac pauses count
    
    // Heart rate variability (HRV)
    this.hrvEnabled = true;
    this.sdnn = 50; // Standard deviation of NN intervals (ms)
    this.rmssd = 40; // Root mean square of successive differences (ms)
    
    // Wear time tracking
    this.wearTime = 0;
    this.totalWearTime = 0;
  }

  /**
   * Set activity level
   */
  setActivity(activity) {
    this.activityLevel = activity;
    
    // Adjust heart rate based on activity
    switch (activity) {
      case 'sleeping':
        this.heartRate = 55 + Math.random() * 10;
        this.movementArtifacts = false;
        break;
      case 'resting':
        this.heartRate = 65 + Math.random() * 15;
        this.movementArtifacts = false;
        break;
      case 'walking':
        this.heartRate = 90 + Math.random() * 20;
        this.movementArtifacts = true;
        break;
      case 'running':
        this.heartRate = 130 + Math.random() * 30;
        this.movementArtifacts = true;
        break;
    }
    
    this.rrInterval = 60 / this.heartRate;
  }

  /**
   * Set rhythm type
   */
  setRhythm(rhythm) {
    if (RHYTHM_TYPES[rhythm]) {
      this.rhythm = rhythm;
    }
  }

  /**
   * Simulate patch detachment
   */
  setAttachment(attached) {
    this.isAttached = attached;
    this.skinContact = attached;
    this.signalQuality = attached ? 95 : 10;
  }

  /**
   * Generate ECG value with patch-specific characteristics
   */
  getValue(deltaTime) {
    this.time += deltaTime;
    this.wearTime += deltaTime;
    this.totalWearTime += deltaTime;
    
    // Drain battery (very slowly - patches last days/weeks)
    this.batteryLevel -= deltaTime / (7 * 24 * 3600) * 100; // 7 days battery life
    this.batteryLevel = Math.max(0, this.batteryLevel);
    
    // Check if patch is attached
    if (!this.isAttached) {
      return this.generateNoiseSignal();
    }
    
    // Calculate position in cardiac cycle
    const timeSinceLastBeat = this.time - this.lastRWaveTime;
    
    // Add rhythm variability and HRV
    const rhythmConfig = RHYTHM_TYPES[this.rhythm];
    let rrVariability = rhythmConfig?.rrVariability || 0.05;
    
    // Enhance HRV during rest/sleep
    if (this.hrvEnabled && (this.activityLevel === 'resting' || this.activityLevel === 'sleeping')) {
      rrVariability += 0.1;
    }
    
    const variableRR = this.rrInterval * (1 + (Math.random() - 0.5) * rrVariability);
    
    // Check for arrhythmia events
    this.checkForArrhythmias(timeSinceLastBeat, variableRR);
    
    // Check if it's time for next beat
    if (timeSinceLastBeat >= variableRR) {
      this.lastRWaveTime = this.time;
    }
    
    // Calculate phase
    const phase = timeSinceLastBeat / variableRR;
    
    // Generate waveform
    let ecgValue = this.generateWaveform(phase, rhythmConfig);
    
    // Add movement artifacts if active
    if (this.movementArtifacts) {
      ecgValue += this.generateMovementArtifact();
    }
    
    // Add baseline wander (common in patches)
    ecgValue += this.generateBaselineWander();
    
    // Simulate signal quality degradation
    if (this.signalQuality < 50) {
      ecgValue += (Math.random() - 0.5) * 0.3;
    }
    
    return ecgValue;
  }

  /**
   * Generate ECG waveform
   */
  generateWaveform(phase, rhythmConfig) {
    let ecgValue = 0;
    
    // P wave
    if (!rhythmConfig?.noPWave) {
      ecgValue += this.generatePWave(phase);
    }
    
    // QRS complex
    ecgValue += this.generateQRSComplex(phase, rhythmConfig?.wideQRS);
    
    // T wave
    ecgValue += this.generateTWave(phase);
    
    return ecgValue;
  }

  /**
   * Generate P wave
   */
  generatePWave(phase) {
    const center = 0.15;
    const width = 0.04;
    const amplitude = 0.2;
    return amplitude * this.gaussian(phase, center, width);
  }

  /**
   * Generate QRS complex
   */
  generateQRSComplex(phase, wideQRS = false) {
    const qrsCenter = 0.38;
    const widthMultiplier = wideQRS ? 2 : 1;
    
    const qValue = -0.3 * this.gaussian(phase, qrsCenter - 0.02, 0.01 * widthMultiplier);
    const rValue = 1.5 * this.gaussian(phase, qrsCenter, 0.015 * widthMultiplier);
    const sValue = -0.4 * this.gaussian(phase, qrsCenter + 0.03, 0.01 * widthMultiplier);
    
    return qValue + rValue + sValue;
  }

  /**
   * Generate T wave
   */
  generateTWave(phase) {
    const center = 0.65;
    const width = 0.08;
    const amplitude = 0.3;
    return amplitude * this.gaussian(phase, center, width);
  }

  /**
   * Generate movement artifact
   */
  generateMovementArtifact() {
    const intensity = this.activityLevel === 'running' ? 0.3 : 0.1;
    return (Math.random() - 0.5) * intensity;
  }

  /**
   * Generate baseline wander
   */
  generateBaselineWander() {
    // Respiratory and movement-induced baseline wander
    const respiratoryFreq = this.activityLevel === 'running' ? 0.5 : 0.25;
    return 0.05 * Math.sin(2 * Math.PI * respiratoryFreq * this.time);
  }

  /**
   * Generate noise signal (when detached)
   */
  generateNoiseSignal() {
    return (Math.random() - 0.5) * 0.5;
  }

  /**
   * Check for arrhythmia events
   */
  checkForArrhythmias(timeSinceLastBeat, expectedRR) {
    // Simulate occasional PVCs (premature ventricular contractions)
    if (Math.random() < 0.001) { // 0.1% chance per beat
      this.pvcs++;
      this.arrhythmiaEvents.push({
        type: 'PVC',
        time: this.time,
        description: 'Premature ventricular contraction detected'
      });
    }
    
    // Simulate occasional pauses
    if (timeSinceLastBeat > expectedRR * 2 && Math.random() < 0.0001) {
      this.pauses++;
      this.arrhythmiaEvents.push({
        type: 'Pause',
        time: this.time,
        duration: timeSinceLastBeat,
        description: `Cardiac pause detected (${timeSinceLastBeat.toFixed(1)}s)`
      });
    }
    
    // Keep only recent events (last hour)
    this.arrhythmiaEvents = this.arrhythmiaEvents.filter(
      event => (this.time - event.time) < 3600
    );
  }

  /**
   * Calculate heart rate variability metrics
   */
  calculateHRV(rrIntervals) {
    if (rrIntervals.length < 2) return null;
    
    // SDNN: Standard deviation of NN intervals
    const mean = rrIntervals.reduce((a, b) => a + b, 0) / rrIntervals.length;
    const squaredDiffs = rrIntervals.map(rr => Math.pow(rr - mean, 2));
    const sdnn = Math.sqrt(squaredDiffs.reduce((a, b) => a + b, 0) / rrIntervals.length);
    
    // RMSSD: Root mean square of successive differences
    const successiveDiffs = [];
    for (let i = 1; i < rrIntervals.length; i++) {
      successiveDiffs.push(Math.pow(rrIntervals[i] - rrIntervals[i - 1], 2));
    }
    const rmssd = Math.sqrt(successiveDiffs.reduce((a, b) => a + b, 0) / successiveDiffs.length);
    
    return {
      sdnn: Math.round(sdnn),
      rmssd: Math.round(rmssd),
      meanHR: Math.round(60000 / mean) // Convert ms to bpm
    };
  }

  /**
   * Get patch status
   */
  getStatus() {
    return {
      batteryLevel: Math.round(this.batteryLevel),
      signalQuality: Math.round(this.signalQuality),
      isAttached: this.isAttached,
      skinContact: this.skinContact,
      activityLevel: this.activityLevel,
      wearTime: this.formatTime(this.wearTime),
      totalWearTime: this.formatTime(this.totalWearTime)
    };
  }

  /**
   * Get arrhythmia summary
   */
  getArrhythmiaSummary() {
    return {
      pvcs: this.pvcs,
      pauses: this.pauses,
      recentEvents: this.arrhythmiaEvents.slice(-10), // Last 10 events
      totalEvents: this.arrhythmiaEvents.length
    };
  }

  /**
   * Format time in HH:MM:SS
   */
  formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  /**
   * Gaussian function
   */
  gaussian(x, center, width) {
    const exponent = -Math.pow(x - center, 2) / (2 * Math.pow(width, 2));
    return Math.exp(exponent);
  }

  /**
   * Reset simulator
   */
  reset() {
    this.time = 0;
    this.lastRWaveTime = 0;
    this.wearTime = 0;
    this.arrhythmiaEvents = [];
    this.pvcs = 0;
    this.pauses = 0;
  }

  /**
   * Get current heart rate
   */
  getHeartRate() {
    return Math.round(this.heartRate);
  }
}

// Made with Bob
