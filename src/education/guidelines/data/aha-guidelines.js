/**
 * aha-guidelines.js
 * American Heart Association (AHA) Clinical Guidelines Database
 * Evidence-based guidelines for cardiovascular care
 */

export const AHA_GUIDELINES = [
  // ===== VITAL SIGNS & NORMAL RANGES =====
  {
    id: 'aha-vital-signs-001',
    title: 'Normal Vital Signs by Age',
    organization: 'AHA',
    year: 2023,
    category: 'vital-signs',
    urgency: 'reference',
    deviceRelevance: ['patientMonitor', 'bpCuff'],
    tags: ['vital signs', 'normal ranges', 'pediatric', 'adult'],
    summary: 'Age-specific normal ranges for heart rate, blood pressure, and respiratory rate',
    content: {
      sections: [
        {
          title: 'Heart Rate (beats per minute)',
          data: [
            { age: 'Newborn (0-1 month)', range: '70-190 bpm', average: '120 bpm' },
            { age: 'Infant (1-11 months)', range: '80-160 bpm', average: '120 bpm' },
            { age: 'Toddler (1-2 years)', range: '80-130 bpm', average: '110 bpm' },
            { age: 'Preschool (3-5 years)', range: '80-120 bpm', average: '100 bpm' },
            { age: 'School age (6-11 years)', range: '70-110 bpm', average: '90 bpm' },
            { age: 'Adolescent (12-17 years)', range: '60-100 bpm', average: '80 bpm' },
            { age: 'Adult (18+ years)', range: '60-100 bpm', average: '70 bpm' }
          ]
        },
        {
          title: 'Blood Pressure (mmHg)',
          data: [
            { age: 'Newborn', systolic: '60-90', diastolic: '30-60' },
            { age: 'Infant', systolic: '80-100', diastolic: '55-65' },
            { age: 'Toddler', systolic: '90-105', diastolic: '55-70' },
            { age: 'Preschool', systolic: '95-110', diastolic: '60-75' },
            { age: 'School age', systolic: '100-120', diastolic: '60-75' },
            { age: 'Adolescent', systolic: '110-135', diastolic: '65-85' },
            { age: 'Adult', systolic: '<120', diastolic: '<80', note: 'Normal BP' },
            { age: 'Adult', systolic: '120-129', diastolic: '<80', note: 'Elevated BP' },
            { age: 'Adult', systolic: '130-139', diastolic: '80-89', note: 'Stage 1 HTN' },
            { age: 'Adult', systolic: '≥140', diastolic: '≥90', note: 'Stage 2 HTN' }
          ]
        },
        {
          title: 'Respiratory Rate (breaths per minute)',
          data: [
            { age: 'Newborn', range: '30-60 bpm' },
            { age: 'Infant', range: '30-60 bpm' },
            { age: 'Toddler', range: '24-40 bpm' },
            { age: 'Preschool', range: '22-34 bpm' },
            { age: 'School age', range: '18-30 bpm' },
            { age: 'Adolescent', range: '12-16 bpm' },
            { age: 'Adult', range: '12-20 bpm' }
          ]
        }
      ],
      notes: [
        'Values may vary based on activity level, stress, and individual baseline',
        'Always consider clinical context and patient history',
        'Consistent abnormal values require medical evaluation'
      ]
    },
    references: ['AHA/ACC 2023 Guidelines', 'Pediatric Advanced Life Support (PALS) 2020']
  },

  // ===== ACLS ALGORITHMS =====
  {
    id: 'aha-acls-001',
    title: 'Adult Cardiac Arrest Algorithm',
    organization: 'AHA',
    year: 2020,
    category: 'emergency',
    urgency: 'critical',
    deviceRelevance: ['patientMonitor', 'ecgPatch'],
    tags: ['ACLS', 'cardiac arrest', 'CPR', 'defibrillation'],
    summary: 'Step-by-step algorithm for managing adult cardiac arrest',
    content: {
      algorithm: [
        {
          step: 1,
          action: 'Start CPR',
          details: '• Give oxygen\n• Attach monitor/defibrillator'
        },
        {
          step: 2,
          action: 'Check Rhythm',
          details: 'Shockable rhythm?'
        },
        {
          step: '3a',
          condition: 'VF/pVT (Shockable)',
          action: 'Shock',
          details: '• Shock\n• Resume CPR immediately for 2 minutes\n• IV/IO access'
        },
        {
          step: '3b',
          condition: 'Asystole/PEA (Non-shockable)',
          action: 'CPR',
          details: '• Resume CPR immediately for 2 minutes\n• IV/IO access\n• Epinephrine every 3-5 minutes\n• Consider advanced airway'
        },
        {
          step: 4,
          action: 'Check Rhythm',
          details: 'If shockable, go to step 5\nIf non-shockable, go to step 6'
        },
        {
          step: 5,
          action: 'Shock',
          details: '• Continue CPR while charging\n• Shock\n• Resume CPR for 2 minutes\n• Epinephrine every 3-5 minutes\n• Consider amiodarone or lidocaine'
        },
        {
          step: 6,
          action: 'CPR',
          details: '• Resume CPR for 2 minutes\n• Treat reversible causes\n• Repeat cycle'
        }
      ],
      medications: [
        {
          drug: 'Epinephrine',
          dose: '1 mg IV/IO',
          frequency: 'Every 3-5 minutes',
          indication: 'All cardiac arrest rhythms'
        },
        {
          drug: 'Amiodarone',
          dose: '300 mg IV/IO first dose, 150 mg second dose',
          frequency: 'After 3rd shock',
          indication: 'VF/pVT refractory to defibrillation'
        },
        {
          drug: 'Lidocaine',
          dose: '1-1.5 mg/kg IV/IO first dose',
          frequency: 'Alternative to amiodarone',
          indication: 'VF/pVT refractory to defibrillation'
        }
      ],
      reversibleCauses: [
        'Hypovolemia',
        'Hypoxia',
        'Hydrogen ion (acidosis)',
        'Hypo/hyperkalemia',
        'Hypothermia',
        'Tension pneumothorax',
        'Tamponade (cardiac)',
        'Toxins',
        'Thrombosis (pulmonary)',
        'Thrombosis (coronary)'
      ],
      qualityMetrics: [
        'Compression rate: 100-120/min',
        'Compression depth: At least 2 inches (5 cm)',
        'Allow complete chest recoil',
        'Minimize interruptions (<10 seconds)',
        'Avoid excessive ventilation',
        'Rotate compressors every 2 minutes'
      ]
    },
    references: ['AHA ACLS Guidelines 2020', 'Circulation 2020;142(suppl 2)']
  },

  {
    id: 'aha-acls-002',
    title: 'Bradycardia Algorithm',
    organization: 'AHA',
    year: 2020,
    category: 'emergency',
    urgency: 'urgent',
    deviceRelevance: ['patientMonitor', 'ecgPatch', 'pacemaker'],
    tags: ['ACLS', 'bradycardia', 'heart block', 'pacing'],
    summary: 'Management of symptomatic bradycardia in adults',
    content: {
      assessment: [
        'Identify and treat underlying cause',
        'Assess for signs of poor perfusion',
        'Obtain 12-lead ECG',
        'Monitor vital signs continuously'
      ],
      signsOfPoorPerfusion: [
        'Altered mental status',
        'Chest pain',
        'Hypotension',
        'Signs of shock',
        'Acute heart failure'
      ],
      treatment: [
        {
          step: 1,
          action: 'Atropine',
          dose: '1 mg IV bolus',
          repeat: 'May repeat every 3-5 minutes (max 3 mg)',
          indication: 'First-line for symptomatic bradycardia'
        },
        {
          step: 2,
          action: 'Transcutaneous Pacing',
          indication: 'If atropine ineffective or high-degree block',
          settings: 'Start at 60-80 bpm, adjust to capture'
        },
        {
          step: 3,
          action: 'Dopamine Infusion',
          dose: '5-20 mcg/kg/min',
          indication: 'Alternative to pacing'
        },
        {
          step: 4,
          action: 'Epinephrine Infusion',
          dose: '2-10 mcg/min',
          indication: 'Alternative to pacing'
        }
      ],
      expertConsultation: [
        'Transvenous pacing for refractory cases',
        'Consider permanent pacemaker for:',
        '  • Symptomatic second-degree AV block Type II',
        '  • Third-degree AV block',
        '  • Symptomatic sinus node dysfunction'
      ]
    },
    references: ['AHA ACLS Guidelines 2020']
  },

  {
    id: 'aha-acls-003',
    title: 'Tachycardia Algorithm',
    organization: 'AHA',
    year: 2020,
    category: 'emergency',
    urgency: 'urgent',
    deviceRelevance: ['patientMonitor', 'ecgPatch'],
    tags: ['ACLS', 'tachycardia', 'SVT', 'VT', 'cardioversion'],
    summary: 'Management of tachycardia with pulse in adults',
    content: {
      assessment: [
        'Assess and support ABCs',
        'Give oxygen if hypoxemic',
        'Obtain 12-lead ECG',
        'Identify and treat reversible causes'
      ],
      classification: {
        narrow: {
          name: 'Narrow QRS (<0.12 sec)',
          types: ['Sinus tachycardia', 'Atrial fibrillation', 'Atrial flutter', 'SVT'],
          regularTreatment: [
            'Vagal maneuvers',
            'Adenosine 6 mg rapid IV push',
            'If no conversion: Adenosine 12 mg',
            'Consider expert consultation'
          ],
          irregularTreatment: [
            'Rate control (beta-blockers, calcium channel blockers)',
            'Consider anticoagulation for AFib',
            'Expert consultation for cardioversion'
          ]
        },
        wide: {
          name: 'Wide QRS (≥0.12 sec)',
          types: ['Ventricular tachycardia', 'SVT with aberrancy'],
          stableTreatment: [
            'Consider adenosine if regular and monomorphic',
            'Amiodarone 150 mg IV over 10 min',
            'Prepare for synchronized cardioversion'
          ],
          unstableTreatment: [
            'Immediate synchronized cardioversion',
            'Sedate if conscious',
            'Start with 100J, increase as needed'
          ]
        }
      },
      unstableSignsSymptoms: [
        'Hypotension',
        'Altered mental status',
        'Signs of shock',
        'Ischemic chest discomfort',
        'Acute heart failure'
      ],
      synchronizedCardioversion: {
        indications: 'Unstable tachycardia',
        energyLevels: [
          { rhythm: 'Narrow regular SVT', energy: '50-100J' },
          { rhythm: 'Atrial fibrillation', energy: '120-200J biphasic' },
          { rhythm: 'Atrial flutter', energy: '50-100J' },
          { rhythm: 'Monomorphic VT', energy: '100J' }
        ],
        procedure: [
          'Sedate if conscious',
          'Synchronize mode ON',
          'Select appropriate energy',
          'Charge and clear',
          'Deliver shock'
        ]
      }
    },
    references: ['AHA ACLS Guidelines 2020']
  },

  // ===== STROKE PROTOCOLS =====
  {
    id: 'aha-stroke-001',
    title: 'Acute Ischemic Stroke Management',
    organization: 'AHA/ASA',
    year: 2019,
    category: 'emergency',
    urgency: 'critical',
    deviceRelevance: ['patientMonitor', 'bpCuff'],
    tags: ['stroke', 'tPA', 'time-critical', 'neurology'],
    summary: 'Time-critical management of acute ischemic stroke',
    content: {
      timeTargets: [
        { milestone: 'Door to physician', target: '10 minutes' },
        { milestone: 'Door to CT completion', target: '25 minutes' },
        { milestone: 'Door to CT interpretation', target: '45 minutes' },
        { milestone: 'Door to needle (tPA)', target: '60 minutes' }
      ],
      fastAssessment: {
        F: 'Face drooping - Ask person to smile',
        A: 'Arm weakness - Ask person to raise both arms',
        S: 'Speech difficulty - Ask person to repeat simple phrase',
        T: 'Time to call 911 - Note time of symptom onset'
      },
      inclusionCriteria: [
        'Age ≥18 years',
        'Clinical diagnosis of ischemic stroke',
        'Measurable neurological deficit',
        'Symptom onset <4.5 hours',
        'CT/MRI excludes hemorrhage'
      ],
      exclusionCriteria: [
        'Intracranial hemorrhage',
        'Recent major surgery (<14 days)',
        'History of intracranial hemorrhage',
        'Uncontrolled hypertension (>185/110)',
        'Active bleeding',
        'Platelet count <100,000',
        'Glucose <50 mg/dL'
      ],
      tPAAdministration: {
        dose: '0.9 mg/kg (maximum 90 mg)',
        administration: [
          '10% as IV bolus over 1 minute',
          'Remaining 90% as IV infusion over 60 minutes'
        ],
        monitoring: [
          'Neurological checks every 15 minutes during infusion',
          'Blood pressure every 15 minutes for 2 hours',
          'No anticoagulants or antiplatelets for 24 hours',
          'Repeat CT if neurological deterioration'
        ]
      },
      bloodPressureManagement: {
        preTPA: 'Target <185/110 mmHg',
        duringTPA: 'Target <180/105 mmHg',
        postTPA: 'Target <180/105 mmHg for 24 hours',
        medications: [
          'Labetalol 10-20 mg IV',
          'Nicardipine 5 mg/hr IV infusion',
          'Clevidipine 1-2 mg/hr IV infusion'
        ]
      }
    },
    references: ['AHA/ASA Stroke Guidelines 2019', 'Stroke 2019;50:e344-e418']
  },

  // ===== GLUCOSE MANAGEMENT =====
  {
    id: 'aha-glucose-001',
    title: 'Blood Glucose Targets in Critical Care',
    organization: 'AHA',
    year: 2022,
    category: 'monitoring',
    urgency: 'routine',
    deviceRelevance: ['glucoseMonitor'],
    tags: ['glucose', 'diabetes', 'critical care', 'insulin'],
    summary: 'Evidence-based glucose management in hospitalized patients',
    content: {
      targets: [
        {
          setting: 'ICU patients',
          target: '140-180 mg/dL',
          rationale: 'Reduces mortality and complications'
        },
        {
          setting: 'Non-ICU patients',
          target: '<140 mg/dL (fasting), <180 mg/dL (random)',
          rationale: 'Prevents hyperglycemia complications'
        },
        {
          setting: 'Cardiac surgery',
          target: '<180 mg/dL',
          rationale: 'Reduces surgical site infections'
        }
      ],
      hypoglycemiaDefinition: [
        'Level 1: <70 mg/dL',
        'Level 2: <54 mg/dL (clinically significant)',
        'Level 3: Severe (altered mental status, requires assistance)'
      ],
      monitoringFrequency: [
        'ICU: Every 1-2 hours during insulin infusion',
        'Non-ICU: Before meals and bedtime',
        'Adjust based on stability and insulin regimen'
      ],
      insulinTherapy: {
        preferred: 'IV insulin infusion for ICU patients',
        subcutaneous: 'Basal-bolus regimen for non-ICU',
        avoidSlidingScale: 'Sliding scale alone is not recommended'
      }
    },
    references: ['AHA Scientific Statement 2022', 'Diabetes Care 2022']
  },

  // ===== ECG INTERPRETATION =====
  {
    id: 'aha-ecg-001',
    title: 'STEMI Criteria and Recognition',
    organization: 'AHA/ACC',
    year: 2022,
    category: 'interpretation',
    urgency: 'critical',
    deviceRelevance: ['patientMonitor', 'ecgPatch'],
    tags: ['STEMI', 'MI', 'ECG', 'cardiology'],
    summary: 'Diagnostic criteria for ST-elevation myocardial infarction',
    content: {
      stemiCriteria: [
        'New ST elevation at J-point in 2 contiguous leads:',
        '  • ≥1 mm (0.1 mV) in all leads except V2-V3',
        '  • ≥2 mm (0.2 mV) in men ≥40 years in leads V2-V3',
        '  • ≥2.5 mm (0.25 mV) in men <40 years in leads V2-V3',
        '  • ≥1.5 mm (0.15 mV) in women in leads V2-V3'
      ],
      contiguousLeads: {
        anterior: ['V1', 'V2', 'V3', 'V4'],
        lateral: ['I', 'aVL', 'V5', 'V6'],
        inferior: ['II', 'III', 'aVF'],
        posterior: ['V7', 'V8', 'V9']
      },
      stemiEquivalents: [
        'New LBBB with clinical suspicion of MI',
        'Posterior MI (ST depression V1-V3 with tall R waves)',
        'De Winter T waves (upsloping ST depression, tall T waves)',
        'Wellens\' syndrome (biphasic or inverted T waves V2-V4)'
      ],
      timeToTreatment: {
        goal: 'Door-to-balloon <90 minutes (PCI)',
        alternative: 'Door-to-needle <30 minutes (fibrinolysis)',
        firstMedicalContact: 'EMS should obtain 12-lead ECG within 10 minutes'
      },
      immediateActions: [
        'Activate cath lab',
        'Aspirin 162-325 mg (chew)',
        'P2Y12 inhibitor (clopidogrel, ticagrelor, or prasugrel)',
        'Anticoagulation (heparin or bivalirudin)',
        'Oxygen if SpO2 <90%',
        'Nitroglycerin for chest pain (if BP adequate)',
        'Morphine for refractory pain'
      ]
    },
    references: ['AHA/ACC STEMI Guidelines 2022', 'Circulation 2022']
  }
];

// Helper functions for filtering and searching
export const getGuidelinesByCategory = (category) => {
  return AHA_GUIDELINES.filter(g => g.category === category);
};

export const getGuidelinesByDevice = (deviceType) => {
  return AHA_GUIDELINES.filter(g => g.deviceRelevance.includes(deviceType));
};

export const getGuidelinesByUrgency = (urgency) => {
  return AHA_GUIDELINES.filter(g => g.urgency === urgency);
};

export const searchGuidelines = (query) => {
  const lowerQuery = query.toLowerCase();
  return AHA_GUIDELINES.filter(g => 
    g.title.toLowerCase().includes(lowerQuery) ||
    g.summary.toLowerCase().includes(lowerQuery) ||
    g.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

export const getGuidelineById = (id) => {
  return AHA_GUIDELINES.find(g => g.id === id);
};

// Export categories for filtering
export const GUIDELINE_CATEGORIES = [
  { id: 'vital-signs', name: 'Vital Signs & Normal Ranges', icon: '📊' },
  { id: 'emergency', name: 'Emergency Protocols', icon: '🚨' },
  { id: 'monitoring', name: 'Patient Monitoring', icon: '📈' },
  { id: 'interpretation', name: 'ECG Interpretation', icon: '💓' },
  { id: 'medications', name: 'Medication Guidelines', icon: '💊' }
];

// Export urgency levels
export const URGENCY_LEVELS = [
  { id: 'critical', name: 'Critical', color: '#ef4444', priority: 1 },
  { id: 'urgent', name: 'Urgent', color: '#f59e0b', priority: 2 },
  { id: 'routine', name: 'Routine', color: '#3b82f6', priority: 3 },
  { id: 'reference', name: 'Reference', color: '#64748b', priority: 4 }
];

// Made with Bob