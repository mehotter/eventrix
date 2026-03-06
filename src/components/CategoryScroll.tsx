import { useState } from 'react';
import { Music, Mic2, PartyPopper, Trophy, Sparkles, Theater, Utensils, Plane } from 'lucide-react';

const categories = [
  { id: 'all', name: 'All Events', icon: Sparkles },
  { id: 'concerts', name: 'Concerts', icon: Music },
  { id: 'comedy', name: 'Comedy', icon: Mic2 },
  { id: 'clubs', name: 'Clubs & Parties', icon: PartyPopper },
  { id: 'sports', name: 'Sports', icon: Trophy },
  { id: 'theater', name: 'Theater', icon: Theater },
  { id: 'experiences', name: 'Experiences', icon: Plane },
  { id: 'food', name: 'Food & Drinks', icon: Utensils },
];

interface CategoryScrollProps {
  onCategoryChange?: (category: string) => void;
}

const CategoryScroll = ({ onCategoryChange }: CategoryScrollProps) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    onCategoryChange?.(categoryId);
  };

  return (
    <div className="relative">
      {/* Gradient Fade Left */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      
      {/* Scrollable Container */}
      <div className="flex gap-3 overflow-x-auto hide-scrollbar py-2 px-1">
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-primary text-primary-foreground shadow-glow-purple'
                  : 'bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground border border-transparent hover:border-border'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-primary-foreground' : ''}`} />
              {category.name}
            </button>
          );
        })}
      </div>

      {/* Gradient Fade Right */}
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
    </div>
  );
};

export default CategoryScroll;
