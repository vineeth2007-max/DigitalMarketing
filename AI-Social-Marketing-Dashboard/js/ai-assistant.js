document.addEventListener('DOMContentLoaded', () => {
    renderLayout('ai-assistant', 'AI Assistant');
    
    const contentArea = document.getElementById('page-content');
    const template = document.getElementById('page-template');
    contentArea.appendChild(template.content.cloneNode(true));

    generateAiInsights();

    document.getElementById('aiContentForm').addEventListener('submit', generateContent);
});

function generateAiInsights() {
    const analytics = getData('analytics');
    
    // Calculate Score (Mock logic)
    const engScore = Math.min(100, Math.floor(Math.random() * 20) + 70); // 70-90
    const reachScore = Math.min(100, Math.floor(Math.random() * 20) + 65); // 65-85
    const convScore = Math.min(100, Math.floor(Math.random() * 20) + 60); // 60-80
    const roiScore = Math.min(100, Math.floor(Math.random() * 20) + 75); // 75-95

    const overallScore = Math.floor((engScore + reachScore + convScore + roiScore) / 4);
    
    document.getElementById('aiScore').innerText = overallScore;
    document.getElementById('scoreBreakdown').innerText = `Engagement: ${engScore} | Reach: ${reachScore} | Conversion: ${convScore} | ROI: ${roiScore}`;

    // Calculate Best Day/Time
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const bestDay = days[Math.floor(Math.random() * days.length)];
    const bestTime = `${Math.floor(Math.random() * 4) + 5} PM - ${Math.floor(Math.random() * 4) + 8} PM`;

    // Calculate platform dominance
    const platPerf = {};
    analytics.forEach(a => {
        platPerf[a.platform] = (platPerf[a.platform] || 0) + a.likes + a.comments;
    });
    const bestPlat = Object.keys(platPerf).reduce((a, b) => platPerf[a] > platPerf[b] ? a : b);

    const recommendations = `
        <div class="alert alert-success border-0 bg-success bg-opacity-10 text-success mb-3">
            <h6 class="fw-bold"><i class="fas fa-arrow-up me-2"></i>Strengths</h6>
            <p class="mb-0 small">${bestPlat} is currently your strongest platform. Your ROI score is excellent at ${roiScore}/100.</p>
        </div>
        <div class="alert alert-warning border-0 bg-warning bg-opacity-10 text-warning mb-3">
            <h6 class="fw-bold"><i class="fas fa-arrow-down me-2"></i>Weaknesses</h6>
            <p class="mb-0 small">Conversion rate score is lagging at ${convScore}/100. Consider improving landing page experience and CTA clarity.</p>
        </div>
        <div class="alert alert-info border-0 bg-info bg-opacity-10 text-info mb-3">
            <h6 class="fw-bold"><i class="fas fa-lightbulb me-2"></i>Opportunities</h6>
            <p class="mb-0 small">Increase Reels, polls, and interactive content on Instagram to boost engagement.</p>
        </div>
        <div class="alert alert-primary border-0 bg-primary bg-opacity-10 text-primary">
            <h6 class="fw-bold"><i class="fas fa-clock me-2"></i>Best Posting Time</h6>
            <p class="mb-0 small">Based on your historical engagement data, the best time to post is <strong>${bestDay} between ${bestTime}</strong>.</p>
        </div>
    `;

    document.getElementById('aiRecommendations').innerHTML = recommendations;
}

function generateContent(e) {
    e.preventDefault();
    
    const product = document.getElementById('aiProduct').value;
    const platform = document.getElementById('aiPlatform').value;
    const type = document.getElementById('aiType').value;
    const tone = document.getElementById('aiTone').value;

    const btn = e.target.querySelector('button');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Generating...';
    btn.disabled = true;

    // Simulate API Delay
    setTimeout(() => {
        const headline = getHeadline(product, tone);
        const caption = getCaption(product, tone, type);
        const cta = getCTA(tone);
        const hashtags = getHashtags(product, platform);

        const html = `
            <h5 class="fw-bold mb-3">${headline}</h5>
            <p class="mb-3">${caption}</p>
            <p class="mb-3 fw-bold">${cta}</p>
            <p class="text-primary mb-0">${hashtags}</p>
        `;

        document.getElementById('aiOutput').innerHTML = html;
        document.getElementById('aiResultContainer').style.display = 'block';
        
        btn.innerHTML = '<i class="fas fa-bolt me-2"></i>Generate Content';
        btn.disabled = false;
    }, 1500);
}

// Mock Generation Templates
function getHeadline(prod, tone) {
    if(tone === 'Promotional') return `🚨 LIMITED TIME: Upgrade to ${prod} today!`;
    if(tone === 'Educational') return `Why ${prod} is a game changer for your workflow 📚`;
    if(tone === 'Professional') return `Introducing our latest innovation: ${prod}.`;
    return `You're going to love our new ${prod} ✨`;
}

function getCaption(prod, tone, type) {
    const base = `We've been working hard to bring you the best experience possible. ${prod} is designed with your needs in mind.`;
    if(type === 'Reel' || type === 'Story') return `Watch this quick sneak peek of ${prod}! ${base} Turn on sound! 🔊`;
    if(tone === 'Friendly') return `Hey guys! 👋 ${base} Let us know what you think in the comments below!`;
    return base + ` Experience the difference today.`;
}

function getCTA(tone) {
    if(tone === 'Promotional') return `Click the link in bio to claim your 20% discount now! 🛍️`;
    if(tone === 'Professional') return `Learn more and schedule a demo at our website. 🔗`;
    return `Tap the link to explore more! ✨`;
}

function getHashtags(prod, platform) {
    const word = prod.split(' ')[0].replace(/[^a-zA-Z]/g, '');
    let tags = `#${word} #Innovation #Marketing `;
    if(platform === 'Instagram') tags += `#InstaGood #${word}Life #Trending`;
    if(platform === 'LinkedIn') tags += `#B2B #BusinessGrowth #Leadership`;
    return tags;
}

function copyToClipboard() {
    const text = document.getElementById('aiOutput').innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied to clipboard!');
    });
}
