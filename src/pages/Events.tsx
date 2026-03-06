import { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FilterPanel from '@/components/FilterPanel';
import CategoryScroll from '@/components/CategoryScroll';
import EventCard from '@/components/EventCard';
import SkeletonCard from '@/components/SkeletonCard';
import { SlidersHorizontal, Grid3X3, LayoutList, Search, ArrowUpDown } from 'lucide-react';
import { allEvents, filterEvents, categoryMap, getLocationsForCity, sortOptions } from '@/data/events';
import { useCity } from '@/contexts/CityContext';

const EVENTS_PER_PAGE = 9;

const Events = () => {
  const { city } = useCity();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('Any');
  const [selectedLocation, setSelectedLocation] = useState('All Areas');
  const [activeCategory, setActiveCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(EVENTS_PER_PAGE);
  const [sortBy, setSortBy] = useState('relevance');
  const [isSortOpen, setIsSortOpen] = useState(false);

  const cityLocations = useMemo(() => getLocationsForCity(city), [city]);

  const filteredEvents = useMemo(() => {
    return filterEvents(allEvents, {
      type: selectedType,
      price: selectedPrice,
      location: selectedLocation,
      search: searchQuery,
      category: categoryMap[activeCategory] || 'All',
      city,
      sort: sortBy,
    });
  }, [selectedType, selectedPrice, selectedLocation, searchQuery, activeCategory, city, sortBy]);

  const visibleEvents = filteredEvents.slice(0, visibleCount);
  const hasMore = visibleCount < filteredEvents.length;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setSelectedType('All');
    setVisibleCount(EVENTS_PER_PAGE);
  };

  const handleClearFilters = () => {
    setSelectedType('All');
    setSelectedPrice('Any');
    setSelectedLocation('All Areas');
    setSearchQuery('');
    setActiveCategory('all');
    setVisibleCount(EVENTS_PER_PAGE);
    setSortBy('relevance');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="noise-overlay" />
      <Navbar />

      <main className="flex-1 pt-20 lg:pt-24">
        <section className="py-8 lg:py-12 border-b border-border/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="font-display text-4xl lg:text-5xl font-bold mb-2">
                  Explore <span className="gradient-text">Events</span>
                </h1>
                <p className="text-muted-foreground text-lg">
                  Discover amazing experiences in <span className="text-primary font-medium">{city}</span>
                </p>
              </div>
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setVisibleCount(EVENTS_PER_PAGE); }}
                  placeholder="Search events, artists, venues..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-secondary/50 border border-transparent focus:border-primary/50 text-sm placeholder:text-muted-foreground outline-none transition-all"
                />
              </div>
            </div>
            <CategoryScroll onCategoryChange={handleCategoryChange} />
          </div>
        </section>

        <section className="py-8 lg:py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex gap-8">
              <FilterPanel
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                selectedType={selectedType}
                setSelectedType={(v) => { setSelectedType(v); setVisibleCount(EVENTS_PER_PAGE); }}
                selectedPrice={selectedPrice}
                setSelectedPrice={(v) => { setSelectedPrice(v); setVisibleCount(EVENTS_PER_PAGE); }}
                selectedLocation={selectedLocation}
                setSelectedLocation={(v) => { setSelectedLocation(v); setVisibleCount(EVENTS_PER_PAGE); }}
                onClear={handleClearFilters}
                locations={cityLocations}
              />

              <div className="flex-1">
                {/* Toolbar */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsFilterOpen(true)}
                      className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-sm font-medium hover:bg-secondary/80 transition-colors"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      Filters
                    </button>
                    <span className="text-sm text-muted-foreground">
                      Showing <span className="text-foreground font-medium">{filteredEvents.length}</span> events
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Sort Dropdown */}
                    <div className="relative">
                      <button
                        onClick={() => setIsSortOpen(!isSortOpen)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ArrowUpDown className="w-4 h-4" />
                        <span className="hidden sm:inline">{sortOptions.find(s => s.value === sortBy)?.label}</span>
                      </button>
                      {isSortOpen && (
                        <div className="absolute top-full mt-2 right-0 w-48 glass-card p-2 animate-fade-in z-30">
                          {sortOptions.map(opt => (
                            <button
                              key={opt.value}
                              onClick={() => { setSortBy(opt.value); setIsSortOpen(false); }}
                              className={`w-full px-4 py-2.5 rounded-xl text-sm text-left transition-all ${
                                sortBy === opt.value ? 'bg-gradient-primary text-primary-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}
                    >
                      <LayoutList className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {filteredEvents.length === 0 ? (
                  <div className="text-center py-20">
                    <p className="text-2xl font-display font-semibold mb-2">No events found</p>
                    <p className="text-muted-foreground mb-6">Try adjusting your filters or search query</p>
                    <button onClick={handleClearFilters} className="btn-outline">
                      Clear All Filters
                    </button>
                  </div>
                ) : (
                  <div className={`grid gap-6 stagger-children ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                    {visibleEvents.map((event) => (
                      <EventCard key={event.id} {...event} />
                    ))}
                  </div>
                )}

                {hasMore && (
                  <div className="mt-12 text-center">
                    <button onClick={() => setVisibleCount((c) => c + EVENTS_PER_PAGE)} className="btn-outline">
                      Load More Events
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Events;
