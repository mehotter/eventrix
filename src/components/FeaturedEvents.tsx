import EventCard from './EventCard';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredEvents } from '@/data/events';

const FeaturedEvents = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold mb-3">
              Featured <span className="gradient-text">Events</span>
            </h2>
            <p className="text-muted-foreground">Handpicked experiences you don't want to miss</p>
          </div>
          <Link
            to="/events"
            className="hidden sm:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>

        <Link
          to="/events"
          className="sm:hidden flex items-center justify-center gap-2 mt-8 text-primary font-medium"
        >
          View All Events
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};

export default FeaturedEvents;
