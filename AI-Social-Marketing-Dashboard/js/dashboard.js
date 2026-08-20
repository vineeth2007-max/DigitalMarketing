document.addEventListener('DOMContentLoaded', () => {
    renderLayout('dashboard', 'Dashboard Overview');
    
    // Inject content
    const contentArea = document.getElementById('page-content');
    const template = document.getElementById('page-template');
    contentArea.appendChild(template.content.cloneNode(true));

    calculateKPIs();
    renderCharts();
});

let charts = [];

function calculateKPIs() {
    const campaigns = getData('campaigns');
    const analytics = getData('analytics');

    const totalReach = analytics.reduce((sum, item) => sum + item.reach, 0);
    const totalLikes = analytics.reduce((sum, item) => sum + item.likes, 0);
    const totalComments = analytics.reduce((sum, item) => sum + item.comments, 0);
    const totalShares = analytics.reduce((sum, item) => sum + item.shares, 0);
    const totalConversions = analytics.reduce((sum, item) => sum + item.conversions, 0);
    const totalAdSpend = analytics.reduce((sum, item) => sum + item.adSpend, 0);
    const totalRevenue = analytics.reduce((sum, item) => sum + item.revenue, 0);

    const engagementRate = totalReach ? (((totalLikes + totalComments + totalShares) / totalReach) * 100).toFixed(2) : 0;
    const roi = totalAdSpend ? (((totalRevenue - totalAdSpend) / totalAdSpend) * 100).toFixed(0) : 0;

    document.getElementById('kpi-campaigns').innerText = campaigns.length;
    document.getElementById('kpi-reach').innerText = totalReach.toLocaleString();
    document.getElementById('kpi-engagement').innerText = engagementRate + '%';
    document.getElementById('kpi-leads').innerText = totalConversions.toLocaleString();
    document.getElementById('kpi-spend').innerText = '₹' + totalAdSpend.toLocaleString();
    document.getElementById('kpi-revenue').innerText = '₹' + totalRevenue.toLocaleString();
    document.getElementById('kpi-roi').innerText = roi + '% ROI';
}

function renderCharts() {
    // Destroy existing charts if any
    charts.forEach(c => c.destroy());
    charts = [];

    const analytics = getData('analytics');
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#adb5bd' : '#6c757d';
    const gridColor = isDark ? '#343a40' : '#e9ecef';

    Chart.defaults.color = textColor;
    Chart.defaults.font.family = "'Inter', sans-serif";

    // 1. Engagement Over Time (Line)
    // Group by date
    const dateData = {};
    analytics.forEach(a => {
        if(!dateData[a.date]) dateData[a.date] = 0;
        dateData[a.date] += (a.likes + a.comments + a.shares);
    });
    
    // Sort dates
    const sortedDates = Object.keys(dateData).sort();
    const engagementValues = sortedDates.map(d => dateData[d]);

    const ctxEng = document.getElementById('engagementChart').getContext('2d');
    charts.push(new Chart(ctxEng, {
        type: 'line',
        data: {
            labels: sortedDates,
            datasets: [{
                label: 'Total Engagement',
                data: engagementValues,
                borderColor: '#4361ee',
                backgroundColor: 'rgba(67, 97, 238, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            scales: {
                x: { grid: { color: gridColor } },
                y: { grid: { color: gridColor } }
            }
        }
    }));

    // 2. Platform Performance (Doughnut)
    const platformData = {};
    analytics.forEach(a => {
        if(!platformData[a.platform]) platformData[a.platform] = 0;
        platformData[a.platform] += a.reach;
    });

    const ctxPlat = document.getElementById('platformChart').getContext('2d');
    charts.push(new Chart(ctxPlat, {
        type: 'doughnut',
        data: {
            labels: Object.keys(platformData),
            datasets: [{
                data: Object.values(platformData),
                backgroundColor: ['#f72585', '#4cc9f0', '#f8961e', '#4361ee'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            cutout: '70%',
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    }));

    // 3. Campaign Performance (Bar)
    const campaigns = getData('campaigns');
    const campNames = campaigns.slice(0, 5).map(c => c.name); // top 5
    const campReach = campNames.map(name => {
        const camp = campaigns.find(c => c.name === name);
        if(!camp) return 0;
        return analytics.filter(a => a.campaignId === camp.id).reduce((sum, a) => sum + a.reach, 0);
    });

    const ctxCamp = document.getElementById('campaignChart').getContext('2d');
    charts.push(new Chart(ctxCamp, {
        type: 'bar',
        data: {
            labels: campNames,
            datasets: [{
                label: 'Reach',
                data: campReach,
                backgroundColor: '#4cc9f0',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            scales: {
                x: { grid: { display: false } },
                y: { grid: { color: gridColor } }
            }
        }
    }));

    // 4. Conversion Funnel (Bar rotated)
    const tImpressions = analytics.reduce((s, a) => s + a.impressions, 0);
    const tReach = analytics.reduce((s, a) => s + a.reach, 0);
    const tClicks = analytics.reduce((s, a) => s + a.clicks, 0);
    const tLeads = analytics.reduce((s, a) => s + a.conversions, 0); // Using conversions as leads here

    const ctxFunnel = document.getElementById('funnelChart').getContext('2d');
    charts.push(new Chart(ctxFunnel, {
        type: 'bar',
        data: {
            labels: ['Impressions', 'Reach', 'Clicks', 'Conversions'],
            datasets: [{
                label: 'Count',
                data: [tImpressions, tReach, tClicks, tLeads],
                backgroundColor: ['#4361ee', '#3f37c9', '#4cc9f0', '#f72585'],
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { grid: { color: gridColor } },
                y: { grid: { display: false } }
            }
        }
    }));
}
