import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { Review } from '../types';

const reviews: Review[] = [
  {
    id: '1',
    name: 'Ahmed Khan',
    rating: 5,
    comment: 'The food was delicious, especially the karahi – tender and full of flavor! Highly recommended for family dinners.',
    avatar: 'https://i.pravatar.cc/150?u=ahmed',
  },
  {
    id: '2',
    name: 'Sara Malik',
    rating: 4,
    comment: 'Biryani is strong in spices, very unique taste. The ambiance is perfect for a premium desi experience.',
    avatar: 'https://i.pravatar.cc/150?u=sara',
  },
  {
    id: '3',
    name: 'Zainab Ali',
    rating: 5,
    comment: 'Loved the kheer and cinnamon tea ❤️. The service was exceptional and the staff was very welcoming.',
    avatar: 'https://i.pravatar.cc/150?u=zainab',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-gold-600 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-gold-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex text-gold-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill={i < 4 ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-xl font-bold text-white">4.4 / 5</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tighter text-white">
            What Our <span className="gold-gradient italic">Guests Say</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl relative group hover:border-gold-600/30 transition-all"
            >
              <Quote className="absolute top-6 right-6 text-gold-600/20 group-hover:text-gold-600/40 transition-colors" size={40} />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gold-600/30">
                  <img src={review.avatar} alt={review.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm tracking-wide">{review.name}</h4>
                  <div className="flex text-gold-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} fill={i < review.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed italic font-light">
                "{review.comment}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
