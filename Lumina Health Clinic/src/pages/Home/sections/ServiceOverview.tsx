import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Stethoscope, 
  Clock, 
  ShieldCheck, 
  Activity,
  ArrowRight
} from 'lucide-react';

const SERVICES = [
  { id: 1, title: 'General Checkup', desc: 'Comprehensive health assessments for all ages.', icon: <Stethoscope />, color: 'blue' },
  { id: 2, title: 'Cardiology', desc: 'Advanced heart health monitoring and treatment.', icon: <Activity />, color: 'rose' },
  { id: 3, title: 'Emergency Care', desc: 'Round-the-clock assistance for urgent needs.', icon: <Clock />, color: 'amber' },
  { id: 4, title: 'Insurance Support', desc: 'Direct billing with major providers.', icon: <ShieldCheck />, color: 'emerald' },
];

export const ServiceOverview = () => (
  <section className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 text-center md:text-left">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Specialized Care <br />
            <span className="text-blue-600">Tailored to You.</span>
          </h2>
          <p className="text-slate-600 text-lg">We offer a wide range of medical services designed to meet your family's healthcare needs.</p>
        </div>
        <Link to="/services" className="text-blue-600 font-bold flex items-center gap-2 group hover:gap-4 transition-all">
          View all services <ArrowRight size={20} />
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((s, idx) => (
          <motion.div 
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group bg-white p-8 rounded-[2rem] border border-slate-100 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-50 transition-all cursor-default"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3 ${
              s.color === 'blue' ? 'bg-blue-100 text-blue-600' :
              s.color === 'rose' ? 'bg-rose-100 text-rose-600' :
              s.color === 'amber' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
            }`}>
              {React.cloneElement(s.icon as React.ReactElement, { size: 28 })}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{s.title}</h3>
            <p className="text-slate-600 leading-relaxed mb-6">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
