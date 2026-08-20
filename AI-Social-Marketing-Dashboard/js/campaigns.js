document.addEventListener('DOMContentLoaded', () => {
    renderLayout('campaigns', 'Campaign Management');
    
    const contentArea = document.getElementById('page-content');
    const template = document.getElementById('page-template');
    contentArea.appendChild(template.content.cloneNode(true));

    renderCampaigns();

    // Event Listeners for filters
    document.getElementById('searchCampaign').addEventListener('input', renderCampaigns);
    document.getElementById('filterPlatform').addEventListener('change', renderCampaigns);
    document.getElementById('filterStatus').addEventListener('change', renderCampaigns);

    // Form submit
    document.getElementById('campaignForm').addEventListener('submit', saveCampaign);
});

let campaignModal;

function renderCampaigns() {
    const campaigns = getData('campaigns');
    const tbody = document.getElementById('campaignTableBody');
    const searchTerm = document.getElementById('searchCampaign').value.toLowerCase();
    const platformFilter = document.getElementById('filterPlatform').value;
    const statusFilter = document.getElementById('filterStatus').value;

    tbody.innerHTML = '';

    const filtered = campaigns.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchTerm);
        const matchesPlatform = platformFilter ? c.platform === platformFilter : true;
        const matchesStatus = statusFilter ? c.status === statusFilter : true;
        return matchesSearch && matchesPlatform && matchesStatus;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">No campaigns found.</td></tr>`;
        return;
    }

    filtered.forEach(c => {
        const statusClass = c.status === 'Active' ? 'success' : c.status === 'Scheduled' ? 'info' : c.status === 'Completed' ? 'secondary' : 'warning';
        
        const platformIcon = c.platform === 'Instagram' ? 'fa-instagram text-danger' : 
                             c.platform === 'Facebook' ? 'fa-facebook text-primary' :
                             c.platform === 'LinkedIn' ? 'fa-linkedin text-info' : 'fa-youtube text-danger';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="fw-semibold">${c.name}</td>
            <td><i class="fab ${platformIcon} me-2"></i> ${c.platform}</td>
            <td>${c.objective}</td>
            <td><small class="text-muted">${c.startDate} to ${c.endDate}</small></td>
            <td>₹${parseInt(c.budget).toLocaleString()}</td>
            <td><span class="badge bg-${statusClass} bg-opacity-10 text-${statusClass}">${c.status}</span></td>
            <td class="text-end">
                <button class="btn btn-sm btn-light me-1" onclick="editCampaign('${c.id}')"><i class="fas fa-edit text-primary"></i></button>
                <button class="btn btn-sm btn-light" onclick="deleteCampaign('${c.id}')"><i class="fas fa-trash text-danger"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openCampaignModal() {
    document.getElementById('campaignForm').reset();
    document.getElementById('campId').value = '';
    document.getElementById('campaignModalTitle').innerText = 'Add New Campaign';
}

function saveCampaign(e) {
    e.preventDefault();
    const id = document.getElementById('campId').value;
    const campaigns = getData('campaigns');

    const campaignData = {
        id: id || Math.random().toString(36).substr(2, 9),
        name: document.getElementById('campName').value,
        platform: document.getElementById('campPlatform').value,
        objective: document.getElementById('campObjective').value,
        startDate: document.getElementById('campStart').value,
        endDate: document.getElementById('campEnd').value,
        budget: document.getElementById('campBudget').value,
        status: document.getElementById('campStatus').value,
        targetAudience: document.getElementById('campAudience').value
    };

    if (id) {
        const index = campaigns.findIndex(c => c.id === id);
        campaigns[index] = campaignData;
    } else {
        campaigns.unshift(campaignData);
    }

    saveData('campaigns', campaigns);
    
    const modalEl = document.getElementById('campaignModal');
    const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
    modal.hide();
    
    renderCampaigns();
}

function editCampaign(id) {
    const campaigns = getData('campaigns');
    const camp = campaigns.find(c => c.id === id);
    if (!camp) return;

    document.getElementById('campId').value = camp.id;
    document.getElementById('campName').value = camp.name;
    document.getElementById('campPlatform').value = camp.platform;
    document.getElementById('campObjective').value = camp.objective;
    document.getElementById('campStart').value = camp.startDate;
    document.getElementById('campEnd').value = camp.endDate;
    document.getElementById('campBudget').value = camp.budget;
    document.getElementById('campStatus').value = camp.status;
    document.getElementById('campAudience').value = camp.targetAudience;

    document.getElementById('campaignModalTitle').innerText = 'Edit Campaign';
    
    const modal = new bootstrap.Modal(document.getElementById('campaignModal'));
    modal.show();
}

function deleteCampaign(id) {
    if(confirm('Are you sure you want to delete this campaign? This will also affect related posts and analytics.')) {
        let campaigns = getData('campaigns');
        campaigns = campaigns.filter(c => c.id !== id);
        saveData('campaigns', campaigns);
        renderCampaigns();
    }
}
