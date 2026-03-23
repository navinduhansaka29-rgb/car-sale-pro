import { Link } from "wouter";
import { motion } from "framer-motion";
import { Gauge, Fuel, Zap, ArrowUpRight } from "lucide-react";
import { type Car } from "@workspace/api-client-react";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface CarCardProps {
  car: Car;
  index?: number;
}

export function CarCard({ car, index = 0 }: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/cars/${car.id}`} className="block h-full">
        <div className="bg-card rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_8px_30px_rgb(225,29,72,0.15)] hover:-translate-y-1 h-full flex flex-col">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
            <img
              src={car.imageUrl}
              alt={`${car.year} ${car.make} ${car.model}`}
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              onError={(e) => {
                // Fallback to stock image if API URL fails
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80";
              }}
            />
            {/* Badges */}
            <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white uppercase tracking-wider">
                {car.condition}
              </span>
              {car.featured && (
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/90 backdrop-blur-md border border-primary/50 text-white uppercase tracking-wider">
                  Featured
                </span>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-primary font-bold text-sm mb-1">{car.year}</p>
                <h3 className="font-display text-xl font-bold text-white group-hover:text-primary transition-colors line-clamp-1">
                  {car.make} {car.model}
                </h3>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors flex-shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>

            <p className="text-2xl font-bold text-white mb-6">
              {formatCurrency(car.price)}
            </p>

            <div className="mt-auto grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Gauge className="w-4 h-4 text-primary/80" />
                <span className="text-sm">{formatNumber(car.mileage)} mi</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Fuel className="w-4 h-4 text-primary/80" />
                <span className="text-sm capitalize">{car.fuelType}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Zap className="w-4 h-4 text-primary/80" />
                <span className="text-sm capitalize">{car.transmission}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: car.color.toLowerCase() }} />
                <span className="text-sm capitalize truncate">{car.color}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
