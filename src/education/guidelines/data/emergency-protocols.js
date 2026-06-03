/**
 * emergency-protocols.js
 * Emergency Response Protocols and Quick Reference Guides
 * Time-critical procedures for medical emergencies
 */

export const EMERGENCY_PROTOCOLS = [
  {
    id: 'emerg-code-blue',
    title: 'Code Blue - Cardiac Arrest Response',
    category: 'code-response',
    urgency: 'critical',
    deviceRelevance: ['patientMonitor', 'ecgPatch'],
    timeframe: 'Immediate',
    summary: 'Rapid response protocol for cardiac arrest',
    content: {
      immediateActions: [
        {
          time: '0 min',
          action: 'Call Code Blue',
          details: 'Announce location, bring crash cart, start timer'
        },
        {
          time: '0 min',
          action: 'Start CPR',
          details: 'High-quality chest compressions 100-120/min, depth 2 inches'
        },
        {
          time: '0 min',
          action: 'Attach Defibrillator',
          details: 'Apply pads, analyze rhythm'
        },
        {
          time: '0 min',
          action: 'Establish Airway',
          details: 'Bag-mask ventilation, prepare for intubation'
        }
      ],
      teamRoles: [
        {
          role: 'Team Leader',
          responsibilities: [
            'Direct resuscitation efforts',
            'Make treatment decisions',
            'Communicate with family',
            'Determine when to stop'
          ]
        },
        {
          role: 'Compressor',
          responsibilities: [
            'Perform chest compressions',
            'Rotate every 2 minutes',
            'Maintain quality metrics'
          ]
        },
        {
          role: 'Airway Manager',
          responsibilities: [
            'Bag-mask ventilation',
            'Intubation',
            'Confirm tube placement',
            'Monitor ventilation'
          ]
        },
        {
          role: 'Medication Nurse',
          responsibilities: [
            'Establish IV/IO access',
            'Prepare and administer medications',
            'Document drug administration'
          ]
        },
        {
          role: 'Recorder/Timer',
          responsibilities: [
            'Document events and times',
            'Track medication doses',
            'Announce 2-minute intervals',
            'Monitor code duration'
          ]
        }
      ],
      equipmentChecklist: [
        '✓ Defibrillator with pads',
        '✓ Airway equipment (BVM, ET tubes, laryngoscope)',
        '✓ IV/IO supplies',
        '✓ Emergency medications',
        '✓ Suction equipment',
        '✓ Monitoring equipment',
        '✓ Code cart with supplies'
      ],
      criticalDecisions: [
        {
          decision: 'When to stop resuscitation',
          factors: [
            'Duration of resuscitation (typically 20-30 minutes)',
            'Underlying cause and reversibility',
            'Patient wishes (DNR status)',
            'Quality of CPR provided',
            'Response to interventions'
          ]
        }
      ]
    }
  },

  {
    id: 'emerg-rapid-response',
    title: 'Rapid Response Team (RRT) Activation',
    category: 'code-response',
    urgency: 'urgent',
    deviceRelevance: ['patientMonitor', 'bpCuff', 'glucoseMonitor'],
    timeframe: 'Within 5 minutes',
    summary: 'Early intervention for deteriorating patients',
    content: {
      activationCriteria: [
        {
          category: 'Respiratory',
          triggers: [
            'Respiratory rate <8 or >28/min',
            'SpO2 <90% despite oxygen',
            'Acute change in respiratory status'
          ]
        },
        {
          category: 'Cardiovascular',
          triggers: [
            'Heart rate <40 or >130 bpm',
            'Systolic BP <90 or >180 mmHg',
            'New onset chest pain',
            'Acute change in heart rhythm'
          ]
        },
        {
          category: 'Neurological',
          triggers: [
            'Acute change in mental status',
            'Sudden decrease in consciousness',
            'New onset seizure',
            'Acute focal neurological deficit'
          ]
        },
        {
          category: 'Other',
          triggers: [
            'Staff concern about patient condition',
            'Urine output <50 mL in 4 hours',
            'Uncontrolled pain',
            'Threatened airway'
          ]
        }
      ],
      responseProcess: [
        {
          step: 1,
          action: 'Activate RRT',
          details: 'Call designated number, state location and concern'
        },
        {
          step: 2,
          action: 'Initial Assessment',
          details: 'ABCDE approach (Airway, Breathing, Circulation, Disability, Exposure)'
        },
        {
          step: 3,
          action: 'Interventions',
          details: 'Stabilize patient, order tests, adjust treatment'
        },
        {
          step: 4,
          action: 'Disposition',
          details: 'Transfer to ICU, continue monitoring, or return to baseline care'
        }
      ],
      benefits: [
        'Reduces cardiac arrests outside ICU',
        'Decreases unexpected deaths',
        'Improves patient outcomes',
        'Empowers staff to escalate concerns'
      ]
    }
  },

  {
    id: 'emerg-sepsis',
    title: 'Sepsis Recognition and Management',
    category: 'medical-emergency',
    urgency: 'critical',
    deviceRelevance: ['patientMonitor', 'bpCuff'],
    timeframe: 'Hour-1 Bundle',
    summary: 'Early recognition and treatment of sepsis',
    content: {
      sepsisDefinition: {
        sepsis: 'Life-threatening organ dysfunction due to dysregulated host response to infection',
        septicShock: 'Sepsis with persistent hypotension requiring vasopressors and lactate >2 mmol/L'
      },
      recognitionTools: {
        qSOFA: {
          name: 'Quick SOFA Score',
          criteria: [
            'Respiratory rate ≥22/min',
            'Altered mentation',
            'Systolic BP ≤100 mmHg'
          ],
          interpretation: '≥2 criteria = high risk for poor outcome'
        },
        SIRS: {
          name: 'Systemic Inflammatory Response Syndrome',
          criteria: [
            'Temperature >38°C or <36°C',
            'Heart rate >90 bpm',
            'Respiratory rate >20/min or PaCO2 <32 mmHg',
            'WBC >12,000 or <4,000 or >10% bands'
          ],
          interpretation: '≥2 criteria with suspected infection = sepsis'
        }
      },
      hour1Bundle: [
        {
          action: 'Measure lactate level',
          target: 'Remeasure if initial >2 mmol/L',
          rationale: 'Marker of tissue hypoperfusion'
        },
        {
          action: 'Obtain blood cultures',
          target: 'Before antibiotics if possible',
          rationale: 'Identify causative organism'
        },
        {
          action: 'Administer broad-spectrum antibiotics',
          target: 'Within 1 hour of recognition',
          rationale: 'Each hour delay increases mortality'
        },
        {
          action: 'Begin rapid fluid resuscitation',
          target: '30 mL/kg crystalloid for hypotension or lactate ≥4',
          rationale: 'Restore tissue perfusion'
        },
        {
          action: 'Apply vasopressors',
          target: 'If hypotensive during/after fluid resuscitation (MAP ≥65)',
          rationale: 'Maintain adequate perfusion pressure'
        }
      ],
      antibioticSelection: [
        'Broad-spectrum coverage initially',
        'Consider local resistance patterns',
        'De-escalate based on culture results',
        'Common regimens:',
        '  • Piperacillin-tazobactam + vancomycin',
        '  • Cefepime + vancomycin',
        '  • Meropenem (if high resistance risk)'
      ],
      monitoringParameters: [
        'Vital signs every 15-30 minutes initially',
        'Urine output (target >0.5 mL/kg/hr)',
        'Mental status',
        'Lactate clearance',
        'Organ function (renal, hepatic, respiratory)',
        'Fluid balance'
      ]
    }
  },

  {
    id: 'emerg-anaphylaxis',
    title: 'Anaphylaxis Management',
    category: 'medical-emergency',
    urgency: 'critical',
    deviceRelevance: ['patientMonitor', 'bpCuff'],
    timeframe: 'Immediate',
    summary: 'Rapid treatment of severe allergic reactions',
    content: {
      diagnosticCriteria: [
        'Acute onset (minutes to hours) involving skin/mucosa AND:',
        '  • Respiratory compromise, OR',
        '  • Reduced BP or end-organ dysfunction',
        'OR',
        'Reduced BP after exposure to known allergen'
      ],
      clinicalFeatures: {
        skin: ['Urticaria', 'Angioedema', 'Flushing', 'Pruritus'],
        respiratory: ['Dyspnea', 'Wheeze', 'Stridor', 'Hypoxemia'],
        cardiovascular: ['Hypotension', 'Tachycardia', 'Syncope', 'Chest pain'],
        gastrointestinal: ['Nausea', 'Vomiting', 'Diarrhea', 'Cramping'],
        neurological: ['Anxiety', 'Confusion', 'Dizziness', 'Headache']
      },
      immediateManagement: [
        {
          priority: 1,
          action: 'Epinephrine IM',
          dose: '0.3-0.5 mg (1:1000) into anterolateral thigh',
          repeat: 'Every 5-15 minutes as needed',
          note: 'First-line treatment - do not delay'
        },
        {
          priority: 2,
          action: 'Call for help',
          details: 'Activate emergency response, prepare for escalation'
        },
        {
          priority: 3,
          action: 'Position patient',
          details: 'Supine with legs elevated (if tolerated)'
        },
        {
          priority: 4,
          action: 'Oxygen',
          details: 'High-flow oxygen to maintain SpO2 >90%'
        },
        {
          priority: 5,
          action: 'IV access',
          details: 'Large-bore IV for fluid resuscitation'
        },
        {
          priority: 6,
          action: 'Fluid resuscitation',
          details: '1-2 L crystalloid rapid bolus if hypotensive'
        }
      ],
      secondLineTherapy: [
        {
          medication: 'H1 antihistamine',
          example: 'Diphenhydramine 25-50 mg IV/IM',
          purpose: 'Reduce histamine effects'
        },
        {
          medication: 'H2 antihistamine',
          example: 'Ranitidine 50 mg IV or famotidine 20 mg IV',
          purpose: 'Additional histamine blockade'
        },
        {
          medication: 'Corticosteroids',
          example: 'Methylprednisolone 125 mg IV',
          purpose: 'Prevent biphasic reaction'
        },
        {
          medication: 'Bronchodilators',
          example: 'Albuterol nebulizer',
          purpose: 'If bronchospasm present'
        }
      ],
      refractoryAnaphylaxis: [
        'Continue epinephrine every 5 minutes',
        'Consider epinephrine infusion (0.1-1 mcg/kg/min)',
        'Aggressive fluid resuscitation',
        'Vasopressor support (norepinephrine, vasopressin)',
        'Glucagon if on beta-blockers',
        'Prepare for intubation if airway compromise'
      ],
      observationPeriod: [
        'Minimum 4-6 hours after symptom resolution',
        'Longer (12-24 hours) if:',
        '  • Severe reaction',
        '  • History of biphasic reaction',
        '  • Unknown allergen',
        '  • Ongoing symptoms'
      ],
      discharge: [
        'Prescribe epinephrine auto-injector (2 devices)',
        'Teach proper use and when to use',
        'Provide anaphylaxis action plan',
        'Refer to allergist',
        'Medical alert bracelet recommendation'
      ]
    }
  },

  {
    id: 'emerg-hypoglycemia',
    title: 'Severe Hypoglycemia Protocol',
    category: 'medical-emergency',
    urgency: 'urgent',
    deviceRelevance: ['glucoseMonitor'],
    timeframe: 'Within 15 minutes',
    summary: 'Management of severe low blood glucose',
    content: {
      definition: {
        level1: 'Glucose <70 mg/dL - Alert value',
        level2: 'Glucose <54 mg/dL - Clinically significant',
        level3: 'Severe - Altered mental status, requires assistance'
      },
      symptoms: {
        autonomic: ['Sweating', 'Tremor', 'Palpitations', 'Anxiety', 'Hunger'],
        neuroglycopenic: ['Confusion', 'Drowsiness', 'Difficulty speaking', 'Incoordination', 'Seizures', 'Coma']
      },
      treatment: {
        conscious: [
          {
            step: 1,
            action: 'Give 15-20g fast-acting carbohydrate',
            examples: [
              '4 oz (½ cup) fruit juice',
              '4 oz regular soda',
              '1 tablespoon sugar/honey',
              '3-4 glucose tablets'
            ]
          },
          {
            step: 2,
            action: 'Recheck glucose in 15 minutes',
            details: 'If still <70 mg/dL, repeat treatment'
          },
          {
            step: 3,
            action: 'Once glucose >70 mg/dL, give snack',
            details: 'Protein + carbohydrate to prevent recurrence'
          }
        ],
        unconscious: [
          {
            step: 1,
            action: 'Do NOT give anything by mouth',
            rationale: 'Aspiration risk'
          },
          {
            step: 2,
            action: 'Glucagon 1 mg IM/SC',
            details: 'If available and trained'
          },
          {
            step: 3,
            action: 'Call 911',
            details: 'Emergency medical services'
          },
          {
            step: 4,
            action: 'Turn on side',
            details: 'Recovery position if vomiting'
          }
        ],
        hospital: [
          {
            action: 'Dextrose 50% (D50)',
            dose: '25-50 mL (12.5-25g) IV push',
            note: 'First-line in hospital setting'
          },
          {
            action: 'Dextrose 10% (D10)',
            dose: '150-250 mL IV',
            note: 'Alternative, less irritating to veins'
          },
          {
            action: 'Glucagon',
            dose: '1 mg IM/SC/IV',
            note: 'If no IV access'
          }
        ]
      },
      postTreatment: [
        'Recheck glucose every 15 minutes until stable >100 mg/dL',
        'Identify and treat underlying cause',
        'Adjust insulin/medication regimen',
        'Provide patient education',
        'Consider continuous glucose monitoring'
      ],
      prevention: [
        'Regular meal timing',
        'Glucose monitoring before meals and bedtime',
        'Adjust insulin for exercise',
        'Carry fast-acting carbohydrate',
        'Wear medical alert identification',
        'Educate family/caregivers on glucagon use'
      ]
    }
  },

  {
    id: 'emerg-hypertensive-crisis',
    title: 'Hypertensive Emergency Protocol',
    category: 'medical-emergency',
    urgency: 'urgent',
    deviceRelevance: ['patientMonitor', 'bpCuff'],
    timeframe: 'Within 1 hour',
    summary: 'Management of severe hypertension with end-organ damage',
    content: {
      definitions: {
        hypertensiveUrgency: {
          bp: 'SBP >180 or DBP >120 mmHg',
          organDamage: 'No acute end-organ damage',
          treatment: 'Oral medications, outpatient follow-up'
        },
        hypertensiveEmergency: {
          bp: 'SBP >180 or DBP >120 mmHg',
          organDamage: 'Acute end-organ damage present',
          treatment: 'IV medications, ICU admission'
        }
      },
      endOrganDamage: [
        'Hypertensive encephalopathy',
        'Acute stroke',
        'Acute myocardial infarction',
        'Acute heart failure/pulmonary edema',
        'Aortic dissection',
        'Acute kidney injury',
        'Retinal hemorrhages/papilledema',
        'Eclampsia'
      ],
      assessment: [
        'Detailed history (medications, compliance, drug use)',
        'Physical exam (fundoscopy, cardiac, neurological)',
        'ECG',
        'Chest X-ray',
        'Labs: BMP, troponin, urinalysis',
        'Consider: CT head, echocardiogram'
      ],
      treatmentGoals: {
        general: 'Reduce MAP by 10-20% in first hour, then 5-15% over next 23 hours',
        aorticDissection: 'SBP <120 mmHg within 20 minutes',
        ischemicStroke: 'Permissive hypertension unless BP >220/120',
        hemorrhagicStroke: 'SBP <140 mmHg if initial SBP 150-220'
      },
      ivMedications: [
        {
          drug: 'Nicardipine',
          dose: '5 mg/hr, increase by 2.5 mg/hr every 5-15 min (max 15 mg/hr)',
          onset: '5-10 minutes',
          indication: 'Most hypertensive emergencies',
          advantage: 'Titratable, predictable'
        },
        {
          drug: 'Labetalol',
          dose: '20 mg IV bolus, then 20-80 mg every 10 min OR 0.5-2 mg/min infusion',
          onset: '5-10 minutes',
          indication: 'Most emergencies except heart failure',
          contraindication: 'Asthma, heart block, cocaine use'
        },
        {
          drug: 'Clevidipine',
          dose: '1-2 mg/hr, double every 90 sec (max 21 mg/hr)',
          onset: '2-4 minutes',
          indication: 'Perioperative hypertension',
          advantage: 'Ultra-short acting'
        },
        {
          drug: 'Esmolol',
          dose: '500-1000 mcg/kg bolus, then 50-300 mcg/kg/min',
          onset: '1-2 minutes',
          indication: 'Aortic dissection',
          advantage: 'Very short half-life'
        },
        {
          drug: 'Nitroprusside',
          dose: '0.25-10 mcg/kg/min',
          onset: 'Immediate',
          indication: 'Severe emergencies',
          caution: 'Cyanide toxicity with prolonged use'
        }
      ],
      monitoring: [
        'Continuous BP monitoring (arterial line preferred)',
        'Cardiac monitoring',
        'Neurological checks every 15-30 minutes',
        'Urine output',
        'Avoid rapid BP reduction (risk of ischemia)'
      ]
    }
  }
];

// Helper functions
export const getProtocolsByCategory = (category) => {
  return EMERGENCY_PROTOCOLS.filter(p => p.category === category);
};

export const getProtocolsByUrgency = (urgency) => {
  return EMERGENCY_PROTOCOLS.filter(p => p.urgency === urgency);
};

export const getProtocolsByDevice = (deviceType) => {
  return EMERGENCY_PROTOCOLS.filter(p => p.deviceRelevance.includes(deviceType));
};

export const searchProtocols = (query) => {
  const lowerQuery = query.toLowerCase();
  return EMERGENCY_PROTOCOLS.filter(p =>
    p.title.toLowerCase().includes(lowerQuery) ||
    p.summary.toLowerCase().includes(lowerQuery)
  );
};

export const getProtocolById = (id) => {
  return EMERGENCY_PROTOCOLS.find(p => p.id === id);
};

// Export protocol categories
export const PROTOCOL_CATEGORIES = [
  { id: 'code-response', name: 'Code Response', icon: '🚨', color: '#ef4444' },
  { id: 'medical-emergency', name: 'Medical Emergency', icon: '⚕️', color: '#f59e0b' }
];

// Made with Bob