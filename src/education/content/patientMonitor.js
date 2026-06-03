/**
 * patientMonitor.js
 * Educational content for Patient Monitor device
 */

export default {
  id: 'patientMonitor',
  title: 'Patient Monitor',
  icon: '🏥',
  description: 'Learn about continuous vital signs monitoring in clinical settings',
  
  sections: [
    {
      id: 'overview',
      title: 'What is a Patient Monitor?',
      duration: '5 min',
      content: `
        <h3>Introduction to Patient Monitoring</h3>
        <p>A patient monitor is a critical medical device that continuously measures and displays vital signs. These devices are essential in:</p>
        <ul>
          <li><strong>Intensive Care Units (ICUs)</strong> - Monitoring critically ill patients</li>
          <li><strong>Operating Rooms</strong> - Tracking patient status during surgery</li>
          <li><strong>Emergency Departments</strong> - Assessing acute conditions</li>
          <li><strong>Recovery Rooms</strong> - Post-operative monitoring</li>
        </ul>
        
        <h3>Why Patient Monitors Matter</h3>
        <p>Patient monitors provide real-time data that helps healthcare providers:</p>
        <ul>
          <li>Detect early warning signs of deterioration</li>
          <li>Make informed treatment decisions</li>
          <li>Respond quickly to emergencies</li>
          <li>Track trends over time</li>
        </ul>
        
        <div class="info-box">
          <strong>💡 Key Point:</strong> Patient monitors don't replace clinical assessment - they supplement it. Always correlate monitor readings with patient appearance and symptoms.
        </div>
      `
    },
    
    {
      id: 'vital-signs',
      title: 'Vital Signs Monitored',
      duration: '8 min',
      content: `
        <h3>The Five Essential Vital Signs</h3>
        
        <div class="vital-sign-card">
          <h4>1. Heart Rate (HR) ❤️</h4>
          <p><strong>Normal Range:</strong> 60-100 beats per minute (bpm)</p>
          <p><strong>What it measures:</strong> Number of heartbeats per minute</p>
          <p><strong>Clinical significance:</strong></p>
          <ul>
            <li><strong>Tachycardia (>100 bpm):</strong> May indicate fever, pain, anxiety, or cardiac issues</li>
            <li><strong>Bradycardia (<60 bpm):</strong> May indicate athletic conditioning, medication effects, or cardiac problems</li>
          </ul>
        </div>
        
        <div class="vital-sign-card">
          <h4>2. Blood Pressure (BP) 🩸</h4>
          <p><strong>Normal Range:</strong> 120/80 mmHg (systolic/diastolic)</p>
          <p><strong>What it measures:</strong> Force of blood against artery walls</p>
          <p><strong>Clinical significance:</strong></p>
          <ul>
            <li><strong>Hypertension (>140/90):</strong> Risk for stroke, heart disease</li>
            <li><strong>Hypotension (<90/60):</strong> May indicate shock, dehydration, or bleeding</li>
          </ul>
        </div>
        
        <div class="vital-sign-card">
          <h4>3. Oxygen Saturation (SpO₂) 🫁</h4>
          <p><strong>Normal Range:</strong> 95-100%</p>
          <p><strong>What it measures:</strong> Percentage of oxygen in the blood</p>
          <p><strong>Clinical significance:</strong></p>
          <ul>
            <li><strong>Hypoxemia (<90%):</strong> Requires immediate intervention</li>
            <li><strong>Mild hypoxia (90-94%):</strong> May need supplemental oxygen</li>
          </ul>
        </div>
        
        <div class="vital-sign-card">
          <h4>4. Respiratory Rate (RR) 🌬️</h4>
          <p><strong>Normal Range:</strong> 12-20 breaths per minute</p>
          <p><strong>What it measures:</strong> Number of breaths per minute</p>
          <p><strong>Clinical significance:</strong></p>
          <ul>
            <li><strong>Tachypnea (>20):</strong> May indicate respiratory distress, pain, or anxiety</li>
            <li><strong>Bradypnea (<12):</strong> May indicate sedation or respiratory depression</li>
          </ul>
        </div>
        
        <div class="vital-sign-card">
          <h4>5. Temperature (Temp) 🌡️</h4>
          <p><strong>Normal Range:</strong> 36.5-37.5°C (97.7-99.5°F)</p>
          <p><strong>What it measures:</strong> Core body temperature</p>
          <p><strong>Clinical significance:</strong></p>
          <ul>
            <li><strong>Fever (>38°C/100.4°F):</strong> May indicate infection or inflammation</li>
            <li><strong>Hypothermia (<36°C/96.8°F):</strong> May indicate exposure or shock</li>
          </ul>
        </div>
        
        <div class="warning-box">
          <strong>⚠️ Important:</strong> Always consider the patient's baseline and clinical context. What's normal for one patient may be abnormal for another.
        </div>
      `
    },
    
    {
      id: 'ecg-waveform',
      title: 'Understanding the ECG Waveform',
      duration: '10 min',
      content: `
        <h3>The Electrocardiogram (ECG/EKG)</h3>
        <p>The ECG waveform shows the electrical activity of the heart. Understanding this waveform is crucial for detecting cardiac abnormalities.</p>
        
        <h4>Components of the ECG Waveform</h4>
        <div class="ecg-component">
          <strong>P Wave:</strong> Atrial depolarization (contraction)
          <ul>
            <li>Should be upright and rounded</li>
            <li>Represents the electrical signal traveling through the atria</li>
          </ul>
        </div>
        
        <div class="ecg-component">
          <strong>QRS Complex:</strong> Ventricular depolarization
          <ul>
            <li>The tallest, most prominent part of the waveform</li>
            <li>Represents the ventricles contracting</li>
            <li>Normal duration: 0.06-0.10 seconds</li>
          </ul>
        </div>
        
        <div class="ecg-component">
          <strong>T Wave:</strong> Ventricular repolarization (recovery)
          <ul>
            <li>Should be upright and rounded</li>
            <li>Represents the ventricles recovering for the next beat</li>
          </ul>
        </div>
        
        <h4>Common ECG Patterns to Recognize</h4>
        <ul>
          <li><strong>Normal Sinus Rhythm:</strong> Regular rhythm, normal rate, all components present</li>
          <li><strong>Tachycardia:</strong> Fast heart rate (>100 bpm), regular rhythm</li>
          <li><strong>Bradycardia:</strong> Slow heart rate (<60 bpm), regular rhythm</li>
          <li><strong>Atrial Fibrillation:</strong> Irregular rhythm, no clear P waves</li>
          <li><strong>Ventricular Tachycardia:</strong> Wide QRS complexes, very fast rate</li>
        </ul>
        
        <div class="info-box">
          <strong>💡 Practice Tip:</strong> Look for the rhythm first (regular or irregular), then assess the rate, and finally examine the waveform components.
        </div>
      `
    },
    
    {
      id: 'interpretation',
      title: 'Reading the Monitor Display',
      duration: '7 min',
      content: `
        <h3>How to Quickly Assess a Patient Monitor</h3>
        
        <h4>Step 1: Check Waveform Quality</h4>
        <ul>
          <li>Is the ECG waveform clear and consistent?</li>
          <li>Are there artifacts (interference) from movement or poor electrode contact?</li>
          <li>Is the SpO₂ waveform showing good pulsations?</li>
        </ul>
        
        <h4>Step 2: Verify Numeric Values</h4>
        <ul>
          <li>Are all vital signs within normal ranges?</li>
          <li>Do the numbers match what you see in the waveforms?</li>
          <li>Are there any alarm indicators?</li>
        </ul>
        
        <h4>Step 3: Look for Trends</h4>
        <ul>
          <li>Are vital signs stable or changing?</li>
          <li>Is there a pattern of improvement or deterioration?</li>
          <li>How do current values compare to baseline?</li>
        </ul>
        
        <h4>Step 4: Correlate with Patient</h4>
        <ul>
          <li>Does the patient look as sick as the monitor suggests?</li>
          <li>Are there clinical signs that match the monitor readings?</li>
          <li>Could there be technical issues causing false readings?</li>
        </ul>
        
        <div class="warning-box">
          <strong>⚠️ Critical Rule:</strong> Treat the patient, not the monitor! Always assess the patient directly before responding to monitor alarms.
        </div>
        
        <h4>Common Troubleshooting</h4>
        <table class="troubleshooting-table">
          <tr>
            <th>Problem</th>
            <th>Possible Cause</th>
            <th>Solution</th>
          </tr>
          <tr>
            <td>Noisy ECG</td>
            <td>Poor electrode contact</td>
            <td>Check and replace electrodes</td>
          </tr>
          <tr>
            <td>Low SpO₂ reading</td>
            <td>Poor perfusion, nail polish</td>
            <td>Reposition sensor, remove polish</td>
          </tr>
          <tr>
            <td>Erratic BP readings</td>
            <td>Wrong cuff size, movement</td>
            <td>Use correct cuff, keep arm still</td>
          </tr>
        </table>
      `
    },
    
    {
      id: 'clinical-scenarios',
      title: 'Clinical Scenarios',
      duration: '10 min',
      content: `
        <h3>Practice with Common Clinical Situations</h3>
        
        <div class="scenario-card">
          <h4>Scenario 1: Stable Patient</h4>
          <p><strong>Presentation:</strong> Post-operative patient, day 1 after surgery</p>
          <p><strong>Expected Findings:</strong></p>
          <ul>
            <li>HR: 70-85 bpm (slightly elevated from pain/stress)</li>
            <li>BP: 120-130/70-80 mmHg (normal)</li>
            <li>SpO₂: 96-99% (on room air or low-flow O₂)</li>
            <li>RR: 14-18 breaths/min (normal)</li>
            <li>Temp: 37.0-37.5°C (may have low-grade fever)</li>
          </ul>
          <p><strong>Action:</strong> Continue routine monitoring, manage pain</p>
        </div>
        
        <div class="scenario-card">
          <h4>Scenario 2: Septic Patient</h4>
          <p><strong>Presentation:</strong> Patient with suspected infection</p>
          <p><strong>Expected Findings:</strong></p>
          <ul>
            <li>HR: 110-130 bpm (tachycardia)</li>
            <li>BP: 90/50 mmHg (hypotension)</li>
            <li>SpO₂: 92-95% (mild hypoxia)</li>
            <li>RR: 24-28 breaths/min (tachypnea)</li>
            <li>Temp: 38.5-39.5°C (fever)</li>
          </ul>
          <p><strong>Action:</strong> Immediate intervention - fluids, antibiotics, oxygen</p>
        </div>
        
        <div class="scenario-card">
          <h4>Scenario 3: Cardiac Event</h4>
          <p><strong>Presentation:</strong> Patient with chest pain</p>
          <p><strong>Expected Findings:</strong></p>
          <ul>
            <li>HR: Variable (may be normal, tachy, or brady)</li>
            <li>BP: May be elevated or decreased</li>
            <li>SpO₂: Usually normal initially</li>
            <li>RR: 20-24 breaths/min (anxiety/pain)</li>
            <li>ECG: May show ST changes, arrhythmias</li>
          </ul>
          <p><strong>Action:</strong> Activate cardiac protocol, obtain 12-lead ECG</p>
        </div>
        
        <div class="scenario-card">
          <h4>Scenario 4: Respiratory Distress</h4>
          <p><strong>Presentation:</strong> Patient with difficulty breathing</p>
          <p><strong>Expected Findings:</strong></p>
          <ul>
            <li>HR: 100-120 bpm (compensatory tachycardia)</li>
            <li>BP: May be elevated (stress response)</li>
            <li>SpO₂: 85-92% (hypoxia)</li>
            <li>RR: 28-35 breaths/min (severe tachypnea)</li>
            <li>Temp: Usually normal</li>
          </ul>
          <p><strong>Action:</strong> Immediate oxygen therapy, assess airway</p>
        </div>
        
        <div class="info-box">
          <strong>💡 Learning Point:</strong> In the simulator, you can practice recognizing these patterns by selecting different clinical scenarios.
        </div>
      `
    },
    
    {
      id: 'quiz',
      title: 'Knowledge Check',
      duration: '10 min',
      questions: [
        {
          question: 'What is the normal range for adult heart rate at rest?',
          options: [
            '40-60 beats per minute',
            '60-100 beats per minute',
            '100-120 beats per minute',
            '120-140 beats per minute'
          ],
          correct: 1,
          explanation: 'Normal adult heart rate at rest is 60-100 bpm. Below 60 is bradycardia, above 100 is tachycardia.'
        },
        {
          question: 'What does SpO₂ measure?',
          options: [
            'Blood pressure',
            'Heart rate variability',
            'Oxygen saturation in the blood',
            'Carbon dioxide levels'
          ],
          correct: 2,
          explanation: 'SpO₂ (pulse oximetry) measures the percentage of hemoglobin saturated with oxygen in the blood.'
        },
        {
          question: 'A blood pressure reading of 90/50 mmHg is considered:',
          options: [
            'Normal',
            'Hypertensive',
            'Hypotensive',
            'Pre-hypertensive'
          ],
          correct: 2,
          explanation: 'A BP of 90/50 mmHg is hypotensive (low blood pressure). Normal is around 120/80 mmHg.'
        },
        {
          question: 'Which component of the ECG represents ventricular contraction?',
          options: [
            'P wave',
            'QRS complex',
            'T wave',
            'U wave'
          ],
          correct: 1,
          explanation: 'The QRS complex represents ventricular depolarization (contraction). It\'s the tallest part of the ECG waveform.'
        },
        {
          question: 'What is the first step when assessing a patient monitor?',
          options: [
            'Check numeric values',
            'Look at trends',
            'Check waveform quality',
            'Silence alarms'
          ],
          correct: 2,
          explanation: 'Always check waveform quality first to ensure you\'re getting accurate readings. Poor waveform quality can lead to false alarms.'
        },
        {
          question: 'A respiratory rate of 28 breaths per minute is called:',
          options: [
            'Bradypnea',
            'Normal',
            'Tachypnea',
            'Apnea'
          ],
          correct: 2,
          explanation: 'Tachypnea is a respiratory rate above 20 breaths per minute. Normal is 12-20 breaths/min.'
        },
        {
          question: 'What should you do if monitor readings don\'t match patient appearance?',
          options: [
            'Trust the monitor',
            'Ignore the monitor',
            'Assess the patient directly and troubleshoot the monitor',
            'Call for help immediately'
          ],
          correct: 2,
          explanation: 'Always treat the patient, not the monitor. Assess the patient directly and check for technical issues that might cause false readings.'
        },
        {
          question: 'Normal oxygen saturation (SpO₂) should be:',
          options: [
            '85-90%',
            '90-94%',
            '95-100%',
            '100% only'
          ],
          correct: 2,
          explanation: 'Normal SpO₂ is 95-100%. Below 90% is considered hypoxemia and requires intervention.'
        }
      ]
    }
  ],
  
  practiceScenarios: [
    {
      id: 'stable',
      title: 'Stable Patient',
      description: 'Practice reading normal vital signs in a stable post-operative patient',
      difficulty: 'beginner'
    },
    {
      id: 'septic',
      title: 'Septic Patient',
      description: 'Recognize the signs of sepsis and systemic infection',
      difficulty: 'intermediate'
    },
    {
      id: 'cardiac',
      title: 'Cardiac Event',
      description: 'Identify cardiac abnormalities and arrhythmias',
      difficulty: 'advanced'
    },
    {
      id: 'respiratory',
      title: 'Respiratory Distress',
      description: 'Assess respiratory compromise and hypoxia',
      difficulty: 'intermediate'
    }
  ]
};

// Made with Bob
