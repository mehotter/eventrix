import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ShareModal from '@/components/ShareModal';
import { allEvents } from '@/data/events';
import { 
  Calendar, Clock, MapPin, Users, Share2, Heart, 
  ChevronLeft, Star, Shield, Info, ExternalLink 
} from 'lucide-react';

// Default detail object
const defaultDetail = {
  subtitle: 'Live Experience 2025',
  gallery: [
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=300&fit=crop',
  ],
  rating: 4.8,
  reviews: 2456,
  attendees: '5000+',
  description: `Experience an unforgettable evening of world-class entertainment. This exclusive event promises an immersive experience with stunning production quality and an electrifying atmosphere.\n\nJoin thousands of fellow enthusiasts for a night that will create memories to last a lifetime.`,
  lineup: [
    { name: 'Main Artist', role: 'Headliner', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop' },
    { name: 'Special Guest', role: 'Opening Act', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  ],
  tickets: [
    { id: 'silver', name: 'Silver', price: 1499, description: 'General seating', available: 234 },
    { id: 'gold', name: 'Gold', price: 2499, description: 'Premium seating with better view', available: 89 },
    { id: 'platinum', name: 'Platinum', price: 4999, description: 'Front row + Meet & Greet', available: 12 },
  ],
  rules: [
    'Entry starts 1.5 hours before the event',
    'No outside food or beverages allowed',
    'Professional cameras not permitted',
    'Age 16+ only (ID required)',
    'No re-entry once you exit',
  ],
};

const EventDetail = () => {
  const { id } = useParams();
  const [selectedTicket, setSelectedTicket] = useState(defaultDetail.tickets[1]);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const foundEvent = allEvents.find(e => e.id === id);
  if (!foundEvent) return <Navigate to="/events" replace />;

  const eventData = {
    ...foundEvent,
    ...defaultDetail,
    title: foundEvent.title,
    image: foundEvent.image.replace('w=600&h=800', 'w=1920&h=1080'),
    venue: foundEvent.venue,
    category: foundEvent.category,
    address: `${foundEvent.venue}, ${foundEvent.city}`,
    date: foundEvent.date,
    time: foundEvent.time,
  };

  const totalPrice = selectedTicket.price * quantity;

  return (
    <div className="min-h-screen flex flex-col">
      <div className="noise-overlay" />
      <Navbar />
      
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={eventData.title}
        url={window.location.href}
      />

      <main className="flex-1 pt-16 lg:pt-20">
        <section className="relative h-[50vh] lg:h-[60vh] overflow-hidden">
          <img src={eventData.image} alt={eventData.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          
          <Link to="/events" className="absolute top-24 left-4 lg:left-8 flex items-center gap-2 px-4 py-2 rounded-xl bg-background/50 backdrop-blur-sm hover:bg-background/70 transition-colors">
            <ChevronLeft className="w-4 h-4" />
            <span className="text-sm">Back to Events</span>
          </Link>

          <div className="absolute top-24 right-4 lg:right-8 flex items-center gap-2">
            <button onClick={() => setIsShareOpen(true)} className="p-3 rounded-xl bg-background/50 backdrop-blur-sm hover:bg-background/70 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`p-3 rounded-xl backdrop-blur-sm transition-colors ${isLiked ? 'bg-accent/20 text-accent' : 'bg-background/50 hover:bg-background/70'}`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </section>

        <section className="py-8 lg:py-12 -mt-32 relative z-10">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/90 text-primary-foreground">{eventData.category}</span>
                    <div className="flex items-center gap-1 text-neon-gold">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-medium">{eventData.rating}</span>
                      <span className="text-muted-foreground text-sm">({eventData.reviews} reviews)</span>
                    </div>
                  </div>
                  <h1 className="font-display text-3xl lg:text-5xl font-bold mb-2">{eventData.title}</h1>
                  <p className="text-xl text-muted-foreground">{eventData.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  <div className="glass-card p-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><Calendar className="w-5 h-5 text-primary" /></div>
                    <div><p className="text-sm text-muted-foreground">Date</p><p className="font-medium">{eventData.date}</p></div>
                  </div>
                  <div className="glass-card p-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-neon-coral/10 flex items-center justify-center"><Clock className="w-5 h-5 text-neon-coral" /></div>
                    <div><p className="text-sm text-muted-foreground">Time</p><p className="font-medium">{eventData.time}</p></div>
                  </div>
                  <div className="glass-card p-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-neon-gold/10 flex items-center justify-center"><Users className="w-5 h-5 text-neon-gold" /></div>
                    <div><p className="text-sm text-muted-foreground">Attendees</p><p className="font-medium">{eventData.attendees}</p></div>
                  </div>
                </div>

                <div className="glass-card p-6 mb-8">
                  <h2 className="font-display text-xl font-semibold mb-4">About This Event</h2>
                  <p className="text-muted-foreground whitespace-pre-line leading-relaxed">{eventData.description}</p>
                </div>

                <div className="glass-card p-6 mb-8">
                  <h2 className="font-display text-xl font-semibold mb-4">Artist Lineup</h2>
                  <div className="space-y-4">
                    {eventData.lineup.map((artist) => (
                      <div key={artist.name} className="flex items-center gap-4 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
                        <img src={artist.image} alt={artist.name} className="w-14 h-14 rounded-xl object-cover" />
                        <div><p className="font-medium">{artist.name}</p><p className="text-sm text-muted-foreground">{artist.role}</p></div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-6 mb-8">
                  <h2 className="font-display text-xl font-semibold mb-4">Venue</h2>
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin className="w-5 h-5 text-primary mt-0.5" />
                    <div><p className="font-medium">{eventData.venue}</p><p className="text-sm text-muted-foreground">{eventData.address}</p></div>
                  </div>
                  <div className="h-48 rounded-xl bg-secondary/50 flex items-center justify-center">
                    <a href={`https://maps.google.com/?q=${encodeURIComponent(eventData.address)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
                      <ExternalLink className="w-4 h-4" /> Open in Google Maps
                    </a>
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2"><Info className="w-5 h-5 text-primary" />Event Guidelines</h2>
                  <ul className="space-y-3">
                    {eventData.rules.map((rule, index) => (
                      <li key={index} className="flex items-start gap-3 text-muted-foreground">
                        <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs font-medium text-foreground flex-shrink-0">{index + 1}</span>
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:w-96">
                <div className="glass-card p-6 lg:sticky lg:top-28">
                  <h3 className="font-display text-xl font-semibold mb-6">Select Tickets</h3>
                  <div className="space-y-3 mb-6">
                    {eventData.tickets.map((ticket) => (
                      <button key={ticket.id} onClick={() => setSelectedTicket(ticket)} className={`w-full p-4 rounded-xl text-left transition-all ${selectedTicket.id === ticket.id ? 'bg-gradient-primary text-primary-foreground' : 'bg-secondary/50 hover:bg-secondary'}`}>
                        <div className="flex items-center justify-between mb-1"><span className="font-medium">{ticket.name}</span><span className="font-bold">₹{ticket.price.toLocaleString()}</span></div>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm ${selectedTicket.id === ticket.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>{ticket.description}</span>
                          <span className={`text-xs ${selectedTicket.id === ticket.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>{ticket.available} left</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="mb-6">
                    <label className="text-sm text-muted-foreground mb-2 block">Number of Tickets</label>
                    <div className="flex items-center gap-4">
                      <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-xl font-medium hover:bg-secondary/80 transition-colors">−</button>
                      <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                      <button onClick={() => setQuantity(Math.min(10, quantity + 1))} className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-xl font-medium hover:bg-secondary/80 transition-colors">+</button>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 mb-6">
                    <div className="flex items-center justify-between mb-2"><span className="text-muted-foreground">{selectedTicket.name} × {quantity}</span><span>₹{(selectedTicket.price * quantity).toLocaleString()}</span></div>
                    <div className="flex items-center justify-between mb-2"><span className="text-muted-foreground">Platform Fee</span><span>₹{Math.round(totalPrice * 0.02).toLocaleString()}</span></div>
                    <div className="flex items-center justify-between font-bold text-lg pt-2 border-t border-border"><span>Total</span><span className="gradient-text">₹{(totalPrice + Math.round(totalPrice * 0.02)).toLocaleString()}</span></div>
                  </div>

                  <Link to={`/checkout/${id}`} className="block w-full btn-primary text-center py-4">Proceed to Checkout</Link>
                  <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span>Secure checkout • 100% refund guarantee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default EventDetail;
