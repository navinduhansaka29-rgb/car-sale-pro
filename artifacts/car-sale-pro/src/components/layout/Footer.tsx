import { Car, Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#0a0c0f] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Car className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Veloce<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Experience the pinnacle of automotive excellence. We curate the finest selection of luxury and performance vehicles for discerning drivers.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/" className="text-muted-foreground hover:text-primary text-sm transition-colors">Home</Link></li>
              <li><Link href="/cars" className="text-muted-foreground hover:text-primary text-sm transition-colors">Inventory</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Financing</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Trade-In</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white mb-6">Inventory</h3>
            <ul className="space-y-4">
              <li><Link href="/cars?condition=new" className="text-muted-foreground hover:text-primary text-sm transition-colors">New Vehicles</Link></li>
              <li><Link href="/cars?condition=used" className="text-muted-foreground hover:text-primary text-sm transition-colors">Pre-Owned</Link></li>
              <li><Link href="/cars?condition=certified" className="text-muted-foreground hover:text-primary text-sm transition-colors">Certified Pre-Owned</Link></li>
              <li><Link href="/cars" className="text-muted-foreground hover:text-primary text-sm transition-colors">View All</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>1234 Automotive Blvd.<br />Beverly Hills, CA 90210</li>
              <li>contact@veloce.auto</li>
              <li>+1 (555) 123-4567</li>
              <li className="pt-2">
                <span className="block text-white font-medium mb-1">Hours</span>
                Mon-Sat: 9AM - 8PM<br />Sun: 10AM - 6PM
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Veloce Automotive. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
