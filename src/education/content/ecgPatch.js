/**
 * ecgPatch.js
 * Educational content for Wearable ECG Patch device
 */

export default {
  id: 'ecgPatch',
  title: 'Wearable ECG Patch',
  icon: '💓',
  description: 'Learn about continuous cardiac monitoring with wearable ECG technology',
  
  sections: [
    {
      id: 'overview',
      title: 'What is a Wearable ECG Patch?',
      duration: '5 min',
      content: `
        <h3>Introduction to Wearable ECG Monitoring</h3>
        <p>A wearable ECG patch is a small, adhesive device that continuously monitors heart rhythm and activity. Unlike traditional ECG machines, these patches:</p>
        <ul>
          <li><strong>Wireless and portable</strong> - No wires or bulky equipment</li>
          <li><strong>Long-term monitoring</strong> - Can be worn for days or weeks</li>
          <li><strong>Water-resistant</strong> - Suitable for daily activities</li>
          <li><strong>Real-time data</strong> - Transmits to smartphone or cloud</li>
        </ul>
        
        <h3>Clinical Applications</h3>
        <ul>
          <li><strong>Arrhythmia detection:</strong> Identify irregular heart rhythms</li>
          <li><strong>Post-cardiac event monitoring:</strong> Track recovery after heart attack or surgery</li>
          <li><strong>Medication management:</strong> Assess effectiveness of cardiac medications</li>
          <li><strong>Athletic performance:</strong> Monitor heart rate during training</li>
          <li><strong>Remote patient monitoring:</strong> Track cardiac patients at home</li>
        </ul>
        
        <div class="info-box">
          <strong>💡 Key Advantage:</strong> Wearable ECG patches capture cardiac events that might be missed during brief office visits, providing a complete picture of heart health.
        </div>
      `
    },
    
    {
      id: 'how-it-works',
      title: 'How ECG Patches Work',
      duration: '6 min',
      content: `
        <h3>Technology Overview</h3>
        
        <div class="component-card">
          <h4>1. Electrodes</h4>
          <p>Built-in electrodes detect electrical signals from the heart through the skin.</p>
          <ul>
            <li>Typically 1-3 lead configuration</li>
            <li>Adhesive gel ensures good contact</li>
            <li>Positioned on chest for optimal signal</li>
          </ul>
        </div>
        
        <div class="component-card">
          <h4>2. Signal Processing</h4>
          <p>Onboard processor filters and analyzes the ECG signal.</p>
          <ul>
            <li>Removes noise and artifacts</li>
            <li>Detects QRS complexes</li>
            <li>Calculates heart rate</li>
            <li>Identifies arrhythmias</li>
          </ul>
        </div>
        
        <div class="component-card">
          <h4>3. Data Transmission</h4>
          <p>Wireless technology sends data to receiving device.</p>
          <ul>
            <li>Bluetooth Low Energy (BLE)</li>
            <li>Cellular connectivity (some models)</li>
            <li>Cloud storage and analysis</li>
            <li>Real-time alerts</li>
          </ul>
        </div>
        
        <div class="component-card">
          <h4>4. Battery & Memory</h4>
          <p>Rechargeable or disposable battery powers the device.</p>
          <ul>
            <li>Typical battery life: 7-14 days</li>
            <li>Onboard memory stores data</li>
            <li>Low battery alerts</li>
          </ul>
        </div>
        
        <h3>Placement and Application</h3>
        <ol>
          <li>Clean and dry the skin area</li>
          <li>Remove hair if necessary</li>
          <li>Apply patch to left chest (typically)</li>
          <li>Press firmly to ensure adhesion</li>
          <li>Activate device and pair with receiver</li>
        </ol>
        
        <div class="warning-box">
          <strong>⚠️ Important:</strong> Proper skin preparation and patch placement are crucial for good signal quality. Poor contact leads to artifacts and false alarms.
        </div>
      `
    },
    
    {
      id: 'heart-rate',
      title: 'Understanding Heart Rate',
      duration: '7 min',
      content: `
        <h3>Heart Rate Basics</h3>
        
        <div class="hr-card">
          <h4>Resting Heart Rate</h4>
          <p><strong>Normal Range:</strong> 60-100 bpm</p>
          <p><strong>Athletes:</strong> May be 40-60 bpm (trained heart)</p>
          <p><strong>Factors affecting resting HR:</strong></p>
          <ul>
            <li>Fitness level</li>
            <li>Age</li>
            <li>Medications</li>
            <li>Stress and anxiety</li>
            <li>Caffeine and stimulants</li>
          </ul>
        </div>
        
        <div class="hr-card">
          <h4>Maximum Heart Rate</h4>
          <p><strong>Estimate:</strong> 220 - age (years)</p>
          <p><strong>Example:</strong> 40-year-old → Max HR ≈ 180 bpm</p>
          <p><strong>Training zones:</strong></p>
          <ul>
            <li>Light: 50-60% of max HR</li>
            <li>Moderate: 60-70% of max HR</li>
            <li>Vigorous: 70-85% of max HR</li>
            <li>Maximum: 85-100% of max HR</li>
          </ul>
        </div>
        
        <h3>Heart Rate Variability (HRV)</h3>
        <p>HRV measures the variation in time between heartbeats. Higher HRV generally indicates:</p>
        <ul>
          <li>Better cardiovascular fitness</li>
          <li>Good autonomic nervous system function</li>
          <li>Better stress resilience</li>
          <li>Adequate recovery from exercise</li>
        </ul>
        
        <h3>Activity-Based Heart Rate</h3>
        <table class="activity-table">
          <tr>
            <th>Activity Level</th>
            <th>Expected HR</th>
            <th>Examples</th>
          </tr>
          <tr>
            <td>Resting</td>
            <td>60-80 bpm</td>
            <td>Sleeping, sitting</td>
          </tr>
          <tr>
            <td>Light Activity</td>
            <td>80-100 bpm</td>
            <td>Walking, light housework</td>
          </tr>
          <tr>
            <td>Moderate Activity</td>
            <td>100-130 bpm</td>
            <td>Brisk walking, cycling</td>
          </tr>
          <tr>
            <td>Vigorous Activity</td>
            <td>130-160 bpm</td>
            <td>Running, swimming</td>
          </tr>
          <tr>
            <td>Maximum Effort</td>
            <td>160-180+ bpm</td>
            <td>Sprinting, intense exercise</td>
          </tr>
        </table>
        
        <div class="info-box">
          <strong>💡 Clinical Pearl:</strong> Inappropriate heart rate response to activity (too high or too low) may indicate cardiac dysfunction or medication effects.
        </div>
      `
    },
    
    {
      id: 'arrhythmias',
      title: 'Detecting Arrhythmias',
      duration: '10 min',
      content: `
        <h3>Common Arrhythmias Detected by ECG Patches</h3>
        
        <div class="arrhythmia-card">
          <h4>1. Premature Ventricular Contractions (PVCs)</h4>
          <p><strong>Description:</strong> Extra heartbeats originating from the ventricles</p>
          <p><strong>ECG Pattern:</strong> Wide, abnormal QRS complex occurring early</p>
          <p><strong>Symptoms:</strong> Often none, may feel like "skipped beat" or flutter</p>
          <p><strong>Significance:</strong></p>
          <ul>
            <li>Occasional PVCs are common and usually benign</li>
            <li>Frequent PVCs (>10% of beats) may need evaluation</li>
            <li>Can be triggered by caffeine, stress, fatigue</li>
          </ul>
        </div>
        
        <div class="arrhythmia-card">
          <h4>2. Atrial Fibrillation (AFib)</h4>
          <p><strong>Description:</strong> Irregular, rapid atrial activity</p>
          <p><strong>ECG Pattern:</strong> Irregularly irregular rhythm, no clear P waves</p>
          <p><strong>Symptoms:</strong> Palpitations, fatigue, shortness of breath</p>
          <p><strong>Significance:</strong></p>
          <ul>
            <li>Increases stroke risk 5-fold</li>
            <li>Requires anticoagulation therapy</li>
            <li>May be paroxysmal (comes and goes)</li>
          </ul>
        </div>
        
        <div class="arrhythmia-card">
          <h4>3. Bradycardia</h4>
          <p><strong>Description:</strong> Abnormally slow heart rate</p>
          <p><strong>ECG Pattern:</strong> Heart rate <60 bpm with normal rhythm</p>
          <p><strong>Symptoms:</strong> Fatigue, dizziness, fainting</p>
          <p><strong>Significance:</strong></p>
          <ul>
            <li>May be normal in athletes</li>
            <li>Can indicate heart block or sick sinus syndrome</li>
            <li>May require pacemaker if symptomatic</li>
          </ul>
        </div>
        
        <div class="arrhythmia-card">
          <h4>4. Tachycardia</h4>
          <p><strong>Description:</strong> Abnormally fast heart rate</p>
          <p><strong>ECG Pattern:</strong> Heart rate >100 bpm</p>
          <p><strong>Types:</strong></p>
          <ul>
            <li><strong>Sinus tachycardia:</strong> Normal response to stress/exercise</li>
            <li><strong>Supraventricular tachycardia (SVT):</strong> Rapid regular rhythm from above ventricles</li>
            <li><strong>Ventricular tachycardia (VT):</strong> Dangerous, rapid ventricular rhythm</li>
          </ul>
        </div>
        
        <div class="arrhythmia-card">
          <h4>5. Pauses</h4>
          <p><strong>Description:</strong> Temporary cessation of heartbeat</p>
          <p><strong>ECG Pattern:</strong> Absence of QRS complex for >2 seconds</p>
          <p><strong>Symptoms:</strong> Dizziness, near-syncope, syncope</p>
          <p><strong>Significance:</strong></p>
          <ul>
            <li>Brief pauses (<3 sec) may be normal during sleep</li>
            <li>Longer pauses require evaluation</li>
            <li>May indicate heart block or sick sinus syndrome</li>
          </ul>
        </div>
        
        <div class="warning-box">
          <strong>⚠️ Emergency:</strong> Sustained ventricular tachycardia, ventricular fibrillation, or prolonged pauses require immediate medical attention.
        </div>
      `
    },
    
    {
      id: 'signal-quality',
      title: 'Signal Quality and Artifacts',
      duration: '6 min',
      content: `
        <h3>Ensuring Good Signal Quality</h3>
        
        <h4>Factors Affecting Signal Quality</h4>
        <ul>
          <li><strong>Skin preparation:</strong> Clean, dry, hair-free skin</li>
          <li><strong>Electrode contact:</strong> Firm adhesion without air gaps</li>
          <li><strong>Body position:</strong> Movement can cause artifacts</li>
          <li><strong>Environmental factors:</strong> Electromagnetic interference</li>
          <li><strong>Battery level:</strong> Low battery affects signal</li>
        </ul>
        
        <h3>Common Artifacts</h3>
        
        <div class="artifact-card">
          <h4>Movement Artifact</h4>
          <p><strong>Appearance:</strong> Irregular baseline wandering, noise</p>
          <p><strong>Cause:</strong> Patient movement, exercise</p>
          <p><strong>Solution:</strong> Normal during activity; review during rest periods</p>
        </div>
        
        <div class="artifact-card">
          <h4>Muscle Artifact</h4>
          <p><strong>Appearance:</strong> High-frequency noise, fuzzy baseline</p>
          <p><strong>Cause:</strong> Muscle tension, shivering</p>
          <p><strong>Solution:</strong> Relax muscles, ensure patient comfort</p>
        </div>
        
        <div class="artifact-card">
          <h4>Poor Contact</h4>
          <p><strong>Appearance:</strong> Intermittent signal loss, flat line</p>
          <p><strong>Cause:</strong> Electrode detachment, dry adhesive</p>
          <p><strong>Solution:</strong> Replace patch or reapply</p>
        </div>
        
        <div class="artifact-card">
          <h4>Electromagnetic Interference</h4>
          <p><strong>Appearance:</strong> 60 Hz noise (regular spikes)</p>
          <p><strong>Cause:</strong> Electrical devices, power lines</p>
          <p><strong>Solution:</strong> Move away from electrical sources</p>
        </div>
        
        <h3>Signal Quality Indicators</h3>
        <p>Most ECG patches provide signal quality metrics:</p>
        <ul>
          <li><strong>Good (Green):</strong> Clear signal, reliable data</li>
          <li><strong>Fair (Yellow):</strong> Some noise, data may be usable</li>
          <li><strong>Poor (Red):</strong> Excessive noise, unreliable data</li>
        </ul>
        
        <div class="info-box">
          <strong>💡 Best Practice:</strong> Review signal quality before interpreting ECG data. Don't diagnose arrhythmias from poor-quality recordings.
        </div>
      `
    },
    
    {
      id: 'quiz',
      title: 'Knowledge Check',
      duration: '10 min',
      questions: [
        {
          question: 'What is the normal resting heart rate range for adults?',
          options: [
            '40-60 bpm',
            '60-100 bpm',
            '100-120 bpm',
            '120-140 bpm'
          ],
          correct: 1,
          explanation: 'Normal resting heart rate for adults is 60-100 bpm. Athletes may have lower rates (40-60 bpm).'
        },
        {
          question: 'What does HRV (Heart Rate Variability) indicate?',
          options: [
            'Average heart rate',
            'Maximum heart rate',
            'Variation in time between heartbeats',
            'Number of irregular beats'
          ],
          correct: 2,
          explanation: 'HRV measures the variation in time between heartbeats. Higher HRV generally indicates better cardiovascular fitness and stress resilience.'
        },
        {
          question: 'What is a PVC (Premature Ventricular Contraction)?',
          options: [
            'A normal heartbeat',
            'An extra heartbeat from the ventricles',
            'A slow heart rate',
            'A fast heart rate'
          ],
          correct: 1,
          explanation: 'A PVC is an extra heartbeat originating from the ventricles, appearing as a wide, abnormal QRS complex on the ECG.'
        },
        {
          question: 'Atrial fibrillation increases the risk of:',
          options: [
            'Heart attack',
            'Stroke',
            'Diabetes',
            'Kidney disease'
          ],
          correct: 1,
          explanation: 'Atrial fibrillation increases stroke risk 5-fold due to blood pooling and clot formation in the atria.'
        },
        {
          question: 'What is the estimated maximum heart rate for a 50-year-old?',
          options: [
            '150 bpm',
            '160 bpm',
            '170 bpm',
            '180 bpm'
          ],
          correct: 2,
          explanation: 'Maximum heart rate is estimated as 220 - age. For a 50-year-old: 220 - 50 = 170 bpm.'
        },
        {
          question: 'What causes movement artifact on an ECG?',
          options: [
            'Heart arrhythmia',
            'Patient movement or exercise',
            'Low battery',
            'Heart attack'
          ],
          correct: 1,
          explanation: 'Movement artifact is caused by patient movement or exercise, creating irregular baseline wandering and noise on the ECG.'
        },
        {
          question: 'A cardiac pause is defined as absence of heartbeat for:',
          options: [
            'More than 1 second',
            'More than 2 seconds',
            'More than 5 seconds',
            'More than 10 seconds'
          ],
          correct: 1,
          explanation: 'A cardiac pause is typically defined as absence of a QRS complex for more than 2 seconds. Longer pauses require evaluation.'
        },
        {
          question: 'What is the most important factor for good ECG signal quality?',
          options: [
            'Expensive equipment',
            'Proper skin preparation and electrode contact',
            'Patient age',
            'Time of day'
          ],
          correct: 1,
          explanation: 'Proper skin preparation (clean, dry, hair-free) and good electrode contact are crucial for obtaining high-quality ECG signals.'
        }
      ]
    }
  ],
  
  practiceScenarios: [
    {
      id: 'resting',
      title: 'Resting State',
      description: 'Monitor normal heart rhythm at rest',
      difficulty: 'beginner'
    },
    {
      id: 'light',
      title: 'Light Activity',
      description: 'Track heart rate during light physical activity',
      difficulty: 'beginner'
    },
    {
      id: 'moderate',
      title: 'Moderate Exercise',
      description: 'Monitor cardiac response to moderate exercise',
      difficulty: 'intermediate'
    },
    {
      id: 'vigorous',
      title: 'Vigorous Activity',
      description: 'Assess heart rate during intense physical activity',
      difficulty: 'intermediate'
    }
  ]
};

// Made with Bob
