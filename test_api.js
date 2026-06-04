(async () => {
  const fetch = global.fetch || (await import('node-fetch')).default;
  try {
    const riskRes = await fetch('http://localhost:3000/api/risk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bloodSugarHistory: [120,130,125,140,135,128,132],
        bloodPressureHistory: [{ systolic: 135, diastolic: 85 }],
        medicationHistory: [],
        lifestyleData: { exercise: 100, sleep: 6 },
        geneticProfile: { familyHistory: { diabetes: true } }
      })
    });
    const riskData = await riskRes.json();
    console.log('/api/risk ->', JSON.stringify(riskData, null, 2));

    const chatRes = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'I feel tired after meals', mood: 'tired', healthData: {} })
    });
    const chatData = await chatRes.json();
    console.log('/api/chat ->', JSON.stringify(chatData, null, 2));

    const initRes = await fetch('http://localhost:3000/api/user/init', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'test_user_1', profile: { email: 'test@example.com' }, healthData: {} })
    });
    const initData = await initRes.json();
    console.log('/api/user/init ->', JSON.stringify(initData, null, 2));

  } catch (err) {
    console.error('Test script error:', err);
  }
})();
