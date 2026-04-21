import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Activity, Star } from 'lucide-react';

export const AboutPreview = () => (
  <section className="py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600/5 rounded-full blur-3xl" />
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative rounded-[3rem] overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000" 
              alt="Medical Team" 
              className="w-full aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-8 rounded-[2rem] border border-white/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">50+ Specialists</p>
                  <p className="text-xs text-slate-500 font-medium">Ready to assist you</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-amber-500">
                <Star size={16} className="fill-current" />
                <span className="text-sm font-bold text-slate-900">4.9/5 Patient Rating</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-bold mb-6 tracking-widest uppercase">
            <Activity size={14} />
            Our Legacy
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-8 tracking-tight">
            20 Years of Healing <br />
            <span className="text-blue-600">and Transformation.</span>
          </h2>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">
            Founded with a vision to combine clinical excellence with a warm, human experience, 
            Lumina Health has grown from a small family clinic into a leading regional medical center.
          </p>
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div>
              <p className="text-3xl font-display font-bold text-slate-900 mb-1">15k+</p>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Happy Patients</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-slate-900 mb-1">98%</p>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Success Rate</p>
            </div>
          </div>
          <Link 
            to="/about" 
            className="inline-flex items-center px-8 py-4 border-2 border-slate-900 text-slate-900 rounded-2xl font-bold hover:bg-slate-900 hover:text-white transition-all"
          >
            Learn Our Full Story
          </Link>
        </div>
      </div>
    </div>
  </section>
);
