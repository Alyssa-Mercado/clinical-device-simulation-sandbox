/**
 * Glucose Monitor Simulator
 * Generates realistic continuous glucose monitoring (CGM) data
 */

export class GlucoseMonitorSimulator {
  constructor() {
    // Current glucose level (mg/dL)
    this.glucoseLevel = 100;
    
    // Baseline glucose level
    this.baseline = 100;
    
    // Time tracking
    this.time = 0;
    this.lastMealTime = -180; // Last meal 3 hours ago
    this.lastInsulinTime = -240; // Last insulin 4 hours ago
    
    // Meal and insulin tracking
    this.activeMeals = [];
    this.activeInsulin = [];
    
    // Glucose trend
    this.trend = 'stable'; // 'rising', 'falling', 'stable'
    this.trendRate = 0; // mg/dL per minute
    
    // Circadian rhythm parameters
    this.dawnPhenomenon = true; // Early morning glucose rise
    
    // Sensor accuracy simulation
    this.sensorNoise = 2; // mg/dL standard deviation
    this.calibrationDrift = 0;
    
    // Pattern type
    this.patternType = 'normal'; // 'normal', 'diabetic', 'hypoglycemic', 'hyperglycemic'
  }

  /**
   * Set pattern type
   */
  setPattern(pattern) {
    this.patternType = pattern;
    
    switch (pattern) {
      case 'normal':
        this.baseline = 95;
        this.sensorNoise = 2;
        break;
      case 'diabetic':
        this.baseline = 160;
        this.sensorNoise = 5;
        break;
      case 'hypoglycemic':
        this.baseline = 65;
        this.sensorNoise = 3;
        break;
      case 'hyperglycemic':
        this.baseline = 250;
        this.sensorNoise = 8;
        break;
      case 'postprandial':
        this.baseline = 110;
        this.simulateMeal(60); // Large meal
        break;
    }
    
    this.glucoseLevel = this.baseline;
  }

  /**
   * Simulate meal consumption
   */
  simulateMeal(carbGrams) {
    const meal = {
      time: this.time,
      carbs: carbGrams,
      peakTime: this.time + 45, // Peak glucose at 45 minutes
      duration: 180, // Effect lasts 3 hours
      maxEffect: carbGrams * 3 // Approximate glucose rise
    };
    this.activeMeals.push(meal);
  }

  /**
   * Simulate insulin administration
   */
  simulateInsulin(units) {
    const insulin = {
      time: this.time,
      units: units,
      peakTime: this.time + 60, // Peak effect at 1 hour
      duration: 240, // Effect lasts 4 hours
      maxEffect: units * 30 // Approximate glucose drop
    };
    this.activeInsulin.push(insulin);
  }

  /**
   * Update glucose level
   */
  update(deltaTime) {
    this.time += deltaTime;
    
    // Start with baseline
    let targetGlucose = this.baseline;
    
    // Add circadian rhythm (dawn phenomenon)
    targetGlucose += this.calculateCircadianEffect();
    
    // Add meal effects
    targetGlucose += this.calculateMealEffects();
    
    // Subtract insulin effects
    targetGlucose -= this.calculateInsulinEffects();
    
    // Add natural variation
    targetGlucose += this.calculateNaturalVariation();
    
    // Smooth transition to target
    const changeRate = (targetGlucose - this.glucoseLevel) * 0.01;
    this.glucoseLevel += changeRate * (deltaTime / 60);
    
    // Add sensor noise
    const noise = (Math.random() - 0.5) * this.sensorNoise * 2;
    const measuredGlucose = this.glucoseLevel + noise + this.calibrationDrift;
    
    // Calculate trend
    this.updateTrend(changeRate);
    
    // Clean up old meals and insulin
    this.cleanupEffects();
    
    // Clamp to realistic range
    return {
      glucose: Math.max(40, Math.min(400, measuredGlucose)),
      trend: this.trend,
      trendRate: this.trendRate,
      time: this.time
    };
  }

  /**
   * Calculate circadian rhythm effect (dawn phenomenon)
   */
  calculateCircadianEffect() {
    if (!this.dawnPhenomenon) return 0;
    
    const hour = new Date().getHours();
    
    // Dawn phenomenon: glucose rises between 4 AM and 8 AM
    if (hour >= 4 && hour <= 8) {
      const phase = (hour - 4) / 4; // 0 to 1
      return Math.sin(phase * Math.PI) * 20; // Up to 20 mg/dL rise
    }
    
    return 0;
  }

  /**
   * Calculate meal effects on glucose
   */
  calculateMealEffects() {
    let totalEffect = 0;
    
    this.activeMeals.forEach(meal => {
      const timeSinceMeal = this.time - meal.time;
      
      if (timeSinceMeal < meal.duration) {
        // Gaussian-like curve for glucose absorption
        const phase = timeSinceMeal / meal.duration;
        const peakPhase = (meal.peakTime - meal.time) / meal.duration;
        
        // Peak at peakPhase, then decline
        let effect;
        if (phase < peakPhase) {
          // Rising phase
          effect = (phase / peakPhase) * meal.maxEffect;
        } else {
          // Falling phase
          const declinePhase = (phase - peakPhase) / (1 - peakPhase);
          effect = meal.maxEffect * (1 - declinePhase);
        }
        
        totalEffect += effect;
      }
    });
    
    return totalEffect;
  }

  /**
   * Calculate insulin effects on glucose
   */
  calculateInsulinEffects() {
    let totalEffect = 0;
    
    this.activeInsulin.forEach(insulin => {
      const timeSinceInsulin = this.time - insulin.time;
      
      if (timeSinceInsulin < insulin.duration) {
        // Insulin action curve
        const phase = timeSinceInsulin / insulin.duration;
        const peakPhase = (insulin.peakTime - insulin.time) / insulin.duration;
        
        let effect;
        if (phase < peakPhase) {
          // Rising phase
          effect = (phase / peakPhase) * insulin.maxEffect;
        } else {
          // Falling phase
          const declinePhase = (phase - peakPhase) / (1 - peakPhase);
          effect = insulin.maxEffect * (1 - declinePhase);
        }
        
        totalEffect += effect;
      }
    });
    
    return totalEffect;
  }

  /**
   * Calculate natural glucose variation
   */
  calculateNaturalVariation() {
    // Small random walk
    return Math.sin(this.time * 0.01) * 5;
  }

  /**
   * Update glucose trend
   */
  updateTrend(changeRate) {
    this.trendRate = changeRate * 60; // Convert to mg/dL per hour
    
    if (this.trendRate > 2) {
      this.trend = 'rising';
    } else if (this.trendRate < -2) {
      this.trend = 'falling';
    } else {
      this.trend = 'stable';
    }
  }

  /**
   * Clean up old meal and insulin effects
   */
  cleanupEffects() {
    this.activeMeals = this.activeMeals.filter(meal => 
      (this.time - meal.time) < meal.duration
    );
    
    this.activeInsulin = this.activeInsulin.filter(insulin => 
      (this.time - insulin.time) < insulin.duration
    );
  }

  /**
   * Get current glucose reading
   */
  getReading() {
    return {
      glucose: Math.round(this.glucoseLevel),
      trend: this.trend,
      trendRate: Math.round(this.trendRate * 10) / 10,
      inRange: this.glucoseLevel >= 70 && this.glucoseLevel <= 180,
      isHypoglycemic: this.glucoseLevel < 70,
      isHyperglycemic: this.glucoseLevel > 180
    };
  }

  /**
   * Get time in range statistics
   */
  getTimeInRange(history) {
    if (!history || history.length === 0) return null;
    
    const inRange = history.filter(r => r >= 70 && r <= 180).length;
    const below = history.filter(r => r < 70).length;
    const above = history.filter(r => r > 180).length;
    const total = history.length;
    
    return {
      inRange: Math.round((inRange / total) * 100),
      below: Math.round((below / total) * 100),
      above: Math.round((above / total) * 100),
      average: Math.round(history.reduce((a, b) => a + b, 0) / total),
      stdDev: this.calculateStdDev(history)
    };
  }

  /**
   * Calculate standard deviation
   */
  calculateStdDev(values) {
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const squareDiffs = values.map(value => Math.pow(value - avg, 2));
    const avgSquareDiff = squareDiffs.reduce((a, b) => a + b, 0) / values.length;
    return Math.round(Math.sqrt(avgSquareDiff));
  }

  /**
   * Reset simulator
   */
  reset() {
    this.time = 0;
    this.glucoseLevel = this.baseline;
    this.activeMeals = [];
    this.activeInsulin = [];
    this.trend = 'stable';
    this.trendRate = 0;
  }

  /**
   * Simulate sensor calibration
   */
  calibrate() {
    this.calibrationDrift = 0;
    console.log('Glucose sensor calibrated');
  }

  /**
   * Simulate sensor drift over time
   */
  simulateSensorDrift(deltaTime) {
    // Sensors drift slightly over time (typically recalibrated every 12 hours)
    this.calibrationDrift += (Math.random() - 0.5) * 0.01 * (deltaTime / 60);
    this.calibrationDrift = Math.max(-10, Math.min(10, this.calibrationDrift));
  }
}

// Made with Bob
