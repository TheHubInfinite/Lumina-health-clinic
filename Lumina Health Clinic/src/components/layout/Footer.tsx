import { Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                <Activity size={24} />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">Lumina<span className="text-blue-600">Health</span></span>
            </Link>
            <p className="text-slate-600 max-w-sm mb-8 leading-relaxed">
              We are committed to providing the highest quality healthcare with advanced technologies and a compassionate approach to patient well-being.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Facebook', 'Instagram'].map(platform => (
                <a key={platform} href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all">
                  <span className="sr-only">{platform}</span>
                  <Activity size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">Our Services</Link></li>
              <li><Link to="/about" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">Meet the Doctors</Link></li>
              <li><Link to="/about" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">About Us</Link></li>
              <li><Link to="/contact" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Departments</h4>
            <ul className="space-y-4">
              {['Cardiology', 'Pediatrics', 'Neurology', 'Internal Medicine'].map(d => (
                <li key={d}><a href="#" className="text-slate-600 hover:text-blue-600 transition-colors text-sm">{d}</a></li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 text-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Lumina Health Clinic. All rights reserved. Designed for health & wellness.
          </p>
        </div>
      </div>
    </footer>
  );
};
