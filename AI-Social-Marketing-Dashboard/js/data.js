// Generate Mock Data for AI Social Marketing Dashboard

const generateId = () => Math.random().toString(36).substr(2, 9);

const PLATFORMS = ['Instagram', 'Facebook', 'YouTube', 'LinkedIn'];
const OBJECTIVES = ['Brand Awareness', 'Engagement', 'Traffic', 'Lead Generation', 'Sales'];
const STATUSES = ['Draft', 'Scheduled', 'Active', 'Completed'];
const CONTENT_TYPES = ['Image', 'Video', 'Reel', 'Story', 'Carousel', 'Text'];
const LOCATIONS = ['Chennai', 'Coimbatore', 'Madurai', 'Bengaluru', 'Hyderabad', 'Mumbai', 'Delhi'];
const AGE_GROUPS = ['18-24', '25-34', '35-44', '45+'];
const GENDERS = ['Male', 'Female', 'Other'];

// 1. Initial Campaigns Data
const initialCampaigns = [
    { id: generateId(), name: "Summer Sale 2026", platform: "Instagram", startDate: "2026-06-01", endDate: "2026-06-30", budget: 5000, targetAudience: "18-34, Metro", objective: "Sales", status: "Completed" },
    { id: generateId(), name: "B2B Lead Gen Q3", platform: "LinkedIn", startDate: "2026-07-01", endDate: "2026-09-30", budget: 15000, targetAudience: "Professionals, IT", objective: "Lead Generation", status: "Active" },
    { id: generateId(), name: "Product Launch Teaser", platform: "YouTube", startDate: "2026-08-10", endDate: "2026-08-25", budget: 10000, targetAudience: "Tech Enthusiasts", objective: "Brand Awareness", status: "Active" },
    { id: generateId(), name: "Weekly Engagement", platform: "Facebook", startDate: "2026-08-01", endDate: "2026-08-31", budget: 2000, targetAudience: "25-45, Generic", objective: "Engagement", status: "Active" },
    { id: generateId(), name: "Diwali Special Offer", platform: "Instagram", startDate: "2026-10-15", endDate: "2026-11-05", budget: 25000, targetAudience: "Pan India", objective: "Sales", status: "Scheduled" },
    { id: generateId(), name: "Tech Webinar Series", platform: "LinkedIn", startDate: "2026-09-05", endDate: "2026-09-06", budget: 3000, targetAudience: "Developers", objective: "Lead Generation", status: "Scheduled" },
    { id: generateId(), name: "Customer Testimonials", platform: "YouTube", startDate: "2026-07-15", endDate: "2026-12-31", budget: 5000, targetAudience: "All", objective: "Brand Awareness", status: "Active" },
    { id: generateId(), name: "Flash Sale Friday", platform: "Facebook", startDate: "2026-08-21", endDate: "2026-08-21", budget: 1000, targetAudience: "18-45", objective: "Sales", status: "Draft" },
    { id: generateId(), name: "Meme Marketing", platform: "Instagram", startDate: "2026-08-01", endDate: "2026-12-31", budget: 4000, targetAudience: "18-24", objective: "Engagement", status: "Active" },
    { id: generateId(), name: "Corporate Branding", platform: "LinkedIn", startDate: "2026-01-01", endDate: "2026-12-31", budget: 20000, targetAudience: "B2B", objective: "Brand Awareness", status: "Active" },
    { id: generateId(), name: "Vlog Series 1", platform: "YouTube", startDate: "2026-06-01", endDate: "2026-07-31", budget: 8000, targetAudience: "18-35", objective: "Traffic", status: "Completed" },
    { id: generateId(), name: "Local Store Opening", platform: "Facebook", startDate: "2026-09-01", endDate: "2026-09-10", budget: 1500, targetAudience: "Chennai", objective: "Traffic", status: "Scheduled" }
];

// 2. Initial Posts Data
const initialPosts = [];
for (let i = 0; i < 30; i++) {
    const platform = PLATFORMS[Math.floor(Math.random() * PLATFORMS.length)];
    const type = CONTENT_TYPES[Math.floor(Math.random() * CONTENT_TYPES.length)];
    const statusArr = ['Draft', 'Scheduled', 'Published'];
    
    initialPosts.push({
        id: generateId(),
        title: `Social Post #${i+1}`,
        caption: `This is a great caption for our amazing ${type} on ${platform}! #marketing #growth`,
        platform: platform,
        contentType: type,
        campaignId: initialCampaigns[Math.floor(Math.random() * initialCampaigns.length)].id,
        date: `2026-08-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
        time: `${String(Math.floor(Math.random() * 12) + 8).padStart(2, '0')}:00`,
        status: statusArr[Math.floor(Math.random() * statusArr.length)]
    });
}

// 3. Analytics Data (100 records)
const initialAnalytics = [];
for (let i = 0; i < 100; i++) {
    const impressions = Math.floor(Math.random() * 10000) + 1000;
    const reach = Math.floor(impressions * (Math.random() * 0.4 + 0.4)); // 40-80% of impressions
    const likes = Math.floor(reach * (Math.random() * 0.1 + 0.02)); // 2-12% of reach
    const comments = Math.floor(likes * (Math.random() * 0.2 + 0.05));
    const shares = Math.floor(likes * (Math.random() * 0.1 + 0.01));
    const clicks = Math.floor(reach * (Math.random() * 0.05 + 0.01));
    const conversions = Math.floor(clicks * (Math.random() * 0.1 + 0.01));
    const adSpend = Math.floor(Math.random() * 500) + 50;
    const revenue = conversions * (Math.floor(Math.random() * 100) + 20);

    initialAnalytics.push({
        id: generateId(),
        date: `2026-08-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
        platform: PLATFORMS[Math.floor(Math.random() * PLATFORMS.length)],
        campaignId: initialCampaigns[Math.floor(Math.random() * initialCampaigns.length)].id,
        postType: CONTENT_TYPES[Math.floor(Math.random() * CONTENT_TYPES.length)],
        impressions, reach, likes, comments, shares, clicks, conversions, adSpend, revenue,
        ageGroup: AGE_GROUPS[Math.floor(Math.random() * AGE_GROUPS.length)],
        gender: GENDERS[Math.floor(Math.random() * GENDERS.length)],
        location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)]
    });
}

// Initialize LocalStorage if empty
function initializeData() {
    if (!localStorage.getItem('devseed_campaigns')) {
        localStorage.setItem('devseed_campaigns', JSON.stringify(initialCampaigns));
    }
    if (!localStorage.getItem('devseed_posts')) {
        localStorage.setItem('devseed_posts', JSON.stringify(initialPosts));
    }
    if (!localStorage.getItem('devseed_analytics')) {
        localStorage.setItem('devseed_analytics', JSON.stringify(initialAnalytics));
    }
}

initializeData();

// Utility function to get data
const getData = (key) => JSON.parse(localStorage.getItem(`devseed_${key}`)) || [];
const saveData = (key, data) => localStorage.setItem(`devseed_${key}`, JSON.stringify(data));
