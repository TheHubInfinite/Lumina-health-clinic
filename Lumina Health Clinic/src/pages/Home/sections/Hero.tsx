import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight, Heart } from 'lucide-react';

export const Hero = () => (
  <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
    <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -skew-x-12 translate-x-20 hidden lg:block" />
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-bold mb-8 border border-blue-100"
        >
          <Heart size={16} className="fill-current" />
          <span>Compassionate Care for Every Patient</span>
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-6xl lg:text-8xl font-bold text-slate-900 leading-[0.95] mb-8 tracking-tight"
        >
          Modern Medicine, <br />
          <span className="text-blue-600">Personal Touch.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 text-xl lg:text-2xl mb-12 max-w-2xl leading-relaxed"
        >
          Lumina Health is redefining the clinical experience with advanced technology 
          and a deep commitment to your long-term wellness.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link 
            to="/contact" 
            className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-2xl shadow-slate-200"
          >
            Book Appointment <ChevronRight size={20} />
          </Link>
          <Link 
            to="/services" 
            className="px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all text-center"
          >
            Our Services
          </Link>
        </motion.div>
      </div>
    </div>

    {/* Background Decorative Elements */}
    <div className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
  </section>
);
