import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../../../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { 
  Phone, 
  MapPin, 
  CheckCircle2, 
  AlertCircle,
  Loader2
} from 'lucide-react';

export const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: 'General Checkup',
    date: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.date) {
        throw new Error('Please fill in all mandatory fields.');
      }

      await addDoc(collection(db, 'appointments'), {
        ...formData,
        createdAt: serverTimestamp(),
        status: 'pending'
      });

      setStatus('success');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        service: 'General Checkup',
        date: ''
      });
    } catch (error) {
      console.error('Error adding document: ', error);
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="appointment" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-slate-900 rounded-[3rem] overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 skew-x-12 translate-x-20" />
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-20 flex flex-col justify-center">
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">Ready to take control <br/>of your health?</h2>
              <p className="text-slate-400 text-lg mb-10 max-w-md">Book your appointment today and experience the future of healthcare. Quick, easy, and stress-free.</p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-blue-400"><Phone size={24} /></div>
                  <div><p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Call us directly</p><p className="text-xl font-bold text-white">+1 (234) 567-890</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-blue-400"><MapPin size={24} /></div>
                  <div><p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Visit our clinic</p><p className="text-xl font-bold text-white">123 Health Ave, Wellness City</p></div>
                </div>
              </div>
            </div>
            <div className="p-8 lg:p-12 bg-white/5 backdrop-blur-md">
              <div className="bg-white p-8 lg:p-12 rounded-[2rem] shadow-2xl relative min-h-[500px] flex flex-col items-stretch justify-center">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle2 size={40} /></div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">Appointment Request Sent!</h3>
                      <p className="text-slate-600 mb-8">Our staff will contact you shortly to confirm your booking.</p>
                      <button onClick={() => setStatus('idle')} className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all">Book Another</button>
                    </motion.div>
                  ) : (
                    <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4" onSubmit={handleSubmit}>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                          <input required name="firstName" value={formData.firstName} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300" placeholder="John" />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                          <input required name="lastName" value={formData.lastName} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300" placeholder="Doe" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                        <input required name="email" value={formData.email} onChange={handleChange} type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300" placeholder="hello@example.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Select Service</label>
                        <select name="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all bg-white appearance-none cursor-pointer">
                          <option>General Checkup</option>
                          <option>Cardiology</option>
                          <option>Pediatrics</option>
                          <option>Diagnostics</option>
                          <option>Neurology</option>
                          <option>Orthopedics</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Desired Date</label>
                        <input required name="date" value={formData.date} onChange={handleChange} type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all cursor-pointer" />
                      </div>
                      {status === 'error' && (
                        <div className="flex items-center gap-2 p-3 bg-rose-50 text-rose-600 rounded-lg text-sm border border-rose-100">
                          <AlertCircle size={16} />
                          <span>{errorMessage}</span>
                        </div>
                      )}
                      <button disabled={status === 'loading'} type="submit" className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 mt-4 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3">
                        {status === 'loading' ? <><Loader2 className="animate-spin" size={20} /> Processing...</> : 'Confirm Appointment'}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
