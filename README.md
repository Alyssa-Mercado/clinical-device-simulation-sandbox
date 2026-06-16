# Clinical Device Simulation Sandbox

An interactive educational platform for learning about medical devices, featuring real-time simulations, clinical guidelines, and certification preparation tools.

## 🎯 Overview

The Clinical Device Simulation Sandbox is a comprehensive web-based learning environment designed for healthcare professionals, students, and educators. It provides hands-on experience with various medical devices through interactive simulations, educational content, and evidence-based clinical guidelines.

## ✨ Features

### 📊 Device Simulations
- **Patient Monitor**: Real-time vital signs monitoring with customizable parameters
- **Continuous Glucose Monitor**: Blood glucose tracking with trend analysis
- **Wearable ECG Patch**: Cardiac rhythm monitoring with waveform visualization
- **Blood Pressure Cuff**: Automated BP measurement with pattern simulation
- **Cardiac Pacemaker**: Advanced pacing device simulation with multiple modes

### 📚 Educational Content
- Interactive lessons for each medical device
- Step-by-step tutorials with visual aids
- Knowledge assessment quizzes
- Progress tracking and completion certificates
- Comprehensive device operation guides

### 🏥 Clinical Guidelines & Protocols
- **AHA Guidelines**: American Heart Association evidence-based protocols
- **Emergency Protocols**: Critical care algorithms and procedures
- **Quick Reference**: Searchable database of clinical guidelines
- **Bookmarking System**: Save frequently accessed protocols
- **Export Functionality**: Download guidelines as text or JSON

### 🎓 Certification Preparation
- **ACLS** (Advanced Cardiovascular Life Support)
- **BLS** (Basic Life Support)
- **PALS** (Pediatric Advanced Life Support)
- Practice exams with detailed feedback
- Performance tracking and analytics
- Category-based question review

### 📈 Interactive ECG Anatomy
- Detailed ECG waveform annotations
- Interactive tooltips explaining each component
- Visual learning aids for cardiac rhythms
- Real-time waveform analysis

### 🔧 Advanced Features
- Real-time data visualization with Canvas API
- Annotation system for marking important events
- Data export capabilities (CSV, JSON)
- Scenario-based learning
- Alarm threshold configuration
- Trend analysis and historical data review

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/clinical-device-simulation-sandbox.git
   cd clinical-device-simulation-sandbox
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 📁 Project Structure

```
clinical-device-simulation-sandbox/
├── src/
│   ├── main.js                 # Application entry point
│   ├── components/             # Reusable UI components
│   │   └── AnnotationRenderer.js
│   ├── education/              # Educational content system
│   │   ├── EducationManager.js
│   │   ├── components/         # Education UI components
│   │   │   ├── LessonViewer.js
│   │   │   ├── InteractiveECG.js
│   │   │   ├── ECGWaveAnnotator.js
│   │   │   └── ECGAnatomyTooltip.js
│   │   ├── content/            # Device-specific lessons
│   │   │   ├── patientMonitor.js
│   │   │   ├── glucoseMonitor.js
│   │   │   ├── ecgPatch.js
│   │   │   ├── bpCuff.js
│   │   │   └── pacemaker.js
│   │   ├── data/               # Educational data
│   │   │   └── ecg-anatomy-data.js
│   │   ├── guidelines/         # Clinical guidelines system
│   │   │   ├── GuidelinesManager.js
│   │   │   ├── components/
│   │   │   │   └── GuidelinesViewer.js
│   │   │   ├── data/
│   │   │   │   ├── aha-guidelines.js
│   │   │   │   └── emergency-protocols.js
│   │   │   └── styles/
│   │   │       └── guidelines.css
│   │   ├── certification/      # Certification prep system
│   │   │   ├── CertificationManager.js
│   │   │   ├── CertQuizEngine.js
│   │   │   ├── components/
│   │   │   │   └── CertProgressTracker.js
│   │   │   ├── data/
│   │   │   │   ├── acls-questions.js
│   │   │   │   ├── bls-questions.js
│   │   │   │   └── pals-questions.js
│   │   │   └── styles/
│   │   │       └── certification.css
│   │   └── styles/             # Education styles
│   │       ├── education.css
│   │       └── interactive-ecg.css
│   ├── simulators/             # Device simulation engines
│   │   ├── VitalSignsSimulator.js
│   │   ├── ECGSimulator.js
│   │   ├── ECGPatchSimulator.js
│   │   ├── GlucoseMonitorSimulator.js
│   │   ├── BloodPressureCuffSimulator.js
│   │   └── PacemakerSimulator.js
│   ├── utils/                  # Utility functions
│   │   ├── AnnotationManager.js
│   │   └── constants.js
│   └── styles/                 # Global styles
│       └── main.css
├── docs/                       # Documentation
│   ├── QUICKSTART.md
│   ├── ENHANCED_EDUCATION.md
│   ├── ANNOTATION_SYSTEM.md
│   └── PROJECT_STATUS.md
├── public/                     # Static assets
├── index.html                  # Main HTML file
├── package.json                # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── README.md                   # This file
```

## 🎮 Usage Guide

### Practice Mode
1. Select a device from the device switcher
2. Adjust parameters using the control panel
3. Observe real-time data visualization
4. Add annotations to mark important events
5. Export data for analysis

### Learn Mode
1. Click "Learn Mode" in the navigation
2. Choose a device to learn about
3. Progress through interactive lessons
4. Complete knowledge assessment quizzes
5. Track your learning progress

### Clinical Guidelines
1. Access "Clinical Guidelines" from Learn Mode
2. Search or filter guidelines by category
3. Bookmark frequently used protocols
4. View detailed algorithm steps
5. Export guidelines for offline reference

### Certification Prep
1. Select "Certification Prep" from Learn Mode
2. Choose your certification (ACLS, BLS, or PALS)
3. Take practice exams
4. Review detailed explanations
5. Track your performance over time

## 🛠️ Technology Stack

- **Frontend Framework**: Vanilla JavaScript (ES6+)
- **Build Tool**: Vite
- **Visualization**: HTML5 Canvas API
- **Styling**: CSS3 with custom properties
- **Data Management**: LocalStorage for persistence
- **Module System**: ES Modules

## 📊 Key Components

### Simulators
- Real-time data generation with configurable parameters
- Realistic waveform rendering
- Alarm threshold monitoring
- Historical data tracking

### Education System
- Modular lesson structure
- Interactive quizzes with immediate feedback
- Progress tracking and analytics
- Multi-device support

### Guidelines System
- Comprehensive clinical protocol database
- Advanced search and filtering
- Bookmark management
- Export capabilities

### Certification System
- Question bank with 100+ questions
- Timed exam simulation
- Detailed performance analytics
- Category-based review

## 🎨 Customization

### Adding New Devices
1. Create a simulator in `src/simulators/`
2. Add educational content in `src/education/content/`
3. Update device list in `src/main.js`
4. Add device-specific styles

### Adding Guidelines
1. Add guideline data to `src/education/guidelines/data/`
2. Follow the existing data structure
3. Guidelines will automatically appear in the viewer

### Adding Certification Questions
1. Add questions to appropriate file in `src/education/certification/data/`
2. Follow the question format structure
3. Include explanations and references

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- American Heart Association for clinical guidelines
- Medical device manufacturers for technical specifications
- Healthcare educators for content review
- Open source community for tools and libraries

## 📧 Contact

For questions, suggestions, or support:
- Create an issue on GitHub
- Email: [your-email@example.com]

## 🔄 Version History

### v1.0.0 (Current)
- Initial release
- 5 device simulators
- Complete education system
- Clinical guidelines database
- Certification preparation tools
- Interactive ECG anatomy
- Annotation system
- Data export functionality

## 🚧 Roadmap

- [ ] Mobile app version
- [ ] Multi-user collaboration
- [ ] Cloud data synchronization
- [ ] Additional device simulators
- [ ] Virtual reality integration
- [ ] AI-powered learning recommendations
- [ ] Multilingual support
- [ ] Advanced analytics dashboard

## 💡 Tips for Educators

- Use Practice Mode for live demonstrations
- Assign specific lessons as homework
- Track student progress through quiz scores
- Create custom scenarios for assessment
- Export data for grading purposes

## 🎯 Learning Objectives

By using this platform, learners will be able to:
- Understand medical device operation and interpretation
- Apply clinical guidelines in practice scenarios
- Prepare for professional certifications
- Develop critical thinking skills
- Gain hands-on experience in a safe environment

---

**Made with ❤️ for healthcare education**