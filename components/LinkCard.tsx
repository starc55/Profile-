import React, { useState } from 'react';
import { LinkItem } from '../types';
import { ExternalLink, ChevronRight } from 'lucide-react';

interface LinkCardProps {
  item: LinkItem;
  index: number;
}

const LinkCard: React.FC<LinkCardProps> = ({ item, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = item.icon || ExternalLink;

  // Staggered animation delay based on index
  const animationDelay = `${index * 100}ms`;

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group relative block w-full mb-4 p-1
        transform transition-all duration-300 hover:-translate-y-1
        animate-fade-in-up
      `}
      style={{ animationDelay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Featured Badge or Glow */}
      {item.featured && (
        <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
      )}

      <div className={`
        relative flex items-center justify-between w-full px-5 py-4
        rounded-xl
        bg-white/90 backdrop-blur-sm border border-white/50
        shadow-[0_4px_20px_-1px_rgba(0,0,0,0.1)]
        hover:shadow-[0_8px_30px_-1px_rgba(0,0,0,0.2)]
        hover:bg-white
        transition-all duration-300
        ${item.featured ? 'bg-white' : ''}
      `}>
        {/* Left Icon & Text */}
        <div className="flex items-center gap-4">
          <div className={`
            p-2 rounded-lg 
            ${item.featured ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'}
            group-hover:scale-110 transition-transform duration-300
          `}>
            <Icon size={20} />
          </div>
          <span className="font-semibold text-gray-800 text-base sm:text-lg tracking-tight">
            {item.title}
          </span>
        </div>

        {/* Right Action Icon (Share/Arrow) */}
        <div className={`
          text-gray-400 group-hover:text-purple-600
          transform transition-all duration-300
          ${isHovered ? 'translate-x-1' : ''}
        `}>
          {item.featured ? <ExternalLink size={18} /> : <ChevronRight size={20} />}
        </div>
      </div>
    </a>
  );
};

export default LinkCard;