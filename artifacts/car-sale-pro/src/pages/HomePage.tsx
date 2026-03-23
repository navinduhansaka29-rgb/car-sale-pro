import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Search, ArrowRight, ShieldCheck, Zap, Award } from "lucide-react";
import { useState } from "react";
import { useGetCars } from "@workspace/api-client-react";
import { CarCard } from "@/components/car/CarCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export function HomePage() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: featuredCars, isLoading } = useGetCars({ 
    condition: "new" // Fetching some cars to show in featured
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/cars?search=${encodeURIComponent(searchQuery)}`);
    } else {
      setLocation('/cars');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-dark.png`} 
            alt="Premium automotive garage" 
            className="w-full h-full object-cover opacity-50 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-white tracking-wide uppercase">Redefining Performance</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-extrabold text-white leading-[1.1] mb-6">
              Drive Your <br />
              <span className="text-gradient-primary">Legacy.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
              Discover an exclusive collection of performance and luxury vehicles. Curated for those who demand excellence in every detail.
            </p>

            {/* Quick Search */}
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by make, model, or keyword..." 
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent backdrop-blur-md transition-all text-lg"
                />
              </div>
              <button 
                type="submit"
                className="px-8 py-4 rounded-2xl bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(225,29,72,0.3)] hover:shadow-[0_0_30px_rgba(225,29,72,0.5)] hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                Search <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/30 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-8 rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-3">Certified Quality</h3>
              <p className="text-muted-foreground">Every vehicle undergoes a rigorous 150-point inspection to ensure absolute perfection before reaching our showroom.</p>
            </div>
            <div className="glass-panel p-8 rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-3">Instant Financing</h3>
              <p className="text-muted-foreground">Experience seamless, competitive financing options tailored to your needs with approvals in minutes.</p>
            </div>
            <div className="glass-panel p-8 rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold text-white mb-3">Premium Service</h3>
              <p className="text-muted-foreground">Our relationship begins at delivery. Enjoy lifetime concierge support and prioritized maintenance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Inventory */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Featured <span className="text-gradient-primary">Collection</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Hand-picked selections from our current inventory representing the pinnacle of design and performance.
              </p>
            </div>
            <Link 
              href="/cars" 
              className="group flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium transition-all"
            >
              View All Inventory
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCars?.slice(0, 3).map((car, index) => (
                <CarCard key={car.id} car={car} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
