
export interface User {
  id: string;
  name: string;
  avatar: string;
  level?: number;
  vipLevel?: number;
  nameplate?: {
    css: string;
    text: string;
  };
  isOnline?: boolean;
}

export interface RoomData {
  id: string;
  title: string;
  host: User;
  tags: string[];
  viewerCount: number;
  coverImage: string;
  isLive: boolean;
}

export interface Message {
  id: string;
  sender: User;
  content: string;
  timestamp: string;
  unread: number;
  type: 'text' | 'system' | 'gift';
}

export interface Post {
  id: string;
  user: User;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timeAgo: string;
}

export interface MicSeat {
  index: number;
  user: User | null;
  isMuted: boolean;
  isLocked: boolean;
  volume: number; // 0-100 for visualizer
}
