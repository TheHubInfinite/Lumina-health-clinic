import { motion } from 'motion/react';
import { 
  History, 
  Target, 
  Users, 
  Award, 
  Heart, 
  ShieldCheck, 
  Activity,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const teamMembers = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Chief Medical Officer',
    desc: 'Specializing in Internal Medicine with over 20 years of experience in patient-centered care.',
    image: 'https://picsum.photos/seed/doc1/400/400'
  },
  {
    name: 'Dr. James Wilson',
    role: 'Senior Cardiologist',
    desc: 'Expert in non-invasive cardiology and heart health prevention strategies.',
    image: 'https://picsum.photos/seed/doc2/400/400'
  },
  {
    name: 'Dr. Elena Rodriguez',
    role: 'Head of Pediatrics',
    desc: 'Dedicated to providing a nurturing environment for childhood development and health.',
    image: 'https://picsum.photos/seed/doc3/400/400'
  },
  {
    name: 'Dr. Marcus Chen',
    role: 'Diagnostic Lead',
    desc: 'Pioneer in advanced imaging and laboratory diagnostics for early detection.',
    image: 'https://picsum.photos/seed/doc4/400/400'
  }
];

const stats = [
  { val: '2005', label: 'Year Founded' },
  { val: '150k+', label: 'Patients Treated' },
  { val: '50+', label: 'Expert Specialists' },
  { val: '15+', label: 'Awards Won' }
];

export const About = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-bold uppercase tracking-widest mb-6">
            Our Journey
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Healing Hands, <br />
            <span className="text-blue-600">Compassionate Hearts.</span>
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed">
            Since our inception, Lumina Health has been dedicated to redefining the medical experience by combining cutting-edge technology with human-centric care.
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-6">Our Full Story</h2>
            <div className="space-y-6 text-slate-600 leading-relaxed">
              <p>
                Founded in 2005 by a small group of visionary doctors, Lumina Health Clinic started as a single-room practice in the heart of the city. Our mission was simple: to make high-quality healthcare accessible without losing the personal touch that builds trust between doctor and patient.
              </p>
              <p>
                Over the decades, we have grown into one of the region's most respected medical institutions. We have expanded our facilities and brought together some of the world's leading specialists, but our core philosophy remains unchanged. 
              </p>
              <p>
                Today, we serve over 10,000 patients monthly, providing everything from routine check-ups to complex diagnostic procedures. We continue to invest in the latest medical AI and diagnostic equipment while training our staff in the art of empathetic care.
              </p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-2xl relative z-10 aspect-[4/3]">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000" alt="Clinic Team" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-600/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-32">
          <div className="p-12 rounded-[2.5rem] bg-blue-600 text-white shadow-xl shadow-blue-200">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-blue-100 leading-relaxed">
              To provide exceptional clinical care that improves the life of every patient through discovery, innovation, and a commitment to health and wellness. we strive to be the bridge between technology and humanity.
            </p>
          </div>
          <div className="p-12 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl shadow-slate-100">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-8">
              <Heart size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed">
              To be the most trusted healthcare partner in the community, recognized for our clinical excellence, compassionate environment, and the positive impact we make on public health.
            </p>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32 bg-slate-50 py-16 px-12 rounded-[3rem] border border-slate-100">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-4xl font-display font-bold text-blue-600 mb-2">{stat.val}</p>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-slate-900 mb-4">Our Medical Leadership</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Meet the experts who lead our clinical departments with a shared passion for medical excellence.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-100/50 text-center group"
              >
                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-slate-50 group-hover:border-blue-100 transition-all">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-1">{member.name}</h4>
                <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center p-16 bg-slate-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -z-0" />
          <h2 className="font-display text-4xl font-bold mb-6">Experience the Difference</h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">Join the thousands of families who trust Lumina Health for their healthcare needs.</p>
          <Link to="/#appointment" className="inline-flex items-center gap-2 bg-blue-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:shadow-xl hover:scale-105 transition-all">
            Book Consultation now <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </div>
  );
};
