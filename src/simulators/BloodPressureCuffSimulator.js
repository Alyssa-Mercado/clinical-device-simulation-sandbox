/**
 * Blood Pressure Cuff Simulator
 * Simulates automated blood pressure monitoring devices (NIBP - Non-Invasive Blood Pressure)
 * Includes oscillometric measurement simulation
 */

export class BloodPressureCuffSimulator {
  constructor() {
    // Current blood pressure values
    this.systolic = 120;
    this.diastolic = 80;
    this.map = 93; // Mean arterial pressure
    this.heartRate = 75;
    
    // Baseline values
    this.baselineSystolic = 120;
    this.baselineDiastolic = 80;
    
    // Measurement state
    this.isMeasuring = false;
    this.measurementProgress = 0;
    this.cuffPressure = 0;
    this.maxCuffPressure = 180;
    
    // Measurement timing
    this.measurementInterval = 300; // 5 minutes between auto measurements
    this.timeSinceLastMeasurement = 0;
    this.autoMeasure = true;
    
    // Measurement quality
    this.measurementQuality = 'good'; // 'good', 'fair', 'poor', 'error'
    this.motionDetected = false;
    this.irregularHeartbeat = false;
    
    // Cuff fit
    this.cuffFit = 'proper'; // 'proper', 'loose', 'tight'
    
    // Patient position
    this.position = 'sitting'; // 'sitting', 'standing', 'lying'
    
    // Measurement history
    this.measurements = [];
    this.maxHistory = 100;
    
    // Device settings
    this.units = 'mmHg'; // 'mmHg' or 'kPa'
    this.alarmEnabled = true;
    
    // Time tracking
    this.time = 0;
  }

  /**
   * Set baseline blood pressure
   */
  setBaseline(systolic, diastolic) {
    this.baselineSystolic = systolic;
    this.baselineDiastolic = diastolic;
    this.systolic = systolic;
    this.diastolic = diastolic;
    this.map = Math.round((systolic + 2 * diastolic) / 3);
  }

  /**
   * Set patient position
   */
  setPosition(position) {
    this.position = position;
    
    // Position affects blood pressure
    switch (position) {
      case 'standing':
        // Slight decrease when standing
        this.baselineSystolic -= 5;
        this.baselineDiastolic -= 3;
        break;
      case 'lying':
        // Slight increase when lying
        this.baselineSystolic += 3;
        this.baselineDiastolic += 2;
        break;
      case 'sitting':
      default:
        // Normal baseline
        break;
    }
  }

  /**
   * Set cuff fit quality
   */
  setCuffFit(fit) {
    this.cuffFit = fit;
    
    // Poor cuff fit affects measurement quality
    if (fit === 'loose') {
      this.measurementQuality = 'poor';
    } else if (fit === 'tight') {
      this.measurementQuality = 'fair';
    } else {
      this.measurementQuality = 'good';
    }
  }

  /**
   * Start a blood pressure measurement
   */
  startMeasurement() {
    if (this.isMeasuring) return;
    
    console.log('Starting BP measurement...');
    this.isMeasuring = true;
    this.measurementProgress = 0;
    this.cuffPressure = 0;
    this.motionDetected = false;
    
    // Simulate motion detection (random chance)
    if (Math.random() < 0.1) {
      this.motionDetected = true;
    }
  }

  /**
   * Update measurement process
   */
  updateMeasurement(deltaTime) {
    if (!this.isMeasuring) return null;
    
    // Measurement takes about 30-45 seconds
    const measurementDuration = 35;
    this.measurementProgress += (deltaTime / measurementDuration) * 100;
    
    // Phase 1: Inflation (0-30%)
    if (this.measurementProgress < 30) {
      this.cuffPressure = (this.measurementProgress / 30) * this.maxCuffPressure;
      return {
        phase: 'inflating',
        progress: this.measurementProgress,
        cuffPressure: Math.round(this.cuffPressure)
      };
    }
    
    // Phase 2: Deflation and measurement (30-90%)
    if (this.measurementProgress < 90) {
      const deflationProgress = (this.measurementProgress - 30) / 60;
      this.cuffPressure = this.maxCuffPressure * (1 - deflationProgress);
      
      return {
        phase: 'measuring',
        progress: this.measurementProgress,
        cuffPressure: Math.round(this.cuffPressure)
      };
    }
    
    // Phase 3: Complete (90-100%)
    if (this.measurementProgress >= 100) {
      this.completeMeasurement();
      return {
        phase: 'complete',
        progress: 100,
        cuffPressure: 0
      };
    }
  }

  /**
   * Complete measurement and calculate values
   */
  completeMeasurement() {
    this.isMeasuring = false;
    this.measurementProgress = 0;
    this.cuffPressure = 0;
    
    // Check for measurement errors
    if (this.motionDetected) {
      this.measurementQuality = 'error';
      console.log('Measurement error: Motion detected');
      return;
    }
    
    if (this.cuffFit === 'loose') {
      this.measurementQuality = 'poor';
    }
    
    // Calculate blood pressure with variations
    const systolicVariation = (Math.random() - 0.5) * 10;
    const diastolicVariation = (Math.random() - 0.5) * 6;
    
    this.systolic = Math.round(this.baselineSystolic + systolicVariation);
    this.diastolic = Math.round(this.baselineDiastolic + diastolicVariation);
    this.map = Math.round((this.systolic + 2 * this.diastolic) / 3);
    
    // Heart rate during measurement
    this.heartRate = Math.round(70 + (Math.random() - 0.5) * 20);
    
    // Detect irregular heartbeat (random chance)
    this.irregularHeartbeat = Math.random() < 0.05;
    
    // Store measurement
    this.measurements.push({
      time: this.time,
      systolic: this.systolic,
      diastolic: this.diastolic,
      map: this.map,
      heartRate: this.heartRate,
      quality: this.measurementQuality,
      position: this.position,
      irregularHeartbeat: this.irregularHeartbeat
    });
    
    // Limit history
    if (this.measurements.length > this.maxHistory) {
      this.measurements.shift();
    }
    
    this.timeSinceLastMeasurement = 0;
    
    console.log(`BP Measurement complete: ${this.systolic}/${this.diastolic} mmHg`);
  }

  /**
   * Update simulator
   */
  update(deltaTime) {
    this.time += deltaTime;
    this.timeSinceLastMeasurement += deltaTime;
    
    // Auto measurement
    if (this.autoMeasure && 
        !this.isMeasuring && 
        this.timeSinceLastMeasurement >= this.measurementInterval) {
      this.startMeasurement();
    }
    
    // Update ongoing measurement
    if (this.isMeasuring) {
      return this.updateMeasurement(deltaTime);
    }
    
    return null;
  }

  /**
   * Get current reading
   */
  getReading() {
    return {
      systolic: this.systolic,
      diastolic: this.diastolic,
      map: this.map,
      heartRate: this.heartRate,
      quality: this.measurementQuality,
      irregularHeartbeat: this.irregularHeartbeat,
      isMeasuring: this.isMeasuring,
      cuffPressure: Math.round(this.cuffPressure),
      timeSinceLastMeasurement: Math.round(this.timeSinceLastMeasurement)
    };
  }

  /**
   * Get measurement statistics
   */
  getStatistics() {
    if (this.measurements.length === 0) return null;
    
    const systolicValues = this.measurements.map(m => m.systolic);
    const diastolicValues = this.measurements.map(m => m.diastolic);
    const mapValues = this.measurements.map(m => m.map);
    
    return {
      count: this.measurements.length,
      systolic: {
        average: Math.round(this.average(systolicValues)),
        min: Math.min(...systolicValues),
        max: Math.max(...systolicValues),
        stdDev: Math.round(this.stdDev(systolicValues))
      },
      diastolic: {
        average: Math.round(this.average(diastolicValues)),
        min: Math.min(...diastolicValues),
        max: Math.max(...diastolicValues),
        stdDev: Math.round(this.stdDev(diastolicValues))
      },
      map: {
        average: Math.round(this.average(mapValues)),
        min: Math.min(...mapValues),
        max: Math.max(...mapValues)
      }
    };
  }

  /**
   * Get blood pressure category
   */
  getCategory() {
    if (this.systolic < 120 && this.diastolic < 80) {
      return { category: 'Normal', color: 'green' };
    } else if (this.systolic < 130 && this.diastolic < 80) {
      return { category: 'Elevated', color: 'yellow' };
    } else if (this.systolic < 140 || this.diastolic < 90) {
      return { category: 'Hypertension Stage 1', color: 'orange' };
    } else if (this.systolic < 180 || this.diastolic < 120) {
      return { category: 'Hypertension Stage 2', color: 'red' };
    } else {
      return { category: 'Hypertensive Crisis', color: 'darkred' };
    }
  }

  /**
   * Get pulse pressure
   */
  getPulsePressure() {
    return this.systolic - this.diastolic;
  }

  /**
   * Check if values are within normal range
   */
  isNormal() {
    return this.systolic >= 90 && this.systolic <= 140 &&
           this.diastolic >= 60 && this.diastolic <= 90;
  }

  /**
   * Calculate average
   */
  average(values) {
    return values.reduce((a, b) => a + b, 0) / values.length;
  }

  /**
   * Calculate standard deviation
   */
  stdDev(values) {
    const avg = this.average(values);
    const squareDiffs = values.map(value => Math.pow(value - avg, 2));
    const avgSquareDiff = squareDiffs.reduce((a, b) => a + b, 0) / values.length;
    return Math.sqrt(avgSquareDiff);
  }

  /**
   * Convert mmHg to kPa
   */
  convertToKPa(mmHg) {
    return Math.round(mmHg * 0.133322 * 10) / 10;
  }

  /**
   * Get formatted reading based on units
   */
  getFormattedReading() {
    if (this.units === 'kPa') {
      return {
        systolic: this.convertToKPa(this.systolic),
        diastolic: this.convertToKPa(this.diastolic),
        map: this.convertToKPa(this.map),
        units: 'kPa'
      };
    }
    
    return {
      systolic: this.systolic,
      diastolic: this.diastolic,
      map: this.map,
      units: 'mmHg'
    };
  }

  /**
   * Set auto measurement interval
   */
  setAutoMeasureInterval(minutes) {
    this.measurementInterval = minutes * 60;
  }

  /**
   * Enable/disable auto measurement
   */
  setAutoMeasure(enabled) {
    this.autoMeasure = enabled;
  }

  /**
   * Get device status
   */
  getStatus() {
    return {
      autoMeasure: this.autoMeasure,
      measurementInterval: Math.round(this.measurementInterval / 60),
      cuffFit: this.cuffFit,
      position: this.position,
      alarmEnabled: this.alarmEnabled,
      units: this.units,
      measurementCount: this.measurements.length
    };
  }

  /**
   * Reset simulator
   */
  reset() {
    this.time = 0;
    this.timeSinceLastMeasurement = 0;
    this.measurements = [];
    this.isMeasuring = false;
    this.measurementProgress = 0;
    this.cuffPressure = 0;
    this.systolic = this.baselineSystolic;
    this.diastolic = this.baselineDiastolic;
    this.map = Math.round((this.systolic + 2 * this.diastolic) / 3);
  }

  /**
   * Simulate white coat hypertension
   */
  simulateWhiteCoatEffect() {
    // Temporary increase in BP due to anxiety
    this.baselineSystolic += 15;
    this.baselineDiastolic += 10;
    
    setTimeout(() => {
      this.baselineSystolic -= 15;
      this.baselineDiastolic -= 10;
    }, 60000); // Effect lasts 1 minute
  }
}

// Made with Bob
