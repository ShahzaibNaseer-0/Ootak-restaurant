import { motion } from 'motion/react';
import { MessageCircle, ShoppingBag } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/923135135811"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-600/30 hover:bg-green-500 transition-all"
      >
        <MessageCircle size={28} />
      </motion.a>

      {/* Order Now Button */}
      <motion.a
        href="#order"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="w-14 h-14 bg-gold-600 text-black rounded-full flex items-center justify-center shadow-2xl shadow-gold-600/30 hover:bg-gold-500 transition-all"
      >
        <ShoppingBag size={28} />
      </motion.a>
    </div>
  );
}
