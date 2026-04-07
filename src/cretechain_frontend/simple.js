// Simple CreteChain Platform - No ES6 Modules
console.log("🚀 CreteChain Platform Loading...");

// Global variables
let backend = null;
let currentUser = null;
const app = document.getElementById("app");

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", async function() {
  console.log("✅ DOM Content Loaded");
  
  // Try to load backend
  try {
    // For now, we'll create a mock backend
    backend = createMockBackend();
    console.log("✅ Backend connected");
  } catch (error) {
    console.log("⚠️ Using mock backend:", error);
    backend = createMockBackend();
  }
  
  // Check if user is already logged in
  const savedUser = localStorage.getItem('cretechain_user');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    console.log('👤 User logged in:', currentUser.username);
    setupNavigation();
    route(window.location.hash);
  } else {
    // Show login page
    renderLogin();
  }
});

// Setup navigation
function setupNavigation() {
  console.log("🧭 Setting up navigation...");
  
  const navHome = document.getElementById("nav-home");
  const navExplore = document.getElementById("nav-explore");
  const navCreate = document.getElementById("nav-create");
  const connectWallet = document.getElementById("connect-wallet-btn");
  
  if (navHome) {
    navHome.onclick = (e) => {
      e.preventDefault();
      console.log("🏠 Home clicked");
      window.location.hash = "#home";
    };
  }
  
  if (navExplore) {
    navExplore.onclick = (e) => {
      e.preventDefault();
      console.log("🔍 Explore clicked");
      window.location.hash = "#explore";
    };
  }
  
  if (navCreate) {
    navCreate.onclick = (e) => {
      e.preventDefault();
      console.log("🎨 Create clicked - This should work now!");
      window.location.hash = "#create";
    };
  }
  
  if (connectWallet) {
    connectWallet.onclick = () => {
      console.log("🔗 Wallet clicked");
      if (currentUser) {
        // Show user balance and add ICP option
        showWalletModal();
      } else {
        renderLogin();
      }
    };
  }
  
  // Update wallet button text
  if (connectWallet && currentUser) {
    connectWallet.innerHTML = `💰 ${currentUser.icpBalance.toFixed(2)} ICP`;
  }
  
  // Wallet modal buttons
  const walletCancel = document.getElementById("wallet-cancel");
  const walletConfirm = document.getElementById("wallet-confirm");
  
  if (walletCancel) {
    walletCancel.onclick = () => {
      const modal = document.getElementById("wallet-modal");
      if (modal) modal.classList.add("hidden");
    };
  }
  
  if (walletConfirm) {
    walletConfirm.onclick = () => {
      const modal = document.getElementById("wallet-modal");
      if (modal) modal.classList.add("hidden");
      alert("✅ Wallet connected! (simulated)");
    };
  }
  
  console.log("✅ Navigation setup complete");
}

// Handle hash changes
window.addEventListener("hashchange", function() {
  console.log("🔄 Hash changed to:", window.location.hash);
  route(window.location.hash);
}

// Login/Signup Page
function renderLogin() {
  console.log("🔑 Rendering Login Page");
  
  app.innerHTML = `
    <div class="login-page">
      <div class="login-container">
        <div class="login-header">
          <div class="logo-area">
            <span class="logo-symbol">⌁</span>
            <span class="brand">CreteChain</span>
            <span class="icp-tag">ICP</span>
          </div>
          <h1>Welcome to CreteChain</h1>
          <p>Join the decentralized content revolution</p>
        </div>
        
        <div class="auth-tabs">
          <button class="auth-tab active" id="login-tab">Login</button>
          <button class="auth-tab" id="signup-tab">Sign Up</button>
        </div>
        
        <form id="auth-form">
          <div id="login-form">
            <h2>🔑 Login to Your Account</h2>
            <input type="text" id="login-username" placeholder="Username" required />
            <input type="password" id="login-password" placeholder="Password" required />
            <button type="submit" class="cta">🚀 Login & Get 15 ICP</button>
          </div>
          
          <div id="signup-form" class="hidden">
            <h2>🎆 Create New Account</h2>
            <input type="text" id="signup-username" placeholder="Choose Username" required />
            <input type="email" id="signup-email" placeholder="Email Address" required />
            <input type="password" id="signup-password" placeholder="Create Password" required />
            <input type="password" id="signup-confirm" placeholder="Confirm Password" required />
            <button type="submit" class="cta">🎉 Sign Up & Get 15 ICP Free!</button>
          </div>
        </form>
        
        <div class="login-benefits">
          <h3>🎁 What You Get:</h3>
          <ul>
            <li>💰 <strong>15 ICP Free</strong> to start purchasing content</li>
            <li>🚀 <strong>Create & Monetize</strong> your own content</li>
            <li>🌍 <strong>Global Reach</strong> for your work</li>
            <li>🔒 <strong>True Ownership</strong> on blockchain</li>
          </ul>
        </div>
      </div>
    </div>
  `;
  
  setupAuthTabs();
  setupAuthForm();
}

// Setup authentication tabs
function setupAuthTabs() {
  const loginTab = document.getElementById('login-tab');
  const signupTab = document.getElementById('signup-tab');
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  
  loginTab.onclick = () => {
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
  };
  
  signupTab.onclick = () => {
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
  };
}

// Setup authentication form
function setupAuthForm() {
  const authForm = document.getElementById('auth-form');
  
  authForm.onsubmit = async (e) => {
    e.preventDefault();
    
    const isSignup = !document.getElementById('signup-form').classList.contains('hidden');
    
    if (isSignup) {
      await handleSignup();
    } else {
      await handleLogin();
    }
  };
}

// Handle user login
async function handleLogin() {
  const username = document.getElementById('login-username').value;
  const password = document.getElementById('login-password').value;
  
  if (!username || !password) {
    alert('⚠️ Please fill in all fields');
    return;
  }
  
  // Check if user exists in localStorage
  const savedUsers = JSON.parse(localStorage.getItem('cretechain_users') || '{}');
  const user = savedUsers[username];
  
  if (!user || user.password !== password) {
    alert('❌ Invalid username or password');
    return;
  }
  
  // Login successful
  currentUser = {
    id: user.id,
    username: user.username,
    email: user.email,
    icpBalance: user.icpBalance,
    createdAt: user.createdAt
  };
  
  localStorage.setItem('cretechain_user', JSON.stringify(currentUser));
  
  alert(`🎉 Welcome back, ${currentUser.username}! You have ${currentUser.icpBalance} ICP available.`);
  
  setupNavigation();
  route('#home');
}

// Handle user signup
async function handleSignup() {
  const username = document.getElementById('signup-username').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;
  
  if (!username || !email || !password || !confirm) {
    alert('⚠️ Please fill in all fields');
    return;
  }
  
  if (password !== confirm) {
    alert('❌ Passwords do not match');
    return;
  }
  
  if (username.length < 3) {
    alert('⚠️ Username must be at least 3 characters');
    return;
  }
  
  // Check if username already exists
  const savedUsers = JSON.parse(localStorage.getItem('cretechain_users') || '{}');
  if (savedUsers[username]) {
    alert('❌ Username already exists. Please choose another.');
    return;
  }
  
  // Create new user
  const newUser = {
    id: Date.now().toString(),
    username,
    email,
    password,
    icpBalance: 15.0, // Starting balance
    createdAt: Date.now()
  };
  
  // Save user
  savedUsers[username] = newUser;
  localStorage.setItem('cretechain_users', JSON.stringify(savedUsers));
  
  // Login the new user
  currentUser = {
    id: newUser.id,
    username: newUser.username,
    email: newUser.email,
    icpBalance: newUser.icpBalance,
    createdAt: newUser.createdAt
  };
  
  localStorage.setItem('cretechain_user', JSON.stringify(currentUser));
  
  alert(`🎆 Welcome to CreteChain, ${currentUser.username}! You've received 15 ICP to get started!`);
  
  setupNavigation();
  route('#home');
}

// Show wallet modal with balance and add ICP option
function showWalletModal() {
  const modal = document.getElementById("wallet-modal");
  if (!modal) return;
  
  // Update modal content
  modal.innerHTML = `
    <div class="modal-content">
      <h3>💰 Your ICP Wallet</h3>
      <div class="wallet-info">
        <div class="balance-display">
          <span class="balance-amount">${currentUser.icpBalance.toFixed(2)} ICP</span>
          <span class="balance-label">Available Balance</span>
        </div>
      </div>
      
      <div class="wallet-actions">
        <button class="cta" id="add-icp-btn">💳 Add More ICP</button>
        <button class="cta alt" id="wallet-close">✅ Close</button>
        <button class="logout-btn" id="logout-btn">😪 Logout</button>
      </div>
    </div>
  `;
  
  modal.classList.remove("hidden");
  
  // Setup modal buttons
  document.getElementById('wallet-close').onclick = () => {
    modal.classList.add("hidden");
  };
  
  document.getElementById('add-icp-btn').onclick = () => {
    addMoreICP();
  };
  
  document.getElementById('logout-btn').onclick = () => {
    logout();
  };
}

// Add more ICP to user balance
function addMoreICP() {
  const amount = prompt('💳 How much ICP would you like to add?\n(Enter amount like 5, 10, 25)', '10');
  
  if (amount && !isNaN(amount) && parseFloat(amount) > 0) {
    const addAmount = parseFloat(amount);
    currentUser.icpBalance += addAmount;
    
    // Update saved user data
    const savedUsers = JSON.parse(localStorage.getItem('cretechain_users') || '{}');
    if (savedUsers[currentUser.username]) {
      savedUsers[currentUser.username].icpBalance = currentUser.icpBalance;
      localStorage.setItem('cretechain_users', JSON.stringify(savedUsers));
    }
    
    localStorage.setItem('cretechain_user', JSON.stringify(currentUser));
    
    alert(`✅ Added ${addAmount} ICP to your wallet!\nNew balance: ${currentUser.icpBalance.toFixed(2)} ICP`);
    
    // Update wallet button
    setupNavigation();
    
    // Close modal
    const modal = document.getElementById("wallet-modal");
    if (modal) modal.classList.add("hidden");
  } else if (amount !== null) {
    alert('⚠️ Please enter a valid amount');
  }
}

// Logout user
function logout() {
  localStorage.removeItem('cretechain_user');
  currentUser = null;
  alert('👋 Logged out successfully!');
  renderLogin();
}

// Router
function route(hash) {
  console.log("📍 Routing to:", hash);
  
  if (!hash || hash === "#" || hash === "#home") {
    renderHome();
  } else if (hash === "#explore") {
    renderExplore();
  } else if (hash === "#create") {
    renderCreate();
  } else if (hash.startsWith("#view/")) {
    const contentId = parseInt(hash.split("/")[1]);
    renderContentView(contentId);
  } else {
    console.log("❓ Unknown route:", hash);
    renderHome();
  }
}

// Home Page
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
        <button class="cta" id="btn-cta-create">Start Creating</button>
        <button class="cta alt" id="btn-cta-explore">Explore Content</button>
      </div>
    </header>
    <section class="stats">
      <div class="stat-card">
        <div class="stat-icon">🧑‍💻</div>
        <div class="stat-info">
          <span class="stat-main" id="stat-creators">--</span>
          <span class="stat-label">Active Creators</span>
        </div>
        <span class="stat-growth green">+23%</span>
      </div>
      <div class="stat-card">
        <div class="stat-icon">$</div>
        <div class="stat-info">
          <span class="stat-main" id="stat-earnings">--</span>
          <span class="stat-label">Total Earnings</span>
        </div>
        <span class="stat-growth blue">+45%</span>
      </div>
      <div class="stat-card">
        <div class="stat-icon">👁️</div>
        <div class="stat-info">
          <span class="stat-main" id="stat-views">--</span>
          <span class="stat-label">Content Views</span>
        </div>
        <span class="stat-growth green">+67%</span>
      </div>
      <div class="stat-card">
        <div class="stat-icon">✔️</div>
        <div class="stat-info">
          <span class="stat-main" id="stat-success">--</span>
          <span class="stat-label">Success Rate</span>
        </div>
        <span class="stat-growth orange">+12%</span>
      </div>
    </section>
    <section class="featured">
      <h2>Featured Content</h2>
      <p>Discover amazing content from our creator community</p>
      <div class="content-cards" id="featured-content"></div>
    </section>
  `;
  
  // Setup button handlers
  const btnCreate = document.getElementById('btn-cta-create');
  const btnExplore = document.getElementById('btn-cta-explore');
  
  if (btnCreate) {
    btnCreate.onclick = () => {
      console.log("🎨 CTA Create button clicked");
      window.location.hash = "#create";
    };
  }
  
  if (btnExplore) {
    btnExplore.onclick = () => {
      console.log("🔍 CTA Explore button clicked");
      window.location.hash = "#explore";
    };
  }
  
  loadStats();
  loadFeaturedContent();
}

// Explore Page
function renderExplore() {
  console.log("🔍 Rendering Explore Page");
  
  app.innerHTML = `
    <section class="featured">
      <h2>All Content</h2>
      <p>Discover all content from our creator community</p>
      <div class="content-cards" id="all-content"></div>
      <button class="cta alt" id="explore-back-home" style="margin-top:32px;">Back Home</button>
    </section>
  `;
  
  const backBtn = document.getElementById('explore-back-home');
  if (backBtn) {
    backBtn.onclick = () => {
      console.log("🏠 Back to home clicked");
      window.location.hash = "#home";
    };
  }
  
  loadAllContent();
}

// Create Page
function renderCreate() {
  console.log("🎨 Rendering Create Page - This should show the form!");
  
  app.innerHTML = `
    <div class="cta-page">
      <div class="cta-panel">
        <h1>🎨 Create Your Content</h1>
        <p style="color: #cac7e8; margin-bottom: 30px;">Share your work with the world and monetize directly</p>
        
        <!-- Upload Type Selection -->
        <div class="upload-type-selector">
          <button class="upload-type-btn active" data-type="url" id="btn-url-upload">🔗 Link Content</button>
          <button class="upload-type-btn" data-type="file" id="btn-file-upload">📁 Upload File</button>
        </div>
        
        <form id="create-form">
          <!-- Basic Info -->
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
          
          <!-- Pricing -->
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
          
          <!-- Content Upload -->
          <div class="form-section" id="url-section">
            <h3>🌐 Content Link</h3>
            <input type="url" id="input-url" placeholder="https://your-content-url.com" />
            <small>Link to your content hosted elsewhere (YouTube, Medium, etc.)</small>
          </div>
          
          <div class="form-section hidden" id="file-section">
            <h3>📤 File Upload</h3>
            <div class="file-upload-area" id="file-drop-zone">
              <div class="file-upload-content">
                <div class="upload-icon">📁</div>
                <p>Drag & drop your file here or <span class="upload-link">browse</span></p>
                <small>Max file size: 10MB • Supports: Images, Videos, Audio, Documents</small>
              </div>
              <input type="file" id="file-input" accept=".jpg,.jpeg,.png,.gif,.mp4,.mp3,.wav,.pdf,.doc,.docx" hidden />
            </div>
            <div id="file-preview" class="file-preview hidden"></div>
          </div>
          
          <div class="form-actions">
            <button class="cta" id="submit-create" type="submit">🚀 Publish Content</button>
            <button class="cta alt" id="explore-more" type="button">👀 Explore More</button>
          </div>
        </form>
      </div>
    </div>
  `;
  
  setupCreateForm();
}

// Content Viewer Page
function renderContentView(contentId) {
  console.log("🔍 Rendering Content View for ID:", contentId);
  
  // Show loading state first
  app.innerHTML = `
    <div class="content-viewer">
      <div class="content-viewer-header">
        <button class="back-btn" id="back-to-explore">← Back to Explore</button>
        <h2>📝 Loading Content...</h2>
      </div>
      <div class="loading-spinner">🔄 Loading...</div>
    </div>
  `;
  
  // Set up back button
  document.getElementById('back-to-explore').onclick = () => {
    window.location.hash = "#explore";
  };
  
  // Load and display content
  loadContentDetails(contentId);
}

// Load content details for viewer
async function loadContentDetails(contentId) {
  try {
    const content = await backend.get_content_by_id(contentId);
    if (!content) {
      app.innerHTML = `
        <div class="content-viewer">
          <div class="content-viewer-header">
            <button class="back-btn" id="back-to-explore">← Back to Explore</button>
            <h2>❌ Content Not Found</h2>
          </div>
          <div class="error-message">
            <p>Sorry, the content you're looking for doesn't exist or has been removed.</p>
            <button class="cta" onclick="window.location.hash='#explore'">Browse Other Content</button>
          </div>
        </div>
      `;
      return;
    }
    
    // Increment view count
    await backend.view_content(contentId);
    
    // Render full content view
    app.innerHTML = `
      <div class="content-viewer">
        <div class="content-viewer-header">
          <button class="back-btn" id="back-to-explore">← Back to Explore</button>
          <div class="content-meta">
            <div class="creator-info">
              <div class="creator-avatar">${(content.creator ? content.creator[0] : "U") + (content.creator ? content.creator[1] || "" : "")}</div>
              <div>
                <div class="creator-name">${content.creator && content.creator.length > 20 ? content.creator.slice(0, 20) + "..." : content.creator}</div>
                <div class="content-date">${new Date(content.created_at).toLocaleDateString()}</div>
              </div>
            </div>
            <div class="content-type-badge-large">${content.content_type}</div>
          </div>
        </div>
        
        <div class="content-main">
          <h1 class="content-title">${content.title}</h1>
          
          <div class="content-stats-bar">
            <span class="stat-item">👁️ ${content.views} views</span>
            <span class="stat-item">❤️ ${content.likes} likes</span>
            <span class="stat-item">💬 ${content.comments || 0} comments</span>
            <span class="stat-item pricing">${content.price_icp} ICP</span>
            ${content.is_premium ? '<span class="premium-badge">Premium</span>' : ''}
          </div>
          
          <div class="content-description">
            <h3>📋 Description</h3>
            <p>${content.description}</p>
          </div>
          
          ${content.tags && content.tags.length ? `
            <div class="content-tags-section">
              <h3>🏷️ Tags</h3>
              <div class="content-tags">
                ${content.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
              </div>
            </div>
          ` : ''}
          
          <div class="content-body">
            ${renderContentBody(content)}
          </div>
          
          <div class="content-actions">
            <button class="action-btn like-btn" id="like-content" data-id="${content.id}">
              ❤️ Like (${content.likes})
            </button>
            <button class="action-btn share-btn" onclick="shareContent(${content.id})">
              🔗 Share
            </button>
            ${content.price_icp > 0 ? `
              <button class="action-btn buy-btn" onclick="buyContent(${content.id}, ${content.price_icp})">
                💰 Buy for ${content.price_icp} ICP
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
    
    // Set up action buttons
    setupContentActions(content);
    
  } catch (error) {
    console.error("Error loading content:", error);
    app.innerHTML = `
      <div class="content-viewer">
        <div class="content-viewer-header">
          <button class="back-btn" onclick="window.location.hash='#explore'">← Back to Explore</button>
          <h2>❌ Error Loading Content</h2>
        </div>
        <div class="error-message">
          <p>There was an error loading this content. Please try again.</p>
          <button class="cta" onclick="window.location.hash='#explore'">Browse Other Content</button>
        </div>
      </div>
    `;
  }
}

// Render content body based on type
function renderContentBody(content) {
  let bodyHtml = '';
  
  // If there's a URL, show it
  if (content.url && content.url.length && content.url[0]) {
    const url = content.url[0];
    bodyHtml += `
      <div class="content-link-section">
        <h3>🔗 External Content</h3>
        <div class="external-link">
          <a href="${url}" target="_blank" class="content-link">
            <div class="link-icon">${getContentTypeIcon(content.content_type)}</div>
            <div class="link-info">
              <div class="link-title">View Original Content</div>
              <div class="link-url">${url}</div>
            </div>
            <div class="link-arrow">→</div>
          </a>
        </div>
      </div>
    `;
  }
  
  // If there's file data, show file info
  if (content.file_data) {
    bodyHtml += `
      <div class="content-file-section">
        <h3>📁 Uploaded File</h3>
        <div class="file-info">
          <div class="file-icon-large">${getContentTypeIcon(content.content_type)}</div>
          <div class="file-details">
            <div class="file-name">${content.file_name || 'Uploaded File'}</div>
            <div class="file-type">${content.file_type || 'Unknown type'}</div>
            <div class="file-size">${formatFileSize(content.file_data.length)}</div>
          </div>
          <button class="download-btn" onclick="downloadFile(${content.id})">
            📄 Download
          </button>
        </div>
      </div>
    `;
  }
  
  // If no content body, show placeholder
  if (!bodyHtml) {
    bodyHtml = `
      <div class="no-content-body">
        <p>📝 This content doesn't have additional media or files attached.</p>
        <p>The description above contains the main content information.</p>
      </div>
    `;
  }
  
  return bodyHtml;
}

// Get icon for content type
function getContentTypeIcon(contentType) {
  const icons = {
    'Article': '📄',
    'Video': '🎥',
    'Audio': '🎵',
    'Image': '🖼️',
    'Document': '📑',
    'Course': '🎓',
    'Tutorial': '🛠️',
    'Other': '📁'
  };
  return icons[contentType] || '📁';
}

// Format file size
function formatFileSize(bytes) {
  if (!bytes) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Setup content action buttons
function setupContentActions(content) {
  // Back button
  document.getElementById('back-to-explore').onclick = () => {
    window.location.hash = "#explore";
  };
  
  // Like button
  const likeBtn = document.getElementById('like-content');
  if (likeBtn) {
    likeBtn.onclick = async () => {
      await backend.like_content(content.id);
      // Reload the content view to show updated like count
      renderContentView(content.id);
    };
  }
}

// Share content function
function shareContent(contentId) {
  const shareUrl = `${window.location.origin}${window.location.pathname}#view/${contentId}`;
  if (navigator.share) {
    navigator.share({
      title: 'Check out this content on CreteChain',
      url: shareUrl
    });
  } else {
    // Fallback - copy to clipboard
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('🔗 Link copied to clipboard!');
    }).catch(() => {
      prompt('Copy this link to share:', shareUrl);
    });
  }
}

// Buy content function
function buyContent(contentId, price) {
  if (!currentUser) {
    alert('⚠️ Please login to purchase content');
    renderLogin();
    return;
  }
  
  if (currentUser.icpBalance < price) {
    const confirmed = confirm(`⚠️ Insufficient ICP balance!\n\nRequired: ${price} ICP\nYour balance: ${currentUser.icpBalance.toFixed(2)} ICP\n\nWould you like to add more ICP to your wallet?`);
    if (confirmed) {
      showWalletModal();
    }
    return;
  }
  
  const confirmed = confirm(`💰 Purchase this content for ${price} ICP?\n\nYour balance will be: ${(currentUser.icpBalance - price).toFixed(2)} ICP`);
  
  if (confirmed) {
    // Deduct ICP from user balance
    currentUser.icpBalance -= price;
    
    // Update saved user data
    const savedUsers = JSON.parse(localStorage.getItem('cretechain_users') || '{}');
    if (savedUsers[currentUser.username]) {
      savedUsers[currentUser.username].icpBalance = currentUser.icpBalance;
      localStorage.setItem('cretechain_users', JSON.stringify(savedUsers));
    }
    
    localStorage.setItem('cretechain_user', JSON.stringify(currentUser));
    
    // Process purchase through backend
    backend.buy_content(contentId, price);
    
    // Update navigation to show new balance
    setupNavigation();
    
    alert(`✅ Content purchased successfully!\n\nNew balance: ${currentUser.icpBalance.toFixed(2)} ICP`);
    
    // Reload the content view to show updated stats
    if (window.location.hash.startsWith('#view/')) {
      renderContentView(contentId);
    }
  }
}

// Download file function
function downloadFile(contentId) {
  // In a real implementation, this would download the actual file
  alert('📄 File download started! (Simulated)\n\nIn the real platform, this would download the uploaded file.');
}

// Setup create form
function setupCreateForm() {
  console.log("📝 Setting up create form...");
  
  // Upload type switcher
  const btnUrlUpload = document.getElementById('btn-url-upload');
  const btnFileUpload = document.getElementById('btn-file-upload');
  
  if (btnUrlUpload) {
    btnUrlUpload.onclick = () => switchUploadType('url');
  }
  
  if (btnFileUpload) {
    btnFileUpload.onclick = () => switchUploadType('file');
  }
  
  // Form submission
  const exploreMoreBtn = document.getElementById('explore-more');
  const createForm = document.getElementById('create-form');
  
  if (exploreMoreBtn) {
    exploreMoreBtn.onclick = () => {
      console.log("👀 Explore More clicked");
      window.location.hash = "#explore";
    };
  }
  
  if (createForm) {
    createForm.onsubmit = handleFormSubmit;
  }
  
  console.log("✅ Create form setup complete");
}

// Switch upload type
function switchUploadType(type) {
  console.log("🔄 Switching upload type to:", type);
  
  // Update buttons
  document.querySelectorAll('.upload-type-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  const activeBtn = document.querySelector(`[data-type="${type}"]`);
  if (activeBtn) activeBtn.classList.add('active');
  
  // Show/hide sections
  const urlSection = document.getElementById('url-section');
  const fileSection = document.getElementById('file-section');
  
  if (type === 'url') {
    if (urlSection) urlSection.classList.remove('hidden');
    if (fileSection) fileSection.classList.add('hidden');
  } else {
    if (urlSection) urlSection.classList.add('hidden');
    if (fileSection) fileSection.classList.remove('hidden');
  }
}

// Handle form submit
async function handleFormSubmit(e) {
  e.preventDefault();
  console.log("📤 Form submitted!");
  
  const title = document.getElementById('input-title').value;
  const content_type = document.getElementById('input-type').value;
  const description = document.getElementById('input-desc').value;
  const tags = document.getElementById('input-tags').value.split(',').map(t => t.trim()).filter(Boolean);
  const price_icp = parseFloat(document.getElementById('input-price').value);
  const is_premium = document.getElementById('input-premium').checked;
  const url = document.getElementById('input-url').value || null;
  
  const submitBtn = document.getElementById('submit-create');
  if (submitBtn) {
    submitBtn.textContent = '🚀 Publishing...';
    submitBtn.disabled = true;
  }
  
  try {
    // Use mock backend for now
    await backend.add_content(title, content_type, description, tags, price_icp, is_premium, url ? [url] : []);
    alert('✅ Content published successfully!');
    window.location.hash = "#explore";
  } catch (err) {
    console.error('Upload error:', err);
    alert('❌ Error publishing content: ' + err);
  } finally {
    if (submitBtn) {
      submitBtn.textContent = '🚀 Publish Content';
      submitBtn.disabled = false;
    }
  }
}

// Load stats
async function loadStats() {
  try {
    const [creators, earnings, views, success] = await backend.get_stats();
    const creatorsEl = document.getElementById('stat-creators');
    const earningsEl = document.getElementById('stat-earnings');
    const viewsEl = document.getElementById('stat-views');
    const successEl = document.getElementById('stat-success');
    
    if (creatorsEl) creatorsEl.innerText = creators.toLocaleString();
    if (earningsEl) earningsEl.innerText = "$" + (earnings / 0.0009).toLocaleString(undefined, { maximumFractionDigits: 1 });
    if (viewsEl) viewsEl.innerText = views.toLocaleString();
    if (successEl) successEl.innerText = (success).toFixed(1) + "%";
  } catch (error) {
    console.log("📊 Using demo stats");
  }
}

// Load featured content
async function loadFeaturedContent() {
  const container = document.getElementById('featured-content');
  if (!container) return;
  
  try {
    const featured = await backend.get_featured_content();
    container.innerHTML = "";
    for (const c of featured) {
      container.innerHTML += renderContentCard(c);
    }
    bindContentCardButtons();
  } catch (error) {
    container.innerHTML = "<div>No featured content found.</div>";
  }
}

// Load all content
async function loadAllContent() {
  const container = document.getElementById('all-content');
  if (!container) return;
  
  try {
    const all = await backend.get_contents();
    if (!all.length) {
      container.innerHTML = "<div>No uploads yet. <a href='#create'>Create the first content!</a></div>";
      return;
    }
    container.innerHTML = "";
    for (const c of all) {
      container.innerHTML += renderContentCard(c);
    }
    bindContentCardButtons();
  } catch (error) {
    container.innerHTML = "<div>Could not load content.</div>";
  }
}

// Render content card
function renderContentCard(c) {
  return `
    <div class="content-card">
      <div class="cc-header">
        <div class="cc-avatar">${(c.creator ? c.creator[0] : "U") + (c.creator ? c.creator[1] || "" : "")}</div>
        <div class="cc-user-info">
          <span class="cc-username">${c.creator && c.creator.length > 14 ? c.creator.slice(0, 14) + "..." : c.creator}</span>
          <span class="cc-handle">@${c.creator ? c.creator.slice(0, 8) : ""}</span>
        </div>
        <span class="cc-type-badge">${c.content_type}</span>
      </div>
      <h3>${c.title}</h3>
      <p>${c.description}</p>
      <div class="cc-tags">${(c.tags || []).map(t => `<span class="cc-tag">${t}</span>`).join('')}</div>
      <div class="cc-stats">
        <span>👁️ ${c.views}</span>
        <span>❤️ ${c.likes}</span>
        <span>💬 ${c.comments || 0}</span>
      </div>
      <div>
        <span class="cc-price">${c.price_icp} ICP</span>
        ${c.is_premium ? '<span class="cc-premium">Premium</span>' : ''}
        <span style="color: #4ade80; float: right; font-weight:600;">$${(c.earnings / 0.0009).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
      </div>
      <div class="cc-btns">
        <button class="cc-view" data-id="${c.id}">👁️ View Details</button>
        <button class="cc-like" data-id="${c.id}">❤️ Like</button>
      </div>
      ${c.url && c.url.length && c.url[0] ? `<div style="margin-top:5px;"><a href="${c.url[0]}" target="_blank" style="color: white; text-decoration: underline; font-weight: 600;">🔗 View Resource</a></div>` : ''}
    </div>
  `;
}

// Bind content card buttons
function bindContentCardButtons() {
  document.querySelectorAll('.cc-view').forEach(btn => {
    btn.onclick = async () => {
      const id = parseInt(btn.getAttribute('data-id'));
      console.log('👁️ Opening content viewer for ID:', id);
      window.location.hash = `#view/${id}`;
    };
  });
  
  document.querySelectorAll('.cc-like').forEach(btn => {
    btn.onclick = async () => {
      const id = parseInt(btn.getAttribute('data-id'));
      await backend.like_content(id);
      loadAllContent();
      loadFeaturedContent();
    };
  });
}

// Mock backend for testing
function createMockBackend() {
  let mockData = {
    contents: [],
    nextId: 1,
    stats: { creators: 0, earnings: 0, views: 0, success: 0 }
  };
  
  return {
    async add_content(title, content_type, description, tags, price_icp, is_premium, url) {
      const content = {
        id: mockData.nextId++,
        creator: "demo-user-" + Date.now().toString().slice(-4),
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
        url
      };
      
      mockData.contents.push(content);
      mockData.stats.creators = new Set(mockData.contents.map(c => c.creator)).size;
      
      console.log("✅ Mock content added:", content);
      return content;
    },
    
    async get_contents() {
      return mockData.contents.sort((a, b) => b.created_at - a.created_at);
    },
    
    async get_content_by_id(id) {
      return mockData.contents.find(c => c.id === id) || null;
    },
    
    async get_featured_content() {
      return mockData.contents
        .sort((a, b) => (b.likes + b.views) - (a.likes + a.views))
        .slice(0, 3);
    },
    
    async get_stats() {
      return [
        mockData.stats.creators,
        mockData.stats.earnings,
        mockData.contents.reduce((sum, c) => sum + c.views, 0),
        mockData.contents.length > 0 ? 
          (mockData.contents.filter(c => c.earnings > 0).length / mockData.contents.length * 100) : 0
      ];
    },
    
    async view_content(id) {
      const content = mockData.contents.find(c => c.id === id);
      if (content) content.views++;
      return true;
    },
    
    async like_content(id) {
      const content = mockData.contents.find(c => c.id === id);
      if (content) content.likes++;
      return true;
    }
  };
}

console.log("🎉 CreteChain Platform Ready!");
