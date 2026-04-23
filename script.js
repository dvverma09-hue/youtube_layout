// --- DOM Elements ---
const videoContainer = document.getElementById('video-container');
const shortsWrapper = document.getElementById('shorts-wrapper');
const homeBtn = document.getElementById('home-btn');
const shortsBtn = document.getElementById('shorts-btn');
const categoriesBar = document.getElementById('categories-bar');
const shortsContainer = document.getElementById('shorts-container');

// --- Mock Data ---
const baseVideos = [
    { title: "Building a YouTube Clone with Modern CSS", author: "Dev Mastery", views: "1.2M views", time: "2 days ago", thumb: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500", avatar: "https://i.pravatar.cc/150?u=1" },
    { title: "Why CSS Grid is better than Flexbox in 2026", author: "Web Devs", views: "800K views", time: "1 week ago", thumb: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=500", avatar: "https://i.pravatar.cc/150?u=2" },
    { title: "JavaScript Promises: The Complete Guide", author: "JS Guru", views: "450K views", time: "5 hours ago", thumb: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=500", avatar: "https://i.pravatar.cc/150?u=3" },
    { title: "Exploring the Himalayas | 4K Drone Footage", author: "Vlog World", views: "2M views", time: "1 month ago", thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500", avatar: "https://i.pravatar.cc/150?u=4" },
    { title: "Top 10 Setup Tips for Coding Workspace", author: "Tech Inside", views: "150K views", time: "3 days ago", thumb: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=500", avatar: "https://i.pravatar.cc/150?u=5" },
    { title: "Lo-fi Hip Hop Mix - Study Beats", author: "Chill Station", views: "10M views", time: "1 year ago", thumb: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500", avatar: "https://i.pravatar.cc/150?u=7" },
    { title: "Future of AI in 2027", author: "Future Tech", views: "1.5M views", time: "10 hours ago", thumb: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500", avatar: "https://i.pravatar.cc/150?u=8" },
    { title: "Perfect Sourdough Bread Masterclass", author: "Chef Mike", views: "600K views", time: "4 days ago", thumb: "https://plus.unsplash.com/premium_photo-1667543242065-985bc888065b?w=500", avatar: "https://i.pravatar.cc/150?u=9" },
    { title: "SpaceX Starship Launch - 4K Live", author: "Space Explorers", views: "5M views", time: "1 day ago", thumb: "https://images.unsplash.com/photo-1517976487492-5750f3195933?w=500", avatar: "https://i.pravatar.cc/150?u=10" }
];

// Duplicate data to create 36 videos for an "infinite" feel
const videoData = [...baseVideos, ...baseVideos, ...baseVideos, ...baseVideos];

const shortsData = [
    { title: "Coding is Fun! 💻", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=700" },
    { title: "My Workspace Tour 2026", img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=700" },
    { title: "Morning Coffee Art ☕", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=700" },
    { title: "Gym Motivation Routine", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=700" }
];

// --- Render Home Page ---
function renderHome() {
    videoContainer.innerHTML = videoData.map((v, i) => `
        <div class="video-card">
            <img class="thumbnail" 
                 src="${v.thumb}" 
                 loading="lazy" 
                 onerror="this.src='https://via.placeholder.com/500x280?text=Thumbnail+Updated'">
            <div class="video-info">
                <img class="channel-pic" src="https://i.pravatar.cc/150?u=${i}">
                <div class="text-info">
                    <p class="video-title">${v.title}</p>
                    <p class="video-meta">${v.author}</p>
                    <p class="video-meta">${v.views} • ${v.time}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// --- Render Shorts Page ---
function renderShorts() {
    shortsWrapper.innerHTML = shortsData.map(s => `
        <div class="short-card">
            <img src="${s.img}" loading="lazy">
            <div class="short-info"><h3>${s.title}</h3></div>
        </div>
    `).join('');
}

// --- Navigation Handling ---
homeBtn.onclick = () => {
    videoContainer.style.display = 'grid';
    categoriesBar.style.display = 'flex';
    shortsContainer.style.display = 'none';
    
    homeBtn.classList.add('active');
    shortsBtn.classList.remove('active');
};

shortsBtn.onclick = () => {
    videoContainer.style.display = 'none';
    categoriesBar.style.display = 'none';
    shortsContainer.style.display = 'flex';
    
    shortsBtn.classList.add('active');
    homeBtn.classList.remove('active');
    renderShorts();
};

// Initial Start
renderHome();