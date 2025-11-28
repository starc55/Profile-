import { 
  Instagram, 
  Linkedin, 
  Github, 
  Send,
  Globe, 
  Phone, 
  Mail, 
  Smartphone,
  Bot
} from 'lucide-react';
import { LinkItem, SocialLink, UserProfile } from './types';

export const USER_PROFILE: UserProfile = {
  name: "Og'abek Orziyev",
  handle: "@starc055",
  bio: "Frontend specialist | Telegram bot | Apps | CEO OBRANO",
  // Using your GitHub avatar which is a reliable way to get your real profile pic
  avatarUrl: "https://github.com/starc55.png", 
};

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "Instagram", url: "https://www.instagram.com/oga_vine25/profilecard/?igsh=b2V1ZWE2NWVzMjNn", icon: Instagram },
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/og-abek-orziyev-b2a84729b/", icon: Linkedin },
  { platform: "GitHub", url: "https://github.com/starc55", icon: Github },
  { platform: "Telegram", url: "https://t.me/starc055", icon: Send },
];

export const LINKS: LinkItem[] = [
  { 
    id: "1", 
    title: "My Portfolio Website", 
    url: "https://portfolio-front-rosy.vercel.app/", 
    icon: Globe,
    featured: true 
  },
  { 
    id: "2", 
    title: "Telegram Bot Services", 
    url: "https://t.me/starc055", 
    icon: Bot 
  },
  { 
    id: "3", 
    title: "Mobile Apps Development", 
    url: "https://portfolio-front-rosy.vercel.app/", 
    icon: Smartphone 
  },
  { 
    id: "5", 
    title: "Contact via Email", 
    url: "mailto:orziyevogabek67@gmail.com", 
    icon: Mail 
  },
  { 
    id: "6", 
    title: "Call Me Directly", 
    url: "tel:+998991508651", 
    icon: Phone 
  },
];