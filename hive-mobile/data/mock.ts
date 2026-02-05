export interface User {
  id: string;
  name: string;
  handle: string;
  avatar?: string;
  bio: string;
  postsCount: number;
  followersCount: number;
  followingCount: number;
}

export interface Hive {
  id: string;
  name: string;
  emoji: string;
  description: string;
  membersCount: number;
  postsCount: number;
  trending: boolean;
  color: string;
}

export interface Post {
  id: string;
  author: User;
  hive: Hive;
  text: string;
  image?: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  liked: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  author: User;
  text: string;
  likesCount: number;
  createdAt: string;
}

// --- Mock Users ---

export const currentUser: User = {
  id: "u1",
  name: "Alex Kim",
  handle: "@alexkim",
  bio: "Photographer & coffee lover. Exploring the world one frame at a time.",
  postsCount: 142,
  followersCount: 1280,
  followingCount: 384,
};

export const users: User[] = [
  currentUser,
  {
    id: "u2",
    name: "Mia Chen",
    handle: "@miachen",
    bio: "Home cook & recipe collector",
    postsCount: 87,
    followersCount: 2340,
    followingCount: 512,
  },
  {
    id: "u3",
    name: "Jordan Lee",
    handle: "@jordanlee",
    bio: "Music producer. Beats and vibes.",
    postsCount: 63,
    followersCount: 890,
    followingCount: 201,
  },
  {
    id: "u4",
    name: "Sam Rivera",
    handle: "@samrivera",
    bio: "Bookworm. Sci-fi nerd. Always reading.",
    postsCount: 215,
    followersCount: 4120,
    followingCount: 178,
  },
  {
    id: "u5",
    name: "Taylor Swift",
    handle: "@tayswift",
    bio: "Just here for the cats",
    postsCount: 31,
    followersCount: 712,
    followingCount: 95,
  },
];

// --- Mock Hives ---

export const hives: Hive[] = [
  {
    id: "h1",
    name: "Photography",
    emoji: "\ud83d\udcf7",
    description: "Share your best shots and learn from fellow photographers. Landscapes, portraits, street - all welcome!",
    membersCount: 12400,
    postsCount: 34200,
    trending: true,
    color: "#f59e0b",
  },
  {
    id: "h2",
    name: "Cooking",
    emoji: "\ud83c\udf73",
    description: "Recipes, tips, and food photos from home cooks around the world.",
    membersCount: 8900,
    postsCount: 21500,
    trending: true,
    color: "#ef4444",
  },
  {
    id: "h3",
    name: "Music",
    emoji: "\ud83c\udfb5",
    description: "Discover new artists, share playlists, and talk about music.",
    membersCount: 6700,
    postsCount: 15800,
    trending: false,
    color: "#8b5cf6",
  },
  {
    id: "h4",
    name: "Book Club",
    emoji: "\ud83d\udcda",
    description: "Monthly reads, reviews, and literary discussions.",
    membersCount: 4300,
    postsCount: 8900,
    trending: false,
    color: "#3b82f6",
  },
  {
    id: "h5",
    name: "Fitness",
    emoji: "\ud83d\udcaa",
    description: "Workout routines, nutrition tips, and motivation.",
    membersCount: 15200,
    postsCount: 42100,
    trending: true,
    color: "#10b981",
  },
  {
    id: "h6",
    name: "Gaming",
    emoji: "\ud83c\udfae",
    description: "PC, console, mobile - discuss your favorite games.",
    membersCount: 22100,
    postsCount: 58300,
    trending: true,
    color: "#6366f1",
  },
  {
    id: "h7",
    name: "Travel",
    emoji: "\u2708\ufe0f",
    description: "Share your adventures and get travel tips.",
    membersCount: 9800,
    postsCount: 18700,
    trending: false,
    color: "#ec4899",
  },
  {
    id: "h8",
    name: "Tech",
    emoji: "\ud83d\udcbb",
    description: "Latest in tech, coding, and gadgets.",
    membersCount: 18500,
    postsCount: 31200,
    trending: true,
    color: "#14b8a6",
  },
];

// --- Mock Posts ---

export const posts: Post[] = [
  {
    id: "p1",
    author: users[1],
    hive: hives[1],
    text: "Just made the most amazing homemade pasta from scratch! The secret is letting the dough rest for at least 30 minutes. Here's the result \u{1f44c}",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600",
    likesCount: 234,
    commentsCount: 42,
    sharesCount: 12,
    liked: false,
    createdAt: "2h ago",
  },
  {
    id: "p2",
    author: users[0],
    hive: hives[0],
    text: "Golden hour at the coast. Sometimes you just need to stop and appreciate the light.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
    likesCount: 567,
    commentsCount: 89,
    sharesCount: 34,
    liked: true,
    createdAt: "4h ago",
  },
  {
    id: "p3",
    author: users[2],
    hive: hives[2],
    text: "Just dropped a new beat! Been working on this lo-fi hip hop track for weeks. Let me know what you think \ud83c\udfa7",
    likesCount: 128,
    commentsCount: 31,
    sharesCount: 8,
    liked: false,
    createdAt: "6h ago",
  },
  {
    id: "p4",
    author: users[3],
    hive: hives[3],
    text: "Finished 'Project Hail Mary' by Andy Weir and WOW. If you loved The Martian, this is even better. The science is fascinating and the story is incredibly heartwarming.",
    likesCount: 312,
    commentsCount: 67,
    sharesCount: 45,
    liked: true,
    createdAt: "8h ago",
  },
  {
    id: "p5",
    author: users[4],
    hive: hives[4],
    text: "30-day streak! \ud83d\udd25 Consistency really is the key. Started with 10 pushups a day and now I'm doing full workout sessions.",
    likesCount: 445,
    commentsCount: 52,
    sharesCount: 23,
    liked: false,
    createdAt: "12h ago",
  },
  {
    id: "p6",
    author: users[1],
    hive: hives[6],
    text: "Kyoto in spring is absolutely magical. The temples, the gardens, the food \u2014 everything exceeded my expectations.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600",
    likesCount: 689,
    commentsCount: 94,
    sharesCount: 56,
    liked: true,
    createdAt: "1d ago",
  },
];

// --- Mock Comments ---

export const comments: Comment[] = [
  {
    id: "c1",
    author: users[2],
    text: "This looks incredible! What flour did you use?",
    likesCount: 12,
    createdAt: "1h ago",
  },
  {
    id: "c2",
    author: users[3],
    text: "I need to try this recipe. Saved!",
    likesCount: 8,
    createdAt: "1h ago",
  },
  {
    id: "c3",
    author: users[4],
    text: "The texture looks perfect. Did you use a pasta machine?",
    likesCount: 5,
    createdAt: "45m ago",
  },
  {
    id: "c4",
    author: users[0],
    text: "Making me hungry! Great job \ud83d\udc4f",
    likesCount: 3,
    createdAt: "30m ago",
  },
];

// Helper to format large numbers
export function formatCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return count.toString();
}
