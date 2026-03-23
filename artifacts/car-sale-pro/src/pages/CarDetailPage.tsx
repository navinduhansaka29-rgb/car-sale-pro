import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Gauge, Fuel, Zap, Settings, PaintBucket, Tag } from "lucide-react";
import { useGetCarById } from "@workspace/api-client-react";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { InquiryForm } from "@/components/car/InquiryForm";

export function CarDetailPage() {
  const params = useParams();
  const carId = Number(params.id);

  const { data: car, isLoading, isError } = useGetCarById(carId);

  if (isLoading) {
    return <div className="min-h-screen pt-24"><LoadingSpinner /></div>;
  }

  if (isError || !car) {
    return (
      <div className="min-h-screen pt-32 text-center px-4">
        <h1 className="text-4xl font-bold text-white mb-4">Vehicle Not Found</h1>
        <p className="text-muted-foreground mb-8">The vehicle you are looking for does not exist or has been removed.</p>
        <Link href="/cars" className="inline-flex items-center gap-2 text-primary hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Inventory
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      {/* Header Image Area */}
      <div className="relative h-[50vh] md:h-[70vh] w-full overflow-hidden bg-muted">
        <img 
          src={car.imageUrl} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1920&q=80";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        <div className="absolute top-24 left-4 sm:left-8 z-10">
          <Link href="/cars" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md text-white border border-white/10 hover:bg-black/70 transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Inventory
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Price */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-8 rounded-3xl"
            >
              <div className="flex flex-wrap gap-3 mb-4">
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/10 text-white uppercase tracking-wider">
                  {car.condition}
                </span>
                {car.featured && (
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/20 text-primary uppercase tracking-wider border border-primary/30">
                    Featured
                  </span>
                )}
              </div>
              
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                    {car.make} {car.model}
                  </h1>
                  <p className="text-xl text-muted-foreground">{car.year}</p>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wide">Internet Price</p>
                  <p className="text-4xl font-bold text-primary">{formatCurrency(car.price)}</p>
                </div>
              </div>
            </motion.div>

            {/* Quick Specs Grid */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {[
                { icon: Gauge, label: "Mileage", value: `${formatNumber(car.mileage)} mi` },
                { icon: Zap, label: "Transmission", value: car.transmission },
                { icon: Fuel, label: "Fuel Type", value: car.fuelType },
                { icon: PaintBucket, label: "Color", value: car.color },
              ].map((spec, i) => (
                <div key={i} className="bg-card/50 border border-white/5 p-4 rounded-2xl flex flex-col items-center text-center justify-center gap-2">
                  <spec.icon className="w-6 h-6 text-primary/80" />
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">{spec.label}</p>
                    <p className="font-semibold text-white capitalize">{spec.value}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Overview / Description */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-8 rounded-3xl"
            >
              <h3 className="text-2xl font-display font-bold text-white mb-6">Vehicle Overview</h3>
              <div className="prose prose-invert max-w-none text-muted-foreground leading-relaxed">
                {car.description.split('\n').map((paragraph, i) => (
                  <p key={i} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="sticky top-24"
            >
              <InquiryForm carId={car.id} carTitle={`${car.year} ${car.make} ${car.model}`} />
              
              <div className="mt-6 p-6 bg-card border border-white/5 rounded-3xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                    <Tag className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Veloce Promise</h4>
                    <p className="text-sm text-muted-foreground">Best price guaranteed</p>
                  </div>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" /> Free history report
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" /> 7-day return policy
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" /> Complimentary delivery
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
