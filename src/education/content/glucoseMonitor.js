/**
 * glucoseMonitor.js
 * Educational content for Continuous Glucose Monitor device
 */

export default {
  id: 'glucoseMonitor',
  title: 'Continuous Glucose Monitor',
  icon: '📊',
  description: 'Learn about continuous glucose monitoring for diabetes management',
  
  sections: [
    {
      id: 'overview',
      title: 'What is a Continuous Glucose Monitor?',
      duration: '5 min',
      content: `
        <h3>Introduction to CGM Technology</h3>
        <p>A Continuous Glucose Monitor (CGM) is a wearable device that tracks blood glucose levels throughout the day and night. Unlike traditional finger-stick testing, CGMs provide:</p>
        <ul>
          <li><strong>Real-time readings</strong> - Updated every 1-5 minutes</li>
          <li><strong>Trend information</strong> - Shows if glucose is rising, falling, or stable</li>
          <li><strong>Alerts and alarms</strong> - Warns of high or low glucose levels</li>
          <li><strong>Historical data</strong> - Tracks patterns over days and weeks</li>
        </ul>
        
        <h3>Who Uses CGMs?</h3>
        <ul>
          <li><strong>Type 1 Diabetes:</strong> Essential for insulin management</li>
          <li><strong>Type 2 Diabetes:</strong> Helps optimize treatment</li>
          <li><strong>Gestational Diabetes:</strong> Monitors glucose during pregnancy</li>
          <li><strong>Pre-diabetes:</strong> Tracks lifestyle intervention effectiveness</li>
        </ul>
        
        <div class="info-box">
          <strong>💡 Key Benefit:</strong> CGMs help patients see how food, exercise, stress, and medication affect their glucose levels in real-time.
        </div>
      `
    },
    
    {
      id: 'how-it-works',
      title: 'How CGM Works',
      duration: '6 min',
      content: `
        <h3>CGM Components</h3>
        
        <div class="component-card">
          <h4>1. Sensor</h4>
          <p>A tiny electrode inserted under the skin (usually on the abdomen or arm) that measures glucose in interstitial fluid.</p>
          <ul>
            <li>Typically lasts 7-14 days</li>
            <li>Measures glucose every 1-5 minutes</li>
            <li>Water-resistant for showering/swimming</li>
          </ul>
        </div>
        
        <div class="component-card">
          <h4>2. Transmitter</h4>
          <p>Attaches to the sensor and wirelessly sends glucose data to the receiver or smartphone.</p>
          <ul>
            <li>Battery-powered (rechargeable or disposable)</li>
            <li>Bluetooth connectivity</li>
            <li>Range typically 20 feet</li>
          </ul>
        </div>
        
        <div class="component-card">
          <h4>3. Receiver/Display</h4>
          <p>Shows current glucose level, trend arrows, and historical data.</p>
          <ul>
            <li>Dedicated device or smartphone app</li>
            <li>Customizable alerts and alarms</li>
            <li>Data sharing capabilities</li>
          </ul>
        </div>
        
        <h3>Measurement Process</h3>
        <ol>
          <li>Sensor measures glucose in interstitial fluid (not blood)</li>
          <li>Reading lags blood glucose by 5-15 minutes</li>
          <li>Transmitter sends data wirelessly</li>
          <li>Display shows current value and trend</li>
        </ol>
        
        <div class="warning-box">
          <strong>⚠️ Important:</strong> CGM readings may differ from finger-stick blood glucose, especially during rapid changes. Always confirm with finger-stick before making treatment decisions.
        </div>
      `
    },
    
    {
      id: 'glucose-ranges',
      title: 'Understanding Glucose Ranges',
      duration: '8 min',
      content: `
        <h3>Target Glucose Ranges</h3>
        
        <div class="range-card normal">
          <h4>🟢 Target Range: 70-180 mg/dL</h4>
          <p><strong>Goal:</strong> Spend as much time as possible in this range</p>
          <ul>
            <li>Ideal: >70% of time in range</li>
            <li>Good glycemic control</li>
            <li>Reduced risk of complications</li>
          </ul>
        </div>
        
        <div class="range-card low">
          <h4>🔴 Hypoglycemia: <70 mg/dL</h4>
          <p><strong>Symptoms:</strong> Shakiness, sweating, confusion, rapid heartbeat</p>
          <p><strong>Action:</strong></p>
          <ul>
            <li>Consume 15g fast-acting carbs (juice, glucose tablets)</li>
            <li>Recheck in 15 minutes</li>
            <li>Repeat if still low</li>
          </ul>
          <p><strong>Severe (<54 mg/dL):</strong> Immediate treatment required, may need assistance</p>
        </div>
        
        <div class="range-card high">
          <h4>🟡 Hyperglycemia: >180 mg/dL</h4>
          <p><strong>Symptoms:</strong> Increased thirst, frequent urination, fatigue, blurred vision</p>
          <p><strong>Action:</strong></p>
          <ul>
            <li>Check for ketones if >250 mg/dL</li>
            <li>Drink water</li>
            <li>Consider insulin correction (per provider guidance)</li>
            <li>Light physical activity if no ketones</li>
          </ul>
          <p><strong>Very High (>250 mg/dL):</strong> Contact healthcare provider</p>
        </div>
        
        <h3>Time in Range (TIR) Goals</h3>
        <table class="tir-table">
          <tr>
            <th>Category</th>
            <th>Target</th>
            <th>Clinical Significance</th>
          </tr>
          <tr>
            <td>Time in Range (70-180)</td>
            <td>>70%</td>
            <td>Good control</td>
          </tr>
          <tr>
            <td>Time Below Range (<70)</td>
            <td><4%</td>
            <td>Minimize hypoglycemia risk</td>
          </tr>
          <tr>
            <td>Time Above Range (>180)</td>
            <td><25%</td>
            <td>Reduce complication risk</td>
          </tr>
        </table>
        
        <div class="info-box">
          <strong>💡 Clinical Pearl:</strong> Time in Range is often more important than average glucose (A1C) because it shows glucose stability and reduces both highs and lows.
        </div>
      `
    },
    
    {
      id: 'trend-arrows',
      title: 'Reading Trend Arrows',
      duration: '7 min',
      content: `
        <h3>CGM Trend Arrows Explained</h3>
        <p>Trend arrows show the direction and speed of glucose changes. Understanding these is crucial for proactive diabetes management.</p>
        
        <div class="trend-card">
          <h4>↑ Rising Slowly</h4>
          <p><strong>Rate:</strong> 1-2 mg/dL per minute</p>
          <p><strong>Meaning:</strong> Glucose increasing gradually</p>
          <p><strong>Action:</strong> Monitor, may need small insulin correction</p>
        </div>
        
        <div class="trend-card">
          <h4>↑↑ Rising Quickly</h4>
          <p><strong>Rate:</strong> 2-3 mg/dL per minute</p>
          <p><strong>Meaning:</strong> Rapid glucose increase</p>
          <p><strong>Action:</strong> Consider insulin correction, check for missed dose or large meal</p>
        </div>
        
        <div class="trend-card">
          <h4>→ Stable</h4>
          <p><strong>Rate:</strong> <1 mg/dL per minute</p>
          <p><strong>Meaning:</strong> Glucose relatively steady</p>
          <p><strong>Action:</strong> Continue current management</p>
        </div>
        
        <div class="trend-card">
          <h4>↓ Falling Slowly</h4>
          <p><strong>Rate:</strong> 1-2 mg/dL per minute</p>
          <p><strong>Meaning:</strong> Glucose decreasing gradually</p>
          <p><strong>Action:</strong> Monitor closely, may need snack if approaching low range</p>
        </div>
        
        <div class="trend-card">
          <h4>↓↓ Falling Quickly</h4>
          <p><strong>Rate:</strong> 2-3 mg/dL per minute</p>
          <p><strong>Meaning:</strong> Rapid glucose decrease</p>
          <p><strong>Action:</strong> Consume fast-acting carbs immediately, even if not yet low</p>
        </div>
        
        <h3>Practical Examples</h3>
        <div class="example-box">
          <strong>Example 1:</strong> Glucose 150 mg/dL with ↑↑
          <p>In 30 minutes, glucose could be 210+ mg/dL. Consider insulin correction now.</p>
        </div>
        
        <div class="example-box">
          <strong>Example 2:</strong> Glucose 90 mg/dL with ↓↓
          <p>In 15 minutes, glucose could be below 60 mg/dL. Treat with 15g carbs immediately.</p>
        </div>
        
        <div class="warning-box">
          <strong>⚠️ Critical:</strong> Always treat based on the trend arrow, not just the current number. A glucose of 120 mg/dL with ↓↓ requires immediate action!
        </div>
      `
    },
    
    {
      id: 'patterns',
      title: 'Recognizing Glucose Patterns',
      duration: '10 min',
      content: `
        <h3>Common Glucose Patterns</h3>
        
        <div class="pattern-card">
          <h4>1. Dawn Phenomenon</h4>
          <p><strong>Pattern:</strong> Glucose rises in early morning (4-8 AM)</p>
          <p><strong>Cause:</strong> Hormonal changes (cortisol, growth hormone)</p>
          <p><strong>Management:</strong></p>
          <ul>
            <li>Adjust evening insulin timing or dose</li>
            <li>Consider bedtime snack with protein</li>
            <li>Exercise in evening</li>
          </ul>
        </div>
        
        <div class="pattern-card">
          <h4>2. Post-Meal Spikes</h4>
          <p><strong>Pattern:</strong> High glucose 1-2 hours after eating</p>
          <p><strong>Cause:</strong> Insufficient insulin or rapid-absorbing carbs</p>
          <p><strong>Management:</strong></p>
          <ul>
            <li>Take insulin 15-20 minutes before meals</li>
            <li>Choose lower glycemic index foods</li>
            <li>Adjust insulin-to-carb ratio</li>
          </ul>
        </div>
        
        <div class="pattern-card">
          <h4>3. Overnight Lows</h4>
          <p><strong>Pattern:</strong> Hypoglycemia during sleep</p>
          <p><strong>Cause:</strong> Too much evening insulin or insufficient bedtime snack</p>
          <p><strong>Management:</strong></p>
          <ul>
            <li>Reduce evening insulin dose</li>
            <li>Eat bedtime snack with protein and fat</li>
            <li>Set CGM low alert for nighttime</li>
          </ul>
        </div>
        
        <div class="pattern-card">
          <h4>4. Exercise-Related Changes</h4>
          <p><strong>Pattern:</strong> Glucose drops during or after exercise</p>
          <p><strong>Cause:</strong> Increased insulin sensitivity and glucose uptake</p>
          <p><strong>Management:</strong></p>
          <ul>
            <li>Reduce insulin before exercise</li>
            <li>Consume carbs before/during activity</li>
            <li>Monitor for delayed lows (up to 24 hours)</li>
          </ul>
        </div>
        
        <h3>Using CGM Data to Identify Patterns</h3>
        <ol>
          <li><strong>Review daily graphs:</strong> Look for recurring highs/lows at specific times</li>
          <li><strong>Check weekly overlay:</strong> See if patterns repeat on certain days</li>
          <li><strong>Analyze time in range:</strong> Identify which time periods need improvement</li>
          <li><strong>Correlate with activities:</strong> Note meals, exercise, stress, illness</li>
        </ol>
        
        <div class="info-box">
          <strong>💡 Pro Tip:</strong> Keep a log of meals, activities, and insulin doses alongside CGM data to identify patterns and optimize management.
        </div>
      `
    },
    
    {
      id: 'quiz',
      title: 'Knowledge Check',
      duration: '10 min',
      questions: [
        {
          question: 'What is the target glucose range for most people with diabetes?',
          options: [
            '50-100 mg/dL',
            '70-180 mg/dL',
            '100-200 mg/dL',
            '80-120 mg/dL'
          ],
          correct: 1,
          explanation: 'The standard target range is 70-180 mg/dL, with a goal of spending >70% of time in this range.'
        },
        {
          question: 'How often does a CGM typically update glucose readings?',
          options: [
            'Every 30 minutes',
            'Every 15 minutes',
            'Every 1-5 minutes',
            'Every hour'
          ],
          correct: 2,
          explanation: 'CGMs provide readings every 1-5 minutes, giving near real-time glucose monitoring.'
        },
        {
          question: 'What does a ↓↓ (double down arrow) trend indicate?',
          options: [
            'Glucose is stable',
            'Glucose is falling slowly',
            'Glucose is falling rapidly (2-3 mg/dL per minute)',
            'Glucose is rising'
          ],
          correct: 2,
          explanation: 'Double down arrows mean glucose is falling rapidly at 2-3 mg/dL per minute. Immediate treatment is needed even if not yet low.'
        },
        {
          question: 'At what glucose level is hypoglycemia defined?',
          options: [
            'Below 100 mg/dL',
            'Below 80 mg/dL',
            'Below 70 mg/dL',
            'Below 60 mg/dL'
          ],
          correct: 2,
          explanation: 'Hypoglycemia is defined as glucose below 70 mg/dL. Severe hypoglycemia is below 54 mg/dL.'
        },
        {
          question: 'What is the "Dawn Phenomenon"?',
          options: [
            'Low glucose in the morning',
            'High glucose after breakfast',
            'Rising glucose in early morning (4-8 AM)',
            'Stable glucose throughout the night'
          ],
          correct: 2,
          explanation: 'Dawn phenomenon is a rise in glucose in the early morning hours due to hormonal changes (cortisol, growth hormone).'
        },
        {
          question: 'What is the recommended Time in Range (TIR) goal?',
          options: [
            'Greater than 50%',
            'Greater than 60%',
            'Greater than 70%',
            'Greater than 90%'
          ],
          correct: 2,
          explanation: 'The goal is to spend >70% of time in the target range (70-180 mg/dL) for good glycemic control.'
        },
        {
          question: 'Why might CGM readings differ from finger-stick blood glucose?',
          options: [
            'CGM is always inaccurate',
            'CGM measures interstitial fluid, which lags blood glucose by 5-15 minutes',
            'Finger-stick is always wrong',
            'There should be no difference'
          ],
          correct: 1,
          explanation: 'CGM measures glucose in interstitial fluid, which lags behind blood glucose by 5-15 minutes, especially during rapid changes.'
        },
        {
          question: 'If glucose is 120 mg/dL with ↓↓ arrows, what should you do?',
          options: [
            'Nothing, glucose is in range',
            'Wait and see what happens',
            'Treat immediately with fast-acting carbs',
            'Take insulin'
          ],
          correct: 2,
          explanation: 'Even though 120 mg/dL is in range, the rapid fall (↓↓) means glucose could drop below 70 mg/dL soon. Treat proactively with 15g carbs.'
        }
      ]
    }
  ],
  
  practiceScenarios: [
    {
      id: 'normal',
      title: 'Normal Day',
      description: 'Practice monitoring stable glucose levels with normal meals and activity',
      difficulty: 'beginner'
    },
    {
      id: 'diabetic',
      title: 'Diabetic Pattern',
      description: 'Recognize typical diabetic glucose patterns with post-meal spikes',
      difficulty: 'intermediate'
    },
    {
      id: 'hypoglycemic',
      title: 'Hypoglycemic Events',
      description: 'Identify and respond to low glucose episodes',
      difficulty: 'intermediate'
    },
    {
      id: 'hyperglycemic',
      title: 'Hyperglycemic Pattern',
      description: 'Manage persistently elevated glucose levels',
      difficulty: 'advanced'
    }
  ]
};

// Made with Bob
