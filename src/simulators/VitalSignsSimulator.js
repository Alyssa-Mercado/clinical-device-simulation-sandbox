/**
 * Vital Signs Simulator
 * Generates realistic vital signs with physiological relationships
 */

import { VITAL_RANGES, calculateMAP } from '../utils/constants.js';

export class VitalSignsSimulator {
  constructor() {
    // Current vital signs
    this.vitals = {
      heartRate: 75,
      systolic: 120,
      diastolic: 80,
      map: 93,
      spo2: 98,
      perfusionIndex: 2.5,
      respRate: 16,
      temperature: 37.0
    };
    
    // Baseline values (for scenario)
    this.baseline = { ...this.vitals };
    
    // Variation ranges
    this.variation = {
      heartRate: 5,
      systolic: 8,
      diastolic: 5,
      spo2: 1,
      respRate: 2,
      temperature: 0.2
    };
    
    // Trends (for deteriorating scenarios)
    this.trends = {
      heartRate: { rate: 0, max: 180, min: 40 },
      systolic: { rate: 0, max: 220, min: 60 },
      diastolic: { rate: 0, max: 140, min: 40 },
      spo2: { rate: 0, max: 100, min: 70 },
      respRate: { rate: 0, max: 40, min: 6 },
      temperature: { rate: 0, max: 42, min: 32 }
    };
    
    // Time tracking
    this.time = 0;
    this.lastUpdate = 0;
    
    // Respiratory cycle
    this.respiratoryCycle = 0;
    
    // Cardiac cycle
    this.cardiacCycle = 0;
  }

  /**
   * Set baseline vital signs from scenario
   */
  setBaseline(vitals) {
    if (vitals.heartRate) {
      this.baseline.heartRate = vitals.heartRate.baseline;
      this.variation.heartRate = vitals.heartRate.variation || 5;
      if (vitals.heartRate.trend) {
        this.trends.heartRate = { ...this.trends.heartRate, ...vitals.heartRate.trend };
      }
    }
    
    if (vitals.systolic) {
      this.baseline.systolic = vitals.systolic.baseline;
      this.variation.systolic = vitals.systolic.variation || 8;
      if (vitals.systolic.trend) {
        this.trends.systolic = { ...this.trends.systolic, ...vitals.systolic.trend };
      }
    }
    
    if (vitals.diastolic) {
      this.baseline.diastolic = vitals.diastolic.baseline;
      this.variation.diastolic = vitals.diastolic.variation || 5;
      if (vitals.diastolic.trend) {
        this.trends.diastolic = { ...this.trends.diastolic, ...vitals.diastolic.trend };
      }
    }
    
    if (vitals.spo2) {
      this.baseline.spo2 = vitals.spo2.baseline;
      this.variation.spo2 = vitals.spo2.variation || 1;
      if (vitals.spo2.trend) {
        this.trends.spo2 = { ...this.trends.spo2, ...vitals.spo2.trend };
      }
    }
    
    if (vitals.respRate) {
      this.baseline.respRate = vitals.respRate.baseline;
      this.variation.respRate = vitals.respRate.variation || 2;
      if (vitals.respRate.trend) {
        this.trends.respRate = { ...this.trends.respRate, ...vitals.respRate.trend };
      }
    }
    
    if (vitals.temperature) {
      this.baseline.temperature = vitals.temperature.baseline;
      this.variation.temperature = vitals.temperature.variation || 0.2;
      if (vitals.temperature.trend) {
        this.trends.temperature = { ...this.trends.temperature, ...vitals.temperature.trend };
      }
    }
    
    // Initialize current vitals to baseline
    this.vitals = { ...this.baseline };
    this.vitals.map = calculateMAP(this.vitals.systolic, this.vitals.diastolic);
  }

  /**
   * Update vital signs
   */
  update(deltaTime) {
    this.time += deltaTime;
    
    // Update cycles
    this.updateCycles(deltaTime);
    
    // Apply trends (for deteriorating scenarios)
    this.applyTrends(deltaTime);
    
    // Update each vital sign with physiological variation
    this.updateHeartRate();
    this.updateBloodPressure();
    this.updateSpO2();
    this.updateRespiratoryRate();
    this.updateTemperature();
    
    // Calculate derived values
    this.vitals.map = calculateMAP(this.vitals.systolic, this.vitals.diastolic);
    
    return this.vitals;
  }

  /**
   * Update respiratory and cardiac cycles
   */
  updateCycles(deltaTime) {
    // Respiratory cycle (affects BP and HR slightly)
    const respPeriod = 60 / this.baseline.respRate;
    this.respiratoryCycle = (this.respiratoryCycle + deltaTime / respPeriod) % 1;
    
    // Cardiac cycle
    const cardiacPeriod = 60 / this.baseline.heartRate;
    this.cardiacCycle = (this.cardiacCycle + deltaTime / cardiacPeriod) % 1;
  }

  /**
   * Apply trends over time (for deteriorating scenarios)
   */
  applyTrends(deltaTime) {
    const minutesPassed = deltaTime / 60;
    
    Object.keys(this.trends).forEach(vital => {
      const trend = this.trends[vital];
      if (trend.rate !== 0) {
        this.baseline[vital] += trend.rate * minutesPassed;
        
        // Apply limits
        if (trend.max !== undefined) {
          this.baseline[vital] = Math.min(this.baseline[vital], trend.max);
        }
        if (trend.min !== undefined) {
          this.baseline[vital] = Math.max(this.baseline[vital], trend.min);
        }
      }
    });
  }

  /**
   * Update heart rate with variation
   */
  updateHeartRate() {
    // Base variation
    const randomVariation = (Math.random() - 0.5) * this.variation.heartRate;
    
    // Respiratory sinus arrhythmia (HR increases slightly during inspiration)
    const respiratoryEffect = Math.sin(this.respiratoryCycle * 2 * Math.PI) * 2;
    
    this.vitals.heartRate = Math.round(
      this.baseline.heartRate + randomVariation + respiratoryEffect
    );
    
    // Clamp to valid range
    this.vitals.heartRate = Math.max(
      VITAL_RANGES.heartRate.min,
      Math.min(VITAL_RANGES.heartRate.max, this.vitals.heartRate)
    );
  }

  /**
   * Update blood pressure with physiological variation
   */
  updateBloodPressure() {
    // Respiratory variation (BP decreases slightly during inspiration)
    const respiratoryEffect = Math.sin(this.respiratoryCycle * 2 * Math.PI) * 3;
    
    // Cardiac cycle variation
    const cardiacEffect = Math.sin(this.cardiacCycle * 2 * Math.PI) * 5;
    
    // Random variation
    const systolicVariation = (Math.random() - 0.5) * this.variation.systolic;
    const diastolicVariation = (Math.random() - 0.5) * this.variation.diastolic;
    
    // Update systolic
    this.vitals.systolic = Math.round(
      this.baseline.systolic + systolicVariation - respiratoryEffect + cardiacEffect
    );
    
    // Update diastolic
    this.vitals.diastolic = Math.round(
      this.baseline.diastolic + diastolicVariation - respiratoryEffect * 0.5
    );
    
    // Ensure diastolic is always less than systolic
    if (this.vitals.diastolic >= this.vitals.systolic - 20) {
      this.vitals.diastolic = this.vitals.systolic - 20;
    }
    
    // Clamp to valid ranges
    this.vitals.systolic = Math.max(
      VITAL_RANGES.systolic.min,
      Math.min(VITAL_RANGES.systolic.max, this.vitals.systolic)
    );
    
    this.vitals.diastolic = Math.max(
      VITAL_RANGES.diastolic.min,
      Math.min(VITAL_RANGES.diastolic.max, this.vitals.diastolic)
    );
  }

  /**
   * Update SpO2 with variation
   */
  updateSpO2() {
    // Random variation
    const randomVariation = (Math.random() - 0.5) * this.variation.spo2;
    
    // Respiratory cycle effect (slight increase during inspiration)
    const respiratoryEffect = Math.sin(this.respiratoryCycle * 2 * Math.PI) * 0.5;
    
    // Perfusion-related variation
    const perfusionEffect = (Math.random() - 0.5) * 0.3;
    
    this.vitals.spo2 = Math.round(
      this.baseline.spo2 + randomVariation + respiratoryEffect + perfusionEffect
    );
    
    // Clamp to valid range
    this.vitals.spo2 = Math.max(
      VITAL_RANGES.spo2.min,
      Math.min(VITAL_RANGES.spo2.max, this.vitals.spo2)
    );
    
    // Update perfusion index (related to SpO2 quality)
    this.vitals.perfusionIndex = Math.max(
      0.5,
      Math.min(10, 2.5 + (Math.random() - 0.5) * 0.5)
    );
  }

  /**
   * Update respiratory rate
   */
  updateRespiratoryRate() {
    // Random variation
    const randomVariation = (Math.random() - 0.5) * this.variation.respRate;
    
    this.vitals.respRate = Math.round(
      this.baseline.respRate + randomVariation
    );
    
    // Clamp to valid range
    this.vitals.respRate = Math.max(
      VITAL_RANGES.respRate.min,
      Math.min(VITAL_RANGES.respRate.max, this.vitals.respRate)
    );
  }

  /**
   * Update temperature
   */
  updateTemperature() {
    // Random variation
    const randomVariation = (Math.random() - 0.5) * this.variation.temperature;
    
    // Circadian rhythm (slight decrease at night, increase during day)
    const hour = new Date().getHours();
    const circadianEffect = Math.sin((hour - 6) * Math.PI / 12) * 0.2;
    
    this.vitals.temperature = parseFloat(
      (this.baseline.temperature + randomVariation + circadianEffect).toFixed(1)
    );
    
    // Clamp to valid range
    this.vitals.temperature = Math.max(
      VITAL_RANGES.temperature.min,
      Math.min(VITAL_RANGES.temperature.max, this.vitals.temperature)
    );
  }

  /**
   * Get current vital signs
   */
  getVitals() {
    return { ...this.vitals };
  }

  /**
   * Reset simulator
   */
  reset() {
    this.time = 0;
    this.lastUpdate = 0;
    this.respiratoryCycle = 0;
    this.cardiacCycle = 0;
    this.vitals = { ...this.baseline };
    this.vitals.map = calculateMAP(this.vitals.systolic, this.vitals.diastolic);
  }

  /**
   * Simulate acute event (e.g., sudden drop in BP)
   */
  simulateEvent(eventType, parameters) {
    switch (eventType) {
      case 'hypotension':
        this.baseline.systolic -= parameters.amount || 30;
        this.baseline.diastolic -= parameters.amount * 0.6 || 20;
        break;
      
      case 'tachycardia':
        this.baseline.heartRate += parameters.amount || 30;
        break;
      
      case 'desaturation':
        this.baseline.spo2 -= parameters.amount || 5;
        break;
      
      case 'fever':
        this.baseline.temperature += parameters.amount || 1.5;
        break;
      
      case 'tachypnea':
        this.baseline.respRate += parameters.amount || 10;
        break;
    }
  }
}

// Made with Bob
