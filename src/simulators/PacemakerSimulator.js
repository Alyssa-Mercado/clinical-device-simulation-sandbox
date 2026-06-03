/**
 * Pacemaker Simulator
 * Simulates a full diagnostic pacemaker with advanced features
 */

export class PacemakerSimulator {
  constructor() {
    // Pacing parameters
    this.mode = 'DDD'; // DDD, VVI, AAI, VDD, DDI
    this.lowerRateLimit = 60; // bpm
    this.upperRateLimit = 130; // bpm
    this.avDelay = 150; // ms
    this.pvarp = 250; // Post-Ventricular Atrial Refractory Period (ms)
    this.vrp = 320; // Ventricular Refractory Period (ms)
    
    // Sensing thresholds
    this.atrialSensitivity = 0.5; // mV
    this.ventricularSensitivity = 2.5; // mV
    
    // Pacing outputs
    this.atrialAmplitude = 3.5; // V
    this.atrialPulseWidth = 0.4; // ms
    this.ventricularAmplitude = 2.5; // V
    this.ventricularPulseWidth = 0.4; // ms
    
    // Lead impedance
    this.atrialImpedance = 450; // ohms
    this.ventricularImpedance = 520; // ohms
    
    // Battery
    this.batteryVoltage = 2.8; // V (2.8V is good, <2.4V is ERI)
    this.batteryPercentage = 85;
    this.estimatedLongevity = 6.5; // years
    
    // Rate response
    this.rateResponseEnabled = true;
    this.activityThreshold = 'medium';
    this.responseTime = 'moderate';
    this.recoveryTime = 5; // minutes
    
    // Mode switching
    this.modeSwitchEnabled = true;
    this.atrialTachyThreshold = 170; // bpm
    this.modeSwitchDuration = 0;
    
    // Current state
    this.intrinsicHeartRate = 55; // Patient's intrinsic rate
    this.currentRate = 60;
    this.isPacing = true;
    this.atrialPacing = true;
    this.ventricularPacing = true;
    this.atrialSensing = false;
    this.ventricularSensing = false;
    
    // Activity sensor
    this.activityLevel = 0; // 0-7 scale
    this.sensorIndicatedRate = 60;
    
    // Arrhythmia detection
    this.pvcs = 0;
    this.pvcBurden = 0; // percentage
    this.atrialTachyEpisodes = 0;
    this.ventricularTachyEpisodes = 0;
    
    // Event counters
    this.atrialPacedEvents = 0;
    this.atrialSensedEvents = 0;
    this.ventricularPacedEvents = 0;
    this.ventricularSensedEvents = 0;
    this.modeSwitchEvents = 0;
    
    // Stored EGMs (simplified)
    this.storedEpisodes = [];
    
    // Magnet mode
    this.magnetApplied = false;
    this.magnetRate = 85; // bpm
    
    // Trends
    this.dailyPacingPercent = {
      atrial: 75,
      ventricular: 80
    };
    this.averageRate = 68;
    this.maxRate = 95;
    this.minRate = 58;
    
    // Time tracking
    this.time = 0;
    this.lastPaceTime = 0;
    this.lastSenseTime = 0;
    
    // Programming mode
    this.isProgramming = false;
  }
  
  /**
   * Update pacemaker state
   */
  update(deltaTime) {
    this.time += deltaTime;
    
    // Simulate battery drain (very slow)
    if (Math.random() < 0.0001) {
      this.batteryVoltage -= 0.001;
      this.batteryPercentage = Math.max(0, ((this.batteryVoltage - 2.0) / 0.8) * 100);
      this.estimatedLongevity = Math.max(0, this.batteryPercentage / 100 * 8);
    }
    
    // Update activity level based on time of day (simulate patient activity)
    const hour = (this.time / 3600) % 24;
    if (hour >= 6 && hour <= 22) {
      // Daytime - more activity
      this.activityLevel = Math.floor(Math.random() * 5) + 2; // 2-6
    } else {
      // Nighttime - less activity
      this.activityLevel = Math.floor(Math.random() * 2); // 0-1
    }
    
    // Calculate sensor indicated rate based on activity
    if (this.rateResponseEnabled) {
      const activityFactor = this.activityLevel / 7;
      this.sensorIndicatedRate = Math.floor(
        this.lowerRateLimit + 
        (this.upperRateLimit - this.lowerRateLimit) * activityFactor
      );
    } else {
      this.sensorIndicatedRate = this.lowerRateLimit;
    }
    
    // Simulate intrinsic rhythm variations
    this.intrinsicHeartRate = 55 + Math.sin(this.time / 10) * 5;
    
    // Determine if pacing is needed
    if (this.magnetApplied) {
      // Magnet mode - asynchronous pacing
      this.currentRate = this.magnetRate;
      this.isPacing = true;
      this.atrialPacing = true;
      this.ventricularPacing = true;
    } else {
      // Normal operation
      this.updatePacingLogic();
    }
    
    // Update event counters
    if (this.isPacing) {
      if (this.atrialPacing) this.atrialPacedEvents++;
      if (this.ventricularPacing) this.ventricularPacedEvents++;
    } else {
      if (Math.random() < 0.3) this.atrialSensedEvents++;
      if (Math.random() < 0.3) this.ventricularSensedEvents++;
    }
    
    // Simulate occasional PVCs
    if (Math.random() < 0.001) {
      this.pvcs++;
      this.pvcBurden = (this.pvcs / (this.time / 60)) * 100;
    }
    
    // Simulate atrial tachycardia episodes
    if (Math.random() < 0.0005 && this.modeSwitchEnabled) {
      this.atrialTachyEpisodes++;
      this.modeSwitchEvents++;
      this.modeSwitchDuration = 120; // 2 minutes
    }
    
    // Countdown mode switch duration
    if (this.modeSwitchDuration > 0) {
      this.modeSwitchDuration -= deltaTime;
    }
    
    // Update lead impedance (simulate small variations)
    this.atrialImpedance = 450 + Math.sin(this.time / 100) * 50;
    this.ventricularImpedance = 520 + Math.sin(this.time / 120) * 60;
    
    return this.getStatus();
  }
  
  /**
   * Update pacing logic based on mode
   */
  updatePacingLogic() {
    const needsPacing = this.intrinsicHeartRate < this.lowerRateLimit;
    
    switch (this.mode) {
      case 'DDD':
        // Dual chamber pacing and sensing
        this.isPacing = needsPacing;
        this.atrialPacing = needsPacing;
        this.ventricularPacing = needsPacing;
        this.currentRate = Math.max(this.intrinsicHeartRate, this.sensorIndicatedRate);
        break;
        
      case 'VVI':
        // Ventricular pacing and sensing
        this.isPacing = needsPacing;
        this.atrialPacing = false;
        this.ventricularPacing = needsPacing;
        this.currentRate = Math.max(this.intrinsicHeartRate, this.lowerRateLimit);
        break;
        
      case 'AAI':
        // Atrial pacing and sensing
        this.isPacing = needsPacing;
        this.atrialPacing = needsPacing;
        this.ventricularPacing = false;
        this.currentRate = Math.max(this.intrinsicHeartRate, this.lowerRateLimit);
        break;
        
      case 'VDD':
        // Atrial sensing, ventricular pacing
        this.isPacing = needsPacing;
        this.atrialPacing = false;
        this.ventricularPacing = needsPacing;
        this.currentRate = Math.max(this.intrinsicHeartRate, this.lowerRateLimit);
        break;
        
      case 'DDI':
        // Dual chamber pacing, no tracking
        this.isPacing = needsPacing;
        this.atrialPacing = needsPacing;
        this.ventricularPacing = needsPacing;
        this.currentRate = this.lowerRateLimit;
        break;
    }
  }
  
  /**
   * Get current pacemaker status
   */
  getStatus() {
    return {
      // Basic parameters
      mode: this.mode,
      currentRate: Math.round(this.currentRate),
      lowerRateLimit: this.lowerRateLimit,
      upperRateLimit: this.upperRateLimit,
      
      // Pacing status
      isPacing: this.isPacing,
      atrialPacing: this.atrialPacing,
      ventricularPacing: this.ventricularPacing,
      atrialSensing: this.atrialSensing,
      ventricularSensing: this.ventricularSensing,
      
      // Battery
      batteryVoltage: this.batteryVoltage.toFixed(2),
      batteryPercentage: Math.round(this.batteryPercentage),
      estimatedLongevity: this.estimatedLongevity.toFixed(1),
      
      // Lead impedance
      atrialImpedance: Math.round(this.atrialImpedance),
      ventricularImpedance: Math.round(this.ventricularImpedance),
      
      // Activity
      activityLevel: this.activityLevel,
      sensorIndicatedRate: this.sensorIndicatedRate,
      
      // Arrhythmias
      pvcs: this.pvcs,
      pvcBurden: this.pvcBurden.toFixed(1),
      atrialTachyEpisodes: this.atrialTachyEpisodes,
      modeSwitchActive: this.modeSwitchDuration > 0,
      
      // Magnet
      magnetApplied: this.magnetApplied
    };
  }
  
  /**
   * Get programming parameters
   */
  getProgrammingParams() {
    return {
      mode: this.mode,
      lowerRateLimit: this.lowerRateLimit,
      upperRateLimit: this.upperRateLimit,
      avDelay: this.avDelay,
      pvarp: this.pvarp,
      vrp: this.vrp,
      atrialSensitivity: this.atrialSensitivity,
      ventricularSensitivity: this.ventricularSensitivity,
      atrialAmplitude: this.atrialAmplitude,
      atrialPulseWidth: this.atrialPulseWidth,
      ventricularAmplitude: this.ventricularAmplitude,
      ventricularPulseWidth: this.ventricularPulseWidth,
      rateResponseEnabled: this.rateResponseEnabled,
      modeSwitchEnabled: this.modeSwitchEnabled
    };
  }
  
  /**
   * Get event counters
   */
  getEventCounters() {
    const totalEvents = this.atrialPacedEvents + this.atrialSensedEvents + 
                       this.ventricularPacedEvents + this.ventricularSensedEvents;
    
    return {
      atrialPaced: this.atrialPacedEvents,
      atrialSensed: this.atrialSensedEvents,
      ventricularPaced: this.ventricularPacedEvents,
      ventricularSensed: this.ventricularSensedEvents,
      modeSwitchEvents: this.modeSwitchEvents,
      totalEvents: totalEvents,
      atrialPacingPercent: totalEvents > 0 ? 
        Math.round((this.atrialPacedEvents / totalEvents) * 100) : 0,
      ventricularPacingPercent: totalEvents > 0 ? 
        Math.round((this.ventricularPacedEvents / totalEvents) * 100) : 0
    };
  }
  
  /**
   * Get trend data
   */
  getTrends() {
    return {
      dailyPacingPercent: this.dailyPacingPercent,
      averageRate: this.averageRate,
      maxRate: this.maxRate,
      minRate: this.minRate
    };
  }
  
  /**
   * Set pacing mode
   */
  setMode(mode) {
    const validModes = ['DDD', 'VVI', 'AAI', 'VDD', 'DDI'];
    if (validModes.includes(mode)) {
      this.mode = mode;
      console.log(`Pacemaker mode set to: ${mode}`);
    }
  }
  
  /**
   * Set rate limits
   */
  setRateLimits(lower, upper) {
    this.lowerRateLimit = Math.max(30, Math.min(lower, 100));
    this.upperRateLimit = Math.max(this.lowerRateLimit + 10, Math.min(upper, 180));
  }
  
  /**
   * Toggle magnet mode
   */
  toggleMagnet() {
    this.magnetApplied = !this.magnetApplied;
    console.log(`Magnet ${this.magnetApplied ? 'applied' : 'removed'}`);
  }
  
  /**
   * Toggle rate response
   */
  toggleRateResponse() {
    this.rateResponseEnabled = !this.rateResponseEnabled;
  }
  
  /**
   * Simulate stored episode
   */
  addStoredEpisode(type) {
    this.storedEpisodes.push({
      type: type,
      timestamp: new Date().toISOString(),
      duration: Math.floor(Math.random() * 300) + 30, // 30-330 seconds
      rate: Math.floor(Math.random() * 100) + 150 // 150-250 bpm
    });
    
    // Keep only last 10 episodes
    if (this.storedEpisodes.length > 10) {
      this.storedEpisodes.shift();
    }
  }
  
  /**
   * Get stored episodes
   */
  getStoredEpisodes() {
    return this.storedEpisodes;
  }
  
  /**
   * Reset counters
   */
  resetCounters() {
    this.atrialPacedEvents = 0;
    this.atrialSensedEvents = 0;
    this.ventricularPacedEvents = 0;
    this.ventricularSensedEvents = 0;
    this.modeSwitchEvents = 0;
    this.pvcs = 0;
    this.pvcBurden = 0;
    console.log('Event counters reset');
  }
  
  /**
   * Reset simulator
   */
  reset() {
    this.time = 0;
    this.resetCounters();
    this.storedEpisodes = [];
    this.magnetApplied = false;
    this.modeSwitchDuration = 0;
  }
}

// Made with Bob
