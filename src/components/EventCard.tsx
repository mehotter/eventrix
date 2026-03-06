import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, Heart } from 'lucide-react';
import { useWishlist } from '@/contexts/WishlistContext';

interface EventCardProps {
  id: string;
  title: string;
  image: string;
  venue: string;
  date: string;
  time: string;
  price: string;
  category: string;
  featured?: boolean;
}

const EventCard = ({ id, title, image, venue, date, time, price, category, featured = false }: EventCardProps) => {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const liked = isWishlisted(id);

  return (
    <div className="group relative">
      <Link to={`/event/${id}`} className="block glass-card-hover overflow-hidden">
        <div className={`relative overflow-hidden ${featured ? 'aspect-[4/5]' : 'aspect-[3/4]'}`}>
          <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/90 text-primary-foreground backdrop-blur-sm">{category}</span>
          </div>
          <div className="absolute top-3 right-12">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-background/80 text-foreground backdrop-blur-sm">{price}</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-display font-semibold text-base mb-2 line-clamp-2 group-hover:text-primary transition-colors">{title}</h3>
          <div className="space-y-1.5 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" /><span className="truncate">{venue}</span></div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-neon-coral flex-shrink-0" /><span>{date}</span></div>
              <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-neon-gold flex-shrink-0" /><span>{time}</span></div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-border/50">
            <span className="text-sm font-medium text-primary">Book Now →</span>
          </div>
        </div>
      </Link>
      <button
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(id); }}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-sm transition-all ${liked ? 'bg-accent/20 text-accent' : 'bg-background/50 text-foreground/70 hover:bg-background/80'}`}
      >
        <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
      </button>
    </div>
  );
};

export default EventCard;
