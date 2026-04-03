import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <a href="#" className="flex items-center gap-2">
              <span className="text-3xl font-serif font-bold tracking-tighter text-gold-400">
                OOTAK
              </span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed font-light">
              Authentic Desi Flavors. Elevated Experience. Bringing the rich culinary heritage of Pakistan to the heart of Islamabad.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gold-600 hover:text-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gold-600 hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gold-600 hover:text-black transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold tracking-widest uppercase text-xs">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">Home</a></li>
              <li><a href="#about" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">About Us</a></li>
              <li><a href="#menu" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">Our Menu</a></li>
              <li><a href="#reviews" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">Reviews</a></li>
              <li><a href="#location" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">Location</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold tracking-widest uppercase text-xs">Contact Info</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Phone size={16} className="text-gold-600" />
                +92 313 5135811
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Mail size={16} className="text-gold-600" />
                info@ootak.com
              </li>
              <li className="flex items-start gap-3 text-gray-500 text-sm">
                <MapPin size={16} className="text-gold-600 mt-1" />
                Rana Market, F-7/2, Islamabad
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-bold tracking-widest uppercase text-xs">Stay Updated</h4>
            <p className="text-gray-500 text-sm font-light">Subscribe to get special offers and menu updates.</p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your Email"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-600 transition-colors"
              />
              <button className="bg-gold-600 text-black font-bold py-3 rounded-xl hover:bg-gold-500 transition-all text-xs tracking-widest uppercase">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs tracking-widest uppercase">
            © 2026 OOTAK Restaurant. All Rights Reserved.
          </p>
          <p className="text-gray-600 text-xs tracking-widest uppercase">
            Designed for a premium dining experience
          </p>
        </div>
      </div>
    </footer>
  );
}
