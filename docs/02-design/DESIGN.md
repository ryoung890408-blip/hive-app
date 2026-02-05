# Hive - Design System & UI Specification

## Design Tokens

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `primary-500` | `#f59e0b` | Primary brand, CTAs, active states |
| `primary-600` | `#f97316` | Gradient end, hover states |
| `accent-red` | `#ef4444` | Likes, errors, destructive actions |
| `bg-primary` | `#111111` | App background |
| `bg-secondary` | `#1a1a1a` | Cards, inputs, elevated surfaces |
| `bg-tertiary` | `#171717` | Subtle backgrounds |
| `border-default` | `#262626` | Card borders, dividers |
| `border-active` | `#404040` | Hover borders |
| `text-primary` | `#fafafa` | Headings, primary text |
| `text-secondary` | `#d4d4d4` | Body text, descriptions |
| `text-tertiary` | `#a3a3a3` | Secondary info |
| `text-muted` | `#737373` | Timestamps, hints |
| `text-disabled` | `#525252` | Inactive states, placeholders |

### Gradient
```
Primary Gradient: linear-gradient(135deg, #f59e0b, #f97316)
Brand Gradient:   linear-gradient(135deg, #f59e0b, #f97316, #ef4444)
```

### Typography

| Style | Size | Weight | Usage |
|-------|------|--------|-------|
| H1 | 24px | 800 | Screen titles |
| H2 | 22px | 800 | Section headers, Hive name |
| H3 | 17px | 700 | Modal/sheet titles |
| Body | 14-15px | 400 | Post text, descriptions |
| Caption | 12-13px | 500 | Timestamps, metadata |
| Tiny | 10-11px | 500-600 | Tab labels, tags |

**Font:** Inter (fallback: -apple-system, sans-serif)

### Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | Tight gaps |
| `sm` | 8px | Chip gaps, small padding |
| `md` | 12px | Card padding, list gaps |
| `lg` | 16px | Section padding |
| `xl` | 20px | Screen horizontal padding |
| `2xl` | 24px | Section spacing |
| `3xl` | 32px | Large spacing |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `sm` | 10px | Small buttons, toolbar items |
| `md` | 12px | Cards, inputs, buttons |
| `lg` | 16px | Large cards |
| `xl` | 20px | Chips, pills, tags |
| `full` | 50% | Avatars |

---

## Component Specifications

### Avatar
- **Sizes:** 32px (comment), 36px (post compact), 40px (post), 80px (profile)
- **Shape:** Circle (border-radius: 50%)
- **Fallback:** Gradient background + initial letter(s)

### Post Card
- Padding: 16px horizontal, 20px vertical
- Border-bottom: 1px solid `border-default`
- Author row: avatar (40px) + name/meta + more icon
- Text: 14px, line-height 1.5
- Image: full width, 200px height, border-radius 12px
- Actions: heart, comment, share - 20px gap

### Hive Chip
- Padding: 6px 14px
- Background: `bg-secondary`
- Border: 1px solid `border-default`
- Border-radius: 20px
- Active: amber background (15% opacity), amber border, amber text

### Input Field
- Padding: 14px 16px
- Background: `bg-secondary`
- Border: 1px solid `border-default`
- Border-radius: 12px
- Focus: border-color changes to `primary-500`
- Placeholder: `text-disabled`

### Button - Primary
- Padding: 14px
- Background: Primary Gradient
- Border-radius: 12px
- Font: 16px, weight 700, white
- Full width

### Button - Pill
- Padding: 8px 24px
- Border-radius: 20px
- Used for: Join, Joined, Edit Profile

### Tab Bar
- Position: fixed bottom
- Background: rgba(17,17,17,0.95) + backdrop-filter blur(20px)
- Border-top: 1px solid #1f1f1f
- 5 items: Home, Explore, Create (+), Alerts, Profile
- Create button: 44x44px, gradient background, border-radius 14px

---

## Screen Specifications

### 1. Login Screen
- Centered layout, no tab bar
- Logo: 80px gradient square, border-radius 22px
- Title: "Hive" + subtitle "Find your community"
- Email + Password inputs
- Primary CTA: "Sign In"
- Divider: "or continue with"
- Social buttons: Google + Apple (side by side)
- Footer: "Don't have an account? Sign Up"

### 2. Home Feed
- Header: "Hive" (gradient text) + notification/chat icons
- Hive filter chips: horizontal scroll (All, Photography, Cooking...)
- Post cards: infinite scroll
- Tab bar at bottom

### 3. Explore
- Header: "Explore"
- Search bar with icon
- Popular Hives: 2-column grid (icon, name, member count)
- Trending: numbered list with Join buttons

### 4. Create Post
- Header: Cancel | "New Post" | Post button
- User avatar + Hive selector pill
- Large textarea placeholder: "What's on your mind?"
- Toolbar: image, camera, location, hashtag

### 5. Hive Detail
- Banner: icon (64px), name, description, stats (members/posts/trending)
- Joined button (amber pill)
- Tabs: Latest | Popular | Members
- Post feed within Hive context

### 6. Post Detail
- Back arrow + "Post" header
- Full post card (expanded image 220px)
- Comments section with nested layout
- Comment input bar: avatar + input + send button (fixed bottom)

### 7. Profile
- Settings gear icon (top right)
- Avatar (80px), name, handle, bio
- Stats: Posts | Followers | Following
- Edit Profile button (outline pill)
- Joined Hives: horizontal chips
- Tabs: Posts | Liked
- User's post feed

---

## Navigation Structure

```
Stack Navigator (Root)
├── Auth Stack
│   ├── Login
│   ├── Signup
│   └── Onboarding (select interests)
│
└── Main (Tab Navigator)
    ├── Home Feed (tab 1)
    ├── Explore (tab 2)
    ├── Create Post (tab 3 - opens as modal)
    ├── Notifications (tab 4)
    └── Profile (tab 5)
        │
        ├── Hive Detail (push)
        ├── Post Detail (push)
        ├── User Profile (push)
        └── Settings (push)
```

---

## Interaction Patterns

| Action | Behavior |
|--------|----------|
| Pull-to-refresh | Haptic feedback + spinner at top |
| Infinite scroll | Load 20 posts, show skeleton on load |
| Like | Instant toggle with haptic, optimistic UI |
| Follow | Toggle button state, optimistic update |
| Create Post | Modal presentation from bottom |
| Image upload | Show progress bar, compress before upload |
| Navigate back | Swipe from left edge (iOS) / back button |

---

## Dark Mode (Default)

Hive uses dark mode as the default and primary theme. A light mode variant can be added in v1.1 using the same token system with inverted values.
