use candid::{CandidType, Deserialize};
use ic_cdk::api::caller;
use std::cell::RefCell;
use std::collections::{HashMap, hash_map::Entry};

type ContentId = u64;
type CommentId = u64;
type UserId = String;

#[derive(Clone, Debug, CandidType, Deserialize)]
pub struct Content {
    pub id: ContentId,
    pub creator: String,
    pub title: String,
    pub content_type: String,
    pub description: String,
    pub tags: Vec<String>,
    pub price_icp: f64,
    pub earnings: f64,
    pub views: u64,
    pub likes: u64,
    pub comments: u64,
    pub is_premium: bool,
    pub created_at: u64,
    pub url: Option<String>, // For optional content uploads (links, IPFS, etc)
    pub file_data: Option<Vec<u8>>, // For direct file uploads
    pub file_name: Option<String>, // Original filename
    pub file_type: Option<String>, // MIME type
    pub thumbnail_url: Option<String>, // For video/image previews
}

#[derive(Clone, Debug, CandidType, Deserialize)]
pub struct UserProfile {
    pub id: String,
    pub username: String,
    pub bio: String,
    pub avatar_url: Option<String>,
    pub total_earnings: f64,
    pub follower_count: u64,
    pub following_count: u64,
    pub content_count: u64,
    pub created_at: u64,
}

#[derive(Clone, Debug, CandidType, Deserialize)]
pub struct Comment {
    pub id: CommentId,
    pub content_id: ContentId,
    pub commenter: String,
    pub text: String,
    pub created_at: u64,
}

#[derive(Default)]
struct State {
    last_content_id: ContentId,
    last_comment_id: CommentId,
    contents: HashMap<ContentId, Content>,
    comments: HashMap<ContentId, Vec<Comment>>,
    creators: HashMap<String, u64>,
    user_profiles: HashMap<String, UserProfile>,
    user_likes: HashMap<String, Vec<ContentId>>, // Track user likes
    user_purchases: HashMap<String, Vec<ContentId>>, // Track user purchases
}

thread_local! {
    static STATE: RefCell<State> = RefCell::new(State::default());
}

// --- Content Management ---

/// Add/upload content (returns the created Content object)
#[ic_cdk::update]
fn add_content(
    title: String,
    content_type: String,
    description: String,
    tags: Vec<String>,
    price_icp: f64,
    is_premium: bool,
    url: Option<String>,
) -> Content {
    let creator = caller().to_text();
    let now = ic_cdk::api::time() / 1_000_000; // seconds

    STATE.with(|state| {
        let mut s = state.borrow_mut();
        s.last_content_id += 1;
        let id = s.last_content_id;
        let content = Content {
            id,
            creator: creator.clone(),
            title,
            content_type,
            description,
            tags,
            price_icp,
            earnings: 0.0,
            views: 0,
            likes: 0,
            comments: 0,
            is_premium,
            created_at: now,
            url,
            file_data: None,
            file_name: None,
            file_type: None,
            thumbnail_url: None,
        };
        s.contents.insert(id, content.clone());
        *s.creators.entry(creator.clone()).or_insert(0) += 1;
        
        // Update user profile content count
        if let Some(profile) = s.user_profiles.get_mut(&creator) {
            profile.content_count += 1;
        }
        
        content
    })
}

/// Add content with file upload
#[ic_cdk::update]
fn add_content_with_file(
    title: String,
    content_type: String,
    description: String,
    tags: Vec<String>,
    price_icp: f64,
    is_premium: bool,
    file_data: Vec<u8>,
    file_name: String,
    file_type: String,
    thumbnail_url: Option<String>,
) -> Content {
    let creator = caller().to_text();
    let now = ic_cdk::api::time() / 1_000_000; // seconds

    STATE.with(|state| {
        let mut s = state.borrow_mut();
        s.last_content_id += 1;
        let id = s.last_content_id;
        let content = Content {
            id,
            creator: creator.clone(),
            title,
            content_type,
            description,
            tags,
            price_icp,
            earnings: 0.0,
            views: 0,
            likes: 0,
            comments: 0,
            is_premium,
            created_at: now,
            url: None,
            file_data: Some(file_data),
            file_name: Some(file_name),
            file_type: Some(file_type),
            thumbnail_url,
        };
        s.contents.insert(id, content.clone());
        *s.creators.entry(creator.clone()).or_insert(0) += 1;
        
        // Update user profile content count
        if let Some(profile) = s.user_profiles.get_mut(&creator) {
            profile.content_count += 1;
        }
        
        content
    })
}

/// Get all uploaded content (most recent first)
#[ic_cdk::query]
fn get_contents() -> Vec<Content> {
    STATE.with(|state| {
        let mut v: Vec<_> = state.borrow().contents.values().cloned().collect();
        v.sort_by(|a, b| b.created_at.cmp(&a.created_at));
        v
    })
}

/// Get a specific content item by ID
#[ic_cdk::query]
fn get_content(id: ContentId) -> Option<Content> {
    STATE.with(|state| state.borrow().contents.get(&id).cloned())
}

/// Get featured (top 3 liked/viewed) uploads
#[ic_cdk::query]
fn get_featured_content() -> Vec<Content> {
    STATE.with(|state| {
        let mut all: Vec<_> = state.borrow().contents.values().cloned().collect();
        all.sort_by(|a, b| (b.likes + b.views).cmp(&(a.likes + a.views)));
        all.truncate(3);
        all
    })
}

// --- Stats ---

/// Get platform stats: (creators, total_earnings, total_views, success_rate)
#[ic_cdk::query]
fn get_stats() -> (u64, f64, u64, f64) {
    STATE.with(|state| {
        let s = state.borrow();
        let creators = s.creators.len() as u64;
        let mut total_earnings = 0.0;
        let mut total_views = 0;
        let mut success_content = 0;
        for c in s.contents.values() {
            total_earnings += c.earnings;
            total_views += c.views;
            if c.earnings > 0.0 {
                success_content += 1;
            }
        }
        let total = s.contents.len() as f64;
        let success_rate = if total > 0.0 {
            (success_content as f64) / total * 100.0
        } else {
            0.0
        };
        (creators, total_earnings, total_views, success_rate)
    })
}

// --- Content Interactions ---

/// Like a content item
#[ic_cdk::update]
fn like_content(id: ContentId) -> bool {
    STATE.with(|state| {
        let mut s = state.borrow_mut();
        if let Some(c) = s.contents.get_mut(&id) {
            c.likes += 1;
            true
        } else {
            false
        }
    })
}

/// View a content item (increments views)
#[ic_cdk::update]
fn view_content(id: ContentId) -> bool {
    STATE.with(|state| {
        let mut s = state.borrow_mut();
        if let Some(c) = s.contents.get_mut(&id) {
            c.views += 1;
            true
        } else {
            false
        }
    })
}

/// "Buy" a content item (increments earnings, simulates payment)
#[ic_cdk::update]
fn buy_content(id: ContentId, amount: f64) -> bool {
    STATE.with(|state| {
        let mut s = state.borrow_mut();
        if let Some(c) = s.contents.get_mut(&id) {
            if amount >= c.price_icp {
                c.earnings += amount * 0.95; // 95% to creator
                true
            } else {
                false
            }
        } else {
            false
        }
    })
}

// --- Comments ---

/// Add a comment to a content item
#[ic_cdk::update]
fn add_comment(content_id: ContentId, text: String) -> Option<Comment> {
    let commenter = caller().to_text();
    let now = ic_cdk::api::time() / 1_000_000;
    STATE.with(|state| {
        let mut s = state.borrow_mut();
        if s.contents.contains_key(&content_id) {
            s.last_comment_id += 1;
            let comment = Comment {
                id: s.last_comment_id,
                content_id,
                commenter,
                text,
                created_at: now,
            };
            s.comments.entry(content_id).or_default().push(comment.clone());
            if let Some(c) = s.contents.get_mut(&content_id) {
                c.comments += 1;
            }
            Some(comment)
        } else {
            None
        }
    })
}

/// Get all comments for a content item
#[ic_cdk::query]
fn get_comments(content_id: ContentId) -> Vec<Comment> {
    STATE.with(|state| {
        state
            .borrow()
            .comments
            .get(&content_id)
            .cloned()
            .unwrap_or_default()
    })
}

// --- User Profile Management ---

/// Create or update user profile
#[ic_cdk::update]
fn create_user_profile(username: String, bio: String, avatar_url: Option<String>) -> UserProfile {
    let user_id = caller().to_text();
    let now = ic_cdk::api::time() / 1_000_000;
    
    STATE.with(|state| {
        let mut s = state.borrow_mut();
        let profile = UserProfile {
            id: user_id.clone(),
            username,
            bio,
            avatar_url,
            total_earnings: 0.0,
            follower_count: 0,
            following_count: 0,
            content_count: 0,
            created_at: now,
        };
        s.user_profiles.insert(user_id, profile.clone());
        profile
    })
}

/// Get user profile
#[ic_cdk::query]
fn get_user_profile(user_id: String) -> Option<UserProfile> {
    STATE.with(|state| {
        state.borrow().user_profiles.get(&user_id).cloned()
    })
}

/// Get current user's profile
#[ic_cdk::query]
fn get_my_profile() -> Option<UserProfile> {
    let user_id = caller().to_text();
    STATE.with(|state| {
        state.borrow().user_profiles.get(&user_id).cloned()
    })
}

/// Get content by creator
#[ic_cdk::query]
fn get_content_by_creator(creator_id: String) -> Vec<Content> {
    STATE.with(|state| {
        let mut contents: Vec<Content> = state
            .borrow()
            .contents
            .values()
            .filter(|c| c.creator == creator_id)
            .cloned()
            .collect();
        contents.sort_by(|a, b| b.created_at.cmp(&a.created_at));
        contents
    })
}

/// Download file content
#[ic_cdk::query]
fn download_content_file(content_id: ContentId) -> Option<Vec<u8>> {
    STATE.with(|state| {
        state.borrow().contents.get(&content_id)
            .and_then(|c| c.file_data.clone())
    })
}

/// Get file info
#[ic_cdk::query]
fn get_file_info(content_id: ContentId) -> Option<(String, String)> {
    STATE.with(|state| {
        state.borrow().contents.get(&content_id)
            .and_then(|c| {
                if let (Some(name), Some(file_type)) = (&c.file_name, &c.file_type) {
                    Some((name.clone(), file_type.clone()))
                } else {
                    None
                }
            })
    })
}

// Required for Candid export
ic_cdk::export_candid!();
