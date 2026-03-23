import React, { useState } from 'react';
import { 
  Plus, 
  Users, 
  X,
  CheckCircle2,
  Clock, 
  MapPin, 
  User, 
  AlertCircle,
  MoreVertical
} from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Janitors() {
  const { janitorLogs, addJanitorLog, deleteJanitorLog } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Present' | 'Absent'>('All');
  
  const [newRecord, setNewRecord] = useState({
    name: '',
    assignment: '',
    startTime: '08:00 AM',
    endTime: '05:00 PM',
    attendance: 'Present' as const
  });

  const filteredLogs = janitorLogs.filter(log => {
    const matchesStatus = statusFilter === 'All' || log.attendance === statusFilter;
    return matchesStatus;
  });

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRecord.name || !newRecord.assignment) return;

    addJanitorLog({
      name: newRecord.name,
      assignment: newRecord.assignment,
      timeRange: `${newRecord.startTime} - ${newRecord.endTime}`,
      attendance: newRecord.attendance,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    });

    setIsModalOpen(false);
    setNewRecord({
      name: '',
      assignment: '',
      startTime: '08:00 AM',
      endTime: '05:00 PM',
      attendance: 'Present'
    });
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <motion.div variants={item}>
          <h1 className="text-4xl font-black text-lab-text tracking-tight">Janitor Logs</h1>
          <p className="text-lab-muted font-bold uppercase tracking-widest text-[10px] mt-2">Attendance & Assignment Tracking</p>
        </motion.div>
        <motion.div variants={item} className="flex items-center gap-3 w-full md:w-auto">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-lab-sidebar text-white px-6 py-3 rounded-2xl flex items-center gap-2 font-black text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all shrink-0"
          >
            <Plus className="w-5 h-5" />
            Add Record
          </button>
        </motion.div>
      </header>

      <motion.div variants={item} className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {(['All', 'Present', 'Absent'] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setStatusFilter(filter)}
            className={clsx(
              "px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border whitespace-nowrap",
              statusFilter === filter 
                ? "bg-lab-sidebar text-white border-lab-sidebar shadow-md" 
                : "bg-lab-card text-lab-muted border-transparent hover:border-lab-sidebar/30"
            )}
          >
            {filter}
          </button>
        ))}
      </motion.div>

      <motion.div variants={item} className="glass-card rounded-[2.5rem] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-lab-text/10">
                <th className="px-8 py-6 text-[10px] font-bold text-lab-muted uppercase tracking-widest">Janitor</th>
                <th className="px-8 py-6 text-[10px] font-bold text-lab-muted uppercase tracking-widest">Assignment</th>
                <th className="px-8 py-6 text-[10px] font-bold text-lab-muted uppercase tracking-widest">Time Range</th>
                <th className="px-8 py-6 text-[10px] font-bold text-lab-muted uppercase tracking-widest">Status</th>
                <th className="px-8 py-6 text-[10px] font-bold text-lab-muted uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-lab-text/5">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="group hover:bg-lab-bg/50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-accent/10 dark:bg-accent/20 rounded-2xl flex items-center justify-center text-accent font-black text-sm">
                        {log.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-lab-text text-sm">{log.name}</p>
                        <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest mt-0.5">{log.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-xs font-bold text-lab-muted">
                      <MapPin className="w-3 h-3 text-accent" />
                      {log.assignment}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-xs font-bold text-lab-text">
                      <Clock className="w-3 h-3 text-lab-muted" />
                      {log.timeRange}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={clsx(
                      "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest",
                      log.attendance === 'Present' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                    )}>
                      {log.attendance === 'Present' ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      {log.attendance}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => deleteJanitorLog(log.id)}
                      className="p-2 text-lab-muted hover:text-red-500 transition-colors"
                      title="Delete Record"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredLogs.length === 0 && (
          <div className="p-20 text-center">
            <Users className="w-12 h-12 text-lab-muted/30 mx-auto mb-4" />
            <p className="text-lab-muted font-bold">No janitor records found matching your criteria.</p>
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-lab-text/20 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-lab-card w-full max-w-lg rounded-[3rem] shadow-2xl p-10 space-y-8"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black text-lab-text">New Record</h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-lab-bg/50 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-lab-muted" />
                </button>
              </div>

              <form className="space-y-6" onSubmit={handleAddRecord}>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-lab-muted uppercase tracking-widest ml-1">Janitor Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-lab-muted" />
                    <input 
                      type="text" 
                      required
                      placeholder="Full Name"
                      value={newRecord.name}
                      onChange={(e) => setNewRecord({...newRecord, name: e.target.value})}
                      className="w-full bg-lab-bg/50 border-none rounded-2xl pl-12 pr-6 py-4 text-sm font-bold focus:ring-2 focus:ring-lab-sidebar transition-all text-lab-text placeholder:text-lab-muted/50"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-lab-muted uppercase tracking-widest ml-1">Assignment</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-lab-muted" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. CL 1, Hallway"
                      value={newRecord.assignment}
                      onChange={(e) => setNewRecord({...newRecord, assignment: e.target.value})}
                      className="w-full bg-lab-bg/50 border-none rounded-2xl pl-12 pr-6 py-4 text-sm font-bold focus:ring-2 focus:ring-lab-sidebar transition-all text-lab-text placeholder:text-lab-muted/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-lab-muted uppercase tracking-widest ml-1">Start Time</label>
                    <input 
                      type="text" 
                      required
                      value={newRecord.startTime}
                      onChange={(e) => setNewRecord({...newRecord, startTime: e.target.value})}
                      className="w-full bg-lab-bg/50 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-lab-sidebar transition-all text-lab-text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-lab-muted uppercase tracking-widest ml-1">End Time</label>
                    <input 
                      type="text" 
                      required
                      value={newRecord.endTime}
                      onChange={(e) => setNewRecord({...newRecord, endTime: e.target.value})}
                      className="w-full bg-lab-bg/50 border-none rounded-2xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-lab-sidebar transition-all text-lab-text"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-lab-muted uppercase tracking-widest ml-1">Attendance</label>
                  <div className="flex gap-2">
                    {['Present', 'Absent'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setNewRecord({...newRecord, attendance: status as any})}
                        className={clsx(
                          "flex-1 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all border",
                          newRecord.attendance === status 
                            ? "bg-lab-sidebar text-white border-lab-sidebar shadow-md" 
                            : "bg-lab-bg text-lab-muted border-transparent hover:border-lab-sidebar/30"
                        )}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="w-full bg-lab-sidebar text-white py-5 rounded-2xl font-black text-sm shadow-lg shadow-lab-sidebar/20 hover:scale-[1.02] active:scale-95 transition-all mt-4">
                  Save Record
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
