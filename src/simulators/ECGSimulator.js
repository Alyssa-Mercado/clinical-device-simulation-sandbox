/**
 * ECG Simulator
 * Generates realistic ECG waveforms with various rhythms and artifacts
 */

import { ECG_CONFIG, RHYTHM_TYPES } from '../utils/constants.js';

export class ECGSimulator {
  constructor() {
    this.heartRate = 75; // bpm
    this.rhythm = 'sinus';
    this.time = 0;
    this.lastRWaveTime = 0;
    this.rrInterval = 60 / this.heartRate; // seconds
    this.artifacts = {
      baselineWander: true,
      muscleNoise: false,
      powerlineNoise: false
    };
    this.stElevation = 0; // mm
  }

  /**
   * Set heart rate
   */
  setHeartRate(rate) {
    this.heartRate = Math.max(30, Math.min(200, rate));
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
   * Set ST elevation (for MI simulation)
   */
  setSTElevation(elevation) {
    this.stElevation = elevation;
  }

  /**
   * Enable/disable artifacts
   */
  setArtifacts(artifacts) {
    this.artifacts = { ...this.artifacts, ...artifacts };
  }

  /**
   * Generate ECG value at current time
   */
  getValue(deltaTime) {
    this.time += deltaTime;
    
    // Calculate position in cardiac cycle
    const timeSinceLastBeat = this.time - this.lastRWaveTime;
    
    // Add rhythm variability
    const rhythmConfig = RHYTHM_TYPES[this.rhythm];
    const rrVariability = rhythmConfig?.rrVariability || 0.05;
    const variableRR = this.rrInterval * (1 + (Math.random() - 0.5) * rrVariability);
    
    // Check if it's time for next beat
    if (timeSinceLastBeat >= variableRR) {
      this.lastRWaveTime = this.time;
    }
    
    // Calculate phase (0 to 1) within current cardiac cycle
    const phase = timeSinceLastBeat / variableRR;
    
    // Generate waveform components
    let ecgValue = 0;
    
    // P wave (atrial depolarization)
    if (!rhythmConfig?.noPWave) {
      ecgValue += this.generatePWave(phase);
    }
    
    // QRS complex (ventricular depolarization)
    ecgValue += this.generateQRSComplex(phase, rhythmConfig?.wideQRS);
    
    // T wave (ventricular repolarization)
    ecgValue += this.generateTWave(phase);
    
    // Add ST elevation if present
    if (this.stElevation > 0) {
      ecgValue += this.generateSTElevation(phase);
    }
    
    // Add artifacts
    ecgValue += this.generateArtifacts();
    
    return ecgValue;
  }

  /**
   * Generate P wave using Gaussian function
   */
  generatePWave(phase) {
    const { pWave } = ECG_CONFIG;
    const center = 0.15; // P wave occurs at 15% of cycle
    const width = 0.04;
    
    return pWave.amplitude * this.gaussian(phase, center, width);
  }

  /**
   * Generate QRS complex
   */
  generateQRSComplex(phase, wideQRS = false) {
    const { qWave, rWave, sWave } = ECG_CONFIG;
    const qrsCenter = 0.38; // QRS occurs at 38% of cycle
    const widthMultiplier = wideQRS ? 2 : 1;
    
    // Q wave
    const qValue = qWave.amplitude * this.gaussian(
      phase, 
      qrsCenter - 0.02, 
      0.01 * widthMultiplier
    );
    
    // R wave
    const rValue = rWave.amplitude * this.gaussian(
      phase, 
      qrsCenter, 
      0.015 * widthMultiplier
    );
    
    // S wave
    const sValue = sWave.amplitude * this.gaussian(
      phase, 
      qrsCenter + 0.03, 
      0.01 * widthMultiplier
    );
    
    return qValue + rValue + sValue;
  }

  /**
   * Generate T wave
   */
  generateTWave(phase) {
    const { tWave } = ECG_CONFIG;
    const center = 0.65; // T wave occurs at 65% of cycle
    const width = 0.08;
    
    return tWave.amplitude * this.gaussian(phase, center, width);
  }

  /**
   * Generate ST elevation
   */
  generateSTElevation(phase) {
    // ST segment is between QRS and T wave (40-60% of cycle)
    if (phase >= 0.42 && phase <= 0.60) {
      return this.stElevation * 0.1; // Convert mm to amplitude units
    }
    return 0;
  }

  /**
   * Generate artifacts and noise
   */
  generateArtifacts() {
    let noise = 0;
    
    // Baseline wander (respiratory artifact)
    if (this.artifacts.baselineWander) {
      const { baselineWander } = ECG_CONFIG;
      noise += baselineWander.amplitude * 
               Math.sin(2 * Math.PI * baselineWander.frequency * this.time);
    }
    
    // Muscle noise (EMG artifact)
    if (this.artifacts.muscleNoise) {
      const { muscleNoise } = ECG_CONFIG;
      noise += muscleNoise.amplitude * (Math.random() - 0.5) * 2;
    }
    
    // Powerline interference (50/60 Hz)
    if (this.artifacts.powerlineNoise) {
      const { powerlineNoise } = ECG_CONFIG;
      noise += powerlineNoise.amplitude * 
               Math.sin(2 * Math.PI * powerlineNoise.frequency * this.time);
    }
    
    return noise;
  }

  /**
   * Gaussian function for smooth waveform components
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
  }

  /**
   * Get current heart rate
   */
  getHeartRate() {
    return this.heartRate;
  }

  /**
   * Detect R-wave peaks for heart rate calculation
   */
  isRWavePeak(phase) {
    return phase >= 0.37 && phase <= 0.39;
  }
}

// Made with Bob
