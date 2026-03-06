import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, MapPin, User, Menu, X, Heart, ChevronDown, LogOut } from 'lucide-react';
import { useCity } from '@/contexts/CityContext';
import { useAuth } from '@/contexts/AuthContext';
import { useWishlist } from '@/contexts/WishlistContext';
import ThemeToggle from '@/components/ThemeToggle';

const Navbar = () => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const cityRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { city, setCity, cities } = useCity();
  const { user, isAuthenticated, logout } = useAuth();
  const { wishlist } = useWishlist();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (cityRef.current && !cityRef.current.contains(e.target as Node)) setIsCityDropdownOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setIsProfileDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center transition-transform group-hover:scale-110">
              <span className="text-primary-foreground font-display font-bold text-xl">E</span>
            </div>
            <span className="font-display font-bold text-xl hidden sm:block">
              <span className="gradient-text">Eventrix</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-6 flex-1 justify-center max-w-2xl mx-8">
            <div className="relative" ref={cityRef}>
              <button
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-sm"
              >
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-foreground">{city}</span>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isCityDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCityDropdownOpen && (
                <div className="absolute top-full mt-2 left-0 w-48 glass-card p-2 animate-fade-in z-50 max-h-80 overflow-y-auto">
                  {cities.map((c) => (
                    <button
                      key={c}
                      onClick={() => { setCity(c); setIsCityDropdownOpen(false); }}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm text-left transition-all ${
                        city === c ? 'bg-gradient-primary text-primary-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className={`relative flex-1 transition-all duration-300 ${isSearchFocused ? 'scale-105' : ''}`}>
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${isSearchFocused ? 'text-primary' : 'text-muted-foreground'}`} />
              <input
                type="text"
                placeholder="Search for events, artists, venues..."
                className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-secondary/50 border border-transparent focus:border-primary/50 focus:bg-secondary text-sm placeholder:text-muted-foreground outline-none transition-all"
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/events"
              className={`px-4 py-2 text-sm font-medium transition-colors ${location.pathname === '/events' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            >
              Explore
            </Link>

            <ThemeToggle />

            <Link to="/wishlist" className="relative p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-display font-bold text-sm"
                >
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </button>
                {isProfileDropdownOpen && (
                  <div className="absolute top-full mt-2 right-0 w-56 glass-card p-2 animate-fade-in z-50">
                    <div className="px-4 py-3 border-b border-border/50 mb-2">
                      <p className="font-medium text-sm">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                    <Link to="/profile" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all">
                      <User className="w-4 h-4" /> My Profile
                    </Link>
                    <Link to="/wishlist" onClick={() => setIsProfileDropdownOpen(false)} className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all">
                      <Heart className="w-4 h-4" /> Wishlist
                    </Link>
                    <button onClick={() => { logout(); setIsProfileDropdownOpen(false); }} className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/signin" className="btn-primary text-sm">
                <User className="w-4 h-4 inline-block mr-2" />
                Sign In
              </Link>
            )}
          </div>

          <button
            className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input type="text" placeholder="Search events..." className="w-full pl-11 pr-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none" />
            </div>

            <div className="mb-4">
              <p className="text-xs text-muted-foreground px-2 mb-2">Select City</p>
              <div className="flex flex-wrap gap-2">
                {cities.map(c => (
                  <button
                    key={c}
                    onClick={() => setCity(c)}
                    className={`px-4 py-2 rounded-xl text-sm transition-all ${
                      city === c ? 'bg-gradient-primary text-primary-foreground' : 'bg-secondary/50 text-muted-foreground'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Link to="/events" className="block px-4 py-3 rounded-xl hover:bg-secondary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                Explore Events
              </Link>
              <Link to="/wishlist" className="block px-4 py-3 rounded-xl hover:bg-secondary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
              </Link>
              {isAuthenticated ? (
                <>
                  <Link to="/profile" className="block px-4 py-3 rounded-xl hover:bg-secondary transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                    My Profile
                  </Link>
                  <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl hover:bg-secondary transition-colors text-muted-foreground">
                    Sign Out
                  </button>
                </>
              ) : (
                <Link to="/signin" onClick={() => setIsMobileMenuOpen(false)} className="block">
                  <div className="btn-primary text-sm text-center">
                    <User className="w-4 h-4 inline-block mr-2" />
                    Sign In
                  </div>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
