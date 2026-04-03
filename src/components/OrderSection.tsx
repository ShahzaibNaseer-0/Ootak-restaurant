import { motion } from 'motion/react';
import { ShoppingBag, ExternalLink } from 'lucide-react';

export default function OrderSection() {
  return (
    <section id="order" className="py-24 bg-gold-600 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-8"
        >
          <div className="w-20 h-20 rounded-full bg-black/10 flex items-center justify-center text-black mb-4">
            <ShoppingBag size={40} />
          </div>
          
          <h2 className="text-4xl md:text-7xl font-serif font-bold tracking-tighter text-black leading-tight">
            Order Your Favorite <br />
            <span className="italic underline decoration-black/20 underline-offset-8">Meal Now</span>
          </h2>

          <p className="text-lg md:text-xl text-black/70 max-w-2xl mx-auto font-medium tracking-wide">
            Get the authentic taste of OOTAK delivered right to your doorstep. Fast, fresh, and flavorful.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
            <a
              href="https://www.foodpanda.pk"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-10 py-5 bg-black text-gold-400 font-bold rounded-full transition-all hover:bg-zinc-900 hover:scale-105 flex items-center gap-3 w-full sm:w-auto justify-center shadow-2xl shadow-black/20"
            >
              <ExternalLink size={20} />
              ORDER ON FOODPANDA
            </a>
            <a
              href="tel:+923135135811"
              className="px-10 py-5 bg-white/20 backdrop-blur-md border border-black/10 text-black font-bold rounded-full transition-all hover:bg-white/30 hover:scale-105 flex items-center gap-3 w-full sm:w-auto justify-center"
            >
              CALL TO ORDER
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
