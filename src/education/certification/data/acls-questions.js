/**
 * ACLS (Advanced Cardiovascular Life Support) Question Bank
 * Based on AHA ACLS Provider Manual 2020 Guidelines
 * 50 comprehensive questions covering all ACLS domains
 */

export const aclsQuestions = [
  // CARDIAC ARREST MANAGEMENT
  {
    id: 'acls-001',
    category: 'Cardiac Arrest Management',
    difficulty: 'easy',
    question: 'What is the recommended compression depth for adult CPR?',
    options: ['At least 1 inch (2.5 cm)', 'At least 2 inches (5 cm)', 'At least 3 inches (7.5 cm)', 'At least 4 inches (10 cm)'],
    correctAnswer: 1,
    explanation: 'For adult CPR, compressions should be at least 2 inches (5 cm) but not greater than 2.4 inches (6 cm) in depth.',
    reference: 'AHA ACLS 2020',
    tags: ['CPR', 'BLS', 'compressions']
  },
  {
    id: 'acls-002',
    category: 'Cardiac Arrest Management',
    difficulty: 'easy',
    question: 'What is the recommended compression rate for adult CPR?',
    options: ['80-100/min', '100-120/min', '120-140/min', '140-160/min'],
    correctAnswer: 1,
    explanation: 'The recommended compression rate is 100-120 compressions per minute for adults.',
    reference: 'AHA ACLS 2020',
    tags: ['CPR', 'compressions']
  },
  {
    id: 'acls-003',
    category: 'Cardiac Arrest Management',
    difficulty: 'medium',
    question: 'What is the first drug and dose given in cardiac arrest?',
    options: ['Amiodarone 300 mg IV', 'Atropine 1 mg IV', 'Epinephrine 1 mg IV/IO', 'Lidocaine 1-1.5 mg/kg IV'],
    correctAnswer: 2,
    explanation: 'Epinephrine 1 mg IV/IO is the first drug given in cardiac arrest, administered every 3-5 minutes.',
    reference: 'AHA ACLS 2020',
    tags: ['pharmacology', 'epinephrine']
  },
  {
    id: 'acls-004',
    category: 'Cardiac Arrest Management',
    difficulty: 'hard',
    question: 'What is the first-line antiarrhythmic for VF/pVT refractory to defibrillation?',
    options: ['Lidocaine 1-1.5 mg/kg IV', 'Magnesium 1-2 g IV', 'Amiodarone 300 mg IV', 'Procainamide 20-50 mg/min IV'],
    correctAnswer: 2,
    explanation: 'Amiodarone 300 mg IV is first-line for shock-refractory VF/pVT. Second dose of 150 mg may be given.',
    reference: 'AHA ACLS 2020',
    tags: ['antiarrhythmic', 'amiodarone', 'VF']
  },
  {
    id: 'acls-005',
    category: 'Cardiac Arrest Management',
    difficulty: 'medium',
    question: 'What are the 4 H\'s of reversible causes of cardiac arrest?',
    options: [
      'Hypovolemia, Hypoxia, Hydrogen ion, Hypo/hyperkalemia',
      'Hypertension, Hypoxia, Hypothermia, Hyperglycemia',
      'Hypovolemia, Hypotension, Hypothermia, Hyperkalemia',
      'Hypoxia, Hypothermia, Hypertension, Hypoglycemia'
    ],
    correctAnswer: 0,
    explanation: 'The 4 H\'s are: Hypovolemia, Hypoxia, Hydrogen ion (acidosis), and Hypo/hyperkalemia.',
    reference: 'AHA ACLS 2020',
    tags: ['H\'s and T\'s', 'reversible causes']
  },
  {
    id: 'acls-006',
    category: 'Cardiac Arrest Management',
    difficulty: 'medium',
    question: 'What are the 4 T\'s of reversible causes of cardiac arrest?',
    options: [
      'Tension pneumothorax, Tamponade, Toxins, Thrombosis',
      'Tachycardia, Tamponade, Toxins, Trauma',
      'Tension pneumothorax, Tachycardia, Thrombosis, Trauma',
      'Tamponade, Tachycardia, Toxins, Trauma'
    ],
    correctAnswer: 0,
    explanation: 'The 4 T\'s are: Tension pneumothorax, Tamponade (cardiac), Toxins, and Thrombosis (pulmonary/coronary).',
    reference: 'AHA ACLS 2020',
    tags: ['H\'s and T\'s', 'reversible causes']
  },
  {
    id: 'acls-007',
    category: 'Cardiac Arrest Management',
    difficulty: 'easy',
    question: 'What is the energy for first shock with biphasic defibrillator?',
    options: ['120-200 joules', '200-300 joules', '300-360 joules', '360 joules only'],
    correctAnswer: 0,
    explanation: 'For biphasic defibrillators, initial shock is 120-200 joules. Subsequent shocks should be equivalent or higher.',
    reference: 'AHA ACLS 2020',
    tags: ['defibrillation', 'energy']
  },
  {
    id: 'acls-008',
    category: 'Cardiac Arrest Management',
    difficulty: 'hard',
    question: 'What ETCO2 value suggests adequate CPR quality?',
    options: ['>5 mmHg', '>10 mmHg', '>20 mmHg', '>35 mmHg'],
    correctAnswer: 1,
    explanation: 'ETCO2 >10 mmHg suggests adequate CPR quality. Sudden increase to >40 mmHg may indicate ROSC.',
    reference: 'AHA ACLS 2020',
    tags: ['capnography', 'CPR', 'quality']
  },
  {
    id: 'acls-009',
    category: 'Cardiac Arrest Management',
    difficulty: 'medium',
    question: 'How long should pulse checks be limited to during CPR?',
    options: ['No more than 5 seconds', 'No more than 10 seconds', 'No more than 15 seconds', 'No more than 20 seconds'],
    correctAnswer: 1,
    explanation: 'Pulse checks should be limited to no more than 10 seconds to minimize interruptions in compressions.',
    reference: 'AHA ACLS 2020',
    tags: ['pulse check', 'CPR']
  },
  {
    id: 'acls-010',
    category: 'Cardiac Arrest Management',
    difficulty: 'medium',
    question: 'What is the compression-to-ventilation ratio with advanced airway?',
    options: ['15:2', '30:2', 'Continuous compressions, 1 breath every 6 seconds', 'Continuous compressions, 1 breath every 10 seconds'],
    correctAnswer: 2,
    explanation: 'With advanced airway, provide continuous compressions at 100-120/min and 1 breath every 6 seconds (10 breaths/min).',
    reference: 'AHA ACLS 2020',
    tags: ['CPR', 'ventilation', 'advanced airway']
  },

  // POST-CARDIAC ARREST CARE
  {
    id: 'acls-011',
    category: 'Post-Cardiac Arrest Care',
    difficulty: 'medium',
    question: 'What is the target temperature range for TTM after cardiac arrest?',
    options: ['30-32°C', '32-36°C', '36-37°C', '37-38°C'],
    correctAnswer: 1,
    explanation: 'TTM should maintain temperature between 32-36°C for at least 24 hours in comatose patients after ROSC.',
    reference: 'AHA ACLS 2020',
    tags: ['TTM', 'hypothermia', 'post-arrest']
  },
  {
    id: 'acls-012',
    category: 'Post-Cardiac Arrest Care',
    difficulty: 'medium',
    question: 'What is the target SpO2 after ROSC?',
    options: ['88-92%', '92-98%', '94-99%', '100%'],
    correctAnswer: 2,
    explanation: 'Target SpO2 of 94-99% after ROSC. Avoid both hypoxemia and hyperoxemia.',
    reference: 'AHA ACLS 2020',
    tags: ['oxygenation', 'ROSC']
  },
  {
    id: 'acls-013',
    category: 'Post-Cardiac Arrest Care',
    difficulty: 'medium',
    question: 'What is the target systolic blood pressure after ROSC?',
    options: ['At least 80 mmHg', 'At least 90 mmHg', 'At least 100 mmHg', 'At least 120 mmHg'],
    correctAnswer: 1,
    explanation: 'Maintain systolic BP ≥90 mmHg or MAP ≥65 mmHg after ROSC to ensure adequate perfusion.',
    reference: 'AHA ACLS 2020',
    tags: ['blood pressure', 'ROSC']
  },
  {
    id: 'acls-014',
    category: 'Post-Cardiac Arrest Care',
    difficulty: 'hard',
    question: 'When should coronary angiography be performed after ROSC?',
    options: ['Only if patient is awake', 'Emergently for STEMI or high suspicion of cardiac cause', 'After 24 hours', 'Only if patient has chest pain'],
    correctAnswer: 1,
    explanation: 'Emergency coronary angiography should be performed for STEMI or when cardiac cause is suspected, even in comatose patients.',
    reference: 'AHA ACLS 2020',
    tags: ['angiography', 'ROSC']
  },
  {
    id: 'acls-015',
    category: 'Post-Cardiac Arrest Care',
    difficulty: 'medium',
    question: 'When should neurologic prognostication be performed after cardiac arrest?',
    options: ['Within 24 hours', 'At 48 hours', 'At least 72 hours after ROSC and normothermia', 'At 7 days'],
    correctAnswer: 2,
    explanation: 'Neurologic prognostication should be delayed until at least 72 hours after ROSC and return to normothermia.',
    reference: 'AHA ACLS 2020',
    tags: ['prognostication', 'neurology']
  },

  // ACUTE CORONARY SYNDROMES
  {
    id: 'acls-016',
    category: 'Acute Coronary Syndromes',
    difficulty: 'easy',
    question: 'What is the first medication to give a patient with suspected ACS?',
    options: ['Morphine', 'Aspirin', 'Nitroglycerin', 'Heparin'],
    correctAnswer: 1,
    explanation: 'Aspirin (160-325 mg chewed) should be given immediately to all patients with suspected ACS unless contraindicated.',
    reference: 'AHA ACLS 2020',
    tags: ['ACS', 'aspirin']
  },
  {
    id: 'acls-017',
    category: 'Acute Coronary Syndromes',
    difficulty: 'medium',
    question: 'What is the goal door-to-balloon time for STEMI patients?',
    options: ['Within 60 minutes', 'Within 90 minutes', 'Within 120 minutes', 'Within 180 minutes'],
    correctAnswer: 1,
    explanation: 'The goal door-to-balloon time for PCI in STEMI is ≤90 minutes.',
    reference: 'AHA ACLS 2020',
    tags: ['STEMI', 'PCI', 'timing']
  },
  {
    id: 'acls-018',
    category: 'Acute Coronary Syndromes',
    difficulty: 'medium',
    question: 'What is the goal door-to-needle time for fibrinolytic therapy?',
    options: ['Within 15 minutes', 'Within 30 minutes', 'Within 60 minutes', 'Within 90 minutes'],
    correctAnswer: 1,
    explanation: 'The goal door-to-needle time for fibrinolytic therapy is ≤30 minutes.',
    reference: 'AHA ACLS 2020',
    tags: ['STEMI', 'fibrinolysis']
  },
  {
    id: 'acls-019',
    category: 'Acute Coronary Syndromes',
    difficulty: 'medium',
    question: 'What is the recommended dose of nitroglycerin for chest pain?',
    options: ['0.2 mg SL every 5 min', '0.4 mg SL every 5 min', '0.6 mg SL every 5 min', '0.8 mg SL every 5 min'],
    correctAnswer: 1,
    explanation: 'Nitroglycerin 0.4 mg sublingual every 5 minutes (up to 3 doses) for chest pain, if SBP >90 mmHg.',
    reference: 'AHA ACLS 2020',
    tags: ['nitroglycerin', 'ACS']
  },
  {
    id: 'acls-020',
    category: 'Acute Coronary Syndromes',
    difficulty: 'hard',
    question: 'What ECG finding defines a STEMI?',
    options: ['ST elevation ≥0.5 mm in 2 leads', 'ST elevation ≥1 mm in 2 contiguous leads', 'ST elevation ≥2 mm in 2 leads', 'Any ST elevation'],
    correctAnswer: 1,
    explanation: 'STEMI is defined by ST elevation ≥1 mm in 2 contiguous leads, or ≥2 mm in V2-V3.',
    reference: 'AHA ACLS 2020',
    tags: ['STEMI', 'ECG']
  },

  // STROKE
  {
    id: 'acls-021',
    category: 'Stroke',
    difficulty: 'easy',
    question: 'What is the time window for IV tPA in acute ischemic stroke?',
    options: ['Within 2 hours', 'Within 3 hours', 'Within 4.5 hours', 'Within 6 hours'],
    correctAnswer: 2,
    explanation: 'IV tPA can be given within 4.5 hours of symptom onset in eligible patients.',
    reference: 'AHA ACLS 2020',
    tags: ['stroke', 'tPA', 'timing']
  },
  {
    id: 'acls-022',
    category: 'Stroke',
    difficulty: 'medium',
    question: 'What BP threshold contraindicates tPA for stroke?',
    options: ['SBP >160 or DBP >100', 'SBP >180 or DBP >110', 'SBP >185 or DBP >110', 'SBP >200 or DBP >120'],
    correctAnswer: 2,
    explanation: 'BP must be <185/110 mmHg before tPA and maintained <180/105 mmHg for 24 hours after.',
    reference: 'AHA ACLS 2020',
    tags: ['stroke', 'tPA', 'blood pressure']
  },
  {
    id: 'acls-023',
    category: 'Stroke',
    difficulty: 'medium',
    question: 'What is the dose of IV tPA for acute ischemic stroke?',
    options: ['0.6 mg/kg (max 60 mg)', '0.7 mg/kg (max 70 mg)', '0.8 mg/kg (max 80 mg)', '0.9 mg/kg (max 90 mg)'],
    correctAnswer: 3,
    explanation: 'tPA dose is 0.9 mg/kg (maximum 90 mg). Give 10% as bolus, remainder over 60 minutes.',
    reference: 'AHA ACLS 2020',
    tags: ['stroke', 'tPA', 'dosing']
  },
  {
    id: 'acls-024',
    category: 'Stroke',
    difficulty: 'medium',
    question: 'What does the Cincinnati Stroke Scale assess?',
    options: ['Stroke severity', 'Stroke type', 'Presence of stroke symptoms', 'Eligibility for tPA'],
    correctAnswer: 2,
    explanation: 'Cincinnati Scale assesses facial droop, arm drift, and speech abnormalities to identify stroke symptoms.',
    reference: 'AHA ACLS 2020',
    tags: ['stroke', 'assessment']
  },
  {
    id: 'acls-025',
    category: 'Stroke',
    difficulty: 'hard',
    question: 'What is the target BP after tPA for stroke?',
    options: ['<140/90 mmHg', '<160/100 mmHg', '<180/105 mmHg', '<200/110 mmHg'],
    correctAnswer: 2,
    explanation: 'After tPA, maintain BP <180/105 mmHg for at least 24 hours to reduce bleeding risk.',
    reference: 'AHA ACLS 2020',
    tags: ['stroke', 'tPA', 'blood pressure']
  },

  // BRADYCARDIA
  {
    id: 'acls-026',
    category: 'Bradycardia',
    difficulty: 'easy',
    question: 'What heart rate defines bradycardia in adults?',
    options: ['<40 bpm', '<50 bpm', '<60 bpm', '<70 bpm'],
    correctAnswer: 2,
    explanation: 'Bradycardia is defined as heart rate <60 bpm in adults.',
    reference: 'AHA ACLS 2020',
    tags: ['bradycardia', 'definition']
  },
  {
    id: 'acls-027',
    category: 'Bradycardia',
    difficulty: 'medium',
    question: 'What is the first-line medication for symptomatic bradycardia?',
    options: ['Epinephrine', 'Dopamine', 'Atropine', 'Isoproterenol'],
    correctAnswer: 2,
    explanation: 'Atropine 1 mg IV (may repeat every 3-5 minutes, max 3 mg) is first-line for symptomatic bradycardia.',
    reference: 'AHA ACLS 2020',
    tags: ['bradycardia', 'atropine']
  },
  {
    id: 'acls-028',
    category: 'Bradycardia',
    difficulty: 'medium',
    question: 'What is the dose of atropine for bradycardia?',
    options: ['0.5 mg IV every 3-5 min', '1 mg IV every 3-5 min', '2 mg IV every 3-5 min', '3 mg IV single dose'],
    correctAnswer: 1,
    explanation: 'Atropine 1 mg IV every 3-5 minutes (maximum total dose 3 mg) for symptomatic bradycardia.',
    reference: 'AHA ACLS 2020',
    tags: ['atropine', 'bradycardia', 'dosing']
  },
  {
    id: 'acls-029',
    category: 'Bradycardia',
    difficulty: 'hard',
    question: 'When is atropine unlikely to be effective?',
    options: ['Sinus bradycardia', 'First-degree AV block', 'Second-degree Type I', 'Second-degree Type II or third-degree block'],
    correctAnswer: 3,
    explanation: 'Atropine is unlikely to be effective for Type II second-degree or third-degree AV block. Consider pacing.',
    reference: 'AHA ACLS 2020',
    tags: ['atropine', 'AV block']
  },
  {
    id: 'acls-030',
    category: 'Bradycardia',
    difficulty: 'medium',
    question: 'What is the dopamine infusion rate for symptomatic bradycardia?',
    options: ['1-5 mcg/kg/min', '5-20 mcg/kg/min', '20-30 mcg/kg/min', '30-40 mcg/kg/min'],
    correctAnswer: 1,
    explanation: 'Dopamine 5-20 mcg/kg/min IV infusion for symptomatic bradycardia unresponsive to atropine.',
    reference: 'AHA ACLS 2020',
    tags: ['dopamine', 'bradycardia']
  },

  // TACHYCARDIA
  {
    id: 'acls-031',
    category: 'Tachycardia',
    difficulty: 'easy',
    question: 'What heart rate defines tachycardia in adults?',
    options: ['>80 bpm', '>100 bpm', '>120 bpm', '>150 bpm'],
    correctAnswer: 1,
    explanation: 'Tachycardia is defined as heart rate >100 bpm in adults.',
    reference: 'AHA ACLS 2020',
    tags: ['tachycardia', 'definition']
  },
  {
    id: 'acls-032',
    category: 'Tachycardia',
    difficulty: 'medium',
    question: 'What is the initial treatment for stable narrow-complex tachycardia?',
    options: ['Immediate cardioversion', 'Vagal maneuvers', 'Amiodarone', 'Beta-blockers'],
    correctAnswer: 1,
    explanation: 'For stable narrow-complex tachycardia, start with vagal maneuvers, then adenosine if needed.',
    reference: 'AHA ACLS 2020',
    tags: ['SVT', 'vagal maneuvers']
  },
  {
    id: 'acls-033',
    category: 'Tachycardia',
    difficulty: 'medium',
    question: 'What is the initial dose of adenosine for SVT?',
    options: ['3 mg rapid IV push', '6 mg rapid IV push', '12 mg rapid IV push', '18 mg rapid IV push'],
    correctAnswer: 1,
    explanation: 'Adenosine 6 mg rapid IV push, followed by 20 mL saline flush. If no response, give 12 mg.',
    reference: 'AHA ACLS 2020',
    tags: ['adenosine', 'SVT', 'dosing']
  },
  {
    id: 'acls-034',
    category: 'Tachycardia',
    difficulty: 'medium',
    question: 'What is the second dose of adenosine if first dose is ineffective?',
    options: ['6 mg', '9 mg', '12 mg', '18 mg'],
    correctAnswer: 2,
    explanation: 'If 6 mg adenosine is ineffective, give 12 mg. May repeat 12 mg once if needed.',
    reference: 'AHA ACLS 2020',
    tags: ['adenosine', 'SVT']
  },
  {
    id: 'acls-035',
    category: 'Tachycardia',
    difficulty: 'medium',
    question: 'What is the treatment for unstable tachycardia with a pulse?',
    options: ['Adenosine 6 mg IV', 'Amiodarone 150 mg IV', 'Immediate synchronized cardioversion', 'Beta-blocker IV'],
    correctAnswer: 2,
    explanation: 'Unstable tachycardia requires immediate synchronized cardioversion. Consider sedation if conscious.',
    reference: 'AHA ACLS 2020',
    tags: ['cardioversion', 'unstable']
  },
  {
    id: 'acls-036',
    category: 'Tachycardia',
    difficulty: 'hard',
    question: 'What is the synchronized cardioversion energy for unstable narrow-complex tachycardia?',
    options: ['50-100 joules', '100-200 joules', '200-300 joules', '360 joules'],
    correctAnswer: 0,
    explanation: 'For narrow-complex tachycardia, start with 50-100 joules synchronized cardioversion. Increase if ineffective.',
    reference: 'AHA ACLS 2020',
    tags: ['cardioversion', 'SVT', 'energy']
  },
  {
    id: 'acls-037',
    category: 'Tachycardia',
    difficulty: 'hard',
    question: 'What is the amiodarone dose for stable wide-complex tachycardia?',
    options: ['150 mg IV over 10 min', '300 mg IV over 10 min', '150 mg IV over 10 min, then 1 mg/min infusion', '300 mg IV over 10 min, then 1 mg/min infusion'],
    correctAnswer: 2,
    explanation: 'Amiodarone 150 mg IV over 10 minutes, then 1 mg/min infusion for 6 hours, then 0.5 mg/min.',
    reference: 'AHA ACLS 2020',
    tags: ['amiodarone', 'wide-complex']
  },
  {
    id: 'acls-038',
    category: 'Tachycardia',
    difficulty: 'medium',
    question: 'What should you do if unsure whether wide-complex tachycardia is VT or SVT?',
    options: ['Give adenosine', 'Give amiodarone', 'Treat as VT', 'Wait and observe'],
    correctAnswer: 2,
    explanation: 'When in doubt, treat wide-complex tachycardia as VT. Do not give adenosine or calcium channel blockers.',
    reference: 'AHA ACLS 2020',
    tags: ['VT', 'wide-complex']
  },
  {
    id: 'acls-039',
    category: 'Tachycardia',
    difficulty: 'hard',
    question: 'Which medication should be avoided in WPW with atrial fibrillation?',
    options: ['Amiodarone', 'Procainamide', 'Adenosine and calcium channel blockers', 'Beta-blockers'],
    correctAnswer: 2,
    explanation: 'Avoid adenosine, calcium channel blockers, and digoxin in WPW with AF as they can accelerate conduction through accessory pathway.',
    reference: 'AHA ACLS 2020',
    tags: ['WPW', 'contraindications']
  },
  {
    id: 'acls-040',
    category: 'Tachycardia',
    difficulty: 'hard',
    question: 'What is the synchronized cardioversion energy for unstable wide-complex tachycardia?',
    options: ['50-100 joules', '100-200 joules', '200-300 joules', '360 joules'],
    correctAnswer: 1,
    explanation: 'For wide-complex tachycardia, start with 100 joules synchronized cardioversion. Increase if ineffective.',
    reference: 'AHA ACLS 2020',
    tags: ['cardioversion', 'wide-complex']
  },

  // TEAM DYNAMICS
  {
    id: 'acls-041',
    category: 'Team Dynamics',
    difficulty: 'easy',
    question: 'Who is responsible for making treatment decisions during resuscitation?',
    options: ['The most senior physician', 'The team leader', 'The person doing compressions', 'All team members equally'],
    correctAnswer: 1,
    explanation: 'The team leader is responsible for making treatment decisions and coordinating the team.',
    reference: 'AHA ACLS 2020',
    tags: ['team dynamics', 'leadership']
  },
  {
    id: 'acls-042',
    category: 'Team Dynamics',
    difficulty: 'medium',
    question: 'What is closed-loop communication?',
    options: ['Speaking quietly', 'Confirming receipt of message and completion of task', 'Using only hand signals', 'Limiting communication'],
    correctAnswer: 1,
    explanation: 'Closed-loop communication: sender gives message, receiver confirms understanding, receiver reports when task complete.',
    reference: 'AHA ACLS 2020',
    tags: ['communication', 'team dynamics']
  },
  {
    id: 'acls-043',
    category: 'Team Dynamics',
    difficulty: 'medium',
    question: 'How often should compressors be rotated during CPR?',
    options: ['Every 1 minute', 'Every 2 minutes', 'Every 5 minutes', 'Every 10 minutes'],
    correctAnswer: 1,
    explanation: 'Rotate compressors every 2 minutes (or every 5 cycles) to prevent fatigue and maintain quality.',
    reference: 'AHA ACLS 2020',
    tags: ['CPR', 'team dynamics']
  },
  {
    id: 'acls-044',
    category: 'Team Dynamics',
    difficulty: 'easy',
    question: 'What should team members do if they disagree with a treatment decision?',
    options: ['Refuse to follow the order', 'Speak up constructively and offer alternatives', 'Wait until after to discuss', 'Follow without question'],
    correctAnswer: 1,
    explanation: 'Team members should speak up constructively if they have concerns, offering alternatives while maintaining respect.',
    reference: 'AHA ACLS 2020',
    tags: ['team dynamics', 'communication']
  },
  {
    id: 'acls-045',
    category: 'Team Dynamics',
    difficulty: 'medium',
    question: 'What is the primary role of the team leader during resuscitation?',
    options: ['Perform chest compressions', 'Manage the airway', 'Coordinate team activities and make treatment decisions', 'Document the code'],
    correctAnswer: 2,
    explanation: 'The team leader coordinates team activities, makes treatment decisions, and ensures effective communication.',
    reference: 'AHA ACLS 2020',
    tags: ['team dynamics', 'leadership']
  },

  // PHARMACOLOGY
  {
    id: 'acls-046',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'What is the mechanism of action of epinephrine in cardiac arrest?',
    options: ['Beta-1 agonist only', 'Beta-2 agonist only', 'Alpha and beta agonist', 'Calcium channel blocker'],
    correctAnswer: 2,
    explanation: 'Epinephrine is a non-selective alpha and beta agonist. Alpha effects increase coronary and cerebral perfusion pressure.',
    reference: 'AHA ACLS 2020',
    tags: ['epinephrine', 'mechanism']
  },
  {
    id: 'acls-047',
    category: 'Pharmacology',
    difficulty: 'hard',
    question: 'What is the mechanism of action of amiodarone?',
    options: ['Sodium channel blocker only', 'Potassium channel blocker only', 'Calcium channel blocker only', 'Multi-channel blocker'],
    correctAnswer: 3,
    explanation: 'Amiodarone blocks sodium, potassium, and calcium channels, and has alpha and beta blocking properties.',
    reference: 'AHA ACLS 2020',
    tags: ['amiodarone', 'mechanism']
  },
  {
    id: 'acls-048',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'What is the half-life of adenosine?',
    options: ['<10 seconds', '30 seconds', '2 minutes', '5 minutes'],
    correctAnswer: 0,
    explanation: 'Adenosine has an extremely short half-life (<10 seconds), which is why it must be given as rapid IV push.',
    reference: 'AHA ACLS 2020',
    tags: ['adenosine', 'half-life']
  },
  {
    id: 'acls-049',
    category: 'Pharmacology',
    difficulty: 'medium',
    question: 'What is the primary side effect of adenosine?',
    options: ['Hypertension', 'Tachycardia', 'Transient asystole and flushing', 'Seizures'],
    correctAnswer: 2,
    explanation: 'Adenosine commonly causes transient asystole (brief pause), flushing, chest discomfort, and dyspnea.',
    reference: 'AHA ACLS 2020',
    tags: ['adenosine', 'side effects']
  },
  {
    id: 'acls-050',
    category: 'Pharmacology',
    difficulty: 'hard',
    question: 'What is the recommended dose of lidocaine as alternative to amiodarone?',
    options: ['0.5-0.75 mg/kg IV', '1-1.5 mg/kg IV', '2-3 mg/kg IV', '3-5 mg/kg IV'],
    correctAnswer: 1,
    explanation: 'Lidocaine initial dose is 1-1.5 mg/kg IV. Repeat doses of 0.5-0.75 mg/kg may be given every 5-10 min to max 3 mg/kg.',
    reference: 'AHA ACLS 2020',
    tags: ['lidocaine', 'antiarrhythmic']
  }
];

// Helper functions
export function getQuestionsByCategory(category) {
  return aclsQuestions.filter(q => q.category === category);
}

export function getQuestionsByDifficulty(difficulty) {
  return aclsQuestions.filter(q => q.difficulty === difficulty);
}

export function getQuestionsByTag(tag) {
  return aclsQuestions.filter(q => q.tags.includes(tag));
}

export function getRandomQuestions(count) {
  const shuffled = [...aclsQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export function getAllCategories() {
  return [...new Set(aclsQuestions.map(q => q.category))];
}

export function getAllTags() {
  const tags = new Set();
  aclsQuestions.forEach(q => q.tags.forEach(tag => tags.add(tag)));
  return Array.from(tags);
}

export function getQuestionStats() {
  const stats = {
    total: aclsQuestions.length,
    byCategory: {},
    byDifficulty: {
      easy: 0,
      medium: 0,
      hard: 0
    }
  };

  aclsQuestions.forEach(q => {
    // Count by category
    stats.byCategory[q.category] = (stats.byCategory[q.category] || 0) + 1;
    // Count by difficulty
    stats.byDifficulty[q.difficulty]++;
  });

  return stats;
}

// Made with Bob
