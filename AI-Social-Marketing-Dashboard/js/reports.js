document.addEventListener('DOMContentLoaded', () => {
    renderLayout('reports', 'Reports');
    
    const contentArea = document.getElementById('page-content');
    const template = document.getElementById('page-template');
    contentArea.appendChild(template.content.cloneNode(true));

    document.getElementById('reportDate').innerText = 'Report Generated: ' + new Date().toLocaleDateString();
    
    generateReportData();
});

function generateReportData() {
    const campaigns = getData('campaigns');
    const analytics = getData('analytics');

    // Grand Totals
    const tReach = analytics.reduce((s, a) => s + a.reach, 0);
    const tSpend = analytics.reduce((s, a) => s + a.adSpend, 0);
    const tRev = analytics.reduce((s, a) => s + a.revenue, 0);
    const tROI = tSpend ? (((tRev - tSpend) / tSpend) * 100).toFixed(0) : 0;

    document.getElementById('r-reach').innerText = tReach.toLocaleString();
    document.getElementById('r-rev').innerText = '₹' + tRev.toLocaleString();
    document.getElementById('r-roi').innerText = tROI + '%';
    
    // Dynamic Score (Mock)
    document.getElementById('r-score').innerText = Math.floor(Math.random() * 15 + 80) + '/100';

    // Best Platform & Type & Audience
    const pCounts = {}, tCounts = {}, aCounts = {};
    analytics.forEach(a => {
        pCounts[a.platform] = (pCounts[a.platform] || 0) + a.reach;
        tCounts[a.postType] = (tCounts[a.postType] || 0) + a.reach;
        aCounts[a.ageGroup] = (aCounts[a.ageGroup] || 0) + a.reach;
    });

    const getTop = (obj) => Object.keys(obj).reduce((a, b) => obj[a] > obj[b] ? a : b);

    document.getElementById('r-bestPlat').innerText = getTop(pCounts);
    document.getElementById('r-bestType').innerText = getTop(tCounts);
    document.getElementById('r-bestAudience').innerText = getTop(aCounts);

    // Campaign Breakdown
    const tbody = document.getElementById('r-campTable');
    tbody.innerHTML = '';
    
    let bestCampName = '-';
    let maxCampReach = 0;

    campaigns.slice(0, 8).forEach(c => {
        const cAna = analytics.filter(a => a.campaignId === c.id);
        const reach = cAna.reduce((s, a) => s + a.reach, 0);
        const eng = cAna.reduce((s, a) => s + a.likes + a.comments + a.shares, 0);
        const conv = cAna.reduce((s, a) => s + a.conversions, 0);
        const spend = cAna.reduce((s, a) => s + a.adSpend, 0);
        const rev = cAna.reduce((s, a) => s + a.revenue, 0);
        const roi = spend ? (((rev - spend) / spend) * 100).toFixed(0) : 0;

        if(reach > maxCampReach) {
            maxCampReach = reach;
            bestCampName = c.name;
        }

        tbody.innerHTML += `
            <tr>
                <td class="fw-semibold">${c.name}</td>
                <td>${c.platform}</td>
                <td>${reach.toLocaleString()}</td>
                <td>${eng.toLocaleString()}</td>
                <td>${conv.toLocaleString()}</td>
                <td>₹${spend.toLocaleString()}</td>
                <td>₹${rev.toLocaleString()}</td>
                <td class="text-${roi > 100 ? 'success' : 'warning'}">${roi}%</td>
            </tr>
        `;
    });

    document.getElementById('r-bestCamp').innerText = bestCampName;
}
