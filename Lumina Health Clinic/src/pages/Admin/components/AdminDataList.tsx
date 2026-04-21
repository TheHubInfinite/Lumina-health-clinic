import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search,
  User as UserIcon,
  Mail,
  Trash2,
  MessageSquare
} from 'lucide-react';

interface AdminDataListProps {
  filteredData: any[];
  activeTab: 'appointments' | 'inquiries';
  updateStatus: (collection: string, id: string, status: string) => void;
  deleteDocItem: (collection: string, id: string) => void;
}

export const AdminDataList = ({ filteredData, activeTab, updateStatus, deleteDocItem }: AdminDataListProps) => {
  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout">
        {filteredData.map((item) => (
          <motion.div 
            layout
            key={item.id} 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 grid md:grid-cols-4 gap-6 items-center hover:border-blue-200 transition-all group overflow-hidden"
          >
            <div className="flex items-center gap-4 col-span-1">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all ${
                activeTab === 'appointments' ? 'bg-blue-50 text-blue-600' : 'bg-indigo-50 text-indigo-600'
              }`}>
                {activeTab === 'appointments' ? <UserIcon size={22} /> : <MessageSquare size={22} />}
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-slate-900 leading-tight truncate">
                  {item.firstName ? `${item.firstName} ${item.lastName}` : item.name}
                </h4>
                <span className="text-xs text-slate-500 flex items-center gap-1 mt-1 truncate">
                  <Mail size={12} /> {item.email}
                </span>
              </div>
            </div>

            <div className="space-y-1">
              {activeTab === 'appointments' ? (
                <>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Service Requested</p>
                  <p className="font-bold text-slate-900 text-sm">{item.service}</p>
                  <p className="text-xs text-slate-600 border-l-2 border-blue-600 pl-2 mt-2 font-medium">{item.date}</p>
                </>
              ) : (
                <>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Subject & Message</p>
                  <p className="font-bold text-slate-900 text-sm truncate">{item.subject}</p>
                  <div className="bg-slate-50 p-2 rounded-lg mt-2">
                    <p className="text-[11px] text-slate-600 leading-relaxed italic">"{item.message}"</p>
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-col items-start gap-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Status</p>
              <div className={`px-4 py-1.5 rounded-xl text-[10px] font-bold flex items-center gap-1.5 ${
                item.status === 'confirmed' ? 'bg-green-50 text-green-700 border border-green-100' :
                item.status === 'cancelled' ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
              }`}>
                {item.status === 'confirmed' ? <CheckCircle size={14} /> :
                 item.status === 'cancelled' ? <XCircle size={14} /> : <Clock size={14} />}
                {item.status.toUpperCase()}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-2xl">
                <button 
                  onClick={() => updateStatus(activeTab, item.id, 'confirmed')}
                  disabled={item.status === 'confirmed'}
                  className={`p-2.5 rounded-xl transition-all ${
                    item.status === 'confirmed' ? 'bg-slate-100 text-slate-300' : 'bg-white text-green-600 shadow-sm hover:bg-green-50'
                  }`}
                  title="Mark as Actioned/Confirmed"
                >
                  <CheckCircle size={18} />
                </button>
                <button 
                  onClick={() => updateStatus(activeTab, item.id, 'cancelled')}
                  disabled={item.status === 'cancelled'}
                  className={`p-2.5 rounded-xl transition-all ${
                    item.status === 'cancelled' ? 'bg-slate-100 text-slate-300' : 'bg-white text-rose-600 shadow-sm hover:bg-rose-50'
                  }`}
                  title="Decline/Archive"
                >
                  <XCircle size={18} />
                </button>
              </div>
              <button 
                onClick={() => deleteDocItem(activeTab, item.id)}
                className="p-2.5 text-slate-400 hover:text-slate-900 transition-all"
                title="Remove Permanently"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {filteredData.length === 0 && (
        <div className="text-center py-24 bg-white rounded-[3rem] border border-slate-100 shadow-sm">
          <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={32} />
          </div>
          <p className="text-slate-400 font-medium">No results found matching your search or filters.</p>
        </div>
      )}
    </div>
  );
};
