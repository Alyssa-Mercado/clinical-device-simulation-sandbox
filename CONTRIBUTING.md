# Contributing to Medical Device Data Sandbox

Thank you for your interest in contributing to the Medical Device Data Sandbox! This document provides guidelines and instructions for contributing to the project.

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Browser and OS information

### Suggesting Enhancements

We welcome feature suggestions! Please create an issue with:
- Clear description of the enhancement
- Use case and benefits
- Potential implementation approach
- Any relevant examples or mockups

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/YourFeatureName
   ```
3. **Make your changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Update documentation as needed
4. **Test your changes**
   - Ensure all existing functionality works
   - Test in multiple browsers if UI changes
5. **Commit your changes**
   ```bash
   git commit -m "Add: Brief description of your changes"
   ```
6. **Push to your fork**
   ```bash
   git push origin feature/YourFeatureName
   ```
7. **Create a Pull Request**
   - Provide a clear description
   - Reference any related issues
   - Include screenshots for UI changes

## 📝 Code Style Guidelines

### JavaScript
- Use ES6+ features
- Use meaningful variable and function names
- Add JSDoc comments for functions
- Keep functions focused and small
- Use const/let instead of var

### CSS
- Use BEM naming convention where appropriate
- Group related styles together
- Add comments for complex styles
- Use CSS custom properties for theming

### File Organization
- Place new simulators in `src/simulators/`
- Place educational content in `src/education/content/`
- Place guidelines in `src/education/guidelines/data/`
- Place certification questions in `src/education/certification/data/`

## 🎯 Development Setup

1. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/device-data-sandbox.git
   cd device-data-sandbox
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🧪 Testing

- Test all device simulators
- Verify educational content displays correctly
- Check quiz functionality
- Test guidelines search and filtering
- Verify certification exam functionality
- Test in multiple browsers (Chrome, Firefox, Safari, Edge)
- Test responsive design on different screen sizes

## 📚 Adding New Content

### Adding a New Device Simulator

1. Create simulator file in `src/simulators/YourDevice.js`
2. Implement required methods:
   - `constructor()`
   - `update(deltaTime)`
   - `getData()`
   - `reset()`
3. Add educational content in `src/education/content/yourDevice.js`
4. Update device list in `src/main.js`
5. Add device-specific styles if needed

### Adding Clinical Guidelines

1. Add guideline data to appropriate file in `src/education/guidelines/data/`
2. Follow the existing data structure:
   ```javascript
   {
     id: 'unique-id',
     title: 'Guideline Title',
     category: 'category-id',
     urgency: 'critical|urgent|routine',
     organization: 'AHA',
     year: 2024,
     summary: 'Brief summary',
     content: { /* detailed content */ },
     deviceRelevance: ['device1', 'device2'],
     tags: ['tag1', 'tag2'],
     references: ['Reference 1', 'Reference 2']
   }
   ```

### Adding Certification Questions

1. Add questions to appropriate file in `src/education/certification/data/`
2. Follow the question format:
   ```javascript
   {
     id: 'unique-id',
     question: 'Question text',
     options: ['A', 'B', 'C', 'D'],
     correctAnswer: 0, // index of correct option
     explanation: 'Detailed explanation',
     category: 'category-name',
     difficulty: 'easy|medium|hard',
     reference: 'Source reference'
   }
   ```

## 🎨 Design Guidelines

- Maintain consistent color scheme
- Use existing UI components when possible
- Ensure accessibility (WCAG 2.1 AA)
- Design for mobile-first
- Use clear, professional medical terminology

## 📖 Documentation

- Update README.md for major features
- Add JSDoc comments for new functions
- Update relevant documentation in `docs/`
- Include inline comments for complex logic

## 🔍 Code Review Process

All pull requests will be reviewed for:
- Code quality and style
- Functionality and correctness
- Documentation completeness
- Test coverage
- Performance impact
- Security considerations

## 🐛 Bug Fix Priority

1. **Critical**: Security issues, data loss, crashes
2. **High**: Major functionality broken
3. **Medium**: Minor functionality issues
4. **Low**: Cosmetic issues, minor improvements

## 💡 Feature Request Priority

Features are prioritized based on:
- Educational value
- User impact
- Implementation complexity
- Alignment with project goals

## 📞 Getting Help

- Create an issue for questions
- Join discussions in existing issues
- Check documentation in `docs/` folder

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

## 📜 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn and grow
- Maintain professional communication

## ⚖️ License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to medical education! 🏥