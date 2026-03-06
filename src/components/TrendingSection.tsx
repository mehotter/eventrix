import { TrendingUp, Flame, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { allEvents } from '@/data/events';
import { useCity } from '@/contexts/CityContext';
import { useMemo } from 'react';

const TrendingSection = () => {
  const { city } = useCity();

  const trendingEvents = useMemo(() => {
    return allEvents
      .filter(e => e.city === city)
      .sort((a, b) => b.priceValue - a.priceValue)
      .slice(0, 5);
  }, [city]);

  const lastMinuteDeals = useMemo(() => {
    return allEvents
      .filter(e => e.city === city && e.priceValue < 800)
      .slice(0, 4);
  }, [city]);

  if (trendingEvents.length === 0) return null;

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Trending Now */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h2 className="font-display text-2xl lg:text-3xl font-bold">Trending Now</h2>
              <p className="text-sm text-muted-foreground">Most popular events in {city}</p>
            </div>
          </div>

          <div className="space-y-3">
            {trendingEvents.map((event, i) => (
              <Link
                key={event.id}
                to={`/event/${event.id}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card/40 hover:bg-card/70 border border-border/30 hover:border-primary/30 transition-all group"
              >
                <span className="font-display text-2xl font-bold text-muted-foreground/40 w-8">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <img src={event.image} alt={event.title} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate group-hover:text-primary transition-colors">{event.title}</p>
                  <p className="text-sm text-muted-foreground truncate">{event.venue}</p>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">{event.category}</span>
                  <span className="font-bold text-sm">{event.price}</span>
                </div>
                <Flame className="w-4 h-4 text-accent flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Last Minute Deals */}
        {lastMinuteDeals.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-neon-gold/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-neon-gold" />
              </div>
              <div>
                <h2 className="font-display text-2xl lg:text-3xl font-bold">Last Minute Deals</h2>
                <p className="text-sm text-muted-foreground">Grab these before they're gone</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {lastMinuteDeals.map(event => (
                <Link
                  key={event.id}
                  to={`/event/${event.id}`}
                  className="glass-card-hover p-4 flex flex-col gap-3"
                >
                  <img src={event.image} alt={event.title} className="w-full aspect-video rounded-xl object-cover" />
                  <div>
                    <p className="font-medium text-sm line-clamp-1">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.venue}</p>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xs text-muted-foreground">{event.date}</span>
                    <span className="text-sm font-bold text-neon-gold">{event.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TrendingSection;
