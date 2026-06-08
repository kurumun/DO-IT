export interface Post {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
  date: string;
  status: 'published' | 'scheduled';
}

export interface DMConversation {
  id: string;
  username: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  messages: DMMessage[];
}

export interface DMMessage {
  id: string;
  text: string;
  fromMe: boolean;
  timestamp: string;
}

export interface Comment {
  id: string;
  postId: string;
  username: string;
  avatar: string;
  text: string;
  timestamp: string;
  liked: boolean;
}

export interface FollowerDataPoint {
  month: string;
  followers: number;
}

export interface EngagementDataPoint {
  day: string;
  rate: number;
}

export interface ReachDataPoint {
  week: string;
  reach: number;
  impressions: number;
}

export interface AnalyticsData {
  followerGrowth: FollowerDataPoint[];
  weeklyEngagement: EngagementDataPoint[];
  weeklyReach: ReachDataPoint[];
}
