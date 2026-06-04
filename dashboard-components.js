// Advanced Dashboard Components
class VytalDashboard {
    constructor() {
        this.charts = {};
        this.aiResponses = [];
        this.userPreferences = {};
        this.healthMetrics = {};
        this.riskPredictions = {};
    }

    // Generate HTML for the AI Coach Card
    generateAICoachCard() {
        return `
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">AI Health Coach</h3>
                    <div class="card-icon"><i class="fas fa-robot"></i></div>
                </div>
                <p>Chat with your personal assistant for motivated health advice.</p>
                <button class="btn-primary full-width" style="margin-top:15px;" onclick="document.getElementById('aiCoachChat').style.display='block'">Open Coach</button>
            </div>
        `;
    }

    // Generate HTML for the Digital Twin Card
    generateDigitalTwinCard() {
        return `
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Digital Twin</h3>
                    <div class="card-icon"><i class="fas fa-user-cog"></i></div>
                </div>
                <p>Personalized visualization of your health data with predictive simulations.</p>
                <div style="background: #f8fafc; padding: 10px; border-radius: 8px; margin: 10px 0; font-size: 0.9rem; border-left: 3px solid #3b82f6;">
                    <strong>Latest Simulation:</strong>
                    <div style="display: flex; justify-content: space-between; margin-top: 5px;">
                        <span>Projected Weight: <span style="color: #10b981; font-weight: bold;">-2.5 lbs</span></span>
                        <span>Blood Sugar: <span style="color: #10b981; font-weight: bold;">-8.0%</span></span>
                    </div>
                </div>
                <button class="btn-primary full-width" style="margin-top:10px;" onclick="window.location.href='digital-twin.html'">Explore Twin</button>
            </div>
        `;
    }

    // Generate HTML for the Smart Tracking Card
    generateSmartTrackingCard() {
        return `
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Smart Tracking</h3>
                    <div class="card-icon"><i class="fas fa-mobile-alt"></i></div>
                </div>
                <p>Medication adherence prediction, wearable sync, and photo-based food tracking.</p>
                <button class="btn-primary full-width" style="margin-top:15px;" onclick="window.location.href='smart-tracking.html'">Start Tracking</button>
            </div>
        `;
    }

    // Generate HTML for the Community Hub Card
    generateCommunityHubCard() {
        return `
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Community Hub</h3>
                    <div class="card-icon"><i class="fas fa-users"></i></div>
                </div>
                <p>AI-moderated peer support forums with caregiver integration and emergency alerts.</p>
                <button class="btn-primary full-width" style="margin-top:15px;" onclick="window.location.href='community-hub.html'">Join Community</button>
            </div>
        `;
    }

    // Generate HTML for the Secure Data Privacy Card
    generateSecureDataCard() {
        return `
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Secure Data Privacy</h3>
                    <div class="card-icon"><i class="fas fa-shield-alt"></i></div>
                </div>
                <p>End-to-end encryption with secure audit trails and GDPR compliance.</p>
                <button class="btn-primary full-width" style="margin-top:15px;" onclick="alert('Data privacy settings')">Privacy Settings</button>
            </div>
        `;
    }

    // Generate HTML for the Risk Radar Card
    generateRiskRadarCard() {
        return `
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Risk Radar</h3>
                    <div class="card-icon"><i class="fas fa-chart-line"></i></div>
                </div>
                <p>AI-calculated probability scores for chronic condition management with spider web visualization.</p>
                <button class="btn-primary full-width" style="margin-top:15px;" onclick="window.location.href='risk-radar.html'">View Risk Radar</button>
            </div>
        `;
    }

    // Generate HTML for the Doctor Portal Card
    generateDoctorPortalCard() {
        return `
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Doctor Portal</h3>
                    <div class="card-icon"><i class="fas fa-user-md"></i></div>
                </div>
                <p>Access patient summaries, risk scores, and treatment recommendations.</p>
                <button class="btn-primary full-width" style="margin-top:15px;" onclick="window.location.href='doctor-portal.html'">Access Portal</button>
            </div>
        `;
    }

    // Generate HTML for the Caregiver Portal Card
    generateCaregiverPortalCard() {
        return `
            <div class="dashboard-card">
                <div class="card-header">
                    <h3 class="card-title">Caregiver Portal</h3>
                    <div class="card-icon"><i class="fas fa-user-nurse"></i></div>
                </div>
                <p>Monitor alerts, medication adherence, and provide remote support.</p>
                <button class="btn-primary full-width" style="margin-top:15px;" onclick="window.location.href='caregiver-portal.html'">Access Portal</button>
            </div>
        `;
    }

    // Generate HTML for Health History Timeline
    generateHealthTimelineCard() {
        return `
            <div class="dashboard-card" style="grid-column: 1 / -1;">
                <div class="card-header">
                    <h3 class="card-title">Health History Timeline</h3>
                    <div class="card-icon"><i class="fas fa-history"></i></div>
                </div>
                <div id="healthTimeline" style="padding: 15px; max-height: 300px; overflow-y: auto; background: #f8fafc; border-radius: 8px;">
                    <p style="text-align: center; color: #64748b;">Loading timeline events...</p>
                </div>
            </div>
        `;
    }

    // Digital Twin Simulation Engine
    async runAdvancedSimulation(type, parameters) {
        const simulationData = {
            diet: {
                carbReduction: parameters.carbReduction || 20,
                proteinIncrease: parameters.proteinIncrease || 10,
                fatAdjustment: parameters.fatAdjustment || 0
            },
            exercise: {
                cardioMinutes: parameters.cardioMinutes || 30,
                strengthTraining: parameters.strengthTraining || 15,
                intensity: parameters.intensity || 'moderate'
            },
            medication: {
                dosageChange: parameters.dosageChange || 0,
                timingAdjustment: parameters.timingAdjustment || 0,
                newMedication: parameters.newMedication || false
            }
        };

        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 1500));

        return this.generateSimulationResults(type, simulationData[type]);
    }

    generateSimulationResults(type, params) {
        const baseResults = {
            diet: {
                bloodSugarImpact: -15 - (params.carbReduction * 0.5),
                weightImpact: -2 - (params.carbReduction * 0.1),
                energyLevel: 5 + (params.proteinIncrease * 0.3),
                riskReduction: 8 + (params.carbReduction * 0.2),
                timeline: '2-4 weeks',
                confidence: 85
            },
            exercise: {
                cardiovascularImprovement: 20 + (params.cardioMinutes * 0.5),
                bloodPressureReduction: -8 - (params.cardioMinutes * 0.2),
                weightLoss: -1 - (params.cardioMinutes * 0.05),
                moodImprovement: 15 + (params.cardioMinutes * 0.3),
                timeline: '4-6 weeks',
                confidence: 90
            },
            medication: {
                effectiveness: 75 + (params.dosageChange * 2),
                sideEffects: 10 + Math.abs(params.dosageChange * 1.5),
                adherence: 85 - (params.timingAdjustment * 0.5),
                costImpact: params.newMedication ? 25 : 0,
                timeline: '1-2 weeks',
                confidence: 95
            }
        };

        return baseResults[type];
    }

    // AI Health Coach with Mood Adaptation
    async processMoodAdaptiveResponse(userMessage, userMood, healthContext) {
        const moodModifiers = {
            stressed: {
                tone: 'calming',
                suggestions: ['breathing exercises', 'meditation', 'gentle movement'],
                urgency: 'low'
            },
            motivated: {
                tone: 'encouraging',
                suggestions: ['goal setting', 'challenges', 'progress tracking'],
                urgency: 'high'
            },
            confused: {
                tone: 'educational',
                suggestions: ['simplified explanations', 'step-by-step guidance', 'resources'],
                urgency: 'medium'
            },
            discouraged: {
                tone: 'supportive',
                suggestions: ['small wins', 'celebration', 'support groups'],
                urgency: 'medium'
            }
        };

        const moodProfile = moodModifiers[userMood] || moodModifiers.motivated;
        
        // Generate contextual response
        const response = await this.generateContextualResponse(userMessage, moodProfile, healthContext);
        
        return {
            message: response,
            mood: userMood,
            suggestions: moodProfile.suggestions,
            nextActions: this.getNextActions(moodProfile.urgency)
        };
    }

    async generateContextualResponse(message, moodProfile, healthContext) {
        const responses = {
            greeting: [
                `Hello! I'm here to support you on your health journey. ${moodProfile.tone === 'calming' ? 'Let\'s take this one step at a time.' : 'Ready to make some positive changes?'}`,
                `Hi there! I can see you're working hard on your health. ${moodProfile.tone === 'encouraging' ? 'That\'s fantastic!' : 'Remember, every small step counts.'}`,
                `Welcome back! ${moodProfile.tone === 'supportive' ? 'I\'m here to help you succeed.' : 'Let\'s continue building on your progress.'}`
            ],
            question: [
                `That's a great question! ${moodProfile.tone === 'educational' ? 'Let me break this down for you.' : 'I\'m happy to help clarify this.'}`,
                `I understand your concern. ${moodProfile.tone === 'calming' ? 'Let\'s work through this together.' : 'Here\'s what I recommend.'}`,
                `Excellent question! ${moodProfile.tone === 'encouraging' ? 'This shows you\'re really engaged in your health.' : 'Let me provide some guidance.'}`
            ],
            concern: [
                `I hear your concern, and that's completely valid. ${moodProfile.tone === 'supportive' ? 'You\'re not alone in this.' : 'Let\'s address this together.'}`,
                `Thank you for sharing that with me. ${moodProfile.tone === 'calming' ? 'It\'s okay to feel this way.' : 'We can work through this.'}`,
                `I understand this is challenging. ${moodProfile.tone === 'supportive' ? 'Remember, progress isn\'t always linear.' : 'Let\'s find a solution.'}`
            ]
        };

        const messageType = this.categorizeMessage(message);
        const responsePool = responses[messageType] || responses.question;
        const baseResponse = responsePool[Math.floor(Math.random() * responsePool.length)];
        
        return baseResponse + ' ' + this.addHealthSpecificAdvice(message, healthContext);
    }

    categorizeMessage(message) {
        const lowerMessage = message.toLowerCase();
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) return 'greeting';
        if (lowerMessage.includes('worried') || lowerMessage.includes('concerned') || lowerMessage.includes('problem')) return 'concern';
        if (lowerMessage.includes('?')) return 'question';
        return 'question';
    }

    addHealthSpecificAdvice(message, healthContext) {
        const lowerMessage = message.toLowerCase();
        const advice = {
            bloodSugar: 'For blood sugar management, consider monitoring your carbohydrate intake and timing your meals consistently.',
            exercise: 'Regular physical activity is one of the most effective ways to manage chronic conditions. Start with what feels comfortable.',
            medication: 'Medication adherence is crucial. If you\'re having trouble, let\'s explore some strategies to make it easier.',
            diet: 'Nutrition plays a key role in managing chronic diseases. Focus on whole foods and balanced meals.',
            sleep: 'Quality sleep is essential for overall health and can significantly impact your condition management.',
            stress: 'Stress management is crucial. Consider techniques like deep breathing, meditation, or gentle movement.'
        };

        for (const [topic, suggestion] of Object.entries(advice)) {
            if (lowerMessage.includes(topic)) {
                return suggestion;
            }
        }

        return 'Remember, small consistent changes often lead to the biggest improvements in health outcomes.';
    }

    getNextActions(urgency) {
        const actions = {
            low: ['Take a deep breath', 'Review your progress', 'Plan for tomorrow'],
            medium: ['Set a small goal', 'Connect with support', 'Track one metric'],
            high: ['Take immediate action', 'Set a challenge', 'Share your progress']
        };

        return actions[urgency] || actions.medium;
    }

    // Advanced Risk Prediction
    async calculateRiskScore(userData, timeHorizon = 90) {
        const riskFactors = {
            bloodSugar: this.analyzeBloodSugarTrend(userData.bloodSugarHistory),
            bloodPressure: this.analyzeBloodPressureTrend(userData.bloodPressureHistory),
            medicationAdherence: this.calculateAdherenceRisk(userData.medicationHistory),
            lifestyle: this.assessLifestyleRisk(userData.lifestyleData),
            genetics: this.assessGeneticRisk(userData.geneticProfile)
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
            timeHorizon: timeHorizon,
            recommendations: this.generateRiskRecommendations(riskFactors),
            alerts: this.generateRiskAlerts(riskFactors, totalRisk)
        };
    }

    analyzeBloodSugarTrend(history) {
        if (!history || history.length < 7) return 50;
        
        const recent = history.slice(-7);
        const average = recent.reduce((sum, val) => sum + val, 0) / recent.length;
        const trend = this.calculateTrend(recent);
        
        let risk = 50;
        if (average > 140) risk += 20;
        if (average > 180) risk += 15;
        if (trend > 0) risk += 10;
        
        return Math.min(100, Math.max(0, risk));
    }

    analyzeBloodPressureTrend(history) {
        if (!history || history.length < 7) return 50;
        
        const recent = history.slice(-7);
        const avgSystolic = recent.reduce((sum, val) => sum + val.systolic, 0) / recent.length;
        const avgDiastolic = recent.reduce((sum, val) => sum + val.diastolic, 0) / recent.length;
        
        let risk = 50;
        if (avgSystolic > 140 || avgDiastolic > 90) risk += 25;
        if (avgSystolic > 160 || avgDiastolic > 100) risk += 20;
        
        return Math.min(100, Math.max(0, risk));
    }

    calculateAdherenceRisk(medicationHistory) {
        if (!medicationHistory || medicationHistory.length < 30) return 50;
        
        const recent = medicationHistory.slice(-30);
        const adherenceRate = recent.filter(dose => dose.taken).length / recent.length;
        
        return Math.round((1 - adherenceRate) * 100);
    }

    assessLifestyleRisk(lifestyleData) {
        let risk = 50;
        
        if (lifestyleData.exercise < 150) risk += 15; // minutes per week
        if (lifestyleData.sleep < 7) risk += 10; // hours per night
        if (lifestyleData.stress > 7) risk += 15; // stress level 1-10
        if (lifestyleData.smoking) risk += 20;
        if (lifestyleData.alcohol > 2) risk += 10; // drinks per day
        
        return Math.min(100, Math.max(0, risk));
    }

    assessGeneticRisk(geneticProfile) {
        if (!geneticProfile) return 50;
        
        let risk = 50;
        if (geneticProfile.familyHistory.diabetes) risk += 15;
        if (geneticProfile.familyHistory.heartDisease) risk += 10;
        if (geneticProfile.familyHistory.hypertension) risk += 10;
        
        return Math.min(100, Math.max(0, risk));
    }

    calculateTrend(data) {
        if (data.length < 2) return 0;
        
        const n = data.length;
        const sumX = n * (n - 1) / 2;
        const sumY = data.reduce((sum, val) => sum + val, 0);
        const sumXY = data.reduce((sum, val, i) => sum + val * i, 0);
        const sumXX = n * (n - 1) * (2 * n - 1) / 6;
        
        return (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    }

    generateRiskRecommendations(riskFactors) {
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

    generateRiskAlerts(riskFactors, totalRisk) {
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

    // Gamification System
    initializeGamification() {
        this.gamificationData = {
            streak: 0,
            achievements: [],
            points: 0,
            level: 1,
            challenges: [],
            rewards: []
        };
    }

    updateStreak(action) {
        const lastAction = localStorage.getItem('lastHealthAction');
        const today = new Date().toDateString();
        
        if (lastAction === today) {
            return; // Already logged today
        }
        
        this.gamificationData.streak++;
        localStorage.setItem('lastHealthAction', today);
        localStorage.setItem('healthStreak', this.gamificationData.streak);
        
        this.checkAchievements();
        this.updatePoints(action);
    }

    checkAchievements() {
        const achievements = [
            { id: 'first_week', name: 'First Week', requirement: 7, reward: 100 },
            { id: 'first_month', name: 'First Month', requirement: 30, reward: 500 },
            { id: 'consistency', name: 'Consistency Master', requirement: 100, reward: 1000 }
        ];
        
        achievements.forEach(achievement => {
            if (this.gamificationData.streak >= achievement.requirement && 
                !this.gamificationData.achievements.includes(achievement.id)) {
                this.gamificationData.achievements.push(achievement.id);
                this.gamificationData.points += achievement.reward;
                this.showAchievementNotification(achievement);
            }
        });
    }

    updatePoints(action) {
        const pointValues = {
            medication: 10,
            exercise: 15,
            food_log: 5,
            checkup: 25,
            goal_complete: 20
        };
        
        this.gamificationData.points += pointValues[action] || 5;
        this.updateLevel();
    }

    updateLevel() {
        const newLevel = Math.floor(this.gamificationData.points / 100) + 1;
        if (newLevel > this.gamificationData.level) {
            this.gamificationData.level = newLevel;
            this.showLevelUpNotification();
        }
    }

    showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-content">
                <i class="fas fa-trophy"></i>
                <div>
                    <h4>Achievement Unlocked!</h4>
                    <p>${achievement.name}</p>
                    <span>+${achievement.reward} points</span>
                </div>
            </div>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #ffd700, #ffed4e);
            color: #333;
            padding: 1rem;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(255, 215, 0, 0.3);
            z-index: 3000;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    showLevelUpNotification() {
        const notification = document.createElement('div');
        notification.className = 'level-up-notification';
        notification.innerHTML = `
            <div class="level-up-content">
                <i class="fas fa-star"></i>
                <div>
                    <h4>Level Up!</h4>
                    <p>You're now level ${this.gamificationData.level}</p>
                    <span>Keep up the great work!</span>
                </div>
            </div>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 1rem;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
            z-index: 3000;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    async logHealthEvent(eventType, data) {
        try {
            const event = {
                timestamp: new Date().toISOString(),
                type: eventType,
                data: data,
                userId: currentUser?.id || 'anonymous'
            };

            if (typeof window.callApi === 'function') {
                await window.callApi('event', event);
            } else {
                console.warn('Backend API unavailable, event was not sent:', eventType);
            }

            return event.timestamp;
        } catch (error) {
            console.error('Failed to log health event:', error);
            return null;
        }
    }

    // Privacy and Security
    encryptData(data) {
        // Simple encryption for demo purposes
        const key = 'vytal_secret_key';
        const encrypted = btoa(JSON.stringify(data) + key);
        return encrypted;
    }

    decryptData(encryptedData) {
        try {
            const key = 'vytal_secret_key';
            const decrypted = atob(encryptedData).replace(key, '');
            return JSON.parse(decrypted);
        } catch (error) {
            console.error('Decryption failed:', error);
            return null;
        }
    }

    // Export user data (GDPR compliance)
    exportUserData() {
        const userData = {
            profile: currentUser,
            healthMetrics: this.healthMetrics,
            gamification: this.gamificationData
        };
        
        const dataStr = JSON.stringify(userData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `vytal_data_${Date.now()}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }

    // Delete user data (GDPR compliance)
    deleteUserData() {
        if (confirm('Are you sure you want to delete all your data? This action cannot be undone.')) {
            localStorage.removeItem('vytal_user');
            localStorage.removeItem('healthStreak');
            localStorage.removeItem('lastHealthAction');
            
            currentUser = null;
            showNotification('All data has been deleted.', 'success');
            
            // Redirect to home page
            setTimeout(() => {
                location.reload();
            }, 2000);
        }
    }
}

// Initialize dashboard
const healthDashboard = new VytalDashboard();

// Export for use in main script
window.healthDashboard = healthDashboard;
