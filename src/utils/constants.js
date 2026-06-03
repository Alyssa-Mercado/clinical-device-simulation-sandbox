/**
 * Medical Device Data Simulation Sandbox
 * Constants and Configuration
 */

// ===================================
// VITAL SIGNS NORMAL RANGES
// ===================================

export const VITAL_RANGES = {
  heartRate: {
    min: 40,
    max: 180,
    normal: { min: 60, max: 100 },
    critical: { low: 40, high: 150 }
  },
  systolic: {
    min: 60,
    max: 220,
    normal: { min: 90, max: 140 },
    critical: { low: 80, high: 180 }
  },
  diastolic: {
    min: 40,
    max: 140,
    normal: { min: 60, max: 90 },
    critical: { low: 50, high: 110 }
  },
  spo2: {
    min: 70,
    max: 100,
    normal: { min: 95, max: 100 },
    critical: { low: 88, high: 100 }
  },
  respRate: {
    min: 6,
    max: 40,
    normal: { min: 12, max: 20 },
    critical: { low: 8, high: 30 }
  },
  temperature: {
    min: 32.0,
    max: 42.0,
    normal: { min: 36.5, max: 37.5 },
    critical: { low: 35.0, high: 39.0 }
  }
};

// ===================================
// SIMULATION PARAMETERS
// ===================================

export const SIMULATION_CONFIG = {
  updateInterval: 50, // milliseconds (20 Hz update rate)
  ecgSampleRate: 250, // Hz
  trendUpdateInterval: 1000, // 1 second
  maxTrendDataPoints: 900, // 15 minutes at 1 Hz
  defaultSpeed: 1.0,
  speedOptions: [0.5, 1, 2, 5]
};

// ===================================
// ECG PARAMETERS
// ===================================

export const ECG_CONFIG = {
  // Waveform timing (in seconds relative to R-wave)
  pWave: {
    position: -0.16,
    duration: 0.08,
    amplitude: 0.2
  },
  qWave: {
    position: -0.04,
    duration: 0.02,
    amplitude: -0.3
  },
  rWave: {
    position: 0,
    duration: 0.03,
    amplitude: 1.5
  },
  sWave: {
    position: 0.04,
    duration: 0.02,
    amplitude: -0.4
  },
  tWave: {
    position: 0.20,
    duration: 0.16,
    amplitude: 0.3
  },
  
  // Display settings
  gridSize: 5, // mm
  paperSpeed: 25, // mm/s
  gain: 10, // mm/mV
  
  // Noise parameters
  baselineWander: {
    frequency: 0.5, // Hz
    amplitude: 0.05
  },
  muscleNoise: {
    amplitude: 0.02
  },
  powerlineNoise: {
    frequency: 60, // Hz
    amplitude: 0.01
  }
};

// ===================================
// CLINICAL SCENARIOS
// ===================================

export const SCENARIOS = {
  stable: {
    id: 'stable',
    name: 'Stable Patient',
    description: 'Patient is stable with normal vital signs. All parameters within expected ranges.',
    duration: 900, // 15 minutes
    patientInfo: {
      age: 45,
      sex: 'Male',
      weight: 75,
      height: 175
    },
    vitals: {
      heartRate: { baseline: 75, variation: 5 },
      systolic: { baseline: 120, variation: 8 },
      diastolic: { baseline: 80, variation: 5 },
      spo2: { baseline: 98, variation: 1 },
      respRate: { baseline: 16, variation: 2 },
      temperature: { baseline: 37.0, variation: 0.2 }
    },
    rhythm: 'sinus',
    events: []
  },
  
  deteriorating: {
    id: 'deteriorating',
    name: 'Deteriorating Patient',
    description: 'Patient showing gradual decline in vital signs over time. Early warning signs of clinical deterioration.',
    duration: 1200, // 20 minutes
    patientInfo: {
      age: 62,
      sex: 'Female',
      weight: 68,
      height: 165
    },
    vitals: {
      heartRate: { 
        baseline: 85, 
        variation: 8,
        trend: { rate: 0.5, max: 120 } // increases 0.5 bpm per minute
      },
      systolic: { 
        baseline: 130, 
        variation: 10,
        trend: { rate: -0.8, min: 90 } // decreases
      },
      diastolic: { 
        baseline: 85, 
        variation: 6,
        trend: { rate: -0.4, min: 55 }
      },
      spo2: { 
        baseline: 96, 
        variation: 2,
        trend: { rate: -0.1, min: 88 }
      },
      respRate: { 
        baseline: 18, 
        variation: 3,
        trend: { rate: 0.2, max: 28 }
      },
      temperature: { 
        baseline: 37.8, 
        variation: 0.3,
        trend: { rate: 0.02, max: 38.5 }
      }
    },
    rhythm: 'sinus',
    events: [
      { time: 600, type: 'alarm', message: 'Tachycardia detected' },
      { time: 900, type: 'alarm', message: 'Hypotension warning' }
    ]
  },
  
  sepsis: {
    id: 'sepsis',
    name: 'Septic Shock',
    description: 'Patient in septic shock with hypotension, tachycardia, fever, and tachypnea. Requires immediate intervention.',
    duration: 600, // 10 minutes
    patientInfo: {
      age: 58,
      sex: 'Male',
      weight: 82,
      height: 178
    },
    vitals: {
      heartRate: { baseline: 125, variation: 10 },
      systolic: { baseline: 85, variation: 8 },
      diastolic: { baseline: 50, variation: 5 },
      spo2: { baseline: 92, variation: 3 },
      respRate: { baseline: 28, variation: 4 },
      temperature: { baseline: 38.9, variation: 0.3 }
    },
    rhythm: 'sinus_tachycardia',
    events: [
      { time: 0, type: 'alarm', message: 'Multiple alarms: Tachycardia, Hypotension, Fever' },
      { time: 180, type: 'intervention', message: 'Fluid bolus administered' },
      { time: 360, type: 'alarm', message: 'Persistent hypotension' }
    ]
  },
  
  mi: {
    id: 'mi',
    name: 'Myocardial Infarction',
    description: 'Acute myocardial infarction with chest pain, ST elevation, and arrhythmias.',
    duration: 900, // 15 minutes
    patientInfo: {
      age: 67,
      sex: 'Male',
      weight: 88,
      height: 172
    },
    vitals: {
      heartRate: { baseline: 95, variation: 15 },
      systolic: { baseline: 145, variation: 15 },
      diastolic: { baseline: 90, variation: 10 },
      spo2: { baseline: 94, variation: 2 },
      respRate: { baseline: 22, variation: 4 },
      temperature: { baseline: 37.2, variation: 0.2 }
    },
    rhythm: 'st_elevation',
    ecgChanges: {
      stElevation: 2.5, // mm
      tWaveInversion: true
    },
    events: [
      { time: 0, type: 'symptom', message: 'Patient reports severe chest pain' },
      { time: 120, type: 'ecg', message: 'ST elevation detected in leads II, III, aVF' },
      { time: 300, type: 'arrhythmia', message: 'Premature ventricular contractions (PVCs)' },
      { time: 480, type: 'intervention', message: 'Aspirin and nitroglycerin administered' }
    ]
  },
  
  respiratory: {
    id: 'respiratory',
    name: 'Respiratory Failure',
    description: 'Progressive respiratory failure with declining oxygen saturation and increased work of breathing.',
    duration: 1200, // 20 minutes
    patientInfo: {
      age: 71,
      sex: 'Female',
      weight: 65,
      height: 160
    },
    vitals: {
      heartRate: { 
        baseline: 105, 
        variation: 8,
        trend: { rate: 0.3, max: 130 }
      },
      systolic: { baseline: 135, variation: 12 },
      diastolic: { baseline: 82, variation: 8 },
      spo2: { 
        baseline: 90, 
        variation: 3,
        trend: { rate: -0.15, min: 78 }
      },
      respRate: { 
        baseline: 26, 
        variation: 4,
        trend: { rate: 0.25, max: 38 }
      },
      temperature: { baseline: 37.5, variation: 0.2 }
    },
    rhythm: 'sinus_tachycardia',
    events: [
      { time: 0, type: 'alarm', message: 'Low SpO2 alarm' },
      { time: 300, type: 'intervention', message: 'Oxygen therapy initiated' },
      { time: 600, type: 'alarm', message: 'Critical SpO2 - consider intubation' },
      { time: 900, type: 'intervention', message: 'Preparing for mechanical ventilation' }
    ]
  }
};

// ===================================
// RHYTHM TYPES
// ===================================

export const RHYTHM_TYPES = {
  sinus: {
    name: 'Normal Sinus Rhythm',
    description: 'Regular rhythm with normal P-QRS-T complexes',
    rrVariability: 0.05 // 5% variation
  },
  sinus_tachycardia: {
    name: 'Sinus Tachycardia',
    description: 'Regular rhythm with rate > 100 bpm',
    rrVariability: 0.08
  },
  sinus_bradycardia: {
    name: 'Sinus Bradycardia',
    description: 'Regular rhythm with rate < 60 bpm',
    rrVariability: 0.05
  },
  atrial_fibrillation: {
    name: 'Atrial Fibrillation',
    description: 'Irregularly irregular rhythm, no P waves',
    rrVariability: 0.30,
    noPWave: true
  },
  st_elevation: {
    name: 'ST Elevation',
    description: 'Elevated ST segment indicating myocardial injury',
    rrVariability: 0.10,
    stElevation: 2.0
  },
  ventricular_tachycardia: {
    name: 'Ventricular Tachycardia',
    description: 'Wide QRS complexes at rapid rate',
    rrVariability: 0.05,
    wideQRS: true,
    rate: 150
  }
};

// ===================================
// ALARM THRESHOLDS
// ===================================

export const ALARM_THRESHOLDS = {
  heartRate: {
    high: 120,
    low: 50,
    critical_high: 150,
    critical_low: 40
  },
  systolic: {
    high: 160,
    low: 90,
    critical_high: 180,
    critical_low: 70
  },
  diastolic: {
    high: 100,
    low: 50,
    critical_high: 110,
    critical_low: 40
  },
  spo2: {
    low: 92,
    critical_low: 85
  },
  respRate: {
    high: 25,
    low: 10,
    critical_high: 35,
    critical_low: 6
  },
  temperature: {
    high: 38.0,
    low: 36.0,
    critical_high: 39.5,
    critical_low: 35.0
  }
};

// ===================================
// DISPLAY COLORS
// ===================================

export const COLORS = {
  ecg: '#10b981',
  bp: '#ef4444',
  spo2: '#3b82f6',
  resp: '#8b5cf6',
  temp: '#f59e0b',
  grid: '#334155',
  background: '#0f172a',
  text: '#f1f5f9',
  alarm: '#ef4444',
  warning: '#f59e0b',
  normal: '#10b981'
};

// ===================================
// EXPORT FORMATS
// ===================================

export const EXPORT_CONFIG = {
  formats: ['json', 'csv'],
  includeMetadata: true,
  timestampFormat: 'ISO8601',
  decimalPlaces: 2
};

// ===================================
// PATIENT DEMOGRAPHICS
// ===================================

export const PATIENT_TEMPLATES = [
  { age: 25, sex: 'Male', weight: 75, height: 178 },
  { age: 35, sex: 'Female', weight: 65, height: 165 },
  { age: 45, sex: 'Male', weight: 82, height: 175 },
  { age: 55, sex: 'Female', weight: 70, height: 162 },
  { age: 65, sex: 'Male', weight: 88, height: 172 },
  { age: 75, sex: 'Female', weight: 68, height: 158 }
];

// ===================================
// HELPER FUNCTIONS
// ===================================

/**
 * Check if a vital sign value is within normal range
 */
export function isNormal(vitalType, value) {
  const range = VITAL_RANGES[vitalType];
  if (!range || !range.normal) return true;
  return value >= range.normal.min && value <= range.normal.max;
}

/**
 * Check if a vital sign value is critical
 */
export function isCritical(vitalType, value) {
  const range = VITAL_RANGES[vitalType];
  if (!range || !range.critical) return false;
  return value <= range.critical.low || value >= range.critical.high;
}

/**
 * Get alarm level for a vital sign
 */
export function getAlarmLevel(vitalType, value) {
  if (isCritical(vitalType, value)) return 'critical';
  if (!isNormal(vitalType, value)) return 'warning';
  return 'normal';
}

/**
 * Calculate Mean Arterial Pressure (MAP)
 */
export function calculateMAP(systolic, diastolic) {
  return Math.round((systolic + 2 * diastolic) / 3);
}

/**
 * Generate random patient ID
 */
export function generatePatientId() {
  return `SIM-${Math.floor(Math.random() * 9000) + 1000}`;
}
// ===================================
// DEVICE TYPES
// ===================================

export const DEVICE_TYPES = {
  monitor: {
    id: 'monitor',
    name: 'Patient Monitor',
    icon: '🏥',
    description: 'Full vital signs monitoring with ECG, BP, SpO₂, RR, and Temperature',
    features: ['ECG', 'Blood Pressure', 'SpO₂', 'Respiratory Rate', 'Temperature', 'Trends'],
    updateRate: 20 // Hz
  },
  glucose: {
    id: 'glucose',
    name: 'Glucose Monitor (CGM)',
    icon: '🩸',
    description: 'Continuous glucose monitoring with trend analysis',
    features: ['Real-time glucose', 'Trend arrows', 'Time in range', 'Meal/insulin tracking'],
    updateRate: 1 // Hz (typical CGM update every 1-5 minutes)
  },
  ecgPatch: {
    id: 'ecgPatch',
    name: 'ECG Patch',
    icon: '💓',
    description: 'Wearable ECG patch for long-term monitoring and arrhythmia detection',
    features: ['Continuous ECG', 'Arrhythmia detection', 'HRV analysis', 'Activity tracking'],
    updateRate: 20 // Hz
  },
  bpCuff: {
    id: 'bpCuff',
    name: 'Blood Pressure Cuff',
    icon: '🩺',
    description: 'Automated blood pressure monitoring with periodic measurements',
    features: ['Systolic/Diastolic BP', 'MAP', 'Pulse rate', 'Measurement history'],
    updateRate: 0.2 // Hz (one measurement every 5 minutes)
  }
};

// ===================================
// GLUCOSE MONITOR PATTERNS
// ===================================

export const GLUCOSE_PATTERNS = {
  normal: {
    id: 'normal',
    name: 'Normal Glucose',
    description: 'Healthy glucose levels with normal variation',
    baseline: 95,
    range: { min: 70, max: 140 },
    variation: 10
  },
  diabetic: {
    id: 'diabetic',
    name: 'Type 2 Diabetes',
    description: 'Elevated glucose with poor control',
    baseline: 180,
    range: { min: 120, max: 280 },
    variation: 30
  },
  hypoglycemic: {
    id: 'hypoglycemic',
    name: 'Hypoglycemia Risk',
    description: 'Tendency toward low blood sugar',
    baseline: 70,
    range: { min: 50, max: 100 },
    variation: 15
  },
  postprandial: {
    id: 'postprandial',
    name: 'Post-Meal Response',
    description: 'Normal fasting with meal-induced spikes',
    baseline: 100,
    range: { min: 80, max: 180 },
    variation: 20
  },
  dawn_phenomenon: {
    id: 'dawn_phenomenon',
    name: 'Dawn Phenomenon',
    description: 'Early morning glucose rise',
    baseline: 110,
    range: { min: 90, max: 160 },
    variation: 15
  }
};

// ===================================
// ECG PATCH ACTIVITY LEVELS
// ===================================

export const ACTIVITY_LEVELS = {
  sleeping: {
    id: 'sleeping',
    name: 'Sleeping',
    heartRateRange: { min: 50, max: 65 },
    artifacts: false,
    hrvHigh: true
  },
  resting: {
    id: 'resting',
    name: 'Resting',
    heartRateRange: { min: 60, max: 80 },
    artifacts: false,
    hrvHigh: true
  },
  walking: {
    id: 'walking',
    name: 'Walking',
    heartRateRange: { min: 85, max: 110 },
    artifacts: true,
    hrvHigh: false
  },
  running: {
    id: 'running',
    name: 'Running',
    heartRateRange: { min: 120, max: 160 },
    artifacts: true,
    hrvHigh: false
  }
};

// ===================================
// BLOOD PRESSURE PATTERNS
// ===================================

export const BP_PATTERNS = {
  normal: {
    id: 'normal',
    name: 'Normal Blood Pressure',
    description: 'Healthy blood pressure readings',
    systolic: 120,
    diastolic: 80,
    variation: { systolic: 10, diastolic: 6 }
  },
  elevated: {
    id: 'elevated',
    name: 'Elevated Blood Pressure',
    description: 'Pre-hypertension range',
    systolic: 128,
    diastolic: 78,
    variation: { systolic: 8, diastolic: 5 }
  },
  hypertension_stage1: {
    id: 'hypertension_stage1',
    name: 'Hypertension Stage 1',
    description: 'Mild hypertension',
    systolic: 135,
    diastolic: 88,
    variation: { systolic: 12, diastolic: 8 }
  },
  hypertension_stage2: {
    id: 'hypertension_stage2',
    name: 'Hypertension Stage 2',
    description: 'Moderate to severe hypertension',
    systolic: 155,
    diastolic: 98,
    variation: { systolic: 15, diastolic: 10 }
  },
  hypotension: {
    id: 'hypotension',
    name: 'Hypotension',
    description: 'Low blood pressure',
    systolic: 95,
    diastolic: 60,
    variation: { systolic: 8, diastolic: 5 }
  },
  white_coat: {
    id: 'white_coat',
    name: 'White Coat Hypertension',
    description: 'Elevated BP in clinical settings',
    systolic: 145,
    diastolic: 92,
    variation: { systolic: 20, diastolic: 12 }
  }
};

// ===================================
// GLUCOSE RANGES
// ===================================

export const GLUCOSE_RANGES = {
  veryLow: { max: 54, label: 'Very Low', color: '#dc2626' },
  low: { min: 54, max: 70, label: 'Low', color: '#f59e0b' },
  inRange: { min: 70, max: 180, label: 'In Range', color: '#10b981' },
  high: { min: 180, max: 250, label: 'High', color: '#f59e0b' },
  veryHigh: { min: 250, label: 'Very High', color: '#dc2626' }
};

// ===================================
// DEVICE-SPECIFIC COLORS
// ===================================

export const DEVICE_COLORS = {
  glucose: '#f59e0b',
  ecgPatch: '#10b981',
  bpCuff: '#ef4444',
  monitor: '#3b82f6'
};


// Made with Bob
