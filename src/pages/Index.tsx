import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import CategoryScroll from '@/components/CategoryScroll';
import FeaturedEvents from '@/components/FeaturedEvents';
import EventCard from '@/components/EventCard';
import Footer from '@/components/Footer';
import TrendingSection from '@/components/TrendingSection';
import { ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { allEvents } from '@/data/events';
import { useCity } from '@/contexts/CityContext';
import { useMemo } from 'react';

const Index = () => {
  const { city } = useCity();

  const upcomingEvents = useMemo(() => {
    return allEvents.filter(e => e.city === city).slice(0, 8);
  }, [city]);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="noise-overlay" />
      <Navbar />
      
      <main className="flex-1 pt-16 lg:pt-20">
        <HeroSection />
        
        <section className="py-8 lg:py-12 border-y border-border/30">
          <div className="container mx-auto px-4 lg:px-8">
            <CategoryScroll />
          </div>
        </section>

        <FeaturedEvents />

        <TrendingSection />

        <section className="py-16 lg:py-24 bg-card/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="font-display text-3xl lg:text-4xl font-bold mb-3">
                  Upcoming in <span className="gradient-text-accent">{city}</span>
                </h2>
                <p className="text-muted-foreground">Don't miss out on these hot events</p>
              </div>
              <Link to="/events" className="hidden sm:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
              {upcomingEvents.slice(0, 4).map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="glass-card p-8 lg:p-12 text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-gold/10 border border-neon-gold/20 mb-6">
                <Zap className="w-4 h-4 text-neon-gold" />
                <span className="text-sm text-neon-gold font-medium">Premium Access</span>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">
                Never Miss an <span className="gradient-text-gold">Epic Night</span>
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Get early access to exclusive events, priority booking, and special discounts.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <input type="email" placeholder="Enter your email" className="w-full sm:w-auto px-6 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none transition-all min-w-[280px]" />
                <button className="w-full sm:w-auto btn-accent">Get Early Access</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
