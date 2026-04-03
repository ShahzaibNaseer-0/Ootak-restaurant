import { motion } from 'motion/react';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { Dish } from '../types';

const featuredDishes: Dish[] = [
  {
    id: '1',
    name: 'Chicken Karahi',
    description: 'Tender, flavorful, signature dish cooked in a traditional wok.',
    price: 'Rs. 1,450',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Karahi',
  },
  {
    id: '2',
    name: 'Special Biryani',
    description: 'Rich spices, bold taste, and perfectly cooked basmati rice.',
    price: 'Rs. 850',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Biryani',
  },
  {
    id: '3',
    name: 'BBQ Platter',
    description: 'Grilled perfection with a variety of seekh kebabs and tikkas.',
    price: 'Rs. 2,800',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'BBQ',
  },
  {
    id: '4',
    name: 'Butter Chicken',
    description: 'Creamy, rich tomato-based gravy with tender chicken chunks.',
    price: 'Rs. 1,200',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Karahi',
  },
];

export default function FeaturedDishes() {
  return (
    <section id="featured" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-bold tracking-[0.3em] uppercase text-gold-500">
              Chef's Choice
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tighter text-white">
              Signature <span className="gold-gradient italic">Delicacies</span>
            </h2>
          </div>
          <a
            href="#menu"
            className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-gold-400 hover:text-gold-300 transition-colors group"
          >
            Full Menu
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredDishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-black/40 border border-white/10 rounded-3xl overflow-hidden hover:border-gold-600/50 transition-all"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-6 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold-400 transition-colors">
                    {dish.name}
                  </h3>
                  <span className="text-gold-500 font-bold font-mono text-sm">
                    {dish.price}
                  </span>
                </div>
                
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  {dish.description}
                </p>
                
                <button className="mt-2 w-full py-3 bg-white/5 hover:bg-gold-600 hover:text-black text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-xs tracking-widest uppercase">
                  <ShoppingBag size={14} />
                  Order Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
