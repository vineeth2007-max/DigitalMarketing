document.addEventListener('DOMContentLoaded', () => {
    renderLayout('analytics', 'Detailed Analytics');
    
    const contentArea = document.getElementById('page-content');
    const template = document.getElementById('page-template');
    contentArea.appendChild(template.content.cloneNode(true));

    populateCampaignFilter();
    updateAnalytics();

    document.getElementById('applyFiltersBtn').addEventListener('click', updateAnalytics);
});

let metricsChart;

function populateCampaignFilter() {
    const campaigns = getData('campaigns');
    const select = document.getElementById('filterCampaign');
    select.innerHTML = '<option value="">All Campaigns</option>';
    campaigns.forEach(c => {
        select.innerHTML += `<option value="${c.id}">${c.name}</option>`;
    });
}

function updateAnalytics() {
    let analytics = getData('analytics');
    
    const platform = document.getElementById('filterPlatform').value;
    const campaign = document.getElementById('filterCampaign').value;
    const type = document.getElementById('filterContentType').value;

    if (platform) analytics = analytics.filter(a => a.platform === platform);
    if (campaign) analytics = analytics.filter(a => a.campaignId === campaign);
    if (type) analytics = analytics.filter(a => a.postType === type);

    calculateMetrics(analytics);
    renderMetricsChart(analytics);
}

function calculateMetrics(data) {
    const imp = data.reduce((s, a) => s + a.impressions, 0);
    const reach = data.reduce((s, a) => s + a.reach, 0);
    const likes = data.reduce((s, a) => s + a.likes, 0);
    const comments = data.reduce((s, a) => s + a.comments, 0);
    const shares = data.reduce((s, a) => s + a.shares, 0);
    const clicks = data.reduce((s, a) => s + a.clicks, 0);
    const conv = data.reduce((s, a) => s + a.conversions, 0);
    const spend = data.reduce((s, a) => s + a.adSpend, 0);
    const rev = data.reduce((s, a) => s + a.revenue, 0);

    const engRate = reach ? (((likes + comments + shares) / reach) * 100).toFixed(2) : 0;
    const ctr = imp ? ((clicks / imp) * 100).toFixed(2) : 0;
    const convRate = clicks ? ((conv / clicks) * 100).toFixed(2) : 0;
    const roi = spend ? (((rev - spend) / spend) * 100).toFixed(0) : 0;

    document.getElementById('m-impressions').innerText = imp.toLocaleString();
    document.getElementById('m-reach').innerText = reach.toLocaleString();
    document.getElementById('m-clicks').innerText = clicks.toLocaleString();
    document.getElementById('m-conversions').innerText = conv.toLocaleString();

    document.getElementById('m-engRate').innerText = engRate + '%';
    document.getElementById('m-ctr').innerText = ctr + '%';
    document.getElementById('m-convRate').innerText = convRate + '%';
    document.getElementById('m-roi').innerText = roi + '%';
}

function renderMetricsChart(data) {
    if (metricsChart) metricsChart.destroy();

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    Chart.defaults.color = isDark ? '#adb5bd' : '#6c757d';

    const groupedData = {};
    data.forEach(a => {
        if(!groupedData[a.date]) {
            groupedData[a.date] = { imp: 0, reach: 0, clicks: 0 };
        }
        groupedData[a.date].imp += a.impressions;
        groupedData[a.date].reach += a.reach;
        groupedData[a.date].clicks += a.clicks;
    });

    const dates = Object.keys(groupedData).sort();
    const impData = dates.map(d => groupedData[d].imp);
    const reachData = dates.map(d => groupedData[d].reach);
    const clicksData = dates.map(d => groupedData[d].clicks);

    const ctx = document.getElementById('metricsChart').getContext('2d');
    metricsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [
                {
                    label: 'Impressions',
                    data: impData,
                    borderColor: '#4cc9f0',
                    backgroundColor: 'rgba(76, 201, 240, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Reach',
                    data: reachData,
                    borderColor: '#4361ee',
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Clicks',
                    data: clicksData,
                    borderColor: '#f72585',
                    backgroundColor: 'rgba(247, 37, 133, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                x: { grid: { color: isDark ? '#343a40' : '#e9ecef' } },
                y: { grid: { color: isDark ? '#343a40' : '#e9ecef' } }
            }
        }
    });
}
