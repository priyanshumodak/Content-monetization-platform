// Emergency Working Version - CreteChain Platform
console.log("🚨 Emergency version loading...");

const app = document.getElementById("app");

// Simple state
let mockData = {
  contents: [],
  nextId: 1
};

// Initialize immediately
document.addEventListener("DOMContentLoaded", function() {
  console.log("✅ Emergency version ready!");
  renderHome();
  setupNavigation();
});

function setupNavigation() {
  console.log("🧭 Setting up simple navigation...");
  
  const navHome = document.getElementById("nav-home");
  const navExplore = document.getElementById("nav-explore");
  const navCreate = document.getElementById("nav-create");
  const connectWallet = document.getElementById("connect-wallet-btn");
  
  if (navHome) {
    navHome.onclick = (e) => {
      e.preventDefault();
      renderHome();
    };
  }
  
  if (navExplore) {
    navExplore.onclick = (e) => {
      e.preventDefault();
      renderExplore();
    };
  }
  
  if (navCreate) {
    navCreate.onclick = (e) => {
      e.preventDefault();
      renderCreate();
    };
  }
  
  if (connectWallet) {
    connectWallet.onclick = () => {
      alert("✅ Wallet connected! You now have 15 ICP to spend.");
    };
  }
  
  console.log("✅ Navigation setup complete");
}

function renderHome() {
  console.log("🏠 Rendering Home Page");
  
  app.innerHTML = `
    <header class="hero">
      <h1>
        Monetize Your Content <span class="gradient-text">Without</span><br />
        <span class="gradient-text">Gatekeepers</span>
      </h1>
      <p class="subtitle">
        A decentralized platform on Internet Computer Protocol where creators publish, monetize, and distribute content directly to their audience. Own your work, earn fairly, and build without limits.
      </p>
      <div class="hero-buttons">
        <button class="cta" onclick="renderCreate()">Start Creating</button>
        <button class="cta alt" onclick="renderExplore()">Explore Content</button>
      </div>
    </header>
    
    <section class="stats">
      <div class="stat-card">
        <div class="stat-icon">🧑‍💻</div>
        <div class="stat-info">
          <span class="stat-main">${mockData.contents.length}</span>
          <span class="stat-label">Active Creators</span>
        </div>
        <span class="stat-growth green">+23%</span>
      </div>
      <div class="stat-card">
        <div class="stat-icon">$</div>
        <div class="stat-info">
          <span class="stat-main">$${(mockData.contents.length * 125).toLocaleString()}</span>
          <span class="stat-label">Total Earnings</span>
        </div>
        <span class="stat-growth blue">+45%</span>
      </div>
      <div class="stat-card">
        <div class="stat-icon">👁️</div>
        <div class="stat-info">
          <span class="stat-main">${(mockData.contents.length * 1250).toLocaleString()}</span>
          <span class="stat-label">Content Views</span>
        </div>
        <span class="stat-growth green">+67%</span>
      </div>
      <div class="stat-card">
        <div class="stat-icon">✔️</div>
        <div class="stat-info">
          <span class="stat-main">94.8%</span>
          <span class="stat-label">Success Rate</span>
        </div>
        <span class="stat-growth orange">+12%</span>
      </div>
    </section>
    
    <section class="featured">
      <h2>Featured Content</h2>
      <p>Discover amazing content from our creator community</p>
      <div class="content-cards" id="featured-content">
        ${mockData.contents.length === 0 ? 
          '<div style="text-align: center; color: #c6b8e9; padding: 40px;">No content yet. <a href="#" onclick="renderCreate()" style="color: white;">Create the first content!</a></div>' :
          mockData.contents.slice(0, 3).map(renderContentCard).join('')
        }
      </div>
    </section>
  `;
}

function renderExplore() {
  console.log("🔍 Rendering Explore Page");
  
  app.innerHTML = `
    <section class="featured">
      <h2>All Content</h2>
      <p>Discover all content from our creator community</p>
      <div class="content-cards" id="all-content">
        ${mockData.contents.length === 0 ? 
          '<div style="text-align: center; color: #c6b8e9; padding: 40px;">No content yet. <a href="#" onclick="renderCreate()" style="color: white;">Create the first content!</a></div>' :
          mockData.contents.map(renderContentCard).join('')
        }
      </div>
      <button class="cta alt" onclick="renderHome()" style="margin-top:32px;">Back Home</button>
    </section>
  `;
}

function renderCreate() {
  console.log("🎨 Rendering Create Page");
  
  app.innerHTML = `
    <div class="cta-page">
      <div class="cta-panel">
        <h1>🎨 Create Your Content</h1>
        <p style="color: #cac7e8; margin-bottom: 30px;">Share your work with the world and monetize directly</p>
        
        <form id="create-form">
          <div class="form-section">
            <h3>📝 Content Details</h3>
            <input type="text" id="input-title" placeholder="Give your content a catchy title" required />
            <select id="input-type" required>
              <option value="">Select Content Type</option>
              <option value="Article">📄 Article</option>
              <option value="Video">🎥 Video</option>
              <option value="Audio">🎵 Audio/Podcast</option>
              <option value="Image">🖼️ Image</option>
              <option value="Document">📑 Document</option>
              <option value="Course">🎓 Course</option>
              <option value="Tutorial">🛠️ Tutorial</option>
              <option value="Other">🔧 Other</option>
            </select>
            <textarea id="input-desc" placeholder="Describe what makes your content special..." required rows="4"></textarea>
            <input type="text" id="input-tags" placeholder="Tags (e.g. technology, tutorial, beginner)" />
          </div>
          
          <div class="form-section">
            <h3>💰 Pricing</h3>
            <div class="price-input-group">
              <input type="number" id="input-price" placeholder="0.0" min="0" step="0.01" required />
              <span class="price-label">ICP</span>
            </div>
            <label class="checkbox-label">
              <input type="checkbox" id="input-premium" />
              <span class="checkmark"></span>
              Premium Content (Higher visibility)
            </label>
          </div>
          
          <div class="form-section">
            <h3>🌐 Content Link</h3>
            <input type="url" id="input-url" placeholder="https://your-content-url.com" />
            <small>Link to your content hosted elsewhere (YouTube, Medium, etc.)</small>
          </div>
          
          <div class="form-actions">
            <button class="cta" type="submit">🚀 Publish Content</button>
            <button class="cta alt" type="button" onclick="renderExplore()">👀 Explore More</button>
          </div>
        </form>
      </div>
    </div>
  `;
  
  // Setup form
  document.getElementById('create-form').onsubmit = function(e) {
    e.preventDefault();
    
    const title = document.getElementById('input-title').value;
    const content_type = document.getElementById('input-type').value;
    const description = document.getElementById('input-desc').value;
    const tags = document.getElementById('input-tags').value.split(',').map(t => t.trim()).filter(Boolean);
    const price_icp = parseFloat(document.getElementById('input-price').value) || 0;
    const is_premium = document.getElementById('input-premium').checked;
    const url = document.getElementById('input-url').value;
    
    if (!title || !content_type || !description) {
      alert('⚠️ Please fill in all required fields');
      return;
    }
    
    // Add content
    const content = {
      id: mockData.nextId++,
      creator: "Creator" + Date.now().toString().slice(-4),
      title,
      content_type,
      description,
      tags,
      price_icp,
      earnings: 0,
      views: 0,
      likes: 0,
      comments: 0,
      is_premium,
      created_at: Date.now(),
      url: url ? [url] : []
    };
    
    mockData.contents.unshift(content);
    
    alert('✅ Content published successfully!');
    renderExplore();
  };
}

function renderContentCard(c) {
  return `
    <div class="content-card">
      <div class="cc-header">
        <div class="cc-avatar">${c.creator[0]}${c.creator[1] || ''}</div>
        <div class="cc-user-info">
          <span class="cc-username">${c.creator}</span>
          <span class="cc-handle">@${c.creator.toLowerCase()}</span>
        </div>
        <span class="cc-type-badge">${c.content_type}</span>
      </div>
      <h3>${c.title}</h3>
      <p>${c.description}</p>
      <div class="cc-tags">${c.tags.map(t => `<span class="cc-tag">${t}</span>`).join('')}</div>
      <div class="cc-stats">
        <span>👁️ ${c.views}</span>
        <span>❤️ ${c.likes}</span>
        <span>💬 ${c.comments}</span>
      </div>
      <div>
        <span class="cc-price">${c.price_icp} ICP</span>
        ${c.is_premium ? '<span class="cc-premium">Premium</span>' : ''}
        <span style="color: #4ade80; float: right; font-weight:600;">$${c.earnings}</span>
      </div>
      <div class="cc-btns">
        <button class="cc-view" onclick="viewContent(${c.id})">👁️ View</button>
        <button class="cc-like" onclick="likeContent(${c.id})">❤️ Like</button>
      </div>
      ${c.url && c.url.length ? `<div style="margin-top:5px;"><a href="${c.url[0]}" target="_blank" style="color: white; text-decoration: underline; font-weight: 600;">🔗 View Resource</a></div>` : ''}
    </div>
  `;
}

function viewContent(id) {
  const content = mockData.contents.find(c => c.id === id);
  if (content) {
    content.views++;
    alert(`👁️ Viewing: ${content.title}\n\nViews: ${content.views}`);
    renderExplore(); // Refresh to show updated view count
  }
}

function likeContent(id) {
  const content = mockData.contents.find(c => c.id === id);
  if (content) {
    content.likes++;
    alert(`❤️ Liked: ${content.title}\n\nLikes: ${content.likes}`);
    renderExplore(); // Refresh to show updated like count
  }
}

console.log("🎉 Emergency CreteChain Platform Ready!");
