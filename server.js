const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const OpenAI = require('openai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get('/api/ping', (req, res) => {
    res.json({ status: 'online' });
});

if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_sk_key_here') {
    console.error('ERROR: OpenAI API Key is missing or using placeholder in .env file!');
}

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const readData = () => {
    try {
        if (!fs.existsSync(DATA_FILE)) return { users: {}, events: [], posts: [], tracking: {}, wearables: {}, doctorNotes: {}, alerts: {} };
        const content = fs.readFileSync(DATA_FILE, 'utf8');
        const data = content ? JSON.parse(content) : {};
        // Ensure default structure
        return { users: {}, events: [], posts: [], tracking: {}, wearables: {}, doctorNotes: {}, alerts: {}, ...data };
    } catch (e) {
        return { users: {}, events: [], posts: [], tracking: {}, wearables: {}, doctorNotes: {}, alerts: {} };
    }
};

const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

app.post('/api/user/init', (req, res) => {
    const { userId, profile, healthData } = req.body;
    const data = readData();
    data.users[userId] = {
        profile,
        healthData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    writeData(data);
    res.json({ success: true });
});

app.get('/api/user/:id', (req, res) => {
    const data = readData();
    const user = data.users[req.params.id];
    if (user) res.json(user);
    else res.status(404).json({ error: 'User not found' });
});

app.post('/api/event', (req, res) => {
    const event = req.body;
    const data = readData();
    event.timestamp = new Date().toISOString();
    event.recordedAt = new Date().toISOString();
    data.events.push(event);
    writeData(data);
    res.json({ success: true });
});

app.post('/api/chat', async (req, res) => {
    try {
        const { prompt, mood, healthData } = req.body;
        // If OpenAI key is missing or still the placeholder, or not an sk- key, return a demo canned response so frontend still works in demo mode
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_sk_key_here' || !process.env.OPENAI_API_KEY.startsWith('sk-')) {
            console.warn('OpenAI API key missing or invalid - returning demo chat response');
            return res.json({ response: `Hi! I\'m your Health Coach. I heard: "${prompt}". In demo mode I recommend starting with small, consistent steps: monitor one metric, set a tiny goal, and check back in a week.` });
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: "You are a supportive health coach. Use the provided health context to give personalized advice." },
                { role: "user", content: `User Mood: ${mood || 'neutral'}. Context: ${JSON.stringify(healthData || {})}. Question: ${prompt}` }
            ],
            max_tokens: 150,
            temperature: 0.7,
        });
        res.json({ response: completion.choices[0].message.content });
    } catch (error) {
        console.error('OpenAI Error:', error);
        res.status(500).json({ error: 'Failed to get AI response' });
    }
});

// Risk calculation endpoint used by the frontend (risk-radar.html)
app.post('/api/risk', (req, res) => {
    try {
        const userData = req.body || {};
        const scores = calculateRiskScore(userData);
        res.json({ scores });
    } catch (err) {
        console.error('Risk calculation error:', err);
        res.status(500).json({ error: 'Failed to calculate risk' });
    }
});

app.get('/api/health-data/:userId', (req, res) => {
    const data = readData();
    const user = data.users[req.params.userId];
    if (user && user.healthData) res.json(user.healthData);
    else res.status(404).json({ error: 'Health data not found' });
});

app.post('/api/health-data/:userId', (req, res) => {
    const { userId } = req.params;
    const healthData = req.body;
    const data = readData();
    if (!data.users[userId]) {
        data.users[userId] = { profile: {}, healthData: {}, createdAt: new Date().toISOString() };
    }
    data.users[userId].healthData = { ...data.users[userId].healthData, ...healthData };
    data.users[userId].updatedAt = new Date().toISOString();
    writeData(data);
    res.json({ success: true });
});

app.get('/api/events/:userId', (req, res) => {
    const data = readData();
    const events = data.events.filter(event => event.userId === req.params.userId);
    res.json(events);
});

function calculateRiskScore(userData) {
    const riskFactors = {
        bloodSugar: analyzeBloodSugarTrend(userData.bloodSugarHistory || []),
        bloodPressure: analyzeBloodPressureTrend(userData.bloodPressureHistory || []),
        medicationAdherence: calculateAdherenceRisk(userData.medicationHistory || []),
        lifestyle: assessLifestyleRisk(userData.lifestyleData || {}),
        genetics: assessGeneticRisk(userData.geneticProfile || {})
    };

    const weights = {
        bloodSugar: 0.25,
        bloodPressure: 0.20,
        medicationAdherence: 0.20,
        lifestyle: 0.25,
        genetics: 0.10
    };

    let totalRisk = 0;
    for (const [factor, score] of Object.entries(riskFactors)) {
        totalRisk += score * weights[factor];
    }

    return {
        overallRisk: Math.round(totalRisk),
        riskFactors: riskFactors,
        recommendations: generateRiskRecommendations(riskFactors),
        alerts: generateRiskAlerts(riskFactors, totalRisk)
    };
}

function analyzeBloodSugarTrend(history) {
    if (!history || history.length === 0) return 50;
    
    // Use WHO criteria: Normal < 100, Prediabetes 100-125, Diabetes >= 126
    const recent = history.slice(-7);
    const average = recent.reduce((sum, val) => sum + val, 0) / recent.length;
    
    let risk = 0;
    if (average < 100) risk = (average / 100) * 20; // 0-20
    else if (average <= 125) risk = 20 + ((average - 100) / 25) * 40; // 20-60
    else risk = 60 + Math.min(40, ((average - 125) / 75) * 40); // 60-100
    
    return Math.round(risk);
}

function analyzeBloodPressureTrend(history) {
    if (!history || history.length === 0) return 50;
    
    // Use AHA criteria: Normal <120/<80, Elevated 120-129/<80, High Stage 1 130-139/80-89, High Stage 2 >=140/>=90
    const recent = history.slice(-7);
    const avgSystolic = recent.reduce((sum, val) => sum + val.systolic, 0) / recent.length;
    const avgDiastolic = recent.reduce((sum, val) => sum + val.diastolic, 0) / recent.length;
    
    let risk = 0;
    if (avgSystolic < 120 && avgDiastolic < 80) {
        risk = 10;
    } else if (avgSystolic < 130 && avgDiastolic < 80) {
        risk = 30; // Elevated
    } else if (avgSystolic < 140 || avgDiastolic < 90) {
        risk = 60; // Stage 1
    } else {
        risk = 90; // Stage 2
    }
    
    return risk;
}

function calculateAdherenceRisk(medicationHistory) {
    if (!medicationHistory || medicationHistory.length === 0) return 50;
    
    const recent = medicationHistory.slice(-30);
    const adherenceRate = recent.filter(dose => dose.taken).length / recent.length;
    
    // Risk is inverse of adherence. 100% adherence = 0 risk. <80% is high risk.
    let risk = (1 - adherenceRate) * 100;
    if (adherenceRate < 0.8) risk = 80 + (0.8 - adherenceRate) * 100; // Steep penalty for <80%
    return Math.min(100, Math.round(risk));
}

function assessLifestyleRisk(lifestyleData) {
    let risk = 0;
    
    // Exercise: CDC recommends 150 min/week
    const exercise = lifestyleData.exercise || 0;
    if (exercise < 50) risk += 30;
    else if (exercise < 150) risk += 15;
    else risk += 0;

    // Sleep: CDC recommends 7+ hours
    const sleep = lifestyleData.sleep || 0;
    if (sleep < 5) risk += 20;
    else if (sleep < 7) risk += 10;
    
    // Stress 1-10
    const stress = lifestyleData.stress || 0;
    risk += (stress / 10) * 20;
    
    // Smoking
    if (lifestyleData.smoking) risk += 20;
    
    // Alcohol (drinks per day)
    const alcohol = lifestyleData.alcohol || 0;
    if (alcohol > 2) risk += 10;
    
    return Math.min(100, Math.round(risk));
}

function assessGeneticRisk(geneticProfile) {
    if (!geneticProfile || !geneticProfile.familyHistory) return 50;
    
    let risk = 0;
    if (geneticProfile.familyHistory.diabetes) risk += 35;
    if (geneticProfile.familyHistory.heartDisease) risk += 35;
    if (geneticProfile.familyHistory.hypertension) risk += 30;
    
    return Math.min(100, risk);
}

function calculateTrend(data) {
    if (data.length < 2) return 0;
    
    const n = data.length;
    const sumX = n * (n - 1) / 2;
    const sumY = data.reduce((sum, val) => sum + val, 0);
    const sumXY = data.reduce((sum, val, i) => sum + val * i, 0);
    const sumXX = n * (n - 1) * (2 * n - 1) / 6;
    
    return (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
}

function generateRiskRecommendations(riskFactors) {
    const recommendations = [];
    
    if (riskFactors.bloodSugar > 70) {
        recommendations.push('Focus on carbohydrate management and meal timing');
    }
    if (riskFactors.bloodPressure > 70) {
        recommendations.push('Increase physical activity and reduce sodium intake');
    }
    if (riskFactors.medicationAdherence > 70) {
        recommendations.push('Set up medication reminders and simplify your routine');
    }
    if (riskFactors.lifestyle > 70) {
        recommendations.push('Prioritize sleep, exercise, and stress management');
    }
    
    return recommendations;
}

function generateRiskAlerts(riskFactors, totalRisk) {
    const alerts = [];
    
    if (totalRisk > 80) {
        alerts.push({
            type: 'high',
            message: 'High risk detected - immediate attention recommended',
            urgency: 'urgent'
        });
    } else if (totalRisk > 60) {
        alerts.push({
            type: 'medium',
            message: 'Elevated risk - consider lifestyle adjustments',
            urgency: 'moderate'
        });
    }
    
    if (riskFactors.bloodSugar > 80) {
        alerts.push({
            type: 'bloodSugar',
            message: 'Blood sugar levels require attention',
            urgency: 'high'
        });
    }
    
    return alerts;
}

app.post('/api/simulation', (req, res) => {
    const { carbs, cardio } = req.body;
    
    const carbReduction = parseInt(carbs) || 0;
    const cardioMinutes = parseInt(cardio) || 0;
    
    // Linear regression projection logic for 4-6 weeks
    // Baseline assumptions
    const baselineWeight = 180; // lbs
    const baselineBloodSugar = 115; // mg/dL
    
    // Regression coefficients (approximate models)
    // Weight Change = -0.05 * cardioMinutes - 0.1 * carbReduction (per week)
    const weeklyWeightLoss = (0.05 * cardioMinutes) + (0.1 * carbReduction);
    const projectedWeightImpact = -(weeklyWeightLoss * 5); // 5 weeks average
    
    // Blood Sugar Change = -0.3 * cardioMinutes - 0.5 * carbReduction
    const projectedBloodSugarImpact = -(0.3 * cardioMinutes) - (0.5 * carbReduction);
    
    // Risk Reduction = combination of weight and blood sugar improvements
    const riskReduction = Math.min(50, (projectedWeightImpact * -1.5) + (projectedBloodSugarImpact * -0.5));
    
    // Energy & Mood (diminishing returns logic)
    const energyLevel = Math.min(40, (carbReduction * 0.3) + (cardioMinutes * 0.4));
    const moodImprovement = Math.min(40, (cardioMinutes * 0.6) + (carbReduction * 0.1));

    res.json({
        riskReduction: riskReduction,
        energyLevel: energyLevel,
        moodImprovement: moodImprovement,
        bloodSugarImpact: projectedBloodSugarImpact,
        weightImpact: projectedWeightImpact
    });
});

// Community Hub Endpoints
app.get('/api/posts', (req, res) => {
    const data = readData();
    res.json(data.posts || []);
});

app.post('/api/posts', (req, res) => {
    const post = req.body;
    post.id = Date.now().toString();
    post.timestamp = new Date().toISOString();
    
    const data = readData();
    if (!data.posts) data.posts = [];
    data.posts.unshift(post); // Add to beginning
    writeData(data);
    res.json(post);
});

// Smart Tracking Endpoints
app.get('/api/tracking/:userId', (req, res) => {
    const data = readData();
    const userTracking = data.tracking[req.params.userId] || { meds: {} };
    res.json(userTracking);
});

app.post('/api/tracking/:userId', (req, res) => {
    const { userId } = req.params;
    const update = req.body; // e.g. { medId: 'med1', taken: true }
    
    const data = readData();
    if (!data.tracking) data.tracking = {};
    if (!data.tracking[userId]) data.tracking[userId] = { meds: {} };
    
    if (update.medId) {
        data.tracking[userId].meds[update.medId] = update.taken;
    }
    
    // Adherence Check - simulate a proactive alert if a medication is frequently missed or missed today
    if (update.taken === false) {
        if (!data.alerts) data.alerts = {};
        if (!data.alerts[userId]) data.alerts[userId] = [];
        data.alerts[userId].push({
            id: Date.now().toString(),
            type: 'medication_missed',
            message: `Patient likely missed dose for ${update.medId}`,
            status: 'active',
            timestamp: new Date().toISOString()
        });
    }
    
    writeData(data);
    res.json(data.tracking[userId]);
});

// Wearable Endpoints
app.get('/api/wearables/:userId', (req, res) => {
    const data = readData();
    res.json(data.wearables[req.params.userId] || []);
});

app.post('/api/wearables/:userId', (req, res) => {
    const { userId } = req.params;
    const payload = req.body;
    
    const data = readData();
    if (!data.wearables) data.wearables = {};
    if (!data.wearables[userId]) data.wearables[userId] = [];
    
    payload.timestamp = new Date().toISOString();
    data.wearables[userId].push(payload);
    
    writeData(data);
    res.json({ success: true, data: payload });
});

// Doctor Notes Endpoints
app.get('/api/notes/:userId', (req, res) => {
    const data = readData();
    res.json(data.doctorNotes[req.params.userId] || []);
});

app.post('/api/notes/:userId', (req, res) => {
    const { userId } = req.params;
    const note = req.body;
    
    const data = readData();
    if (!data.doctorNotes) data.doctorNotes = {};
    if (!data.doctorNotes[userId]) data.doctorNotes[userId] = [];
    
    note.id = Date.now().toString();
    note.timestamp = new Date().toISOString();
    data.doctorNotes[userId].push(note);
    
    writeData(data);
    res.json({ success: true, note });
});

// Alerts Endpoints
app.get('/api/alerts/:userId', (req, res) => {
    const data = readData();
    res.json(data.alerts[req.params.userId] || []);
});

app.put('/api/alerts/:userId/:alertId/acknowledge', (req, res) => {
    const { userId, alertId } = req.params;
    const data = readData();
    
    if (data.alerts && data.alerts[userId]) {
        const alert = data.alerts[userId].find(a => a.id === alertId);
        if (alert) {
            alert.status = 'acknowledged';
            alert.acknowledgedAt = new Date().toISOString();
            writeData(data);
            return res.json({ success: true, alert });
        }
    }
    res.status(404).json({ error: 'Alert not found' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});