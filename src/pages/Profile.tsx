import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EventCard from '@/components/EventCard';
import { useAuth } from '@/contexts/AuthContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { allEvents } from '@/data/events';
import { User, Mail, Phone, Heart, LogOut, Settings, Ticket } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Profile = () => {
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const { wishlist } = useWishlist();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'wishlist' | 'bookings' | 'settings'>('wishlist');
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');

  if (!isAuthenticated) return <Navigate to="/signin" replace />;

  const wishlistedEvents = allEvents.filter(e => wishlist.includes(e.id));

  const handleSaveProfile = () => {
    updateProfile({ name: editName, phone: editPhone });
    toast({ title: 'Profile updated!' });
  };

  const tabs = [
    { id: 'wishlist' as const, label: 'Wishlist', icon: Heart, count: wishlistedEvents.length },
    { id: 'bookings' as const, label: 'My Bookings', icon: Ticket, count: 0 },
    { id: 'settings' as const, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <div className="noise-overlay" />
      <Navbar />
      <main className="flex-1 pt-20 lg:pt-24 pb-12">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Profile Header */}
          <div className="glass-card p-6 lg:p-8 mb-8">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-3xl">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </div>
              <div className="text-center sm:text-left flex-1">
                <h1 className="font-display text-2xl font-bold">{user?.name}</h1>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
              <button
                onClick={() => { logout(); toast({ title: 'Logged out' }); }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors text-sm"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto hide-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-primary text-primary-foreground'
                    : 'bg-secondary/50 text-muted-foreground hover:bg-secondary'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {tab.count !== undefined && (
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id ? 'bg-primary-foreground/20' : 'bg-muted'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'wishlist' && (
            <div>
              {wishlistedEvents.length === 0 ? (
                <div className="text-center py-20">
                  <Heart className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-xl font-display font-semibold mb-2">No saved events</p>
                  <p className="text-muted-foreground mb-6">Start exploring and save events you love</p>
                  <Link to="/events" className="btn-primary">Explore Events</Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistedEvents.map(event => (
                    <EventCard key={event.id} {...event} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="text-center py-20">
              <Ticket className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-xl font-display font-semibold mb-2">No bookings yet</p>
              <p className="text-muted-foreground mb-6">Book your first event to see it here</p>
              <Link to="/events" className="btn-primary">Browse Events</Link>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="glass-card p-6 lg:p-8 max-w-lg">
              <h2 className="font-display text-xl font-semibold mb-6">Edit Profile</h2>
              <div className="space-y-5">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="w-full pl-11 pr-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input type="email" value={user?.email} disabled className="w-full pl-11 pr-4 py-3 rounded-xl bg-secondary/50 text-muted-foreground text-sm outline-none cursor-not-allowed" />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input type="tel" value={editPhone} onChange={e => setEditPhone(e.target.value)} placeholder="+91 98765 43210" className="w-full pl-11 pr-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none transition-all" />
                  </div>
                </div>
                <button onClick={handleSaveProfile} className="btn-primary">Save Changes</button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
