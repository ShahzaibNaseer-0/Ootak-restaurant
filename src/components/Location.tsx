import { motion } from 'motion/react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-10"
          >
            <div className="flex flex-col gap-4">
              <span className="text-sm font-bold tracking-[0.3em] uppercase text-gold-500">
                Contact Us
              </span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tighter text-white">
                Visit Us in <span className="gold-gradient italic">Islamabad</span>
              </h2>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-gold-600/10 flex items-center justify-center text-gold-400 group-hover:bg-gold-600 group-hover:text-black transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg tracking-wide mb-1 uppercase text-xs">Address</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    Rana Market, F-7/2, Islamabad, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-gold-600/10 flex items-center justify-center text-gold-400 group-hover:bg-gold-600 group-hover:text-black transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg tracking-wide mb-1 uppercase text-xs">Phone</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    +92 313 5135811
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-gold-600/10 flex items-center justify-center text-gold-400 group-hover:bg-gold-600 group-hover:text-black transition-all">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg tracking-wide mb-1 uppercase text-xs">Timing</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    Open Daily – 12 PM onwards
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full transition-all hover:bg-white/10 hover:scale-105"
              >
                <ExternalLink size={20} />
                GET DIRECTIONS
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
          >
            {/* Map Embed Placeholder */}
            <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin size={48} className="text-gold-600 mx-auto mb-4 animate-bounce" />
                <h3 className="text-2xl font-serif font-bold text-white mb-2">Find Us on the Map</h3>
                <p className="text-gray-500 text-sm max-w-xs mx-auto">
                  Rana Market, F-7/2, Islamabad. We are located in the heart of the city's most vibrant food district.
                </p>
              </div>
            </div>
            {/* Real Map Embed would go here */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.666497254359!2d73.0526!3d33.7182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf829950ad0d%3A0x9ccba593d351b783!2sF-7%2C%20Islamabad!5e0!3m2!1sen!2spk!4v1648765432109!5m2!1sen!2spk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 opacity-40 grayscale hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
