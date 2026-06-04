# Vytal - All Features Guide

## Features Implemented

### 1. **Digital Twin Dashboard** 
- Personalized visualization of genetics, lifestyle, and health data
- Predictive simulations for health interventions
- Status: Ready to expand with detailed visualizations

### 2. **AI Health Coach** 
- Adaptive conversational AI assistant
- Mood-aware responses
- Gamification with achievements and streaks
- **How to use:** Click "Open Coach" button on dashboard
- **Note:** Requires OpenAI API key in `.env` file for full functionality

### 3. **Risk Radar** ⭐ **WITH SPIDER WEB GRAPH**
- AI-calculated risk scores for chronic conditions
- **Spider Web Visualization** showing 5 risk factors:
  - Blood Sugar Management
  - Blood Pressure Control
  - Medication Adherence
  - Lifestyle Factors
  - Genetic Risk
- Real-time risk assessment and recommendations
- Critical alerts system
- **Access:** Click "View Risk Radar" button on dashboard
- **URL:** `risk-radar.html`

### 4. **Smart Tracking**
- Medication adherence prediction
- Wearable device synchronization
- Photo-based food tracking
- Status: Ready for expansion with tracking features

### 5. **Community Hub**
- AI-moderated peer support forums
- Caregiver integration
- Emergency alerts system
- Status: Ready for social features implementation

### 6. **Doctor Portal** ⭐ **NEW**
- Search patients by ID
- View patient summaries and health profiles
- Real-time risk assessments with bar charts
- Health trends visualization
- AI-generated treatment recommendations
- Critical alerts and clinical notes
- **Access:** Click "Access Portal" button on dashboard
- **URL:** `doctor-portal.html`
- **How to test:** Enter any patient ID (e.g., "patient1", "test", etc.)

### 7. **Secure Data Privacy**
- End-to-end encryption
- GDPR compliance
- Secure audit trails
- Status: Security infrastructure ready

---

## How to Run Everything

### Prerequisites
- Node.js installed
- Backend server running
- Frontend served via Live Server or similar

### Step 1: Start the Backend Server
```bash
cd c:\Users\Palak\OneDrive\Desktop\healthcare
npm start
```
Server will run on: `http://localhost:3000`

### Step 2: Open Frontend
- Option A: Use VS Code Live Server (Right-click `index.html` → "Open with Live Server")
- Option B: Use any other local server on port 5500 or above

### Step 3: Access Features
1. **Home Page:** `index.html` (Dark blue themed)
   - Click "Get Started" to login
   - Dashboard loads with all 7 features

2. **Risk Radar Page:** `risk-radar.html`
   - Shows spider web risk visualization
   - Displays individual risk factors (0-100%)
   - Shows recommendations and alerts
   - Works with or without backend (has fallback sample data)

3. **Doctor Portal:** `doctor-portal.html`
   - Search for patients
   - View risk assessments
   - See health trends
   - Read clinical recommendations
   - Works with or without backend (shows sample data)

---

## API Endpoints Available

### Risk Calculation
```
POST /api/risk
Headers: Content-Type: application/json
Body: {
  bloodSugarHistory: [numbers],
  bloodPressureHistory: [{systolic, diastolic}],
  medicationHistory: [{taken: boolean}],
  lifestyleData: {exercise, sleep, stress, smoking, alcohol},
  geneticProfile: {familyHistory: {...}}
}
Response: {
  scores: {
    overallRisk: number,
    riskFactors: {...},
    recommendations: [...],
    alerts: [...]
  }
}
```

### User Management
```
POST /api/user/init - Initialize new user
GET /api/user/:id - Get user profile
POST /api/health-data/:userId - Update health data
GET /api/health-data/:userId - Get health data
GET /api/events/:userId - Get user events
POST /api/event - Log an event
POST /api/chat - AI Chat (requires OpenAI API key)
GET /api/ping - Check server status
```

---

## Configuration

### Set OpenAI API Key (Optional, for AI Coach)
Create a `.env` file in the project root:
```
OPENAI_API_KEY=your_api_key_here
```

### Color Scheme
- **Primary Color:** Dark Blue (`#0f172a` to `#1e293b`)
- **Accent Color:** Blue (`#3b82f6`)
- **All colors are customizable in `styles.css`

---

## Features Status

| Feature | Status | URL | Notes |
|---------|--------|-----|-------|
| Digital Twin | ✅ Available | Dashboard | Expandable with ML models |
| AI Coach | ✅ Available | Dashboard | Needs OpenAI key for full features |
| Risk Radar | ✅ **Complete with Spider Web** | risk-radar.html | Real-time visualization |
| Smart Tracking | ✅ Available | Dashboard | Ready for tracking integration |
| Community Hub | ✅ Available | Dashboard | Ready for social features |
| Doctor Portal | ✅ **Complete** | doctor-portal.html | Full patient management |
| Data Privacy | ✅ Available | Dashboard | Security ready |

---

## Troubleshooting

### Backend Server Not Starting
```bash
npm install  # Install dependencies
npm start    # Start server
```

### "Cannot find VytalDashboard" Error
- Make sure `dashboard-components.js` is loaded before `script.js`
- Check browser console for errors

### Risk Radar Shows "Error Loading Data"
- Ensure backend server is running on `http://localhost:3000`
- Check browser console for error messages
- Fallback sample data will be used if backend is down

### Doctor Portal Search Returns No Results
- Backend must be running for real data
- Fallback sample data is used if backend is unavailable
- Any patient ID will work with sample data

---

## Next Steps to Enhance

1. **Digital Twin:** Add 3D visualization of patient health profile
2. **Smart Tracking:** Integrate wearable APIs (Fitbit, Apple Health)
3. **Community Hub:** Set up real-time chat with Firebase
4. **Data Privacy:** Implement blockchain for audit trails
5. **Advanced Analytics:** Add machine learning predictions

---

**Created:** May 11, 2026  
**Version:** 1.0 - Full Feature Release  
**Maintainer:** Vytal Team
