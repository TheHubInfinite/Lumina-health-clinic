import { motion } from 'motion/react';
import { 
  Stethoscope, 
  Heart, 
  User, 
  Activity, 
  Brain, 
  Eye, 
  Bone, 
  Thermometer,
  ShieldCheck,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

const serviceDetails = [
  {
    title: 'General Medicine',
    icon: <Stethoscope size={40} />,
    color: 'blue',
    desc: 'Our general practitioners provide comprehensive care for patients of all ages, focusing on preventive medicine and chronic disease management.',
    features: ['Physical Examinations', 'Immunizations', 'Chronic Disease Care', 'Acute Illness Treatment']
  },
  {
    title: 'Cardiology Unit',
    icon: <Heart size={40} />,
    color: 'rose',
    desc: 'Advanced cardiovascular care for heart-related conditions using non-invasive diagnostic techniques and lifestyle management.',
    features: ['ECG & Stress Testing', 'Blood Pressure Monitoring', 'Heart Failure Management', 'Cholesterol Care']
  },
  {
    title: 'Pediatric Care',
    icon: <User size={40} />,
    color: 'cyan',
    desc: 'Dedicated healthcare for children from birth through adolescence in a friendly, comfortable environment.',
    features: ['Newborn Assessments', 'Growth Monitoring', 'Childhood Vaccines', 'Nutrition Counseling']
  },
  {
    title: 'Neurology',
    icon: <Brain size={40} />,
    color: 'indigo',
    desc: 'Expert diagnosis and treatment for disorders of the nervous system, including the brain, spinal cord, and nerves.',
    features: ['Seizure Management', 'Migraine Treatment', 'Stroke Follow-up', 'Neuropathic Pain']
  },
  {
    title: 'Orthopedics',
    icon: <Bone size={40} />,
    color: 'amber',
    desc: 'Specialized care for bones, joints, and muscular systems to keep you moving comfortably.',
    features: ['Joint Pain Relief', 'Fracture Care', 'Sports Injuries', 'Physical Therapy']
  },
  {
    title: 'Ophthalmology',
    icon: <Eye size={40} />,
    color: 'emerald',
    desc: 'Expert eye care services for maintaining vision health and treating ocular conditions.',
    features: ['Vision Screening', 'Glaucoma Testing', 'Dry Eye Treatment', 'Contact Lens Fittings']
  },
  {
    title: 'Diagnostic Lab',
    icon: <Activity size={40} />,
    color: 'teal',
    desc: 'In-house diagnostic services providing fast and accurate results for a wide range of medical tests.',
    features: ['Blood Analysis', 'Imaging Services', 'Urinalysis', 'Diagnostic Reports']
  },
  {
    title: 'Emergency Care',
    icon: <Thermometer size={40} />,
    color: 'red',
    desc: 'Rapid response medical care for non-life-threatening urgent health concerns that require immediate attention.',
    features: ['Minor Wound Care', 'Fever Management', 'X-Ray Diagnostics', 'Immediate Consult']
  }
];

export const Services = () => {
  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-bold uppercase tracking-widest mb-6">
            Comprehensive Care
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Clinical <span className="text-blue-600">Services</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            We provide a full spectrum of healthcare services delivered by a team of highly qualified specialists using the latest medical advancements.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {serviceDetails.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx % 2 * 0.1 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row gap-8 hover:shadow-2xl hover:shadow-blue-100/30 transition-all group"
            >
              <div className={`w-20 h-20 shrink-0 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-${service.color}-100 bg-${service.color}-600 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {service.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                      <ShieldCheck size={14} className="text-blue-600" />
                      {f}
                    </div>
                  ))}
                </div>
                <button className="inline-flex items-center gap-2 font-bold text-blue-600 hover:gap-3 transition-all">
                  Book This Service <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 p-12 lg:p-20 bg-blue-600 rounded-[3rem] text-center text-white relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(255,255,255,0.2),transparent)] pointer-events-none" />
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 relative z-10">Can't find what you're looking for?</h2>
          <p className="text-blue-100 mb-10 max-w-xl mx-auto text-lg leading-relaxed relative z-10">
            Our clinic offers many more specialized treatments. Contact us today to speak with one of our advisors about your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <a href="/#contact" className="bg-white text-blue-600 px-10 py-5 rounded-full font-bold text-lg hover:shadow-xl hover:scale-105 transition-all">
              Contact Us
            </a>
            <a href="/#appointment" className="bg-blue-700 text-white border border-blue-500 px-10 py-5 rounded-full font-bold text-lg hover:bg-blue-800 transition-all">
              Schedule Consultation
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
