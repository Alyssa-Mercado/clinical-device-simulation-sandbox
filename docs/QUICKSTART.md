# 🚀 Quick Start Guide

Get the Device Data Simulation Sandbox up and running in 5 minutes!

## Prerequisites Check

Before you begin, make sure you have:

- ✅ Node.js 18 or higher
- ✅ npm 9 or higher
- ✅ A modern web browser

Check your versions:
```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be 9.0.0 or higher
```

---

## Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd device-data-sandbox
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- Vite (build tool)
- Chart.js (charting library)
- D3.js (data visualization)
- Development tools (ESLint, Prettier)

**Expected output:**
```
added 150 packages in 15s
```

### Step 3: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### Step 4: Open in Browser

The application should automatically open in your default browser at:
```
http://localhost:3000
```

If it doesn't open automatically, click the link in the terminal or manually navigate to the URL.

---

## First Use

### 1. Verify the Interface

You should see:
- ✅ Header with "Device Data Simulation Sandbox"
- ✅ ECG waveform display (currently flat)
- ✅ Four vital sign cards (BP, SpO₂, RR, Temp)
- ✅ Trends graph area
- ✅ Control panel on the right

### 2. Start Your First Simulation

1. **Select a scenario** from the dropdown:
   - Start with "Stable Patient" for your first run

2. **Click the "Play" button** (▶️)
   - You should immediately see:
     - ECG waveform start moving
     - Vital signs updating
     - Time counter incrementing

3. **Observe the data**:
   - Watch the ECG trace across the screen
   - See vital signs change slightly (normal variation)
   - Notice the trend graph building up

### 3. Try Different Scenarios

1. Click "Pause" (⏸️)
2. Select "Deteriorating Patient" from dropdown
3. Click "Play" again
4. Watch how vital signs gradually worsen over time

### 4. Adjust Simulation Speed

- Try different speeds: 0.5x, 1x, 2x, 5x
- Faster speeds let you see trends develop quickly
- Real-time (1x) is most realistic

### 5. Export Data

1. Let the simulation run for a few minutes
2. Click "Export Data (JSON)"
3. A file will download with all the vital signs data
4. Open it in a text editor to see the structure

---

## Troubleshooting

### Port Already in Use

If you see:
```
Error: Port 3000 is already in use
```

**Solution 1:** Stop other applications using port 3000

**Solution 2:** Use a different port:
```bash
npm run dev -- --port 3001
```

### Dependencies Not Installing

If `npm install` fails:

**Solution 1:** Clear npm cache
```bash
npm cache clean --force
npm install
```

**Solution 2:** Delete node_modules and try again
```bash
rm -rf node_modules
npm install
```

### Browser Not Opening

If the browser doesn't open automatically:

1. Look for the URL in the terminal output
2. Manually copy and paste it into your browser
3. Or type: `http://localhost:3000`

### Blank Screen

If you see a blank screen:

1. Open browser console (F12)
2. Check for JavaScript errors
3. Verify all files were created correctly
4. Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### ECG Not Moving

If the ECG waveform isn't animating:

1. Make sure you clicked "Play"
2. Check browser console for errors
3. Verify Canvas API is supported (all modern browsers)

---

## Next Steps

### Learn the Interface

- Read the full [README.md](../README.md)
- Click the "Help" button (❓) in the app
- Explore all five scenarios

### Customize

- Edit scenarios in `src/utils/constants.js`
- Modify colors in `src/styles/main.css`
- Add new features in `src/main.js`

### Share

- Export data and share with colleagues
- Use for teaching demonstrations
- Integrate into educational materials

---

## Common Tasks

### Change Default Scenario

Edit `src/main.js`, line ~30:
```javascript
this.currentScenario = 'stable'; // Change to 'sepsis', 'mi', etc.
```

### Adjust Update Rate

Edit `src/utils/constants.js`:
```javascript
export const SIMULATION_CONFIG = {
  updateInterval: 50, // Change to 100 for slower updates
  // ...
};
```

### Modify Alarm Thresholds

Edit `src/utils/constants.js`:
```javascript
export const ALARM_THRESHOLDS = {
  heartRate: {
    high: 120, // Adjust these values
    low: 50,
    // ...
  },
  // ...
};
```

---

## Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates optimized files in the `dist/` folder.

To test the production build:
```bash
npm run preview
```

---

## Getting Help

- 📖 Read the [full documentation](../README.md)
- 🐛 Check the browser console for errors
- 💬 Review code comments in source files
- 🔍 Search for similar issues online

---

## Success Checklist

After completing this guide, you should be able to:

- ✅ Start the development server
- ✅ See the application in your browser
- ✅ Run a simulation with moving ECG
- ✅ Switch between scenarios
- ✅ Adjust simulation speed
- ✅ Export data to JSON
- ✅ Understand the basic interface

---

**Congratulations! You're ready to use the Device Data Simulation Sandbox! 🎉**

For advanced usage, see the [full README](../README.md) and explore the source code.