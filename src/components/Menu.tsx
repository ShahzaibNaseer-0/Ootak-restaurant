import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Flame, Utensils, IceCream, GlassWater } from 'lucide-react';

const categories = [
  { name: 'Biryani', icon: Utensils },
  { name: 'Karahi', icon: Flame },
  { name: 'BBQ', icon: Flame },
  { name: 'Desserts', icon: IceCream },
  { name: 'Beverages', icon: GlassWater },
];

const menuItems = [
  { name: 'Chicken Biryani', price: 'Rs. 850', category: 'Biryani', description: 'Classic basmati rice with tender chicken and aromatic spices.' },
  { name: 'Mutton Biryani', price: 'Rs. 1,250', category: 'Biryani', description: 'Slow-cooked mutton with saffron-infused rice.' },
  { name: 'Chicken Karahi (Full)', price: 'Rs. 2,400', category: 'Karahi', description: 'Our signature karahi with fresh tomatoes and green chilies.' },
  { name: 'Mutton Karahi (Full)', price: 'Rs. 3,800', category: 'Karahi', description: 'Rich and tender mutton cooked in a traditional wok.' },
  { name: 'Chicken Tikka', price: 'Rs. 450', category: 'BBQ', description: 'Spicy grilled chicken leg or breast piece.' },
  { name: 'Seekh Kebab (4 pcs)', price: 'Rs. 950', category: 'BBQ', description: 'Minced meat kebabs grilled to perfection.' },
  { name: 'Kheer', price: 'Rs. 350', category: 'Desserts', description: 'Traditional rice pudding with nuts and cardamom.' },
  { name: 'Cinnamon Tea', price: 'Rs. 150', category: 'Beverages', description: 'Our special aromatic tea with a hint of cinnamon.' },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Biryani');

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-[0.3em] uppercase text-gold-500">
            Our Menu
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tighter text-white mt-4">
            Explore <span className="gold-gradient italic">Authentic Flavors</span>
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase transition-all ${
                activeCategory === cat.name
                  ? 'bg-gold-600 text-black shadow-lg shadow-gold-600/20'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <cat.icon size={16} />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group flex flex-col gap-2 p-4 rounded-2xl hover:bg-white/5 transition-all"
              >
                <div className="flex justify-between items-end border-b border-white/10 pb-2 group-hover:border-gold-600/30 transition-all">
                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold-400 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-gold-500 font-bold font-mono text-sm">
                    {item.price}
                  </span>
                </div>
                <p className="text-sm text-gray-500 font-light italic">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="text-center mt-16">
          <a
            href="#order"
            className="inline-flex items-center gap-3 px-10 py-4 bg-gold-600 text-black font-bold rounded-full transition-all hover:bg-gold-500 hover:scale-105 shadow-xl shadow-gold-600/20"
          >
            ORDER FULL MENU
          </a>
        </div>
      </div>
    </section>
  );
}
