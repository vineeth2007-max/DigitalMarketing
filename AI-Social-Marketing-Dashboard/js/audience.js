document.addEventListener('DOMContentLoaded', () => {
    renderLayout('audience', 'Audience Insights');
    
    const contentArea = document.getElementById('page-content');
    const template = document.getElementById('page-template');
    contentArea.appendChild(template.content.cloneNode(true));

    renderAudienceInsights();
});

let charts = [];

function renderAudienceInsights() {
    const analytics = getData('analytics');
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    Chart.defaults.color = isDark ? '#adb5bd' : '#6c757d';

    const ageCounts = {};
    const genderCounts = {};
    const locationCounts = {};
    const platformCounts = {};

    analytics.forEach(a => {
        // Aggregate by impressions for audience size estimation
        ageCounts[a.ageGroup] = (ageCounts[a.ageGroup] || 0) + a.impressions;
        genderCounts[a.gender] = (genderCounts[a.gender] || 0) + a.impressions;
        locationCounts[a.location] = (locationCounts[a.location] || 0) + a.impressions;
        platformCounts[a.platform] = (platformCounts[a.platform] || 0) + a.impressions;
    });

    // Calculate Tops
    const getTop = (obj) => Object.keys(obj).reduce((a, b) => obj[a] > obj[b] ? a : b);
    
    document.getElementById('topAgeGender').innerText = `${getTop(ageCounts)} / ${getTop(genderCounts)}`;
    document.getElementById('topLocation').innerText = getTop(locationCounts);
    document.getElementById('bestPlatform').innerText = getTop(platformCounts);

    // 1. Age Chart
    charts.push(new Chart(document.getElementById('ageChart').getContext('2d'), {
        type: 'pie',
        data: {
            labels: Object.keys(ageCounts),
            datasets: [{
                data: Object.values(ageCounts),
                backgroundColor: ['#4361ee', '#4cc9f0', '#f72585', '#f8961e'],
                borderWidth: 0
            }]
        },
        options: { responsive: true }
    }));

    // 2. Gender Chart
    charts.push(new Chart(document.getElementById('genderChart').getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: Object.keys(genderCounts),
            datasets: [{
                data: Object.values(genderCounts),
                backgroundColor: ['#3f37c9', '#f72585', '#adb5bd'],
                borderWidth: 0
            }]
        },
        options: { responsive: true }
    }));

    // 3. Location Chart
    const sortedLoc = Object.entries(locationCounts).sort((a,b) => b[1]-a[1]).slice(0,5);
    charts.push(new Chart(document.getElementById('locationChart').getContext('2d'), {
        type: 'bar',
        data: {
            labels: sortedLoc.map(l => l[0]),
            datasets: [{
                label: 'Audience Size',
                data: sortedLoc.map(l => l[1]),
                backgroundColor: '#4cc9f0',
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { color: isDark ? '#343a40' : '#e9ecef' } },
                y: { grid: { display: false } }
            }
        }
    }));
}
