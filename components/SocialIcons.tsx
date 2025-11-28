import React from 'react';
import { SocialLink } from '../types';

interface SocialIconsProps {
  links: SocialLink[];
}

const SocialIcons: React.FC<SocialIconsProps> = ({ links }) => {
  return (
    <div className="flex justify-center gap-6 mt-6 mb-8">
      {links.map((link) => (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/80 hover:text-white transform hover:scale-110 transition-all duration-300"
          aria-label={link.platform}
        >
          <link.icon size={24} strokeWidth={1.5} />
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;