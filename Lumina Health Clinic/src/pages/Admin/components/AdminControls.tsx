import React from 'react';
import { Search, Calendar, MessageSquare } from 'lucide-react';

interface AdminControlsProps {
  activeTab: 'appointments' | 'inquiries';
  setActiveTab: (tab: 'appointments' | 'inquiries') => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filter: string;
  setFilter: (filter: string) => void;
}

export const AdminControls = ({ 
  activeTab, 
  setActiveTab, 
  searchTerm, 
  setSearchTerm, 
  filter, 
  setFilter 
}: AdminControlsProps) => {
  return (
    <div className="bg-white p-4 rounded-[2.5rem] shadow-sm border border-slate-100 mb-8 flex flex-col lg:flex-row items-center gap-6">
      <div className="flex bg-slate-50 p-1 rounded-2xl w-full lg:w-auto">
        <button 
          onClick={() => setActiveTab('appointments')}
          className={`flex-1 lg:px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'appointments' ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Calendar size={18} />
          Appointments
        </button>
        <button 
          onClick={() => setActiveTab('inquiries')}
          className={`flex-1 lg:px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'inquiries' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <MessageSquare size={18} />
          Inquiries
        </button>
      </div>

      <div className="relative flex-1 w-full">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder={`Search ${activeTab}...`}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-50 bg-slate-50 focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-400"
        />
      </div>

      <div className="flex gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
        {['all', 'pending', 'confirmed', 'cancelled'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold capitalize transition-all border shrink-0 ${
              filter === f ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-white border-slate-100 text-slate-500 hover:border-blue-100'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
};
