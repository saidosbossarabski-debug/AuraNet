
export type AccountType = 'personal' | 'business';

export interface Product {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  description: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
  avatar: string;
  bio: string;
  accountType: AccountType;
  products?: Product[];
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: number;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  imageUrl: string;
  caption: string;
  likes: number;
  dislikes: number;
  comments: Comment[];
  timestamp: number;
  isLiked?: boolean;
  isDisliked?: boolean;
  isBusiness?: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  messages: ChatMessage[];
  lastMessage?: string;
}

export type View = 'feed' | 'create' | 'profile' | 'search' | 'chat' | 'browser' | 'catalog';
