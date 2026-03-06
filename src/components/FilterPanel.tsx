import { Calendar, MapPin, IndianRupee, X, SlidersHorizontal } from 'lucide-react';
import { eventTypes, priceRanges } from '@/data/events';

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedType: string;
  setSelectedType: (v: string) => void;
  selectedPrice: string;
  setSelectedPrice: (v: string) => void;
  selectedLocation: string;
  setSelectedLocation: (v: string) => void;
  onClear: () => void;
  locations: string[];
}

const FilterPanel = ({
  isOpen,
  onClose,
  selectedType,
  setSelectedType,
  selectedPrice,
  setSelectedPrice,
  selectedLocation,
  setSelectedLocation,
  onClear,
  locations,
}: FilterPanelProps) => {
  const hasActiveFilters = selectedType !== 'All' || selectedPrice !== 'Any' || selectedLocation !== 'All Areas';

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden" onClick={onClose} />
      )}

      <aside className={`
        fixed lg:sticky top-0 lg:top-24 left-0 h-full lg:h-auto w-80 lg:w-72
        bg-card lg:bg-transparent z-50 lg:z-0
        transform transition-transform duration-300 ease-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto lg:overflow-visible
        p-6 lg:p-0
      `}>
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <h2 className="font-display text-xl font-bold flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-primary" />
            Filters
          </h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Event Type Filter */}
          <div className="glass-card p-4 lg:p-5">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-neon-coral" />
              Event Type
            </h3>
            <div className="space-y-2">
              {eventTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium text-left transition-all ${
                    selectedType === type
                      ? 'bg-gradient-primary text-primary-foreground'
                      : 'bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="glass-card p-4 lg:p-5">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <IndianRupee className="w-4 h-4 text-neon-gold" />
              Price Range
            </h3>
            <div className="space-y-2">
              {priceRanges.map((range) => (
                <button
                  key={range}
                  onClick={() => setSelectedPrice(range)}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium text-left transition-all ${
                    selectedPrice === range
                      ? 'bg-gradient-primary text-primary-foreground'
                      : 'bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Location Filter */}
          <div className="glass-card p-4 lg:p-5">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Location
            </h3>
            <div className="space-y-2">
              {locations.map((location) => (
                <button
                  key={location}
                  onClick={() => setSelectedLocation(location)}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium text-left transition-all ${
                    selectedLocation === location
                      ? 'bg-gradient-primary text-primary-foreground'
                      : 'bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  {location}
                </button>
              ))}
            </div>
          </div>

          {hasActiveFilters && (
            <button
              onClick={onClear}
              className="w-full py-3 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all text-sm font-medium"
            >
              Clear All Filters
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default FilterPanel;
