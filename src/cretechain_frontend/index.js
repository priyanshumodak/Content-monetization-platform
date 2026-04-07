import { cretechain_backend } from "./declarations/cretechain_backend/index.js";

const app = document.getElementById("app");
console.log("INDEX JS IS RUNNING!");

window.addEventListener("DOMContentLoaded", () => {
  setupStaticNavAndWallet();
  route(window.location.hash);
});

window.addEventListener("hashchange", () => {
  route(window.location.hash);
});

function setupStaticNavAndWallet() {
  document.getElementById("nav-home").onclick = (e) => {
    e.preventDefault();
    window.location.hash = "#home";
  };
  document.getElementById("nav-explore").onclick = (e) => {
    e.preventDefault();
    window.location.hash = "#explore";
  };
  document.getElementById("nav-create").onclick = (e) => {
    e.preventDefault();
    window.location.hash = "#create";
  };

  const walletModal = document.getElementById("wallet-modal");
  document.getElementById("connect-wallet-btn").onclick = () =>
    walletModal.classList.remove("hidden");
  document.getElementById("wallet-cancel").onclick = () =>
    walletModal.classList.add("hidden");
  document.getElementById("wallet-confirm").onclick = () => {
    walletModal.classList.add("hidden");
    alert("Wallet connected! (simulated)");
  };
}

function route(hash) {
  if (!hash || hash === "#" || hash === "#home") {
    renderHome();
  } else if (hash === "#explore") {
    renderExplore();
  } else if (hash === "#create") {
    renderCreate();
  }
}

// Home Page
function renderHome() {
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
  document.getElementById('btn-cta-create').onclick = () => { window.location.hash = "#create"; }
  document.getElementById('btn-cta-explore').onclick = () => { window.location.hash = "#explore"; }
  loadStats();
  loadFeaturedContent();
}

// Explore Page
function renderExplore() {
  app.innerHTML = `
    <section class="featured">
      <h2>All Content</h2>
      <p>Discover all content from our creator community</p>
      <div class="content-cards" id="all-content"></div>
      <button class="cta alt" id="explore-back-home" style="margin-top:32px;">Back Home</button>
    </section>
  `;
  document.getElementById('explore-back-home').onclick = () => window.location.hash = "#home";
  loadAllContent();
}

// Create Page + Upload Form
function renderCreate() {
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

function setupCreateForm() {
  // Upload type switcher
  document.getElementById('btn-url-upload').onclick = () => switchUploadType('url');
  document.getElementById('btn-file-upload').onclick = () => switchUploadType('file');
  
  // File upload handlers
  const fileInput = document.getElementById('file-input');
  const dropZone = document.getElementById('file-drop-zone');
  const filePreview = document.getElementById('file-preview');
  
  // Click to browse
  dropZone.onclick = () => fileInput.click();
  
  // Drag and drop
  dropZone.ondragover = (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
  };
  
  dropZone.ondragleave = () => {
    dropZone.classList.remove('drag-over');
  };
  
  dropZone.ondrop = (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };
  
  fileInput.onchange = (e) => {
    if (e.target.files.length > 0) {
      handleFileSelect(e.target.files[0]);
    }
  };
  
  // Form submission
  document.getElementById('explore-more').onclick = () => window.location.hash = "#explore";
  document.getElementById('create-form').onsubmit = handleFormSubmit;
}

function switchUploadType(type) {
  // Update buttons
  document.querySelectorAll('.upload-type-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`[data-type="${type}"]`).classList.add('active');
  
  // Show/hide sections
  if (type === 'url') {
    document.getElementById('url-section').classList.remove('hidden');
    document.getElementById('file-section').classList.add('hidden');
  } else {
    document.getElementById('url-section').classList.add('hidden');
    document.getElementById('file-section').classList.remove('hidden');
  }
}

function handleFileSelect(file) {
  const filePreview = document.getElementById('file-preview');
  const maxSize = 10 * 1024 * 1024; // 10MB
  
  if (file.size > maxSize) {
    alert('File size too large. Maximum size is 10MB.');
    return;
  }
  
  // Show file preview
  filePreview.innerHTML = `
    <div class="file-item">
      <div class="file-icon">${getFileIcon(file.type)}</div>
      <div class="file-info">
        <div class="file-name">${file.name}</div>
        <div class="file-size">${formatFileSize(file.size)}</div>
      </div>
      <button class="remove-file" onclick="removeFile()">×</button>
    </div>
  `;
  filePreview.classList.remove('hidden');
  
  // Store file reference
  window.selectedFile = file;
}

function removeFile() {
  document.getElementById('file-preview').classList.add('hidden');
  document.getElementById('file-input').value = '';
  window.selectedFile = null;
}

function getFileIcon(mimeType) {
  if (mimeType.startsWith('image/')) return '🖼️';
  if (mimeType.startsWith('video/')) return '🎥';
  if (mimeType.startsWith('audio/')) return '🎵';
  if (mimeType.includes('pdf')) return '📄';
  if (mimeType.includes('document') || mimeType.includes('msword')) return '🗎';
  return '📁';
}

function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

async function handleFormSubmit(e) {
  e.preventDefault();
  
  const title = document.getElementById('input-title').value;
  const content_type = document.getElementById('input-type').value;
  const description = document.getElementById('input-desc').value;
  const tags = document.getElementById('input-tags').value.split(',').map(t => t.trim()).filter(Boolean);
  const price_icp = parseFloat(document.getElementById('input-price').value);
  const is_premium = document.getElementById('input-premium').checked;
  
  const submitBtn = document.getElementById('submit-create');
  submitBtn.textContent = '🚀 Publishing...';
  submitBtn.disabled = true;
  
  try {
    const isFileUpload = !document.getElementById('file-section').classList.contains('hidden');
    
    if (isFileUpload && window.selectedFile) {
      // File upload
      const fileData = await readFileAsArrayBuffer(window.selectedFile);
      await cretechain_backend.add_content_with_file(
        title,
        content_type,
        description,
        tags,
        price_icp,
        is_premium,
        Array.from(new Uint8Array(fileData)),
        window.selectedFile.name,
        window.selectedFile.type,
        [] // thumbnail_url
      );
    } else {
      // URL upload
      const url = document.getElementById('input-url').value || null;
      await cretechain_backend.add_content(
        title,
        content_type,
        description,
        tags,
        price_icp,
        is_premium,
        url ? [url] : []
      );
    }
    
    alert('✅ Content published successfully!');
    window.location.hash = "#explore";
  } catch (err) {
    console.error('Upload error:', err);
    alert('❌ Error publishing content: ' + err);
  } finally {
    submitBtn.textContent = '🚀 Publish Content';
    submitBtn.disabled = false;
  }
}

function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

// -- Data Functions --

async function loadStats() {
  try {
    const [creators, earnings, views, success] = await cretechain_backend.get_stats();
    document.getElementById('stat-creators').innerText = creators.toLocaleString();
    document.getElementById('stat-earnings').innerText = "$" + (earnings / 0.0009).toLocaleString(undefined, { maximumFractionDigits: 1 });
    document.getElementById('stat-views').innerText = views.toLocaleString();
    document.getElementById('stat-success').innerText = (success).toFixed(1) + "%";
  } catch { /* fallback demo values */ }
}

async function loadFeaturedContent() {
  const container = document.getElementById('featured-content');
  try {
    const featured = await cretechain_backend.get_featured_content();
    container.innerHTML = "";
    for (const c of featured) container.innerHTML += renderContentCard(c);
    bindContentCardButtons();
  } catch { container.innerHTML = "<div>No featured content found.</div>"; }
}

async function loadAllContent() {
  const container = document.getElementById('all-content');
  try {
    const all = await cretechain_backend.get_contents();
    if (!all.length) { container.innerHTML = "<div>No uploads yet.</div>"; return; }
    container.innerHTML = "";
    for (const c of all) container.innerHTML += renderContentCard(c);
    bindContentCardButtons();
  } catch { container.innerHTML = "<div>Could not load content.</div>"; }
}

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
        <button class="cc-view" data-id="${c.id}">View</button>
        <button class="cc-like" data-id="${c.id}">Like</button>
      </div>
      ${c.url && c.url.length && c.url[0] ? `<div style="margin-top:5px;"><a href="${c.url[0]}" target="_blank">View Resource</a></div>` : ''}
    </div>
  `;
}

function bindContentCardButtons() {
  document.querySelectorAll('.cc-view').forEach(btn => {
    btn.onclick = async () => {
      const id = parseInt(btn.getAttribute('data-id'));
      await cretechain_backend.view_content(id);
      loadAllContent();
      loadFeaturedContent();
    };
  });
  document.querySelectorAll('.cc-like').forEach(btn => {
    btn.onclick = async () => {
      const id = parseInt(btn.getAttribute('data-id'));
      await cretechain_backend.like_content(id);
      loadAllContent();
      loadFeaturedContent();
    };
  });
}