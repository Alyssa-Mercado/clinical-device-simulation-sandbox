/**
 * Pacemaker Educational Content
 */

const pacemakerContent = {
  deviceId: 'pacemaker',
  deviceName: 'Cardiac Pacemaker',
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      content: `
        <h2>What is a Cardiac Pacemaker?</h2>
        <p>A cardiac pacemaker is an implantable medical device that uses electrical impulses to regulate the beating of the heart. It's used to treat abnormal heart rhythms (arrhythmias) where the heart beats too slowly (bradycardia) or has irregular electrical conduction.</p>
        
        <h3>Key Components</h3>
        <ul>
          <li><strong>Pulse Generator:</strong> Contains the battery and electronic circuitry</li>
          <li><strong>Leads:</strong> Insulated wires that deliver electrical impulses to the heart</li>
          <li><strong>Electrodes:</strong> Metal tips at the end of leads that contact heart tissue</li>
        </ul>
        
        <h3>Primary Functions</h3>
        <ul>
          <li>Monitor the heart's electrical activity (sensing)</li>
          <li>Deliver electrical impulses when needed (pacing)</li>
          <li>Maintain adequate heart rate</li>
          <li>Coordinate atrial and ventricular contractions</li>
          <li>Store diagnostic data for physician review</li>
        </ul>
        
        <div class="info-box">
          <h4>💡 Did You Know?</h4>
          <p>Modern pacemakers can last 7-15 years and are about the size of a large coin. They continuously monitor and adjust to the patient's activity level.</p>
        </div>
      `
    },
    {
      id: 'how-it-works',
      title: 'How It Works',
      content: `
        <h2>Pacemaker Operation</h2>
        
        <h3>Sensing Function</h3>
        <p>The pacemaker continuously monitors the heart's intrinsic electrical activity:</p>
        <ul>
          <li><strong>Atrial Sensing:</strong> Detects natural P-waves (atrial depolarization)</li>
          <li><strong>Ventricular Sensing:</strong> Detects natural R-waves (ventricular depolarization)</li>
          <li><strong>Sensitivity Threshold:</strong> Adjustable to detect appropriate signals while ignoring noise</li>
        </ul>
        
        <h3>Pacing Function</h3>
        <p>When the heart rate falls below the programmed lower rate limit:</p>
        <ol>
          <li>The pacemaker delivers an electrical impulse</li>
          <li>The impulse depolarizes the heart chamber</li>
          <li>This triggers a mechanical contraction</li>
          <li>The pacemaker confirms "capture" (successful pacing)</li>
        </ol>
        
        <h3>Pacing Modes (NBG Code)</h3>
        <table class="data-table">
          <thead>
            <tr>
              <th>Mode</th>
              <th>Chamber Paced</th>
              <th>Chamber Sensed</th>
              <th>Response</th>
              <th>Use Case</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>DDD</strong></td>
              <td>Dual (A+V)</td>
              <td>Dual (A+V)</td>
              <td>Dual (I+T)</td>
              <td>Most common, maintains AV synchrony</td>
            </tr>
            <tr>
              <td><strong>VVI</strong></td>
              <td>Ventricle</td>
              <td>Ventricle</td>
              <td>Inhibited</td>
              <td>Chronic atrial fibrillation</td>
            </tr>
            <tr>
              <td><strong>AAI</strong></td>
              <td>Atrium</td>
              <td>Atrium</td>
              <td>Inhibited</td>
              <td>Sinus node dysfunction, intact AV conduction</td>
            </tr>
            <tr>
              <td><strong>VDD</strong></td>
              <td>Ventricle</td>
              <td>Dual (A+V)</td>
              <td>Dual (I+T)</td>
              <td>AV block with normal sinus function</td>
            </tr>
            <tr>
              <td><strong>DDI</strong></td>
              <td>Dual (A+V)</td>
              <td>Dual (A+V)</td>
              <td>Inhibited</td>
              <td>Prevents tracking of atrial arrhythmias</td>
            </tr>
          </tbody>
        </table>
        
        <div class="warning-box">
          <h4>⚠️ Important</h4>
          <p>The pacing mode must be carefully selected based on the patient's specific cardiac condition and conduction system status.</p>
        </div>
      `
    },
    {
      id: 'clinical-info',
      title: 'Clinical Information',
      content: `
        <h2>Clinical Applications & Indications</h2>
        
        <h3>Primary Indications</h3>
        <ul>
          <li><strong>Sinus Node Dysfunction:</strong> Sick sinus syndrome, sinus bradycardia</li>
          <li><strong>AV Block:</strong> Second-degree (Mobitz II) or third-degree heart block</li>
          <li><strong>Chronic Bifascicular Block:</strong> With intermittent complete heart block</li>
          <li><strong>Post-MI Complications:</strong> Persistent AV block after myocardial infarction</li>
          <li><strong>Neurocardiogenic Syncope:</strong> Severe, recurrent episodes</li>
        </ul>
        
        <h3>Key Parameters to Monitor</h3>
        <table class="data-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Normal Range</th>
              <th>Clinical Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Lower Rate Limit</td>
              <td>40-80 bpm</td>
              <td>Minimum pacing rate; typically 60 bpm</td>
            </tr>
            <tr>
              <td>Upper Rate Limit</td>
              <td>110-180 bpm</td>
              <td>Maximum tracking/pacing rate; typically 130 bpm</td>
            </tr>
            <tr>
              <td>AV Delay</td>
              <td>120-250 ms</td>
              <td>Time between atrial and ventricular pacing</td>
            </tr>
            <tr>
              <td>Atrial Lead Impedance</td>
              <td>200-1500 Ω</td>
              <td>Lead integrity indicator</td>
            </tr>
            <tr>
              <td>Ventricular Lead Impedance</td>
              <td>200-1500 Ω</td>
              <td>Lead integrity indicator</td>
            </tr>
            <tr>
              <td>Battery Voltage</td>
              <td>2.4-3.2 V</td>
              <td><2.4V indicates elective replacement</td>
            </tr>
          </tbody>
        </table>
        
        <h3>Advanced Features</h3>
        <ul>
          <li><strong>Rate Response:</strong> Adjusts pacing rate based on physical activity</li>
          <li><strong>Mode Switching:</strong> Automatically switches modes during atrial arrhythmias</li>
          <li><strong>Sleep Rate:</strong> Lower rate during nighttime hours</li>
          <li><strong>Rate Smoothing:</strong> Prevents sudden rate changes</li>
          <li><strong>PMT Prevention:</strong> Algorithms to prevent pacemaker-mediated tachycardia</li>
        </ul>
        
        <div class="info-box">
          <h4>📊 Pacing Percentages</h4>
          <p>High ventricular pacing percentages (>40%) may be associated with increased risk of heart failure. Algorithms to minimize unnecessary ventricular pacing are often employed.</p>
        </div>
      `
    },
    {
      id: 'practical-skills',
      title: 'Practical Skills',
      content: `
        <h2>Pacemaker Interrogation & Programming</h2>
        
        <h3>Device Interrogation Steps</h3>
        <ol>
          <li><strong>Patient Preparation:</strong>
            <ul>
              <li>Verify patient identity and device information</li>
              <li>Position patient comfortably (supine or semi-recumbent)</li>
              <li>Locate pacemaker (usually left pectoral region)</li>
            </ul>
          </li>
          <li><strong>Programmer Setup:</strong>
            <ul>
              <li>Select correct manufacturer and model</li>
              <li>Place programming head over device</li>
              <li>Establish telemetry communication</li>
            </ul>
          </li>
          <li><strong>Data Review:</strong>
            <ul>
              <li>Battery status and longevity</li>
              <li>Lead impedances</li>
              <li>Sensing and pacing thresholds</li>
              <li>Pacing percentages</li>
              <li>Arrhythmia episodes</li>
              <li>Stored electrograms (EGMs)</li>
            </ul>
          </li>
        </ol>
        
        <h3>Magnet Application</h3>
        <p>Placing a magnet over the pacemaker:</p>
        <ul>
          <li>Temporarily suspends sensing function</li>
          <li>Causes asynchronous pacing at magnet rate (typically 85 bpm)</li>
          <li>Used for:
            <ul>
              <li>Emergency pacing in sensing failure</li>
              <li>Preventing inappropriate inhibition during surgery</li>
              <li>Quick battery status check (rate decreases as battery depletes)</li>
            </ul>
          </li>
        </ul>
        
        <h3>Troubleshooting Common Issues</h3>
        <table class="data-table">
          <thead>
            <tr>
              <th>Problem</th>
              <th>Possible Causes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Loss of Capture</td>
              <td>Lead dislodgement, exit block, battery depletion</td>
              <td>Check thresholds, lead position, increase output</td>
            </tr>
            <tr>
              <td>Undersensing</td>
              <td>Low intrinsic signal, lead issues, sensitivity too low</td>
              <td>Increase sensitivity, check lead integrity</td>
            </tr>
            <tr>
              <td>Oversensing</td>
              <td>Sensitivity too high, EMI, lead fracture</td>
              <td>Decrease sensitivity, check for EMI sources</td>
            </tr>
            <tr>
              <td>High Impedance</td>
              <td>Lead fracture, loose connection</td>
              <td>Check connections, may need lead replacement</td>
            </tr>
            <tr>
              <td>Low Impedance</td>
              <td>Insulation breach, lead perforation</td>
              <td>Imaging studies, possible lead revision</td>
            </tr>
          </tbody>
        </table>
        
        <div class="warning-box">
          <h4>⚠️ Safety Considerations</h4>
          <ul>
            <li>Always verify pacemaker dependency before making changes</li>
            <li>Have external pacing available for pacemaker-dependent patients</li>
            <li>Document all parameter changes and patient response</li>
            <li>Educate patients about device precautions and follow-up schedule</li>
          </ul>
        </div>
      `
    },
    {
      id: 'scenarios',
      title: 'Clinical Scenarios',
      content: `
        <h2>Common Clinical Scenarios</h2>
        
        <h3>Scenario 1: Routine Follow-up</h3>
        <div class="scenario-box">
          <p><strong>Patient:</strong> 75-year-old with DDD pacemaker for complete heart block, implanted 3 years ago</p>
          <p><strong>Findings:</strong></p>
          <ul>
            <li>Battery voltage: 2.7V (good)</li>
            <li>Atrial lead impedance: 450Ω (normal)</li>
            <li>Ventricular lead impedance: 520Ω (normal)</li>
            <li>Ventricular pacing: 95%</li>
            <li>No arrhythmia episodes</li>
          </ul>
          <p><strong>Assessment:</strong> Device functioning normally. High ventricular pacing expected with complete heart block. Schedule next follow-up in 6 months.</p>
        </div>
        
        <h3>Scenario 2: Battery Depletion</h3>
        <div class="scenario-box">
          <p><strong>Patient:</strong> 68-year-old with VVI pacemaker, implanted 8 years ago, presenting for routine check</p>
          <p><strong>Findings:</strong></p>
          <ul>
            <li>Battery voltage: 2.3V (ERI - Elective Replacement Indicator)</li>
            <li>Magnet rate: 65 bpm (decreased from 85 bpm)</li>
            <li>Estimated longevity: 3-6 months</li>
            <li>Lead parameters stable</li>
          </ul>
          <p><strong>Assessment:</strong> Device at elective replacement indicator. Schedule generator replacement within 3 months. Increase follow-up frequency to monthly.</p>
        </div>
        
        <h3>Scenario 3: Lead Problem</h3>
        <div class="scenario-box">
          <p><strong>Patient:</strong> 62-year-old reports intermittent palpitations and dizziness</p>
          <p><strong>Findings:</strong></p>
          <ul>
            <li>Ventricular lead impedance: 2500Ω (high - normal <1500Ω)</li>
            <li>Intermittent loss of capture</li>
            <li>High pacing thresholds</li>
            <li>Chest X-ray shows lead fracture</li>
          </ul>
          <p><strong>Assessment:</strong> Ventricular lead fracture. Requires lead revision or replacement. Temporary increase in pacing output as bridge to surgery.</p>
        </div>
        
        <h3>Scenario 4: Mode Switch Episodes</h3>
        <div class="scenario-box">
          <p><strong>Patient:</strong> 70-year-old with DDD pacemaker, mode switch feature enabled</p>
          <p><strong>Findings:</strong></p>
          <ul>
            <li>15 mode switch episodes in past month</li>
            <li>Episodes lasting 2-45 minutes</li>
            <li>Stored EGMs show atrial fibrillation</li>
            <li>Patient reports occasional palpitations</li>
          </ul>
          <p><strong>Assessment:</strong> Paroxysmal atrial fibrillation. Mode switch functioning appropriately. Consider anticoagulation, rate control, and possible ablation therapy.</p>
        </div>
        
        <div class="info-box">
          <h4>🎯 Key Takeaways</h4>
          <ul>
            <li>Regular interrogation is essential for early problem detection</li>
            <li>Trending data over time reveals important patterns</li>
            <li>High pacing percentages may indicate underlying conduction issues</li>
            <li>Mode switch episodes can reveal previously undiagnosed arrhythmias</li>
            <li>Lead problems require prompt attention to prevent complications</li>
          </ul>
        </div>
      `
    },
    {
      id: 'quiz',
      title: 'Knowledge Check',
      questions: [
        {
          id: 1,
          question: 'What does the first letter in the NBG pacing code represent?',
          options: [
            'Chamber(s) paced',
            'Chamber(s) sensed',
            'Response to sensing',
            'Rate modulation'
          ],
          correctAnswer: 0,
          explanation: 'The first letter indicates which chamber(s) are paced: A (atrium), V (ventricle), D (dual), or O (none).'
        },
        {
          id: 2,
          question: 'What is the typical normal range for ventricular lead impedance?',
          options: [
            '50-150 Ω',
            '200-1500 Ω',
            '1500-3000 Ω',
            '3000-5000 Ω'
          ],
          correctAnswer: 1,
          explanation: 'Normal lead impedance is typically 200-1500 Ω. Values outside this range may indicate lead problems such as fracture (high) or insulation breach (low).'
        },
        {
          id: 3,
          question: 'What happens when a magnet is placed over a pacemaker?',
          options: [
            'The device turns off completely',
            'It switches to asynchronous pacing at magnet rate',
            'It increases the pacing rate to maximum',
            'It downloads stored data wirelessly'
          ],
          correctAnswer: 1,
          explanation: 'Magnet application causes the pacemaker to pace asynchronously (without sensing) at a predetermined magnet rate, typically around 85 bpm.'
        },
        {
          id: 4,
          question: 'Which pacing mode is most appropriate for a patient with chronic atrial fibrillation and complete heart block?',
          options: [
            'AAI',
            'VVI',
            'DDD',
            'VDD'
          ],
          correctAnswer: 1,
          explanation: 'VVI mode is appropriate for chronic atrial fibrillation because there is no organized atrial activity to track. It paces and senses only the ventricle.'
        },
        {
          id: 5,
          question: 'What does a battery voltage below 2.4V typically indicate?',
          options: [
            'Normal battery status',
            'Battery fully charged',
            'Elective replacement indicator (ERI)',
            'Immediate device failure'
          ],
          correctAnswer: 2,
          explanation: 'Battery voltage <2.4V indicates the elective replacement indicator (ERI), meaning the device should be replaced within 3-6 months.'
        },
        {
          id: 6,
          question: 'What is the purpose of the AV delay parameter?',
          options: [
            'Time between atrial and ventricular pacing',
            'Delay before sensing begins',
            'Time to charge the capacitor',
            'Interval between pacing pulses'
          ],
          correctAnswer: 0,
          explanation: 'The AV delay is the programmed time interval between atrial and ventricular pacing, mimicking the natural PR interval (typically 120-250 ms).'
        },
        {
          id: 7,
          question: 'What does "loss of capture" mean?',
          options: [
            'The device cannot sense intrinsic beats',
            'The pacing stimulus fails to depolarize the heart',
            'The battery is depleted',
            'The lead impedance is too high'
          ],
          correctAnswer: 1,
          explanation: 'Loss of capture occurs when the pacing stimulus is delivered but fails to depolarize the myocardium and produce a contraction.'
        },
        {
          id: 8,
          question: 'What is the primary advantage of rate-responsive pacing?',
          options: [
            'Extends battery life',
            'Prevents arrhythmias',
            'Adjusts heart rate based on activity level',
            'Improves lead longevity'
          ],
          correctAnswer: 2,
          explanation: 'Rate-responsive pacing uses sensors (accelerometer, minute ventilation) to detect physical activity and automatically adjust the pacing rate to meet metabolic demands.'
        }
      ]
    }
  ]
};

// Made with Bob


export default pacemakerContent;
