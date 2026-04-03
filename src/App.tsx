import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedDishes from './components/FeaturedDishes';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import Location from './components/Location';
import OrderSection from './components/OrderSection';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate a premium loading experience
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-gold-500 selection:text-black">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-6"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="w-24 h-24 border-2 border-gold-600/20 rounded-full animate-spin-slow"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-serif font-bold tracking-tighter text-gold-400">O</span>
              </div>
            </motion.div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-bold tracking-[0.5em] uppercase text-gold-200 animate-pulse">
                OOTAK RESTAURANT
              </span>
              <div className="w-32 h-[1px] bg-white/10 relative overflow-hidden">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gold-600"
                ></motion.div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.main
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <Navbar />
            <Hero />
            <About />
            <FeaturedDishes />
            <Menu />
            <Reviews />
            <Gallery />
            <Location />
            <OrderSection />
            <Footer />
            <FloatingButtons />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
