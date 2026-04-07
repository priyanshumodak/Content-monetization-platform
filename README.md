# CreteChain - Decentralized Content Monetization Platform

🚀 **A revolutionary platform on Internet Computer Protocol (ICP) where content creators can publish, monetize, and distribute their work directly to audiences, bypassing traditional media gatekeepers and ensuring fair compensation.**

## ✨ Features

### 🎨 Content Creation & Upload
- **Dual Upload Options**: Link external content or upload files directly
- **File Support**: Images, videos, audio, documents (up to 10MB)
- **Content Types**: Articles, Videos, Audio/Podcasts, Images, Documents, Courses, Tutorials
- **Drag & Drop Interface**: Easy file uploads with preview
- **Smart Pricing**: Set your own prices in ICP tokens
- **Premium Content**: Mark content as premium for higher visibility

### 💰 Monetization
- **Direct Earnings**: Keep 95% of your revenue
- **Instant Payments**: Lightning-fast transactions with minimal fees
- **Fair Compensation**: No middlemen taking excessive cuts
- **Real-time Analytics**: Track earnings, views, and engagement

### 🌐 Decentralized Features
- **True Ownership**: Your content stored immutably on ICP
- **Censorship Resistant**: No central authority can remove your content
- **Global Reach**: Publish to worldwide audiences without restrictions
- **Community Driven**: Build genuine connections with supporters

## 🚀 Quick Start

### Prerequisites
- [DFX SDK](https://internetcomputer.org/docs/current/developer-docs/setup/install/) installed
- Node.js and npm installed
- Rust toolchain installed

### Running the project locally

```bash
# Starts the replica, running in the background
dfx start --background

# Deploys your canisters to the replica and generates your candid interface
dfx deploy
```

Once the job completes, your application will be available at `http://localhost:4943?canisterId={asset_canister_id}`.

### Development Commands

```bash
# Generate new candid interface after backend changes
npm run generate

# Start frontend development server
npm start
# This starts a server at http://localhost:8080

# Build backend only
dfx build cretechain_backend

# Deploy specific canister
dfx deploy cretechain_backend
dfx deploy cretechain_frontend

# Check canister status
dfx canister status --all
```

## 📱 How to Use CreteChain

### For Content Creators

1. **Navigate to Create Section**
   - Click "Create" in the top navigation
   - Choose your upload method

2. **Upload Your Content**
   - **Option 1**: Link external content (YouTube, Medium, etc.)
   - **Option 2**: Upload files directly (drag & drop supported)

3. **Set Content Details**
   - Add an engaging title
   - Select content type (Article, Video, Audio, etc.)
   - Write a compelling description
   - Add relevant tags for discovery
   - Set your price in ICP tokens
   - Mark as premium if desired

4. **Publish & Monetize**
   - Click "Publish Content"
   - Your content is now live on the platform
   - Earn 95% of all sales directly

### For Content Consumers

1. **Explore Content**
   - View featured content on the homepage
   - Click "Explore" to see all available content
   - Use stats to see platform growth

2. **Engage with Creators**
   - View content to support creators
   - Like content you enjoy
   - Leave comments (coming soon)
   - Purchase premium content

## 🏗 Technical Architecture

### Backend Functions Available

#### Content Management
- `add_content()`: Create content with URL link
- `add_content_with_file()`: Upload files directly to platform
- `get_contents()`: Retrieve all platform content
- `get_featured_content()`: Get top-performing content
- `get_content_by_creator()`: Get specific creator's content

#### User Interaction
- `like_content()`: Like/unlike content
- `view_content()`: Track content views
- `buy_content()`: Purchase premium content
- `add_comment()`: Add comments to content
- `get_comments()`: Retrieve content comments

#### User Profiles
- `create_user_profile()`: Create creator profile
- `get_user_profile()`: Retrieve user information
- `get_my_profile()`: Get current user's profile

#### File Management
- `download_content_file()`: Download uploaded files
- `get_file_info()`: Get file metadata

#### Analytics
- `get_stats()`: Platform-wide statistics

## 💡 Content Types Supported

- **📄 Articles**: Blog posts, tutorials, guides
- **🎥 Videos**: Educational content, entertainment
- **🎵 Audio**: Podcasts, music, audiobooks
- **🖼️ Images**: Photography, digital art, graphics
- **📑 Documents**: PDFs, presentations, research
- **🎓 Courses**: Educational series, workshops
- **🛠️ Tutorials**: Step-by-step guides
- **🔧 Other**: Any other digital content

## 📈 Monetization Features

### Revenue Model
- **Creators Keep**: 95% of all revenue
- **Platform Fee**: 5% for infrastructure and development
- **Instant Payments**: Paid immediately in ICP tokens
- **No Hidden Fees**: Transparent pricing structure

### Upload Options
1. **Link Content**: Share content hosted elsewhere (free)
2. **File Upload**: Upload files directly (up to 10MB)
3. **Premium Content**: Mark content for higher visibility
4. **Flexible Pricing**: Set any price in ICP tokens

## 🔧 Advanced Features

### File Upload System
- **Drag & Drop Interface**: Intuitive file selection
- **File Preview**: See selected files before upload
- **Type Detection**: Automatic file type recognition
- **Size Validation**: 10MB maximum file size
- **Progress Indication**: Real-time upload progress

### Content Discovery
- **Featured Content**: Algorithm-based content promotion
- **Real-time Stats**: Live platform statistics
- **Content Cards**: Rich content previews
- **Creator Profiles**: Track creator performance

### User Experience
- **Single Page Application**: Fast, responsive interface
- **Mobile Responsive**: Works on all devices
- **Dark Theme**: Modern, easy-on-eyes design
- **Intuitive Navigation**: Easy-to-use interface

## 🛠 Development & Customization

### Project Structure
```
cretechain/
├── src/
│   ├── cretechain_backend/
│   │   ├── src/lib.rs              # Main backend logic
│   │   ├── cretechain_backend.did  # Candid interface
│   │   └── Cargo.toml              # Rust dependencies
│   └── cretechain_frontend/
│       ├── index.html              # Main HTML template
│       ├── index.js                # Frontend logic & routing
│       ├── style.css               # Styling and design
│       └── assets/                 # Static assets
├── dfx.json                        # DFX configuration
├── package.json                    # Node.js dependencies
└── README.md                       # This file
```

### Adding New Features

1. **New Content Types**: Update the content type enum in `lib.rs` and add to the frontend dropdown
2. **Enhanced File Support**: Modify file size limits and add new MIME types
3. **User Features**: Extend UserProfile struct and add new functions
4. **Analytics**: Create detailed reporting and statistics

### Deployment Notes

- **Local Development**: Use `dfx start --background` and `dfx deploy`
- **Internet Computer**: Deploy to IC mainnet with `dfx deploy --network ic`
- **Environment Variables**: Configure for production deployment
- **Asset Optimization**: Frontend assets are automatically optimized

## 🚧 Roadmap

### ✅ Completed
- Basic content upload and monetization
- File upload with drag & drop interface
- Content discovery and statistics
- Responsive design and user experience
- Real-time analytics and engagement tracking

### 🚧 In Progress
- Internet Identity integration
- Enhanced user profiles with avatars
- Comment system and social features
- Advanced search and filtering

### 🔮 Future Plans
- NFT integration for unique content
- Subscription model support
- Mobile app development
- Creator collaboration tools
- Multi-language support
- Advanced monetization options

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and test thoroughly
4. Submit a pull request with a clear description

### Development Guidelines
- Follow Rust best practices for backend code
- Keep frontend code clean and well-commented
- Test all new features thoroughly
- Update documentation for new features

---

**Start creating and monetizing your content today with CreteChain! 🚀**

Built with ❤️ on Internet Computer Protocol
# Content-monetization-platform-icp
