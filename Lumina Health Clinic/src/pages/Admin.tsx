import React, { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot,
  updateDoc,
  doc,
  deleteDoc
} from 'firebase/firestore';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged,
  signOut,
  User
} from 'firebase/auth';
import { db, auth } from '../lib/firebase';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  LogOut, 
  LogIn, 
  AlertCircle
} from 'lucide-react';

import { StatsGrid } from './Admin/components/StatsGrid';
import { AdminControls } from './Admin/components/AdminControls';
import { AdminDataList } from './Admin/components/AdminDataList';

const OWNER_EMAIL = 'vikashchoudhari018@gmail.com';

export const Admin = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'appointments' | 'inquiries'>('appointments');
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (currentUser?.email === OWNER_EMAIL) {
      const unsubApp = onSnapshot(query(collection(db, 'appointments'), orderBy('createdAt', 'desc')), (snap) => {
        setAppointments(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });
      const unsubInq = onSnapshot(query(collection(db, 'inquiries'), orderBy('createdAt', 'desc')), (snap) => {
        setInquiries(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });
      return () => { unsubApp(); unsubInq(); };
    }
  }, [currentUser]);

  const handleLogin = async () => {
    try { await signInWithPopup(auth, new GoogleAuthProvider()); } catch (error) { console.error('Login Error:', error); }
  };

  const handleLogout = () => signOut(auth);

  const updateStatus = async (coll: string, id: string, status: string) => {
    try { await updateDoc(doc(db, coll, id), { status }); } catch (err) { console.error('Update Error:', err); }
  };

  const deleteDocItem = async (coll: string, id: string) => {
    if (window.confirm('Are you sure?')) { try { await deleteDoc(doc(db, coll, id)); } catch (err) { console.error('Delete Error:', err); } }
  };

  const currentData = activeTab === 'appointments' ? appointments : inquiries;
  const filteredData = currentData.filter(item => {
    const matchesFilter = filter === 'all' || item.status === filter;
    const s = searchTerm.toLowerCase();
    const nameMatch = (item.firstName || item.name || '').toLowerCase().includes(s) || (item.lastName || '').toLowerCase().includes(s);
    return matchesFilter && (nameMatch || (item.email || '').toLowerCase().includes(s));
  });

  const stats = {
    totalAppointments: appointments.length,
    pendingAppointments: appointments.filter(a => a.status === 'pending').length,
    totalInquiries: inquiries.length,
    todayRequests: [...appointments, ...inquiries].filter(i => {
      if (!i.createdAt) return false;
      const d = i.createdAt.toDate();
      const today = new Date();
      return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
    }).length
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  if (!currentUser) {
    return (
      <div className="min-h-screen pt-32 pb-24 bg-slate-50 flex items-center justify-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full bg-white p-12 rounded-[2.5rem] shadow-2xl text-center border border-slate-100">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-8"><LayoutDashboard size={40} /></div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-4">Lumina Administrative Portal</h1>
          <p className="text-slate-600 mb-10 leading-relaxed">Welcome to your secure management interface. Please sign in with your authorized Gmail account to proceed.</p>
          <button onClick={handleLogin} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl"><LogIn size={20} /> Sign in with Google</button>
        </motion.div>
      </div>
    );
  }

  if (currentUser.email !== OWNER_EMAIL) {
    return (
      <div className="min-h-screen pt-32 pb-24 bg-slate-50 flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-white p-12 rounded-[2.5rem] shadow-2xl text-center border border-rose-100">
          <div className="w-20 h-20 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-8"><AlertCircle size={40} /></div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-4">Security Alert</h1>
          <p className="text-slate-600 mb-10">Unauthorized access attempt. Logged in as: <span className="font-bold text-slate-900">{currentUser.email}</span></p>
          <button onClick={handleLogout} className="w-full py-4 border border-slate-200 text-slate-900 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all"><LogOut size={20} /> Sign out</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-slate-50 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-display font-bold text-slate-900 mb-2 truncate">Executive Dashboard</h1>
            <p className="text-slate-500 font-medium">Welcome back, Clinic Owner. Here is your operational overview for today.</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-2 pr-4 rounded-2xl border border-slate-100 shadow-sm">
            {currentUser.photoURL && <img src={currentUser.photoURL} alt="Admin" className="w-10 h-10 rounded-xl object-cover" />}
            <div className="hidden sm:block"><p className="text-sm font-bold text-slate-900 leading-none mb-1">{currentUser.displayName}</p><p className="text-xs text-slate-500 font-medium">{currentUser.email}</p></div>
            <div className="w-px h-8 bg-slate-100 mx-2 hidden sm:block" />
            <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-rose-600 transition-colors" title="Sign Out"><LogOut size={20} /></button>
          </div>
        </div>

        <StatsGrid stats={stats} />
        <AdminControls activeTab={activeTab} setActiveTab={setActiveTab} searchTerm={searchTerm} setSearchTerm={setSearchTerm} filter={filter} setFilter={setFilter} />
        <AdminDataList filteredData={filteredData} activeTab={activeTab} updateStatus={updateStatus} deleteDocItem={deleteDocItem} />
      </div>
    </div>
  );
};
