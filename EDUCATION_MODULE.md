# Educational Module Documentation

## Overview

The Educational Module transforms the Device Data Simulation Sandbox into a complete learning platform. It provides structured lessons, interactive quizzes, and progress tracking for each medical device type.

## Features

### 🎓 Learn Mode
- **Structured Lessons**: Step-by-step educational content for each device
- **Interactive Quizzes**: Test knowledge with 8 questions per device
- **Progress Tracking**: Monitor completion and quiz scores
- **Rich Content**: Text, tables, examples, and clinical scenarios

### 🎯 Practice Mode
- **Hands-on Simulation**: Practice with realistic device data
- **Annotation Tools**: Mark and analyze waveforms
- **Multiple Scenarios**: Various clinical situations to practice

## Architecture

### File Structure

```
src/education/
├── EducationManager.js          # Core education logic
├── components/
│   └── LessonViewer.js          # Lesson display component
├── content/
│   ├── patientMonitor.js        # Patient Monitor lessons
│   ├── glucoseMonitor.js        # Glucose Monitor lessons
│   ├── ecgPatch.js              # ECG Patch lessons
│   └── bpCuff.js                # BP Cuff lessons
└── styles/
    └── education.css            # Education module styles
```

### Components

#### **EducationManager**
Manages educational content, progress, and quiz functionality.

**Key Methods:**
- `loadContent(deviceType)` - Load device-specific content
- `getCurrentSection()` - Get current lesson section
- `nextSection()` / `previousSection()` - Navigate lessons
- `submitQuiz(answers)` - Grade quiz and save results
- `getProgress(deviceType)` - Get completion percentage
- `getQuizScore(deviceType)` - Get quiz results

**Storage:**
- Uses `localStorage` to persist progress and quiz scores
- Keys: `education_progress`, `education_quiz_scores`

#### **LessonViewer**
Renders educational content and handles user interactions.

**Key Methods:**
- `loadDevice(deviceType)` - Load and display device lessons
- `render()` - Render current section
- `submitQuiz()` - Handle quiz submission
- `showQuizResults(results)` - Display quiz results

**Features:**
- Section navigation with progress indicators
- Quiz rendering with multiple choice questions
- Results display with explanations
- Smooth transitions between sections

## Content Structure

Each device has educational content organized into sections:

### Section Types

1. **Overview** - Introduction to the device
2. **How It Works** - Technical explanation
3. **Clinical Information** - Normal values, ranges, interpretation
4. **Practical Skills** - Reading displays, troubleshooting
5. **Clinical Scenarios** - Real-world examples
6. **Quiz** - Knowledge assessment (8 questions)

### Content Format

```javascript
export default {
  id: 'deviceType',
  title: 'Device Name',
  icon: '🏥',
  description: 'Brief description',
  
  sections: [
    {
      id: 'section-id',
      title: 'Section Title',
      duration: '5 min',
      content: `HTML content with formatting`
    },
    {
      id: 'quiz',
      title: 'Knowledge Check',
      questions: [
        {
          question: 'Question text?',
          options: ['A', 'B', 'C', 'D'],
          correct: 1, // Index of correct answer
          explanation: 'Why this is correct'
        }
      ]
    }
  ],
  
  practiceScenarios: [
    {
      id: 'scenario-id',
      title: 'Scenario Name',
      description: 'What to practice',
      difficulty: 'beginner|intermediate|advanced'
    }
  ]
};
```

## Usage

### Switching Modes

Users can toggle between Learn and Practice modes using buttons in the header:

```javascript
// Switch to Learn Mode
app.switchToLearnMode();

// Switch to Practice Mode
app.switchToPracticeMode();
```

### Device Selection

In Learn Mode, users see a grid of available devices with:
- Device icon and name
- Progress percentage
- Quiz score (if completed)
- Completion status

### Lesson Navigation

Within a lesson:
- **Previous/Next buttons** - Navigate between sections
- **Progress bar** - Visual progress indicator
- **Section dots** - Quick overview of position
- **Submit Quiz button** - Complete the assessment

### Quiz System

**Passing Criteria:**
- Minimum score: 70%
- 8 questions per device
- Immediate feedback with explanations

**Results Display:**
- Overall score and percentage
- Question-by-question review
- Correct answers and explanations
- Option to retry or continue to practice

## Progress Tracking

### Storage Format

**Progress:**
```json
{
  "patientMonitor": 100,
  "glucoseMonitor": 60,
  "ecgPatch": 0,
  "bpCuff": 0
}
```

**Quiz Scores:**
```json
{
  "patientMonitor": {
    "score": 87,
    "date": "2026-06-02T20:00:00.000Z",
    "attempts": 1
  }
}
```

### Progress Calculation

Progress is calculated based on section completion:
```javascript
progress = (currentSection + 1) / totalSections * 100
```

## Styling

### CSS Classes

**Learn Mode Container:**
- `.learn-mode-container` - Main container with gradient background
- `.device-selection` - Device grid layout
- `.device-card` - Individual device cards with hover effects

**Lesson Viewer:**
- `.lesson-viewer` - Main lesson container
- `.lesson-header` - Title and progress bar
- `.lesson-content` - Content area with rich formatting
- `.lesson-navigation` - Navigation controls

**Quiz:**
- `.quiz-container` - Quiz wrapper
- `.quiz-question` - Individual question
- `.quiz-option` - Answer choice
- `.quiz-results` - Results display

**Content Cards:**
- `.info-box` - Information highlights (blue)
- `.warning-box` - Warnings and cautions (orange)
- `.vital-sign-card` - Vital sign information
- `.scenario-card` - Clinical scenarios

### Responsive Design

- Mobile-first approach
- Breakpoint at 768px
- Stacked layout on mobile
- Full-width buttons on small screens

## Integration with Main App

### Mode Toggle

The header includes mode toggle buttons:

```html
<div class="mode-toggle">
  <button id="learnModeBtn" class="btn btn-primary mode-btn">
    📚 Learn Mode
  </button>
  <button id="practiceModeBtn" class="btn btn-secondary mode-btn active">
    🎯 Practice Mode
  </button>
</div>
```

### Container Structure

```html
<!-- Learn Mode Container -->
<div id="learnModeContainer" class="learn-mode-container" hidden>
  <div id="educationContent"></div>
</div>

<!-- Practice Mode Container -->
<div id="practiceModeContainer">
  <!-- Existing simulation UI -->
</div>
```

### Event Flow

1. User clicks "Learn Mode" button
2. `switchToLearnMode()` called
3. Practice mode hidden, Learn mode shown
4. Device selection displayed
5. User selects device
6. `loadDeviceLesson()` loads content
7. LessonViewer renders first section
8. User navigates through lessons
9. User completes quiz
10. Results displayed with option to practice

## Educational Content

### Patient Monitor (🏥)
- **Sections**: 6 (Overview, Vital Signs, ECG, Reading Display, Scenarios, Quiz)
- **Duration**: ~45 minutes
- **Topics**: HR, BP, SpO₂, RR, Temperature, ECG interpretation
- **Scenarios**: Stable, Septic, Cardiac, Respiratory

### Glucose Monitor (📊)
- **Sections**: 6 (Overview, How It Works, Ranges, Trends, Patterns, Quiz)
- **Duration**: ~45 minutes
- **Topics**: CGM technology, glucose ranges, trend arrows, patterns
- **Scenarios**: Normal, Diabetic, Hypoglycemic, Hyperglycemic

### ECG Patch (💓)
- **Sections**: 6 (Overview, Technology, Heart Rate, Arrhythmias, Signal Quality, Quiz)
- **Duration**: ~45 minutes
- **Topics**: Wearable ECG, HRV, arrhythmia detection, artifacts
- **Scenarios**: Resting, Light, Moderate, Vigorous activity

### Blood Pressure Cuff (🩺)
- **Sections**: 6 (Overview, Measurement, Categories, Technique, Interpretation, Quiz)
- **Duration**: ~45 minutes
- **Topics**: BP measurement, categories, proper technique, patterns
- **Scenarios**: Normal, Elevated, Hypertensive, Hypotensive

## API Reference

### EducationManager

```javascript
// Create instance
const manager = new EducationManager();

// Load content
const content = await manager.loadContent('patientMonitor');

// Navigate
manager.nextSection();
manager.previousSection();
manager.goToSection(3);

// Get current section
const section = manager.getCurrentSection();

// Submit quiz
const results = manager.submitQuiz([1, 2, 0, 1, 2, 1, 2, 1]);

// Get progress
const progress = manager.getProgress('patientMonitor'); // 0-100

// Get quiz score
const score = manager.getQuizScore('patientMonitor');

// Get statistics
const stats = manager.getStatistics();

// Reset
manager.resetDevice('patientMonitor');
manager.resetAll();
```

### LessonViewer

```javascript
// Create instance
const viewer = new LessonViewer(container, educationManager);

// Load device
await viewer.loadDevice('patientMonitor');

// Render current section
viewer.render();

// Get device info
const info = viewer.getDeviceInfo();

// Clean up
viewer.destroy();
```

## Best Practices

### Content Creation

1. **Keep sections focused** - One topic per section
2. **Use clear headings** - H3 for main topics, H4 for subtopics
3. **Include examples** - Real-world scenarios help learning
4. **Add visual elements** - Tables, lists, and cards improve readability
5. **Provide context** - Explain clinical significance

### Quiz Design

1. **Clear questions** - Unambiguous wording
2. **Plausible distractors** - Wrong answers should be reasonable
3. **Detailed explanations** - Help students learn from mistakes
4. **Progressive difficulty** - Start easy, increase complexity
5. **Cover key concepts** - Test understanding, not memorization

### User Experience

1. **Show progress** - Users should know where they are
2. **Allow navigation** - Let users move freely between sections
3. **Provide feedback** - Immediate quiz results with explanations
4. **Save progress** - Persist data across sessions
5. **Smooth transitions** - Scroll to top when changing sections

## Future Enhancements

### Planned Features

- **Video tutorials** - Embedded video demonstrations
- **Interactive diagrams** - Clickable anatomical illustrations
- **Adaptive learning** - Adjust difficulty based on performance
- **Certificates** - Downloadable completion certificates
- **Social features** - Share progress, compete with peers
- **Mobile app** - Native iOS/Android applications
- **LMS integration** - Connect with learning management systems
- **Advanced analytics** - Detailed learning insights

### Content Expansion

- **More devices** - Ventilators, infusion pumps, defibrillators
- **Advanced topics** - Hemodynamic monitoring, mechanical ventilation
- **Case studies** - Complex multi-device scenarios
- **Skill assessments** - Practical competency evaluations

## Troubleshooting

### Common Issues

**Content not loading:**
- Check browser console for errors
- Verify content file exists and exports default object
- Ensure device ID matches filename

**Progress not saving:**
- Check localStorage is enabled
- Verify no browser extensions blocking storage
- Clear cache and reload

**Quiz not submitting:**
- Ensure all questions are answered
- Check console for JavaScript errors
- Verify quiz section has questions array

**Styling issues:**
- Clear browser cache
- Check education.css is loaded
- Verify no CSS conflicts with main.css

## Support

For issues, questions, or contributions:
- Check documentation in `/docs` folder
- Review code comments in source files
- Test in latest Chrome, Firefox, or Safari
- Report bugs with detailed reproduction steps

## License

Part of the Device Data Simulation Sandbox project.
Educational content is for training purposes only.
Not for clinical use.