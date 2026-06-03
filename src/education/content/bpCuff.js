/**
 * bpCuff.js
 * Educational content for Blood Pressure Cuff device
 */

export default {
  id: 'bpCuff',
  title: 'Blood Pressure Cuff',
  icon: '🩺',
  description: 'Learn about blood pressure measurement and interpretation',
  
  sections: [
    {
      id: 'overview',
      title: 'What is Blood Pressure?',
      duration: '5 min',
      content: `
        <h3>Understanding Blood Pressure</h3>
        <p>Blood pressure (BP) is the force of blood pushing against artery walls as the heart pumps. It's one of the most important vital signs and a key indicator of cardiovascular health.</p>
        
        <h4>Two Numbers Explained</h4>
        <div class="bp-number-card">
          <h5>Systolic Pressure (Top Number)</h5>
          <p>The pressure when the heart contracts and pumps blood</p>
          <ul>
            <li>Represents maximum pressure in arteries</li>
            <li>Normal: Less than 120 mmHg</li>
            <li>Higher number of the two</li>
          </ul>
        </div>
        
        <div class="bp-number-card">
          <h5>Diastolic Pressure (Bottom Number)</h5>
          <p>The pressure when the heart relaxes between beats</p>
          <ul>
            <li>Represents minimum pressure in arteries</li>
            <li>Normal: Less than 80 mmHg</li>
            <li>Lower number of the two</li>
          </ul>
        </div>
        
        <h3>Why Blood Pressure Matters</h3>
        <ul>
          <li><strong>Cardiovascular risk:</strong> High BP damages arteries and organs</li>
          <li><strong>Stroke prevention:</strong> Controlling BP reduces stroke risk by 40%</li>
          <li><strong>Heart disease:</strong> Hypertension is a major risk factor</li>
          <li><strong>Kidney health:</strong> High BP can damage kidneys</li>
          <li><strong>Overall mortality:</strong> BP control improves life expectancy</li>
        </ul>
        
        <div class="info-box">
          <strong>💡 Key Fact:</strong> Nearly half of adults have high blood pressure, but many don't know it because hypertension often has no symptoms - it's called the "silent killer."
        </div>
      `
    },
    
    {
      id: 'how-it-works',
      title: 'How BP Measurement Works',
      duration: '7 min',
      content: `
        <h3>Oscillometric Method</h3>
        <p>Modern automated BP cuffs use the oscillometric method to measure blood pressure:</p>
        
        <h4>Measurement Process</h4>
        <ol>
          <li><strong>Inflation Phase:</strong>
            <ul>
              <li>Cuff inflates to pressure above systolic</li>
              <li>Temporarily stops blood flow in artery</li>
              <li>Typically inflates to 160-180 mmHg</li>
            </ul>
          </li>
          
          <li><strong>Deflation Phase:</strong>
            <ul>
              <li>Cuff slowly releases pressure</li>
              <li>Sensor detects oscillations (pulsations) in artery</li>
              <li>Oscillations increase, peak, then decrease</li>
            </ul>
          </li>
          
          <li><strong>Calculation Phase:</strong>
            <ul>
              <li>Algorithm analyzes oscillation pattern</li>
              <li>Determines systolic and diastolic pressures</li>
              <li>Calculates mean arterial pressure (MAP)</li>
            </ul>
          </li>
        </ol>
        
        <h3>Cuff Components</h3>
        <div class="component-card">
          <h4>Inflatable Bladder</h4>
          <p>Rubber bladder inside fabric cuff that inflates with air</p>
        </div>
        
        <div class="component-card">
          <h4>Pressure Sensor</h4>
          <p>Detects pressure changes and arterial pulsations</p>
        </div>
        
        <div class="component-card">
          <h4>Pump</h4>
          <p>Inflates the cuff to occlude the artery</p>
        </div>
        
        <div class="component-card">
          <h4>Valve</h4>
          <p>Controls deflation rate for accurate measurement</p>
        </div>
        
        <h3>Proper Cuff Sizing</h3>
        <table class="cuff-size-table">
          <tr>
            <th>Arm Circumference</th>
            <th>Cuff Size</th>
          </tr>
          <tr>
            <td>22-26 cm</td>
            <td>Small Adult</td>
          </tr>
          <tr>
            <td>27-34 cm</td>
            <td>Adult</td>
          </tr>
          <tr>
            <td>35-44 cm</td>
            <td>Large Adult</td>
          </tr>
          <tr>
            <td>45-52 cm</td>
            <td>Adult Thigh</td>
          </tr>
        </table>
        
        <div class="warning-box">
          <strong>⚠️ Critical:</strong> Wrong cuff size leads to inaccurate readings. Too small = falsely high BP; too large = falsely low BP.
        </div>
      `
    },
    
    {
      id: 'bp-categories',
      title: 'Blood Pressure Categories',
      duration: '8 min',
      content: `
        <h3>AHA/ACC Blood Pressure Guidelines</h3>
        
        <div class="bp-category normal">
          <h4>🟢 Normal</h4>
          <p><strong>Systolic:</strong> Less than 120 mmHg</p>
          <p><strong>Diastolic:</strong> Less than 80 mmHg</p>
          <p><strong>Action:</strong> Maintain healthy lifestyle</p>
          <ul>
            <li>Regular exercise</li>
            <li>Healthy diet (DASH diet)</li>
            <li>Maintain healthy weight</li>
            <li>Limit sodium and alcohol</li>
          </ul>
        </div>
        
        <div class="bp-category elevated">
          <h4>🟡 Elevated</h4>
          <p><strong>Systolic:</strong> 120-129 mmHg</p>
          <p><strong>Diastolic:</strong> Less than 80 mmHg</p>
          <p><strong>Action:</strong> Lifestyle modifications to prevent progression</p>
          <ul>
            <li>Increase physical activity</li>
            <li>Reduce sodium intake</li>
            <li>Lose weight if overweight</li>
            <li>Monitor BP regularly</li>
          </ul>
        </div>
        
        <div class="bp-category stage1">
          <h4>🟠 Stage 1 Hypertension</h4>
          <p><strong>Systolic:</strong> 130-139 mmHg OR</p>
          <p><strong>Diastolic:</strong> 80-89 mmHg</p>
          <p><strong>Action:</strong> Lifestyle changes + possible medication</p>
          <ul>
            <li>Assess cardiovascular risk</li>
            <li>Consider medication if high risk</li>
            <li>Aggressive lifestyle modifications</li>
            <li>Follow-up in 3-6 months</li>
          </ul>
        </div>
        
        <div class="bp-category stage2">
          <h4>🔴 Stage 2 Hypertension</h4>
          <p><strong>Systolic:</strong> 140+ mmHg OR</p>
          <p><strong>Diastolic:</strong> 90+ mmHg</p>
          <p><strong>Action:</strong> Medication + lifestyle changes</p>
          <ul>
            <li>Start antihypertensive medication</li>
            <li>Often requires 2+ medications</li>
            <li>Intensive lifestyle modifications</li>
            <li>Follow-up in 1 month</li>
          </ul>
        </div>
        
        <div class="bp-category crisis">
          <h4>🚨 Hypertensive Crisis</h4>
          <p><strong>Systolic:</strong> 180+ mmHg AND/OR</p>
          <p><strong>Diastolic:</strong> 120+ mmHg</p>
          <p><strong>Action:</strong> IMMEDIATE medical attention</p>
          <ul>
            <li>Call 911 or go to ER</li>
            <li>Risk of organ damage</li>
            <li>May need IV medications</li>
            <li>Hospital admission likely</li>
          </ul>
        </div>
        
        <h3>Hypotension (Low Blood Pressure)</h3>
        <p><strong>Definition:</strong> Systolic <90 mmHg OR Diastolic <60 mmHg</p>
        <p><strong>Symptoms:</strong> Dizziness, fainting, fatigue, nausea, blurred vision</p>
        <p><strong>Causes:</strong></p>
        <ul>
          <li>Dehydration</li>
          <li>Blood loss</li>
          <li>Heart problems</li>
          <li>Medications</li>
          <li>Severe infection (sepsis)</li>
        </ul>
        
        <div class="info-box">
          <strong>💡 Remember:</strong> One high reading doesn't mean hypertension. Diagnosis requires multiple elevated readings on different occasions.
        </div>
      `
    },
    
    {
      id: 'measurement-technique',
      title: 'Proper Measurement Technique',
      duration: '7 min',
      content: `
        <h3>Steps for Accurate BP Measurement</h3>
        
        <h4>Patient Preparation (5 minutes before)</h4>
        <ol>
          <li><strong>Rest:</strong> Sit quietly for 5 minutes</li>
          <li><strong>Empty bladder:</strong> Full bladder can raise BP</li>
          <li><strong>No caffeine:</strong> Avoid 30 minutes before</li>
          <li><strong>No smoking:</strong> Avoid 30 minutes before</li>
          <li><strong>No talking:</strong> During measurement</li>
        </ol>
        
        <h4>Positioning</h4>
        <ul>
          <li><strong>Seated:</strong> Back supported, feet flat on floor</li>
          <li><strong>Arm position:</strong> Supported at heart level</li>
          <li><strong>Legs:</strong> Uncrossed</li>
          <li><strong>Relaxed:</strong> Not tense or anxious</li>
        </ul>
        
        <h4>Cuff Application</h4>
        <ol>
          <li>Select appropriate cuff size</li>
          <li>Place on bare arm (remove tight clothing)</li>
          <li>Position cuff 1 inch above elbow crease</li>
          <li>Center bladder over brachial artery</li>
          <li>Ensure snug but not too tight (2 fingers fit under)</li>
        </ol>
        
        <h4>Taking the Measurement</h4>
        <ol>
          <li>Start measurement</li>
          <li>Remain still and quiet</li>
          <li>Wait for cuff to inflate and deflate</li>
          <li>Record the reading</li>
          <li>Wait 1-2 minutes before repeat measurement</li>
        </ol>
        
        <h3>Common Errors and Solutions</h3>
        <table class="error-table">
          <tr>
            <th>Error</th>
            <th>Effect</th>
            <th>Solution</th>
          </tr>
          <tr>
            <td>Arm not at heart level</td>
            <td>±2 mmHg per inch</td>
            <td>Support arm at heart level</td>
          </tr>
          <tr>
            <td>Talking during measurement</td>
            <td>+10-15 mmHg</td>
            <td>Remain silent</td>
          </tr>
          <tr>
            <td>Full bladder</td>
            <td>+10-15 mmHg</td>
            <td>Empty bladder first</td>
          </tr>
          <tr>
            <td>Legs crossed</td>
            <td>+2-8 mmHg</td>
            <td>Feet flat on floor</td>
          </tr>
          <tr>
            <td>Back unsupported</td>
            <td>+6-10 mmHg</td>
            <td>Support back in chair</td>
          </tr>
          <tr>
            <td>Wrong cuff size</td>
            <td>±5-10 mmHg</td>
            <td>Use correct size</td>
          </tr>
        </table>
        
        <h3>When to Measure</h3>
        <ul>
          <li><strong>Morning:</strong> Before medications, after waking</li>
          <li><strong>Evening:</strong> Before dinner or bedtime</li>
          <li><strong>Consistency:</strong> Same time each day</li>
          <li><strong>Multiple readings:</strong> Take 2-3 readings, average them</li>
        </ul>
        
        <div class="warning-box">
          <strong>⚠️ White Coat Hypertension:</strong> BP may be higher in medical settings due to anxiety. Home monitoring provides more accurate assessment.
        </div>
      `
    },
    
    {
      id: 'interpretation',
      title: 'Interpreting BP Readings',
      duration: '8 min',
      content: `
        <h3>Understanding Your Numbers</h3>
        
        <h4>Mean Arterial Pressure (MAP)</h4>
        <p><strong>Formula:</strong> MAP = Diastolic + (Systolic - Diastolic) / 3</p>
        <p><strong>Normal:</strong> 70-100 mmHg</p>
        <p><strong>Significance:</strong> Average pressure in arteries during one cardiac cycle</p>
        <ul>
          <li>MAP <60: Inadequate organ perfusion</li>
          <li>MAP 65-70: Minimum for organ perfusion</li>
          <li>MAP >100: Increased cardiovascular risk</li>
        </ul>
        
        <h4>Pulse Pressure</h4>
        <p><strong>Formula:</strong> Pulse Pressure = Systolic - Diastolic</p>
        <p><strong>Normal:</strong> 40-60 mmHg</p>
        <p><strong>Significance:</strong> Reflects arterial stiffness</p>
        <ul>
          <li>Low (<40): May indicate heart failure or shock</li>
          <li>High (>60): Indicates stiff arteries, increased cardiovascular risk</li>
        </ul>
        
        <h3>BP Patterns to Recognize</h3>
        
        <div class="pattern-card">
          <h4>Isolated Systolic Hypertension</h4>
          <p><strong>Pattern:</strong> High systolic (≥130), normal diastolic (<80)</p>
          <p><strong>Common in:</strong> Older adults</p>
          <p><strong>Cause:</strong> Arterial stiffness with aging</p>
          <p><strong>Risk:</strong> Increased stroke and heart disease risk</p>
        </div>
        
        <div class="pattern-card">
          <h4>Isolated Diastolic Hypertension</h4>
          <p><strong>Pattern:</strong> Normal systolic (<130), high diastolic (≥80)</p>
          <p><strong>Common in:</strong> Younger adults</p>
          <p><strong>Cause:</strong> Increased vascular resistance</p>
          <p><strong>Risk:</strong> May progress to combined hypertension</p>
        </div>
        
        <div class="pattern-card">
          <h4>Orthostatic Hypotension</h4>
          <p><strong>Pattern:</strong> BP drops when standing</p>
          <p><strong>Definition:</strong> ≥20 mmHg systolic or ≥10 mmHg diastolic drop</p>
          <p><strong>Symptoms:</strong> Dizziness, lightheadedness, fainting</p>
          <p><strong>Causes:</strong> Dehydration, medications, autonomic dysfunction</p>
        </div>
        
        <h3>BP Variability</h3>
        <p>Blood pressure naturally varies throughout the day:</p>
        <ul>
          <li><strong>Circadian rhythm:</strong> Lower during sleep, higher in morning</li>
          <li><strong>Activity:</strong> Increases with exercise, stress</li>
          <li><strong>Meals:</strong> May decrease after eating</li>
          <li><strong>Temperature:</strong> Cold increases BP</li>
        </ul>
        
        <h3>Home BP Monitoring Goals</h3>
        <table class="goal-table">
          <tr>
            <th>Population</th>
            <th>Target BP</th>
          </tr>
          <tr>
            <td>General adult</td>
            <td><130/80 mmHg</td>
          </tr>
          <tr>
            <td>Diabetes</td>
            <td><130/80 mmHg</td>
          </tr>
          <tr>
            <td>Chronic kidney disease</td>
            <td><130/80 mmHg</td>
          </tr>
          <tr>
            <td>Age ≥65 years</td>
            <td><130/80 mmHg</td>
          </tr>
          <tr>
            <td>After stroke/TIA</td>
            <td><130/80 mmHg</td>
          </tr>
        </table>
        
        <div class="info-box">
          <strong>💡 Clinical Pearl:</strong> Home BP readings are typically 5-10 mmHg lower than office readings. Home BP ≥135/85 mmHg is considered elevated.
        </div>
      `
    },
    
    {
      id: 'quiz',
      title: 'Knowledge Check',
      duration: '10 min',
      questions: [
        {
          question: 'What is considered normal blood pressure?',
          options: [
            'Less than 100/60 mmHg',
            'Less than 120/80 mmHg',
            'Less than 140/90 mmHg',
            'Less than 160/100 mmHg'
          ],
          correct: 1,
          explanation: 'Normal blood pressure is less than 120/80 mmHg according to current AHA/ACC guidelines.'
        },
        {
          question: 'What does the systolic pressure (top number) represent?',
          options: [
            'Pressure when heart relaxes',
            'Pressure when heart contracts',
            'Average pressure',
            'Minimum pressure'
          ],
          correct: 1,
          explanation: 'Systolic pressure is the maximum pressure in arteries when the heart contracts and pumps blood.'
        },
        {
          question: 'Stage 2 hypertension is defined as:',
          options: [
            '120-129/<80 mmHg',
            '130-139/80-89 mmHg',
            '140+/90+ mmHg',
            '180+/120+ mmHg'
          ],
          correct: 2,
          explanation: 'Stage 2 hypertension is systolic ≥140 mmHg OR diastolic ≥90 mmHg, requiring medication and lifestyle changes.'
        },
        {
          question: 'How long should a patient rest before BP measurement?',
          options: [
            '1 minute',
            '3 minutes',
            '5 minutes',
            '10 minutes'
          ],
          correct: 2,
          explanation: 'Patients should rest quietly for 5 minutes before BP measurement for accurate results.'
        },
        {
          question: 'What is a hypertensive crisis?',
          options: [
            'BP >130/80 mmHg',
            'BP >140/90 mmHg',
            'BP >160/100 mmHg',
            'BP >180/120 mmHg'
          ],
          correct: 3,
          explanation: 'Hypertensive crisis is BP >180/120 mmHg, requiring immediate medical attention due to risk of organ damage.'
        },
        {
          question: 'What effect does talking during BP measurement have?',
          options: [
            'No effect',
            'Lowers BP by 5 mmHg',
            'Raises BP by 10-15 mmHg',
            'Makes reading more accurate'
          ],
          correct: 2,
          explanation: 'Talking during BP measurement can raise readings by 10-15 mmHg. Patients should remain silent during measurement.'
        },
        {
          question: 'What is the correct arm position for BP measurement?',
          options: [
            'Hanging at side',
            'Raised above head',
            'Supported at heart level',
            'Resting on lap'
          ],
          correct: 2,
          explanation: 'The arm should be supported at heart level. Each inch above or below heart level changes BP by ±2 mmHg.'
        },
        {
          question: 'What is orthostatic hypotension?',
          options: [
            'High BP when lying down',
            'BP drop of ≥20/10 mmHg when standing',
            'BP increase when standing',
            'Normal BP variation'
          ],
          correct: 1,
          explanation: 'Orthostatic hypotension is a drop of ≥20 mmHg systolic or ≥10 mmHg diastolic when standing, causing dizziness or fainting.'
        }
      ]
    }
  ],
  
  practiceScenarios: [
    {
      id: 'normal',
      title: 'Normal BP',
      description: 'Practice measuring and interpreting normal blood pressure',
      difficulty: 'beginner'
    },
    {
      id: 'elevated',
      title: 'Elevated BP',
      description: 'Recognize elevated blood pressure patterns',
      difficulty: 'beginner'
    },
    {
      id: 'hypertensive',
      title: 'Hypertensive Pattern',
      description: 'Identify and manage hypertension',
      difficulty: 'intermediate'
    },
    {
      id: 'hypotensive',
      title: 'Hypotensive Pattern',
      description: 'Recognize and respond to low blood pressure',
      difficulty: 'intermediate'
    }
  ]
};

// Made with Bob
