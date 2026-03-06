import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EventCard from '@/components/EventCard';
import { useWishlist } from '@/contexts/WishlistContext';
import { allEvents } from '@/data/events';
import { Heart } from 'lucide-react';

const Wishlist = () => {
  const { wishlist } = useWishlist();
  const wishlistedEvents = allEvents.filter(e => wishlist.includes(e.id));

  return (
    <div className="min-h-screen flex flex-col">
      <div className="noise-overlay" />
      <Navbar />
      <main className="flex-1 pt-20 lg:pt-24 pb-12">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="font-display text-4xl font-bold mb-2">
            My <span className="gradient-text">Wishlist</span>
          </h1>
          <p className="text-muted-foreground mb-8">{wishlistedEvents.length} saved events</p>

          {wishlistedEvents.length === 0 ? (
            <div className="text-center py-20">
              <Heart className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
              <p className="text-2xl font-display font-semibold mb-2">Your wishlist is empty</p>
              <p className="text-muted-foreground mb-6">Tap the heart icon on events to save them here</p>
              <Link to="/events" className="btn-primary">Explore Events</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {wishlistedEvents.map(event => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Wishlist;
