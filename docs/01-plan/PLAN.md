# Hive - Interest-Based Community App

## Project Overview

| Item | Detail |
|------|--------|
| **App Name** | Hive |
| **Concept** | Interest-based micro-communities with curated topic feeds |
| **Framework** | React Native (Expo) |
| **Backend** | BaaS (bkend.ai) or Supabase |
| **Platforms** | iOS + Android |
| **Target Users** | Hobby enthusiasts, niche community members |

## Problem Statement

Mainstream social networks (Instagram, Twitter/X) are algorithm-driven and broad. Users with niche interests struggle to find focused communities. Hive solves this by organizing content around **interest groups** (called "Hives") where like-minded people share, discuss, and discover curated content.

## Core Value Proposition

- **Focused communities** - Join Hives for specific topics (Photography, Cooking, Fitness, etc.)
- **Curated content** - Feed filtered by your joined Hives, no noise
- **Discovery** - Explore trending Hives and posts across interests

---

## MVP Features (v1.0)

### 1. Authentication
- Email + password signup/login
- Social login (Google, Apple)
- Profile setup on first login

### 2. User Profiles
- Avatar, display name, bio
- List of joined Hives
- Personal post history
- Settings (notifications, privacy)

### 3. Hives (Interest Groups)
- Browse/search Hives by category
- Join/leave Hives
- Each Hive has its own feed
- Hive info: name, description, member count, icon

### 4. Feed & Posts
- **Home Feed**: Aggregated posts from all joined Hives
- **Hive Feed**: Posts within a specific Hive
- Create posts: text + image (optional)
- Tag posts with a Hive
- Like & comment on posts
- Pull-to-refresh, infinite scroll

### 5. Follow System
- Follow/unfollow users
- See followed users' posts in home feed
- Followers/following count on profiles

---

## Future Features (v1.1+)

| Priority | Feature | Description |
|----------|---------|-------------|
| High | Push Notifications | Likes, comments, new followers, Hive activity |
| High | Direct Messaging | 1:1 chat between users |
| Medium | Search & Discover | Search users, posts, Hives globally |
| Medium | Hashtags | Cross-Hive topic linking |
| Medium | Moderation Tools | Report posts, Hive moderators |
| Low | Media Posts | Video, GIF support |
| Low | Hive Creation | Users can create their own Hives |
| Low | Analytics | Post/Hive engagement stats |

---

## Tech Stack

### Frontend
| Layer | Technology |
|-------|------------|
| Framework | React Native + Expo (SDK 52+) |
| Navigation | Expo Router (file-based) |
| State Management | Zustand |
| UI Components | NativeWind (Tailwind for RN) |
| Forms | React Hook Form + Zod |
| Image Handling | Expo Image |
| Icons | Lucide React Native |

### Backend
| Layer | Technology |
|-------|------------|
| Platform | Supabase (or bkend.ai) |
| Auth | Supabase Auth (email + OAuth) |
| Database | PostgreSQL (via Supabase) |
| Storage | Supabase Storage (images) |
| Realtime | Supabase Realtime (feed updates) |
| API | Supabase JS Client (REST + Realtime) |

### DevOps
| Layer | Technology |
|-------|------------|
| Build | EAS Build (Expo) |
| OTA Updates | EAS Update |
| CI/CD | GitHub Actions |
| Monitoring | Sentry (error tracking) |

---

## Data Model (High-Level)

### Users
```
users
  - id (uuid, PK)
  - email (text, unique)
  - display_name (text)
  - avatar_url (text)
  - bio (text)
  - created_at (timestamp)
```

### Hives
```
hives
  - id (uuid, PK)
  - name (text, unique)
  - description (text)
  - icon_url (text)
  - category (text)
  - member_count (int)
  - created_at (timestamp)
```

### Posts
```
posts
  - id (uuid, PK)
  - author_id (uuid, FK -> users)
  - hive_id (uuid, FK -> hives)
  - content (text)
  - image_url (text, nullable)
  - like_count (int)
  - comment_count (int)
  - created_at (timestamp)
```

### Comments
```
comments
  - id (uuid, PK)
  - post_id (uuid, FK -> posts)
  - author_id (uuid, FK -> users)
  - content (text)
  - created_at (timestamp)
```

### Follows
```
follows
  - follower_id (uuid, FK -> users)
  - following_id (uuid, FK -> users)
  - created_at (timestamp)
  - PK (follower_id, following_id)
```

### Hive Members
```
hive_members
  - user_id (uuid, FK -> users)
  - hive_id (uuid, FK -> hives)
  - joined_at (timestamp)
  - PK (user_id, hive_id)
```

### Likes
```
likes
  - user_id (uuid, FK -> users)
  - post_id (uuid, FK -> posts)
  - created_at (timestamp)
  - PK (user_id, post_id)
```

---

## Screen Map

```
App
├── (auth)
│   ├── login.tsx
│   ├── signup.tsx
│   └── onboarding.tsx
├── (tabs)
│   ├── index.tsx          (Home Feed)
│   ├── explore.tsx        (Browse/Search Hives)
│   ├── create.tsx         (Create Post)
│   ├── notifications.tsx  (Activity)
│   └── profile.tsx        (My Profile)
├── hive/[id].tsx          (Hive Detail + Feed)
├── post/[id].tsx          (Post Detail + Comments)
├── user/[id].tsx          (User Profile)
└── settings.tsx           (App Settings)
```

---

## Development Phases

### Phase 1: Project Setup & Schema (Day 1-2)
- Expo project initialization
- Navigation structure (Expo Router)
- Supabase project setup
- Database schema creation
- Environment configuration

### Phase 2: Authentication (Day 3-4)
- Login/signup screens
- Supabase Auth integration
- Social login (Google, Apple)
- Auth state management
- Onboarding flow

### Phase 3: Core UI & Design System (Day 5-7)
- Design tokens (colors, typography, spacing)
- Reusable components (Button, Card, Avatar, Input)
- Tab navigation with icons
- Theme setup (light/dark)

### Phase 4: Hives Feature (Day 8-10)
- Browse Hives screen
- Hive detail screen
- Join/leave Hive functionality
- Hive categories & search
- Hive feed

### Phase 5: Posts & Feed (Day 11-14)
- Home feed (aggregated from joined Hives)
- Create post screen (text + image upload)
- Post card component
- Like/unlike functionality
- Comments system
- Infinite scroll + pull-to-refresh

### Phase 6: Profiles & Social (Day 15-17)
- User profile screen
- Edit profile
- Follow/unfollow
- Followers/following lists
- User's post history

### Phase 7: Polish & Launch (Day 18-21)
- Loading states & error handling
- Empty states
- Image optimization
- Performance testing
- App Store / Play Store submission prep

---

## Success Metrics (MVP)

| Metric | Target |
|--------|--------|
| App crash-free rate | > 99% |
| Cold start time | < 3 seconds |
| Feed load time | < 1 second |
| MVP completion | 3 weeks |

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Image upload performance | High | Use Expo Image Picker + Supabase Storage with compression |
| Feed scroll performance | High | Use FlashList + pagination |
| Auth complexity (social login) | Medium | Start with email only, add social login incrementally |
| Content moderation | Medium | Manual moderation initially, add reporting in v1.1 |

---

## Next Steps

1. **Design Phase** - Create UI mockups and design system
2. **Schema Phase** - Finalize and implement database schema
3. **Implementation** - Follow development phases above
