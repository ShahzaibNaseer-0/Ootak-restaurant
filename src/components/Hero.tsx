import { motion } from 'motion/react';
import { Star, ChevronDown, ShoppingBag, Menu as MenuIcon } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Sizzling BBQ"
          className="w-full h-full object-cover scale-110 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
            <div className="flex text-gold-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill={i < 4 ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-xs font-bold tracking-widest uppercase text-gold-100">
              4.4 (640+ Reviews)
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-serif font-bold tracking-tighter leading-tight">
            <span className="block text-white">OOTAK</span>
            <span className="gold-gradient block">RESTAURANT</span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto font-light tracking-wide">
            Authentic Desi Flavors. <span className="text-gold-400 font-medium italic underline decoration-gold-600/30 underline-offset-8">Elevated Experience.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
            <a
              href="#menu"
              className="group relative px-8 py-4 bg-gold-600 text-black font-bold rounded-full transition-all hover:bg-gold-500 hover:scale-105 flex items-center gap-3 w-full sm:w-auto justify-center"
            >
              <MenuIcon size={20} />
              VIEW MENU
              <div className="absolute inset-0 rounded-full bg-gold-400 blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
            </a>
            <a
              href="#order"
              className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 text-white font-bold rounded-full transition-all hover:bg-white/10 hover:scale-105 flex items-center gap-3 w-full sm:w-auto justify-center"
            >
              <ShoppingBag size={20} />
              ORDER NOW
            </a>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-xs font-bold tracking-[0.2em] uppercase text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-gold-500"></div>
              Dine-in
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-gold-500"></div>
              Curbside Pickup
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-gold-500"></div>
              No-contact Delivery
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-gold-400/50"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
}
