/**
 * ecg-anatomy-data.js
 * Comprehensive data for ECG wave components including anatomy, clinical significance,
 * and abnormal patterns for the Interactive ECG component
 */

export const ECG_ANATOMY_DATA = {
  // Canvas dimensions and scale
  canvasConfig: {
    width: 800,
    height: 400,
    gridSize: 5, // mm
    timeScale: 25, // mm/s (standard ECG paper speed)
    voltageScale: 10 // mm/mV (standard ECG amplitude)
  },

  // ECG wave components with clickable regions
  waveComponents: [
    {
      id: 'p-wave',
      name: 'P Wave',
      color: '#3b82f6',
      region: {
        // Coordinates for a typical ECG complex (will be calculated dynamically)
        startX: 100,
        endX: 150,
        startY: 180,
        endY: 220
      },
      shortDescription: 'Atrial depolarization',
      description: 'The P wave represents the electrical depolarization of the atria, which causes atrial contraction. It is the first wave in the cardiac cycle.',
      normalDuration: '0.08-0.12 seconds (2-3 small squares)',
      normalAmplitude: '< 2.5mm (< 0.25mV)',
      normalMorphology: 'Smooth, rounded, upright in leads I, II, aVF, V2-V6',
      clinicalSignificance: `
        <p>The P wave is crucial for assessing atrial function and rhythm:</p>
        <ul>
          <li><strong>Presence:</strong> Indicates sinus rhythm when present before each QRS</li>
          <li><strong>Absence:</strong> May indicate atrial fibrillation, junctional rhythm, or ventricular rhythm</li>
          <li><strong>Shape:</strong> Changes can indicate atrial enlargement or abnormal conduction</li>
          <li><strong>Rate:</strong> P wave rate determines atrial rate</li>
        </ul>
      `,
      abnormalPatterns: [
        {
          name: 'Peaked P waves (P pulmonale)',
          cause: 'Right atrial enlargement',
          appearance: 'Tall (>2.5mm), pointed P waves in leads II, III, aVF',
          conditions: ['Pulmonary hypertension', 'COPD', 'Tricuspid stenosis'],
          image: null
        },
        {
          name: 'Notched P waves (P mitrale)',
          cause: 'Left atrial enlargement',
          appearance: 'Wide (>0.12s), notched P waves in leads I, II, V5-V6',
          conditions: ['Mitral stenosis', 'Mitral regurgitation', 'Left heart failure'],
          image: null
        },
        {
          name: 'Absent P waves',
          cause: 'Non-sinus rhythms',
          appearance: 'No visible P waves',
          conditions: ['Atrial fibrillation', 'Junctional rhythm', 'Ventricular rhythm'],
          image: null
        },
        {
          name: 'Inverted P waves',
          cause: 'Abnormal atrial activation',
          appearance: 'Negative deflection in leads where normally upright',
          conditions: ['Ectopic atrial rhythm', 'Junctional rhythm', 'Lead misplacement'],
          image: null
        }
      ],
      relatedConditions: [
        'Atrial fibrillation',
        'Atrial flutter',
        'Atrial enlargement',
        'Ectopic atrial rhythm',
        'Junctional rhythm'
      ],
      measurements: [
        {
          name: 'Duration',
          method: 'Measure from start to end of P wave',
          normal: '0.08-0.12 seconds'
        },
        {
          name: 'Amplitude',
          method: 'Measure height from baseline',
          normal: '< 2.5mm in limb leads'
        }
      ]
    },
    {
      id: 'pr-interval',
      name: 'PR Interval',
      color: '#8b5cf6',
      region: {
        startX: 100,
        endX: 200,
        startY: 240,
        endY: 250
      },
      shortDescription: 'AV node conduction time',
      description: 'The PR interval represents the time from the onset of atrial depolarization to the onset of ventricular depolarization. It primarily reflects conduction through the AV node.',
      normalDuration: '0.12-0.20 seconds (3-5 small squares)',
      normalAmplitude: 'N/A (interval measurement)',
      normalMorphology: 'Measured from start of P wave to start of QRS complex',
      clinicalSignificance: `
        <p>The PR interval is essential for diagnosing conduction abnormalities:</p>
        <ul>
          <li><strong>Normal:</strong> Indicates normal AV conduction</li>
          <li><strong>Prolonged:</strong> Suggests AV block (first-degree or higher)</li>
          <li><strong>Shortened:</strong> May indicate pre-excitation syndromes</li>
          <li><strong>Variable:</strong> Can indicate second-degree AV block</li>
        </ul>
      `,
      abnormalPatterns: [
        {
          name: 'Prolonged PR interval (>0.20s)',
          cause: 'First-degree AV block',
          appearance: 'PR interval consistently >0.20 seconds',
          conditions: ['Medications (beta-blockers, calcium channel blockers)', 'Ischemia', 'Myocarditis', 'Electrolyte imbalances'],
          image: null
        },
        {
          name: 'Short PR interval (<0.12s)',
          cause: 'Pre-excitation or junctional rhythm',
          appearance: 'PR interval <0.12 seconds, may have delta wave',
          conditions: ['Wolff-Parkinson-White syndrome', 'Lown-Ganong-Levine syndrome', 'Junctional rhythm'],
          image: null
        },
        {
          name: 'Variable PR interval',
          cause: 'Second-degree AV block',
          appearance: 'PR interval progressively lengthens or varies',
          conditions: ['Mobitz Type I (Wenckebach)', 'Mobitz Type II', 'Medications', 'Ischemia'],
          image: null
        }
      ],
      relatedConditions: [
        'First-degree AV block',
        'Second-degree AV block',
        'Wolff-Parkinson-White syndrome',
        'Junctional rhythm',
        'Drug effects'
      ],
      measurements: [
        {
          name: 'PR Interval',
          method: 'Measure from start of P wave to start of QRS',
          normal: '0.12-0.20 seconds (3-5 small squares)'
        }
      ]
    },
    {
      id: 'qrs-complex',
      name: 'QRS Complex',
      color: '#ef4444',
      region: {
        startX: 200,
        endX: 260,
        startY: 100,
        endY: 280
      },
      shortDescription: 'Ventricular depolarization',
      description: 'The QRS complex represents ventricular depolarization, the electrical activation of the ventricles that leads to ventricular contraction. It consists of the Q, R, and S waves.',
      normalDuration: '0.06-0.10 seconds (1.5-2.5 small squares)',
      normalAmplitude: 'Varies by lead; typically 5-20mm in limb leads',
      normalMorphology: 'Sharp, narrow complex with distinct Q, R, and S waves',
      clinicalSignificance: `
        <p>The QRS complex is critical for assessing ventricular function:</p>
        <ul>
          <li><strong>Duration:</strong> Indicates ventricular conduction speed</li>
          <li><strong>Amplitude:</strong> Reflects ventricular mass and position</li>
          <li><strong>Morphology:</strong> Helps identify bundle branch blocks and ventricular hypertrophy</li>
          <li><strong>Axis:</strong> Indicates electrical axis of the heart</li>
        </ul>
      `,
      abnormalPatterns: [
        {
          name: 'Wide QRS (>0.12s)',
          cause: 'Bundle branch block or ventricular origin',
          appearance: 'QRS duration >0.12 seconds',
          conditions: ['Right bundle branch block', 'Left bundle branch block', 'Ventricular tachycardia', 'Hyperkalemia'],
          image: null
        },
        {
          name: 'Tall R waves',
          cause: 'Ventricular hypertrophy',
          appearance: 'Increased R wave amplitude',
          conditions: ['Left ventricular hypertrophy', 'Right ventricular hypertrophy', 'Posterior MI'],
          image: null
        },
        {
          name: 'Deep Q waves',
          cause: 'Myocardial infarction',
          appearance: 'Pathological Q waves (>0.04s duration or >25% of R wave)',
          conditions: ['Old myocardial infarction', 'Cardiomyopathy', 'WPW syndrome'],
          image: null
        },
        {
          name: 'Low voltage QRS',
          cause: 'Multiple possible causes',
          appearance: 'QRS amplitude <5mm in limb leads or <10mm in chest leads',
          conditions: ['Pericardial effusion', 'COPD', 'Obesity', 'Hypothyroidism'],
          image: null
        }
      ],
      relatedConditions: [
        'Bundle branch blocks',
        'Ventricular hypertrophy',
        'Myocardial infarction',
        'Ventricular tachycardia',
        'Hyperkalemia'
      ],
      measurements: [
        {
          name: 'QRS Duration',
          method: 'Measure from start of Q wave to end of S wave',
          normal: '0.06-0.10 seconds'
        },
        {
          name: 'QRS Amplitude',
          method: 'Measure R wave height and S wave depth',
          normal: 'Varies by lead'
        }
      ]
    },
    {
      id: 'st-segment',
      name: 'ST Segment',
      color: '#f59e0b',
      region: {
        startX: 260,
        endX: 340,
        startY: 235,
        endY: 245
      },
      shortDescription: 'Early ventricular repolarization',
      description: 'The ST segment represents the period between ventricular depolarization and repolarization. It should normally be isoelectric (at baseline level).',
      normalDuration: '0.08-0.12 seconds',
      normalAmplitude: 'Isoelectric (at baseline)',
      normalMorphology: 'Flat, at the same level as the PR segment',
      clinicalSignificance: `
        <p>The ST segment is one of the most important ECG features for diagnosing acute cardiac events:</p>
        <ul>
          <li><strong>Elevation:</strong> Primary indicator of acute myocardial infarction (STEMI)</li>
          <li><strong>Depression:</strong> Indicates myocardial ischemia or non-STEMI</li>
          <li><strong>Changes:</strong> Can indicate pericarditis, electrolyte imbalances, or drug effects</li>
          <li><strong>Morphology:</strong> Shape of ST changes helps determine cause</li>
        </ul>
      `,
      abnormalPatterns: [
        {
          name: 'ST Elevation',
          cause: 'Acute myocardial infarction or pericarditis',
          appearance: 'ST segment elevated >1mm above baseline',
          conditions: ['STEMI', 'Pericarditis', 'Early repolarization', 'Left ventricular aneurysm'],
          image: null
        },
        {
          name: 'ST Depression',
          cause: 'Myocardial ischemia',
          appearance: 'ST segment depressed >0.5mm below baseline',
          conditions: ['Non-STEMI', 'Unstable angina', 'Subendocardial ischemia', 'Digoxin effect'],
          image: null
        },
        {
          name: 'Horizontal ST Depression',
          cause: 'Significant ischemia',
          appearance: 'Flat, horizontal ST depression',
          conditions: ['Severe coronary artery disease', 'Exercise-induced ischemia'],
          image: null
        },
        {
          name: 'Downsloping ST Depression',
          cause: 'Severe ischemia',
          appearance: 'ST segment slopes downward',
          conditions: ['Critical coronary stenosis', 'Multi-vessel disease'],
          image: null
        }
      ],
      relatedConditions: [
        'STEMI (ST-elevation MI)',
        'NSTEMI (Non-ST-elevation MI)',
        'Unstable angina',
        'Pericarditis',
        'Electrolyte imbalances'
      ],
      measurements: [
        {
          name: 'ST Elevation/Depression',
          method: 'Measure vertical distance from J-point to baseline',
          normal: 'Within 1mm of baseline'
        }
      ]
    },
    {
      id: 't-wave',
      name: 'T Wave',
      color: '#10b981',
      region: {
        startX: 340,
        endX: 420,
        startY: 160,
        endY: 240
      },
      shortDescription: 'Ventricular repolarization',
      description: 'The T wave represents ventricular repolarization, the recovery phase of the ventricles after contraction. It follows the QRS complex and ST segment.',
      normalDuration: '0.10-0.25 seconds',
      normalAmplitude: 'Usually <5mm in limb leads, <10mm in chest leads',
      normalMorphology: 'Asymmetric, rounded, upright in most leads',
      clinicalSignificance: `
        <p>T wave changes can indicate various cardiac and systemic conditions:</p>
        <ul>
          <li><strong>Inversion:</strong> May indicate ischemia, strain, or normal variant</li>
          <li><strong>Tall/Peaked:</strong> Can indicate hyperkalemia or early MI</li>
          <li><strong>Flat:</strong> May indicate ischemia or electrolyte imbalance</li>
          <li><strong>Biphasic:</strong> Can indicate ischemia or Wellens' syndrome</li>
        </ul>
      `,
      abnormalPatterns: [
        {
          name: 'Inverted T waves',
          cause: 'Ischemia or strain',
          appearance: 'Negative deflection in leads where normally upright',
          conditions: ['Myocardial ischemia', 'Ventricular strain', 'Pulmonary embolism', 'CNS events'],
          image: null
        },
        {
          name: 'Peaked T waves',
          cause: 'Hyperkalemia',
          appearance: 'Tall, narrow, symmetric T waves',
          conditions: ['Hyperkalemia', 'Early acute MI', 'Left ventricular hypertrophy'],
          image: null
        },
        {
          name: 'Flat T waves',
          cause: 'Ischemia or electrolyte imbalance',
          appearance: 'Low amplitude or absent T waves',
          conditions: ['Hypokalemia', 'Ischemia', 'Hypothyroidism', 'Pericarditis'],
          image: null
        },
        {
          name: 'Biphasic T waves',
          cause: 'Ischemia',
          appearance: 'T wave with both positive and negative components',
          conditions: ['Wellens\' syndrome', 'Evolving MI', 'Hypokalemia'],
          image: null
        }
      ],
      relatedConditions: [
        'Myocardial ischemia',
        'Hyperkalemia',
        'Hypokalemia',
        'Pulmonary embolism',
        'Wellens\' syndrome'
      ],
      measurements: [
        {
          name: 'T Wave Amplitude',
          method: 'Measure height from baseline to peak',
          normal: '<5mm in limb leads, <10mm in chest leads'
        }
      ]
    },
    {
      id: 'qt-interval',
      name: 'QT Interval',
      color: '#ec4899',
      region: {
        startX: 200,
        endX: 420,
        startY: 290,
        endY: 300
      },
      shortDescription: 'Total ventricular activity',
      description: 'The QT interval represents the total time for ventricular depolarization and repolarization. It is measured from the start of the QRS complex to the end of the T wave.',
      normalDuration: '0.36-0.44 seconds (rate-dependent)',
      normalAmplitude: 'N/A (interval measurement)',
      normalMorphology: 'Measured from start of QRS to end of T wave',
      clinicalSignificance: `
        <p>The QT interval is crucial for assessing arrhythmia risk:</p>
        <ul>
          <li><strong>Prolonged QT:</strong> Increases risk of Torsades de Pointes and sudden cardiac death</li>
          <li><strong>Shortened QT:</strong> Can indicate hypercalcemia or genetic syndromes</li>
          <li><strong>Rate-dependent:</strong> Must be corrected for heart rate (QTc)</li>
          <li><strong>Drug effects:</strong> Many medications can prolong QT interval</li>
        </ul>
      `,
      abnormalPatterns: [
        {
          name: 'Prolonged QT (QTc >440ms men, >460ms women)',
          cause: 'Congenital or acquired',
          appearance: 'QT interval >50% of R-R interval',
          conditions: ['Long QT syndrome', 'Medications', 'Electrolyte imbalances', 'Hypothermia'],
          image: null
        },
        {
          name: 'Short QT (QTc <340ms)',
          cause: 'Hypercalcemia or genetic',
          appearance: 'QT interval <340ms when corrected',
          conditions: ['Short QT syndrome', 'Hypercalcemia', 'Digoxin effect', 'Acidosis'],
          image: null
        }
      ],
      relatedConditions: [
        'Long QT syndrome',
        'Torsades de Pointes',
        'Drug-induced QT prolongation',
        'Electrolyte imbalances',
        'Sudden cardiac death risk'
      ],
      measurements: [
        {
          name: 'QT Interval',
          method: 'Measure from start of QRS to end of T wave',
          normal: '0.36-0.44 seconds (rate-dependent)'
        },
        {
          name: 'QTc (Corrected QT)',
          method: 'QT / √(R-R interval) - Bazett\'s formula',
          normal: '<440ms (men), <460ms (women)'
        }
      ]
    }
  ],

  // Educational tips for interpretation
  interpretationTips: [
    'Always assess the ECG systematically: rate, rhythm, axis, intervals, and morphology',
    'Compare with previous ECGs when available',
    'Correlate ECG findings with clinical presentation',
    'Remember that normal variants exist (e.g., early repolarization)',
    'Consider patient age, medications, and comorbidities',
    'When in doubt, consult with a cardiologist'
  ],

  // Common ECG patterns to recognize
  commonPatterns: [
    {
      name: 'Normal Sinus Rhythm',
      criteria: [
        'Regular rhythm',
        'Rate 60-100 bpm',
        'P wave before each QRS',
        'Normal PR interval',
        'Normal QRS duration'
      ]
    },
    {
      name: 'Atrial Fibrillation',
      criteria: [
        'Irregularly irregular rhythm',
        'No distinct P waves',
        'Fibrillatory waves',
        'Variable ventricular rate'
      ]
    },
    {
      name: 'STEMI',
      criteria: [
        'ST elevation >1mm in 2+ contiguous leads',
        'Reciprocal ST depression',
        'May have Q waves',
        'T wave changes'
      ]
    }
  ]
};

// Export individual components for easier access
export const getComponentById = (id) => {
  return ECG_ANATOMY_DATA.waveComponents.find(comp => comp.id === id);
};

export const getAllComponents = () => {
  return ECG_ANATOMY_DATA.waveComponents;
};

export const getCanvasConfig = () => {
  return ECG_ANATOMY_DATA.canvasConfig;
};

// Made with Bob