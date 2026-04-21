import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MessageSquare, Activity as ActivityIcon } from 'lucide-react';

interface StatsGridProps {
  stats: {
    totalAppointments: number;
    pendingAppointments: number;
    totalInquiries: number;
    todayRequests: number;
  };
}

export const StatsGrid = ({ stats }: StatsGridProps) => {
  const statItems = [
    { label: 'Total Bookings', val: stats.totalAppointments, icon: <Calendar />, color: 'blue' },
    { label: 'Pending Review', val: stats.pendingAppointments, icon: <Clock />, color: 'amber' },
    { label: 'Total Inquiries', val: stats.totalInquiries, icon: <MessageSquare />, color: 'indigo' },
    { label: 'Activity Today', val: stats.todayRequests, icon: <ActivityIcon />, color: 'emerald' }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {statItems.map((s, i) => (
        <motion.div 
          key={i} 
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5"
        >
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
            s.color === 'blue' ? 'bg-blue-50 text-blue-600' :
            s.color === 'amber' ? 'bg-amber-50 text-amber-600' :
            s.color === 'indigo' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'
          }`}>
            {React.cloneElement(s.icon as React.ReactElement, { size: 24 })}
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{s.label}</p>
            <p className="text-2xl font-display font-bold text-slate-900">{s.val}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
