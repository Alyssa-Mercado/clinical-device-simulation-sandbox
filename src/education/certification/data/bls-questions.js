/**
 * BLS (Basic Life Support) Question Bank
 * Based on AHA BLS Provider Manual 2020 Guidelines
 * 30 comprehensive questions covering all BLS domains
 */

export const blsQuestions = [
  // ADULT CPR
  {
    id: 'bls-001',
    category: 'Adult CPR',
    difficulty: 'easy',
    question: 'What is the correct compression-to-ventilation ratio for 1-rescuer adult CPR?',
    options: ['15:2', '30:2', '15:1', '30:1'],
    correctAnswer: 1,
    explanation: 'For 1-rescuer adult CPR, use 30 compressions to 2 ventilations.',
    reference: 'AHA BLS 2020',
    tags: ['CPR', 'adult', 'ratio']
  },
  {
    id: 'bls-002',
    category: 'Adult CPR',
    difficulty: 'easy',
    question: 'What is the correct hand position for adult chest compressions?',
    options: ['Upper half of sternum', 'Lower half of sternum', 'Left side of chest', 'Right side of chest'],
    correctAnswer: 1,
    explanation: 'Place hands on the lower half of the sternum (center of chest) for adult compressions.',
    reference: 'AHA BLS 2020',
    tags: ['CPR', 'hand position']
  },
  {
    id: 'bls-003',
    category: 'Adult CPR',
    difficulty: 'medium',
    question: 'How long should you check for a pulse before starting CPR?',
    options: ['No more than 5 seconds', 'No more than 10 seconds', 'No more than 15 seconds', 'No more than 20 seconds'],
    correctAnswer: 1,
    explanation: 'Check for pulse for no more than 10 seconds. If no pulse or unsure, start CPR immediately.',
    reference: 'AHA BLS 2020',
    tags: ['pulse check', 'assessment']
  },
  {
    id: 'bls-004',
    category: 'Adult CPR',
    difficulty: 'medium',
    question: 'What should you do if you are alone and witness an adult collapse?',
    options: ['Start CPR immediately', 'Call 911 first, then start CPR', 'Check for breathing first', 'Give 2 rescue breaths'],
    correctAnswer: 1,
    explanation: 'If alone and witness adult collapse, activate emergency response (call 911) first, then start CPR and get AED.',
    reference: 'AHA BLS 2020',
    tags: ['emergency response', 'sequence']
  },
  {
    id: 'bls-005',
    category: 'Adult CPR',
    difficulty: 'hard',
    question: 'What is the maximum time compressions should be interrupted for ventilations?',
    options: ['5 seconds', '10 seconds', '15 seconds', '20 seconds'],
    correctAnswer: 1,
    explanation: 'Minimize interruptions in compressions. Limit interruptions to less than 10 seconds for ventilations.',
    reference: 'AHA BLS 2020',
    tags: ['CPR', 'interruptions', 'quality']
  },

  // CHILD CPR
  {
    id: 'bls-006',
    category: 'Child CPR',
    difficulty: 'easy',
    question: 'What is the compression depth for child CPR?',
    options: ['At least 1 inch', 'At least 1.5 inches', 'At least 2 inches', 'At least 2.5 inches'],
    correctAnswer: 2,
    explanation: 'For child CPR (1 year to puberty), compress at least 2 inches (5 cm) or about 1/3 depth of chest.',
    reference: 'AHA BLS 2020',
    tags: ['child', 'CPR', 'depth']
  },
  {
    id: 'bls-007',
    category: 'Child CPR',
    difficulty: 'medium',
    question: 'What is the compression-to-ventilation ratio for 2-rescuer child CPR?',
    options: ['30:2', '15:2', '20:2', '10:2'],
    correctAnswer: 1,
    explanation: 'For 2-rescuer child CPR, use 15 compressions to 2 ventilations. 1-rescuer uses 30:2.',
    reference: 'AHA BLS 2020',
    tags: ['child', 'CPR', 'ratio']
  },
  {
    id: 'bls-008',
    category: 'Child CPR',
    difficulty: 'medium',
    question: 'If alone with an unresponsive child, when should you activate emergency response?',
    options: ['Immediately', 'After 2 minutes of CPR', 'After 5 minutes of CPR', 'After checking pulse'],
    correctAnswer: 1,
    explanation: 'If alone with unresponsive child, perform 2 minutes of CPR first, then activate emergency response.',
    reference: 'AHA BLS 2020',
    tags: ['child', 'emergency response', 'sequence']
  },

  // INFANT CPR
  {
    id: 'bls-009',
    category: 'Infant CPR',
    difficulty: 'easy',
    question: 'What is the compression depth for infant CPR?',
    options: ['At least 1 inch', 'At least 1.5 inches', 'At least 2 inches', 'At least 2.5 inches'],
    correctAnswer: 1,
    explanation: 'For infant CPR (<1 year), compress at least 1.5 inches (4 cm) or about 1/3 depth of chest.',
    reference: 'AHA BLS 2020',
    tags: ['infant', 'CPR', 'depth']
  },
  {
    id: 'bls-010',
    category: 'Infant CPR',
    difficulty: 'medium',
    question: 'What is the correct technique for 1-rescuer infant chest compressions?',
    options: ['2 hands on sternum', '1 hand on sternum', '2 fingers on sternum', '2 thumbs on sternum'],
    correctAnswer: 2,
    explanation: 'For 1-rescuer infant CPR, use 2 fingers placed just below nipple line on sternum.',
    reference: 'AHA BLS 2020',
    tags: ['infant', 'CPR', 'technique']
  },
  {
    id: 'bls-011',
    category: 'Infant CPR',
    difficulty: 'hard',
    question: 'What is the preferred technique for 2-rescuer infant chest compressions?',
    options: ['2 fingers', '1 hand', '2 thumbs encircling chest', '2 hands'],
    correctAnswer: 2,
    explanation: 'For 2-rescuer infant CPR, use 2 thumbs encircling chest technique (thumbs side-by-side on sternum).',
    reference: 'AHA BLS 2020',
    tags: ['infant', 'CPR', 'technique']
  },
  {
    id: 'bls-012',
    category: 'Infant CPR',
    difficulty: 'medium',
    question: 'Where should you check for pulse in an infant?',
    options: ['Carotid artery', 'Radial artery', 'Brachial artery', 'Femoral artery'],
    correctAnswer: 2,
    explanation: 'Check brachial artery (inside of upper arm) for pulse in infants. Carotid is difficult to locate.',
    reference: 'AHA BLS 2020',
    tags: ['infant', 'pulse check', 'assessment']
  },

  // AIRWAY AND BREATHING
  {
    id: 'bls-013',
    category: 'Airway and Breathing',
    difficulty: 'easy',
    question: 'What is the correct method to open the airway in a patient without suspected spinal injury?',
    options: ['Jaw thrust', 'Head tilt-chin lift', 'Neck extension', 'Chin lift only'],
    correctAnswer: 1,
    explanation: 'Use head tilt-chin lift to open airway if no suspected spinal injury. Use jaw thrust if spinal injury suspected.',
    reference: 'AHA BLS 2020',
    tags: ['airway', 'technique']
  },
  {
    id: 'bls-014',
    category: 'Airway and Breathing',
    difficulty: 'medium',
    question: 'How long should each rescue breath take?',
    options: ['0.5 second', '1 second', '2 seconds', '3 seconds'],
    correctAnswer: 1,
    explanation: 'Each rescue breath should take 1 second and produce visible chest rise.',
    reference: 'AHA BLS 2020',
    tags: ['ventilation', 'breathing', 'technique']
  },
  {
    id: 'bls-015',
    category: 'Airway and Breathing',
    difficulty: 'medium',
    question: 'What should you do if the first rescue breath does not make the chest rise?',
    options: ['Give another breath immediately', 'Reposition airway and try again', 'Start compressions', 'Check for foreign body'],
    correctAnswer: 1,
    explanation: 'If chest does not rise, reposition the head/airway and try again. Ensure proper head tilt-chin lift.',
    reference: 'AHA BLS 2020',
    tags: ['ventilation', 'troubleshooting']
  },
  {
    id: 'bls-016',
    category: 'Airway and Breathing',
    difficulty: 'hard',
    question: 'What is the recommended ventilation rate for an adult with a pulse but no breathing?',
    options: ['1 breath every 3 seconds', '1 breath every 5-6 seconds', '1 breath every 10 seconds', '2 breaths every 10 seconds'],
    correctAnswer: 1,
    explanation: 'For rescue breathing in adult with pulse, give 1 breath every 5-6 seconds (10-12 breaths/min).',
    reference: 'AHA BLS 2020',
    tags: ['rescue breathing', 'ventilation rate']
  },

  // AED USE
  {
    id: 'bls-017',
    category: 'AED Use',
    difficulty: 'easy',
    question: 'When should you use an AED?',
    options: ['Only if patient is breathing', 'Only if patient has pulse', 'For any unresponsive patient', 'For unresponsive patient with no pulse'],
    correctAnswer: 3,
    explanation: 'Use AED for unresponsive patient with no pulse. AED will analyze rhythm and advise if shock needed.',
    reference: 'AHA BLS 2020',
    tags: ['AED', 'indication']
  },
  {
    id: 'bls-018',
    category: 'AED Use',
    difficulty: 'medium',
    question: 'What should you do while the AED is analyzing the rhythm?',
    options: ['Continue CPR', 'Stop all movement and do not touch patient', 'Give rescue breaths', 'Check pulse'],
    correctAnswer: 1,
    explanation: 'During AED analysis, stop all movement and ensure no one is touching the patient for accurate analysis.',
    reference: 'AHA BLS 2020',
    tags: ['AED', 'safety', 'procedure']
  },
  {
    id: 'bls-019',
    category: 'AED Use',
    difficulty: 'medium',
    question: 'What should you do immediately after the AED delivers a shock?',
    options: ['Check pulse', 'Give 2 rescue breaths', 'Resume CPR starting with compressions', 'Wait for AED to reanalyze'],
    correctAnswer: 2,
    explanation: 'Immediately resume CPR starting with chest compressions after AED shock. Do not check pulse.',
    reference: 'AHA BLS 2020',
    tags: ['AED', 'post-shock', 'CPR']
  },
  {
    id: 'bls-020',
    category: 'AED Use',
    difficulty: 'hard',
    question: 'Can you use an adult AED on a child?',
    options: ['Never', 'Yes, if child AED pads not available', 'Only if child is over 8 years', 'Only with special adapter'],
    correctAnswer: 1,
    explanation: 'Use child AED pads/system if available. If not available, use adult AED on child. AED is better than no AED.',
    reference: 'AHA BLS 2020',
    tags: ['AED', 'pediatric', 'adaptation']
  },

  // CHOKING
  {
    id: 'bls-021',
    category: 'Choking',
    difficulty: 'easy',
    question: 'What is the universal sign of choking?',
    options: ['Pointing to throat', 'Clutching throat with hands', 'Coughing loudly', 'Gasping for air'],
    correctAnswer: 1,
    explanation: 'The universal sign of choking is clutching the throat with one or both hands.',
    reference: 'AHA BLS 2020',
    tags: ['choking', 'assessment', 'recognition']
  },
  {
    id: 'bls-022',
    category: 'Choking',
    difficulty: 'medium',
    question: 'What should you do for a conscious adult who is choking and can cough forcefully?',
    options: ['Give abdominal thrusts', 'Give back blows', 'Encourage continued coughing', 'Start CPR'],
    correctAnswer: 2,
    explanation: 'If victim can cough forcefully, encourage continued coughing. Do not interfere. Stay with victim.',
    reference: 'AHA BLS 2020',
    tags: ['choking', 'mild obstruction']
  },
  {
    id: 'bls-023',
    category: 'Choking',
    difficulty: 'medium',
    question: 'What is the correct technique for abdominal thrusts in a conscious choking adult?',
    options: ['Fist below ribcage, quick upward thrusts', 'Fist on sternum, quick inward thrusts', 'Fist on back, quick downward thrusts', 'Fist on abdomen, quick outward thrusts'],
    correctAnswer: 0,
    explanation: 'Place fist just above navel, below ribcage. Grasp fist with other hand and give quick upward thrusts.',
    reference: 'AHA BLS 2020',
    tags: ['choking', 'abdominal thrusts', 'technique']
  },
  {
    id: 'bls-024',
    category: 'Choking',
    difficulty: 'hard',
    question: 'What should you do if a choking victim becomes unresponsive?',
    options: ['Continue abdominal thrusts', 'Give back blows', 'Lower to ground and start CPR', 'Perform finger sweep'],
    correctAnswer: 2,
    explanation: 'If choking victim becomes unresponsive, lower to ground, activate emergency response, and start CPR. Look for object before giving breaths.',
    reference: 'AHA BLS 2020',
    tags: ['choking', 'unresponsive', 'CPR']
  },
  {
    id: 'bls-025',
    category: 'Choking',
    difficulty: 'medium',
    question: 'How do you relieve choking in a responsive infant?',
    options: ['Abdominal thrusts only', 'Back blows only', '5 back blows and 5 chest thrusts', '5 abdominal thrusts and 5 back blows'],
    correctAnswer: 2,
    explanation: 'For responsive choking infant: give 5 back blows, then 5 chest thrusts. Repeat until object expelled or infant unresponsive.',
    reference: 'AHA BLS 2020',
    tags: ['choking', 'infant', 'technique']
  },

  // SPECIAL SITUATIONS
  {
    id: 'bls-026',
    category: 'Special Situations',
    difficulty: 'medium',
    question: 'What should you do if a patient has an implanted pacemaker or defibrillator?',
    options: ['Do not use AED', 'Place AED pads at least 1 inch away from device', 'Use lower energy setting', 'Remove the device first'],
    correctAnswer: 1,
    explanation: 'Place AED pads at least 1 inch (2.5 cm) away from implanted device. Do not delay defibrillation.',
    reference: 'AHA BLS 2020',
    tags: ['AED', 'special situations', 'pacemaker']
  },
  {
    id: 'bls-027',
    category: 'Special Situations',
    difficulty: 'hard',
    question: 'What should you do if patient is lying in water?',
    options: ['Use AED in water', 'Dry chest and use AED', 'Move to dry area, wipe chest, use AED', 'Do not use AED'],
    correctAnswer: 2,
    explanation: 'Move patient out of water to dry area. Quickly wipe chest dry. Then attach AED pads and use as normal.',
    reference: 'AHA BLS 2020',
    tags: ['AED', 'special situations', 'water']
  },
  {
    id: 'bls-028',
    category: 'Special Situations',
    difficulty: 'medium',
    question: 'What should you do if patient has a medication patch on chest where AED pad needs to be placed?',
    options: ['Place pad over patch', 'Move pad to different location', 'Remove patch and wipe area before placing pad', 'Do not use AED'],
    correctAnswer: 2,
    explanation: 'Remove medication patch, wipe area clean, then place AED pad. Do not place pad over medication patch.',
    reference: 'AHA BLS 2020',
    tags: ['AED', 'special situations', 'medication patch']
  },

  // TEAM CPR
  {
    id: 'bls-029',
    category: 'Team CPR',
    difficulty: 'medium',
    question: 'How often should rescuers switch positions during CPR?',
    options: ['Every 1 minute', 'Every 2 minutes', 'Every 5 minutes', 'Every 10 minutes'],
    correctAnswer: 1,
    explanation: 'Switch compressor role every 2 minutes (or 5 cycles) to prevent fatigue and maintain quality compressions.',
    reference: 'AHA BLS 2020',
    tags: ['team CPR', 'rotation', 'quality']
  },
  {
    id: 'bls-030',
    category: 'Team CPR',
    difficulty: 'hard',
    question: 'What is the maximum time compressions should be paused when switching compressors?',
    options: ['2 seconds', '5 seconds', '10 seconds', '15 seconds'],
    correctAnswer: 1,
    explanation: 'Minimize interruptions when switching. Pause compressions for no more than 5 seconds during switch.',
    reference: 'AHA BLS 2020',
    tags: ['team CPR', 'switching', 'quality']
  }
];

// Helper functions
export function getQuestionsByCategory(category) {
  return blsQuestions.filter(q => q.category === category);
}

export function getQuestionsByDifficulty(difficulty) {
  return blsQuestions.filter(q => q.difficulty === difficulty);
}

export function getQuestionsByTag(tag) {
  return blsQuestions.filter(q => q.tags.includes(tag));
}

export function getRandomQuestions(count) {
  const shuffled = [...blsQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export function getAllCategories() {
  return [...new Set(blsQuestions.map(q => q.category))];
}

export function getAllTags() {
  const tags = new Set();
  blsQuestions.forEach(q => q.tags.forEach(tag => tags.add(tag)));
  return Array.from(tags);
}

export function getQuestionStats() {
  const stats = {
    total: blsQuestions.length,
    byCategory: {},
    byDifficulty: {
      easy: 0,
      medium: 0,
      hard: 0
    }
  };

  blsQuestions.forEach(q => {
    stats.byCategory[q.category] = (stats.byCategory[q.category] || 0) + 1;
    stats.byDifficulty[q.difficulty]++;
  });

  return stats;
}

// Made with Bob
