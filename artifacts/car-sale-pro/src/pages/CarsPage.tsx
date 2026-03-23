import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { useGetCars } from "@workspace/api-client-react";
import { type GetCarsParams, GetCarsCondition } from "@workspace/api-client-react";
import { CarCard } from "@/components/car/CarCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export function CarsPage() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  // Initialize filters from URL
  const [filters, setFilters] = useState<GetCarsParams>({
    search: searchParams.get('search') || undefined,
    make: searchParams.get('make') || undefined,
    condition: (searchParams.get('condition') as GetCarsCondition) || undefined,
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
  });

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Fetch cars with active filters
  const { data: cars, isLoading, isError } = useGetCars(filters);

  // Unique makes for filter dropdown (mocked for UI, ideally from an API)
  const makes = ["Audi", "BMW", "Mercedes-Benz", "Porsche", "Lamborghini", "Ferrari", "McLaren", "Aston Martin", "Lexus"];

  const handleFilterChange = (key: keyof GetCarsParams, value: any) => {
    setFilters(prev => {
      const newFilters = { ...prev, [key]: value };
      if (!value) delete newFilters[key]; // Remove undefined/empty
      return newFilters;
    });
  };

  const clearFilters = () => {
    setFilters({});
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header */}
      <div className="bg-card border-b border-white/5 py-12 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Inventory
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl"
          >
            Explore our curated selection of premium vehicles. Use the filters to find your perfect match.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex items-center justify-between">
            <span className="text-white font-medium">{cars?.length || 0} Vehicles found</span>
            <button 
              onClick={() => setIsMobileFiltersOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg text-white border border-white/10"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>

          {/* Sidebar Filters */}
          <div className={`
            fixed inset-0 z-50 bg-background/95 backdrop-blur-xl p-6 overflow-y-auto lg:static lg:bg-transparent lg:backdrop-blur-none lg:p-0 lg:block lg:w-1/4 xl:w-1/5
            ${isMobileFiltersOpen ? 'block' : 'hidden'}
          `}>
            <div className="flex justify-between items-center lg:hidden mb-8">
              <h2 className="text-xl font-bold text-white">Filters</h2>
              <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="glass-panel p-6 rounded-2xl sticky top-28">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-semibold text-lg text-white">Filters</h3>
                {Object.keys(filters).length > 0 && (
                  <button onClick={clearFilters} className="text-xs text-primary hover:text-primary/80">
                    Clear All
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Keyword</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input 
                      type="text"
                      value={filters.search || ""}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      placeholder="Search..."
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-background border border-white/10 text-white text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Make */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Make</label>
                  <select 
                    value={filters.make || ""}
                    onChange={(e) => handleFilterChange('make', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-background border border-white/10 text-white text-sm focus:outline-none focus:border-primary transition-colors appearance-none"
                  >
                    <option value="">All Makes</option>
                    {makes.map(make => (
                      <option key={make} value={make}>{make}</option>
                    ))}
                  </select>
                </div>

                {/* Condition */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-3">Condition</label>
                  <div className="space-y-2">
                    {['new', 'used', 'certified'].map(condition => (
                      <label key={condition} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center w-5 h-5 border border-white/20 rounded bg-background group-hover:border-primary transition-colors">
                          <input 
                            type="radio" 
                            name="condition"
                            checked={filters.condition === condition}
                            onChange={() => handleFilterChange('condition', condition)}
                            className="opacity-0 absolute"
                          />
                          {filters.condition === condition && <div className="w-3 h-3 bg-primary rounded-sm" />}
                        </div>
                        <span className="text-sm text-white capitalize">{condition}</span>
                      </label>
                    ))}
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center justify-center w-5 h-5 border border-white/20 rounded bg-background group-hover:border-primary transition-colors">
                        <input 
                          type="radio" 
                          name="condition"
                          checked={!filters.condition}
                          onChange={() => handleFilterChange('condition', undefined)}
                          className="opacity-0 absolute"
                        />
                        {!filters.condition && <div className="w-3 h-3 bg-primary rounded-sm" />}
                      </div>
                      <span className="text-sm text-white">Any Condition</span>
                    </label>
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Price Range</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input 
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice || ""}
                      onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-white/10 text-white text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                    <input 
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice || ""}
                      onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-background border border-white/10 text-white text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <button 
                  className="w-full lg:hidden py-3 rounded-xl bg-primary text-white font-bold mt-8"
                  onClick={() => setIsMobileFiltersOpen(false)}
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="flex-1">
            <div className="hidden lg:flex justify-between items-center mb-6">
              <p className="text-white font-medium">{cars?.length || 0} Vehicles match your search</p>
            </div>

            {isLoading ? (
              <LoadingSpinner />
            ) : isError ? (
              <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-red-400">Failed to load inventory. Please try again later.</p>
              </div>
            ) : cars?.length === 0 ? (
              <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No vehicles found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or search criteria.</p>
                <button 
                  onClick={clearFilters}
                  className="mt-6 px-6 py-2 bg-primary/20 text-primary hover:bg-primary/30 rounded-lg transition-colors font-medium"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {cars?.map((car, index) => (
                  <CarCard key={car.id} car={car} index={index} />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
