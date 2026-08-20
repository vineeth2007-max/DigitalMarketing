document.addEventListener('DOMContentLoaded', () => {
    renderLayout('content-planner', 'Content Planner');
    
    const contentArea = document.getElementById('page-content');
    const template = document.getElementById('page-template');
    contentArea.appendChild(template.content.cloneNode(true));

    populateCampaignDropdown();
    renderPosts();

    // Event Listeners
    document.getElementById('searchPost').addEventListener('input', renderPosts);
    document.getElementById('filterPlatform').addEventListener('change', renderPosts);
    document.getElementById('filterType').addEventListener('change', renderPosts);
    document.getElementById('filterStatus').addEventListener('change', renderPosts);

    document.getElementById('postForm').addEventListener('submit', savePost);
});

function populateCampaignDropdown() {
    const campaigns = getData('campaigns');
    const select = document.getElementById('postCampaign');
    select.innerHTML = '<option value="">Select Campaign</option>';
    campaigns.forEach(c => {
        select.innerHTML += `<option value="${c.id}">${c.name}</option>`;
    });
}

function renderPosts() {
    const posts = getData('posts');
    const campaigns = getData('campaigns');
    const container = document.getElementById('postsContainer');
    
    const searchTerm = document.getElementById('searchPost').value.toLowerCase();
    const platformFilter = document.getElementById('filterPlatform').value;
    const typeFilter = document.getElementById('filterType').value;
    const statusFilter = document.getElementById('filterStatus').value;

    container.innerHTML = '';

    const filtered = posts.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm) || p.caption.toLowerCase().includes(searchTerm);
        const matchesPlatform = platformFilter ? p.platform === platformFilter : true;
        const matchesType = typeFilter ? p.contentType === typeFilter : true;
        const matchesStatus = statusFilter ? p.status === statusFilter : true;
        return matchesSearch && matchesPlatform && matchesType && matchesStatus;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="col-12 text-center text-muted py-5">No posts found.</div>`;
        return;
    }

    filtered.forEach(p => {
        const camp = campaigns.find(c => c.id === p.campaignId);
        const campName = camp ? camp.name : 'Unknown Campaign';
        
        const statusClass = p.status === 'Published' ? 'success' : p.status === 'Scheduled' ? 'primary' : 'secondary';
        const platformIcon = p.platform === 'Instagram' ? 'fa-instagram text-danger' : 
                             p.platform === 'Facebook' ? 'fa-facebook text-primary' :
                             p.platform === 'LinkedIn' ? 'fa-linkedin text-info' : 'fa-youtube text-danger';

        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4 col-xl-3';
        col.innerHTML = `
            <div class="card h-100 border-0 shadow-sm position-relative">
                <div class="card-body">
                    <div class="d-flex justify-content-between mb-2">
                        <span class="badge bg-${statusClass} bg-opacity-10 text-${statusClass}">${p.status}</span>
                        <i class="fab ${platformIcon} fs-5"></i>
                    </div>
                    <h6 class="fw-bold text-truncate">${p.title}</h6>
                    <p class="small text-muted mb-2 text-truncate" title="${p.caption}">${p.caption}</p>
                    
                    <div class="mt-3">
                        <small class="d-block text-muted"><i class="fas fa-calendar-alt me-1"></i> ${p.date} at ${p.time}</small>
                        <small class="d-block text-muted mt-1"><i class="fas fa-photo-video me-1"></i> ${p.contentType}</small>
                        <small class="d-block text-primary mt-1 text-truncate"><i class="fas fa-bullhorn me-1"></i> ${campName}</small>
                    </div>
                </div>
                <div class="card-footer bg-transparent border-top-0 d-flex justify-content-end gap-2 pb-3">
                    ${p.status !== 'Published' ? `<button class="btn btn-sm btn-outline-success" onclick="markPublished('${p.id}')" title="Mark Published"><i class="fas fa-check"></i></button>` : ''}
                    <button class="btn btn-sm btn-light" onclick="editPost('${p.id}')"><i class="fas fa-edit text-primary"></i></button>
                    <button class="btn btn-sm btn-light" onclick="deletePost('${p.id}')"><i class="fas fa-trash text-danger"></i></button>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

function openPostModal() {
    document.getElementById('postForm').reset();
    document.getElementById('postId').value = '';
    document.getElementById('postModalTitle').innerText = 'Schedule New Post';
    new bootstrap.Modal(document.getElementById('postModal')).show();
}

function savePost(e) {
    e.preventDefault();
    const id = document.getElementById('postId').value;
    const posts = getData('posts');

    const postData = {
        id: id || Math.random().toString(36).substr(2, 9),
        title: document.getElementById('postTitle').value,
        caption: document.getElementById('postCaption').value,
        platform: document.getElementById('postPlatform').value,
        contentType: document.getElementById('postType').value,
        campaignId: document.getElementById('postCampaign').value,
        date: document.getElementById('postDate').value,
        time: document.getElementById('postTime').value,
        status: document.getElementById('postStatus').value
    };

    if (id) {
        const index = posts.findIndex(p => p.id === id);
        posts[index] = postData;
    } else {
        posts.unshift(postData);
    }

    saveData('posts', posts);
    bootstrap.Modal.getInstance(document.getElementById('postModal')).hide();
    renderPosts();
}

function editPost(id) {
    const posts = getData('posts');
    const post = posts.find(p => p.id === id);
    if (!post) return;

    document.getElementById('postId').value = post.id;
    document.getElementById('postTitle').value = post.title;
    document.getElementById('postCaption').value = post.caption;
    document.getElementById('postPlatform').value = post.platform;
    document.getElementById('postType').value = post.contentType;
    document.getElementById('postCampaign').value = post.campaignId;
    document.getElementById('postDate').value = post.date;
    document.getElementById('postTime').value = post.time;
    document.getElementById('postStatus').value = post.status;

    document.getElementById('postModalTitle').innerText = 'Edit Post';
    new bootstrap.Modal(document.getElementById('postModal')).show();
}

function deletePost(id) {
    if(confirm('Are you sure you want to delete this scheduled post?')) {
        let posts = getData('posts');
        posts = posts.filter(p => p.id !== id);
        saveData('posts', posts);
        renderPosts();
    }
}

function markPublished(id) {
    let posts = getData('posts');
    const index = posts.findIndex(p => p.id === id);
    if(index > -1) {
        posts[index].status = 'Published';
        saveData('posts', posts);
        renderPosts();
    }
}
