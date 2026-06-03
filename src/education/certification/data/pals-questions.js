/**
 * PALS (Pediatric Advanced Life Support) Question Bank
 * Based on AHA PALS Provider Manual 2020 Guidelines
 * 30 comprehensive questions covering all PALS domains
 */

export const palsQuestions = [
  // PEDIATRIC ASSESSMENT
  {
    id: 'pals-001',
    category: 'Pediatric Assessment',
    difficulty: 'easy',
    question: 'What is the Pediatric Assessment Triangle (PAT) used for?',
    options: ['Detailed physical exam', 'Initial impression of illness severity', 'Vital sign measurement', 'Laboratory test interpretation'],
    correctAnswer: 1,
    explanation: 'PAT provides rapid initial impression using Appearance, Work of Breathing, and Circulation to Skin.',
    reference: 'AHA PALS 2020',
    tags: ['assessment', 'PAT', 'recognition']
  },
  {
    id: 'pals-002',
    category: 'Pediatric Assessment',
    difficulty: 'medium',
    question: 'What are the three components of the Pediatric Assessment Triangle?',
    options: ['Heart rate, BP, respirations', 'Appearance, Work of Breathing, Circulation to Skin', 'Airway, Breathing, Circulation', 'Mental status, Pulse, Skin color'],
    correctAnswer: 1,
    explanation: 'PAT consists of: Appearance (mental status/muscle tone), Work of Breathing (respiratory effort), Circulation to Skin (color/perfusion).',
    reference: 'AHA PALS 2020',
    tags: ['PAT', 'assessment', 'components']
  },
  {
    id: 'pals-003',
    category: 'Pediatric Assessment',
    difficulty: 'medium',
    question: 'What is the normal respiratory rate for an infant (0-12 months)?',
    options: ['12-20 breaths/min', '20-30 breaths/min', '30-60 breaths/min', '60-80 breaths/min'],
    correctAnswer: 2,
    explanation: 'Normal respiratory rate for infants is 30-60 breaths/min. Decreases with age.',
    reference: 'AHA PALS 2020',
    tags: ['vital signs', 'infant', 'respiratory rate']
  },
  {
    id: 'pals-004',
    category: 'Pediatric Assessment',
    difficulty: 'hard',
    question: 'What is the lower limit of normal systolic BP for a 5-year-old child?',
    options: ['60 mmHg', '70 mmHg', '80 mmHg', '90 mmHg'],
    correctAnswer: 1,
    explanation: 'Lower limit of normal systolic BP = 70 + (2 × age in years). For 5-year-old: 70 + 10 = 80 mmHg.',
    reference: 'AHA PALS 2020',
    tags: ['vital signs', 'blood pressure', 'calculation']
  },
  {
    id: 'pals-005',
    category: 'Pediatric Assessment',
    difficulty: 'medium',
    question: 'What does mottled or pale skin indicate in a pediatric patient?',
    options: ['Fever', 'Dehydration', 'Poor perfusion/shock', 'Allergic reaction'],
    correctAnswer: 2,
    explanation: 'Mottled, pale, or cyanotic skin indicates poor perfusion and possible shock. Part of Circulation to Skin assessment.',
    reference: 'AHA PALS 2020',
    tags: ['assessment', 'perfusion', 'shock']
  },

  // RESPIRATORY EMERGENCIES
  {
    id: 'pals-006',
    category: 'Respiratory Emergencies',
    difficulty: 'easy',
    question: 'What is the most common cause of cardiac arrest in children?',
    options: ['Cardiac arrhythmia', 'Respiratory failure', 'Trauma', 'Poisoning'],
    correctAnswer: 1,
    explanation: 'Respiratory failure/arrest is the most common cause of cardiac arrest in children, unlike adults where cardiac causes predominate.',
    reference: 'AHA PALS 2020',
    tags: ['respiratory', 'cardiac arrest', 'etiology']
  },
  {
    id: 'pals-007',
    category: 'Respiratory Emergencies',
    difficulty: 'medium',
    question: 'What is the initial oxygen delivery method for a child in respiratory distress?',
    options: ['Nasal cannula 2L', 'Simple face mask', 'Non-rebreather mask 10-15L', 'Bag-mask ventilation'],
    correctAnswer: 2,
    explanation: 'For respiratory distress, provide high-flow oxygen via non-rebreather mask at 10-15 L/min to achieve SpO2 ≥94%.',
    reference: 'AHA PALS 2020',
    tags: ['respiratory', 'oxygen', 'treatment']
  },
  {
    id: 'pals-008',
    category: 'Respiratory Emergencies',
    difficulty: 'hard',
    question: 'What is the appropriate tidal volume for bag-mask ventilation in a child?',
    options: ['Just enough to make chest rise visibly', '10-15 mL/kg', '20-25 mL/kg', 'As much as possible'],
    correctAnswer: 0,
    explanation: 'Deliver just enough volume to produce visible chest rise (approximately 6-7 mL/kg). Avoid excessive ventilation.',
    reference: 'AHA PALS 2020',
    tags: ['ventilation', 'bag-mask', 'technique']
  },
  {
    id: 'pals-009',
    category: 'Respiratory Emergencies',
    difficulty: 'medium',
    question: 'What is the appropriate ventilation rate for a child with a pulse but no breathing?',
    options: ['1 breath every 2-3 seconds', '1 breath every 3-5 seconds', '1 breath every 6 seconds', '1 breath every 10 seconds'],
    correctAnswer: 1,
    explanation: 'For rescue breathing in child with pulse: 1 breath every 3-5 seconds (12-20 breaths/min for child, 20-30 for infant).',
    reference: 'AHA PALS 2020',
    tags: ['rescue breathing', 'ventilation rate']
  },
  {
    id: 'pals-010',
    category: 'Respiratory Emergencies',
    difficulty: 'hard',
    question: 'What are signs of impending respiratory failure in a child?',
    options: ['Mild tachypnea', 'Decreased level of consciousness, weak cry, poor muscle tone', 'Nasal flaring', 'Mild retractions'],
    correctAnswer: 1,
    explanation: 'Impending respiratory failure: decreased LOC, weak/absent cry, poor muscle tone, bradycardia, cyanosis despite oxygen.',
    reference: 'AHA PALS 2020',
    tags: ['respiratory failure', 'assessment', 'recognition']
  },

  // SHOCK
  {
    id: 'pals-011',
    category: 'Shock',
    difficulty: 'easy',
    question: 'What is the most common type of shock in children?',
    options: ['Cardiogenic shock', 'Hypovolemic shock', 'Distributive shock', 'Obstructive shock'],
    correctAnswer: 1,
    explanation: 'Hypovolemic shock (from dehydration, blood loss) is the most common type of shock in children.',
    reference: 'AHA PALS 2020',
    tags: ['shock', 'hypovolemic', 'types']
  },
  {
    id: 'pals-012',
    category: 'Shock',
    difficulty: 'medium',
    question: 'What is the initial fluid bolus for a child in shock?',
    options: ['5 mL/kg', '10 mL/kg', '20 mL/kg', '40 mL/kg'],
    correctAnswer: 2,
    explanation: 'Give 20 mL/kg isotonic crystalloid (NS or LR) bolus over 5-20 minutes. Reassess and repeat if needed.',
    reference: 'AHA PALS 2020',
    tags: ['shock', 'fluid resuscitation', 'dosing']
  },
  {
    id: 'pals-013',
    category: 'Shock',
    difficulty: 'hard',
    question: 'What are signs of compensated shock in a child?',
    options: ['Hypotension and altered mental status', 'Tachycardia, weak pulses, delayed capillary refill, normal BP', 'Bradycardia and hypotension', 'Normal vital signs'],
    correctAnswer: 1,
    explanation: 'Compensated shock: tachycardia, weak peripheral pulses, delayed cap refill, cool extremities, but BP still normal.',
    reference: 'AHA PALS 2020',
    tags: ['shock', 'compensated', 'assessment']
  },
  {
    id: 'pals-014',
    category: 'Shock',
    difficulty: 'medium',
    question: 'What defines hypotensive (decompensated) shock?',
    options: ['Tachycardia alone', 'Weak pulses alone', 'Systolic BP below normal for age', 'Delayed capillary refill'],
    correctAnswer: 2,
    explanation: 'Hypotensive/decompensated shock is defined by systolic BP below normal for age plus signs of poor perfusion.',
    reference: 'AHA PALS 2020',
    tags: ['shock', 'hypotensive', 'decompensated']
  },
  {
    id: 'pals-015',
    category: 'Shock',
    difficulty: 'hard',
    question: 'What is the maximum total fluid volume for initial resuscitation in hypovolemic shock?',
    options: ['20 mL/kg', '40 mL/kg', '60 mL/kg', 'No maximum'],
    correctAnswer: 2,
    explanation: 'May give up to 60 mL/kg (three 20 mL/kg boluses) in first hour for hypovolemic shock. Reassess frequently.',
    reference: 'AHA PALS 2020',
    tags: ['shock', 'fluid resuscitation', 'volume']
  },

  // CARDIAC ARREST
  {
    id: 'pals-016',
    category: 'Cardiac Arrest',
    difficulty: 'easy',
    question: 'What is the compression-to-ventilation ratio for 2-rescuer pediatric CPR?',
    options: ['30:2', '15:2', '20:2', '10:2'],
    correctAnswer: 1,
    explanation: 'For 2-rescuer pediatric CPR (infant or child), use 15:2 ratio. 1-rescuer uses 30:2.',
    reference: 'AHA PALS 2020',
    tags: ['CPR', 'ratio', 'pediatric']
  },
  {
    id: 'pals-017',
    category: 'Cardiac Arrest',
    difficulty: 'medium',
    question: 'What is the first dose of epinephrine in pediatric cardiac arrest?',
    options: ['0.01 mg/kg (0.1 mL/kg of 1:10,000)', '0.1 mg/kg (0.1 mL/kg of 1:1,000)', '1 mg IV', '0.01 mg/kg (0.01 mL/kg of 1:1,000)'],
    correctAnswer: 0,
    explanation: 'First dose: 0.01 mg/kg IV/IO (0.1 mL/kg of 1:10,000 solution). Maximum single dose 1 mg.',
    reference: 'AHA PALS 2020',
    tags: ['epinephrine', 'dosing', 'cardiac arrest']
  },
  {
    id: 'pals-018',
    category: 'Cardiac Arrest',
    difficulty: 'hard',
    question: 'What is the dose of amiodarone for pediatric VF/pVT?',
    options: ['1 mg/kg IV/IO', '3 mg/kg IV/IO', '5 mg/kg IV/IO', '10 mg/kg IV/IO'],
    correctAnswer: 2,
    explanation: 'Amiodarone 5 mg/kg IV/IO rapid bolus for shock-refractory VF/pVT. May repeat up to 2 additional doses (max 15 mg/kg).',
    reference: 'AHA PALS 2020',
    tags: ['amiodarone', 'VF', 'dosing']
  },
  {
    id: 'pals-019',
    category: 'Cardiac Arrest',
    difficulty: 'medium',
    question: 'What is the initial defibrillation dose for a child?',
    options: ['1 J/kg', '2 J/kg', '4 J/kg', '10 J/kg'],
    correctAnswer: 1,
    explanation: 'Initial defibrillation dose is 2 J/kg. Subsequent doses are 4 J/kg (maximum 10 J/kg or adult dose).',
    reference: 'AHA PALS 2020',
    tags: ['defibrillation', 'energy', 'dosing']
  },
  {
    id: 'pals-020',
    category: 'Cardiac Arrest',
    difficulty: 'hard',
    question: 'When should you consider terminating resuscitation in a pediatric patient?',
    options: ['After 10 minutes', 'After 20 minutes', 'Based on clinical judgment and multiple factors', 'Never'],
    correctAnswer: 2,
    explanation: 'Consider termination based on: duration of CPR, no ROSC, no reversible causes, team consensus, family wishes.',
    reference: 'AHA PALS 2020',
    tags: ['termination', 'ethics', 'decision-making']
  },

  // ARRHYTHMIAS
  {
    id: 'pals-021',
    category: 'Arrhythmias',
    difficulty: 'easy',
    question: 'What heart rate defines bradycardia in an infant?',
    options: ['<60 bpm', '<80 bpm', '<100 bpm', '<120 bpm'],
    correctAnswer: 2,
    explanation: 'Bradycardia in infant is HR <100 bpm. In child, bradycardia is HR <60 bpm.',
    reference: 'AHA PALS 2020',
    tags: ['bradycardia', 'heart rate', 'infant']
  },
  {
    id: 'pals-022',
    category: 'Arrhythmias',
    difficulty: 'medium',
    question: 'What is the treatment for symptomatic bradycardia in a child?',
    options: ['Atropine first', 'CPR and epinephrine if HR <60 with poor perfusion', 'Cardioversion', 'Observation only'],
    correctAnswer: 1,
    explanation: 'If HR <60 bpm with poor perfusion despite oxygenation/ventilation, start CPR and give epinephrine.',
    reference: 'AHA PALS 2020',
    tags: ['bradycardia', 'treatment', 'CPR']
  },
  {
    id: 'pals-023',
    category: 'Arrhythmias',
    difficulty: 'hard',
    question: 'What is the dose of adenosine for pediatric SVT?',
    options: ['0.01 mg/kg (max 1 mg)', '0.1 mg/kg (max 6 mg)', '0.5 mg/kg (max 12 mg)', '1 mg/kg (max 20 mg)'],
    correctAnswer: 1,
    explanation: 'Adenosine 0.1 mg/kg rapid IV push (max first dose 6 mg). Second dose 0.2 mg/kg (max 12 mg).',
    reference: 'AHA PALS 2020',
    tags: ['adenosine', 'SVT', 'dosing']
  },
  {
    id: 'pals-024',
    category: 'Arrhythmias',
    difficulty: 'medium',
    question: 'What is the synchronized cardioversion dose for unstable SVT in a child?',
    options: ['0.5-1 J/kg', '1-2 J/kg', '2-4 J/kg', '4-10 J/kg'],
    correctAnswer: 0,
    explanation: 'For unstable SVT, synchronized cardioversion at 0.5-1 J/kg. If ineffective, increase to 2 J/kg.',
    reference: 'AHA PALS 2020',
    tags: ['cardioversion', 'SVT', 'energy']
  },
  {
    id: 'pals-025',
    category: 'Arrhythmias',
    difficulty: 'hard',
    question: 'What defines unstable tachycardia in a pediatric patient?',
    options: ['HR >150 bpm', 'HR >200 bpm', 'Signs of shock or altered mental status', 'Any tachycardia'],
    correctAnswer: 2,
    explanation: 'Unstable tachycardia: signs of shock (hypotension, altered mental status, poor perfusion) caused by the tachycardia.',
    reference: 'AHA PALS 2020',
    tags: ['tachycardia', 'unstable', 'assessment']
  },

  // SPECIAL SITUATIONS
  {
    id: 'pals-026',
    category: 'Special Situations',
    difficulty: 'medium',
    question: 'What is the treatment for suspected anaphylaxis in a child?',
    options: ['Antihistamine only', 'Epinephrine IM immediately', 'Steroids first', 'Observation'],
    correctAnswer: 1,
    explanation: 'Give epinephrine IM immediately for anaphylaxis. Dose: 0.01 mg/kg (0.01 mL/kg of 1:1,000), max 0.5 mg.',
    reference: 'AHA PALS 2020',
    tags: ['anaphylaxis', 'epinephrine', 'emergency']
  },
  {
    id: 'pals-027',
    category: 'Special Situations',
    difficulty: 'hard',
    question: 'What is the dextrose dose for hypoglycemia in a child?',
    options: ['0.5-1 g/kg', '2-4 mL/kg of D10W', '5-10 mL/kg of D5W', '10 mL/kg of D50W'],
    correctAnswer: 1,
    explanation: 'Give 0.5-1 g/kg dextrose. Use D10W: 5-10 mL/kg or D25W: 2-4 mL/kg. Avoid D50W in children.',
    reference: 'AHA PALS 2020',
    tags: ['hypoglycemia', 'dextrose', 'dosing']
  },
  {
    id: 'pals-028',
    category: 'Special Situations',
    difficulty: 'medium',
    question: 'What is the treatment for suspected opioid overdose in a child?',
    options: ['Flumazenil', 'Naloxone', 'Activated charcoal', 'Supportive care only'],
    correctAnswer: 1,
    explanation: 'Give naloxone for suspected opioid overdose. Dose: 0.1 mg/kg IV/IO/IM (max 2 mg). May repeat.',
    reference: 'AHA PALS 2020',
    tags: ['naloxone', 'overdose', 'opioid']
  },
  {
    id: 'pals-029',
    category: 'Special Situations',
    difficulty: 'hard',
    question: 'What is the treatment for status epilepticus in a child?',
    options: ['Phenytoin only', 'Benzodiazepine (lorazepam or midazolam)', 'Phenobarbital first', 'Observation'],
    correctAnswer: 1,
    explanation: 'First-line for status epilepticus: benzodiazepine (lorazepam 0.1 mg/kg IV or midazolam 0.2 mg/kg IM).',
    reference: 'AHA PALS 2020',
    tags: ['seizure', 'status epilepticus', 'benzodiazepine']
  },
  {
    id: 'pals-030',
    category: 'Special Situations',
    difficulty: 'medium',
    question: 'What is the appropriate fluid for maintenance IV therapy in a child?',
    options: ['Normal saline', 'D5W', 'Isotonic saline with dextrose', 'Lactated Ringers'],
    correctAnswer: 2,
    explanation: 'Use isotonic crystalloid (NS or LR) with dextrose for maintenance. Avoid hypotonic fluids (risk of hyponatremia).',
    reference: 'AHA PALS 2020',
    tags: ['IV fluids', 'maintenance', 'safety']
  }
];

// Helper functions
export function getQuestionsByCategory(category) {
  return palsQuestions.filter(q => q.category === category);
}

export function getQuestionsByDifficulty(difficulty) {
  return palsQuestions.filter(q => q.difficulty === difficulty);
}

export function getQuestionsByTag(tag) {
  return palsQuestions.filter(q => q.tags.includes(tag));
}

export function getRandomQuestions(count) {
  const shuffled = [...palsQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export function getAllCategories() {
  return [...new Set(palsQuestions.map(q => q.category))];
}

export function getAllTags() {
  const tags = new Set();
  palsQuestions.forEach(q => q.tags.forEach(tag => tags.add(tag)));
  return Array.from(tags);
}

export function getQuestionStats() {
  const stats = {
    total: palsQuestions.length,
    byCategory: {},
    byDifficulty: {
      easy: 0,
      medium: 0,
      hard: 0
    }
  };

  palsQuestions.forEach(q => {
    stats.byCategory[q.category] = (stats.byCategory[q.category] || 0) + 1;
    stats.byDifficulty[q.difficulty]++;
  });

  return stats;
}

// Made with Bob
