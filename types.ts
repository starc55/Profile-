import { LucideIcon } from 'lucide-react';

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
}

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon?: LucideIcon;
  featured?: boolean;
}

export interface UserProfile {
  name: string;
  handle: string;
  bio: string;
  avatarUrl: string;
}