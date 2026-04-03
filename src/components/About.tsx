import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold-600/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gold-600/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="OOTAK Interior"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-gold-600 text-black p-6 rounded-2xl shadow-2xl z-20 hidden sm:block">
              <span className="text-4xl font-serif font-bold tracking-tighter">F-7</span>
              <p className="text-xs font-bold tracking-widest uppercase mt-1">Islamabad</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-2">
              <span className="text-sm font-bold tracking-[0.3em] uppercase text-gold-500">
                Our Story
              </span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tighter text-white">
                Authentic Flavors, <br />
                <span className="gold-gradient italic">Modern Experience</span>
              </h2>
            </div>

            <p className="text-lg text-gray-400 leading-relaxed font-light">
              Located in the heart of <span className="text-gold-200 font-medium">F-7 Islamabad</span>, OOTAK Restaurant brings you rich desi flavors with a modern twist. From spicy biryani to sizzling BBQ and traditional karahi, every dish is crafted for true food lovers.
            </p>

            <div className="grid grid-cols-2 gap-8 mt-4">
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-serif font-bold text-gold-400">100%</span>
                <p className="text-xs font-bold tracking-widest uppercase text-gray-500">Fresh Ingredients</p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-serif font-bold text-gold-400">Authentic</span>
                <p className="text-xs font-bold tracking-widest uppercase text-gray-500">Desi Recipes</p>
              </div>
            </div>

            <div className="mt-4">
              <a
                href="#menu"
                className="inline-flex items-center gap-4 text-gold-400 font-bold tracking-widest uppercase hover:text-gold-300 transition-colors group"
              >
                Discover Our Menu
                <div className="w-12 h-[1px] bg-gold-400 group-hover:w-16 transition-all"></div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
