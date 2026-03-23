import React, { useState, useEffect } from 'react';
import { 
  Trash2, 
  Plus, 
  X, 
  AlertCircle,
  AlertTriangle,
  CheckCircle2, 
  Clock,
  Info,
  MapPin,
  Database
} from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1 }
};

export default function BinStatus() {
  const { bins, addBin, deleteBin } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBin, setSelectedBin] = useState<any>(null);
  const [newBin, setNewBin] = useState({ number: '', location: '', capacity: '60L' });
  const [lastUpdated, setLastUpdated] = useState<{ [key: string]: Date }>({});
  const [timeAgo, setTimeAgo] = useState<{ [key: string]: string }>({});

// Add/Update this effect in BinStatus.tsx
useEffect(() => {
  const now = new Date();
  const updatedTimestamps: { [key: string]: Date } = { ...lastUpdated };
  
  bins.forEach(bin => {
    // If the fillLevel changed or it's a new bin, update the timestamp
    // You can compare with a ref if you want to be precise, 
    // but updating on 'bins' change is the standard way.
    updatedTimestamps[bin.id] = now;
  });
  
  setLastUpdated(updatedTimestamps);
}, [bins]); 

  // Update lastUpdated when bins change
  useEffect(() => {
    bins.forEach(bin => {
      if (!lastUpdated[bin.id]) {
        setLastUpdated(prev => ({
          ...prev,
          [bin.id]: new Date()
        }));
      }
    });
  }, [bins, lastUpdated]);

  const handleAddBin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBin.number || !newBin.location) return;

    addBin({
      number: newBin.number,
      location: newBin.location,
      capacity: newBin.capacity
    });

    setIsModalOpen(false);
    setNewBin({ number: '', location: '', capacity: '60L' });
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-10"
    >
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <motion.h1 variants={item} className="text-4xl font-black text-lab-text tracking-tight">Bin Status</motion.h1>
          <motion.p variants={item} className="text-lab-muted font-bold uppercase tracking-widest text-[10px]">Real-time Fill Level Monitoring</motion.p>
        </div>

        <motion.div variants={item} className="flex items-center gap-3">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-lab-sidebar text-white p-3 rounded-2xl shadow-lg shadow-lab-sidebar/20 hover:shadow-xl hover:bg-lab-sidebar/90 transition-all active:scale-95 flex items-center gap-2 px-6 font-bold"
          >
            <Plus className="w-5 h-5" />
            Add Bin
          </button>
        </motion.div>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {bins.map((bin) => (
          <motion.div
            key={bin.id}
            variants={item}
            className="glass-card p-6 rounded-[2.5rem] relative overflow-hidden group hover:shadow-xl transition-all"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="space-y-1">
                <h3 className="text-xl font-black text-lab-text">Bin #{bin.number}</h3>
                <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {bin.location}
                </p>
              </div>
              <div className="flex gap-1">
                <button 
                  onClick={() => deleteBin(bin.id)}
                  className="p-2 text-lab-muted hover:text-accent transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-end justify-between">
                <span className="text-sm font-bold text-lab-muted uppercase tracking-wider">Status</span>
                <span className={clsx(
                  "text-sm font-black",
                  bin.fillLevel > 80 ? 'text-accent' : 'text-emerald-600'
                )}>{bin.status}</span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold text-lab-muted uppercase tracking-widest">
                  <span>Fill Level</span>
                  <span>{bin.fillLevel}%</span>
                </div>
                <div className="h-2 bg-lab-text/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${bin.fillLevel}%` }}
                    className={clsx(
                      "h-full transition-all duration-500",
                      bin.fillLevel < 40 && "bg-emerald-500",
                      bin.fillLevel >= 40 && bin.fillLevel < 80 && "bg-amber-500",
                      bin.fillLevel >= 80 && "bg-red-500"
                    )}
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-lab-text/10">
                <div className="flex items-center gap-2 text-[10px] font-bold text-lab-muted uppercase tracking-widest">
                  <Clock className="w-3 h-3" />
                  {bin.number === '1' && <span className="text-accent">●</span>}
                  {timeAgo[bin.id] || 'Just now'}
                </div>
                <button 
                  onClick={() => setSelectedBin(bin)}
                  className="p-2 text-lab-muted hover:text-lab-sidebar transition-colors"
                >
                  <Info className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-lab-sidebar/20 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-lab-card rounded-[3rem] shadow-2xl p-10 w-full max-w-md overflow-hidden border border-lab-text/10"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-lab-sidebar"></div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black text-lab-text">Add New Bin</h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-lab-bg/50 rounded-xl transition-colors"
                >
                  <X className="w-6 h-6 text-lab-muted" />
                </button>
              </div>

              <form onSubmit={handleAddBin} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-lab-muted ml-1">Bin Number</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. 105"
                    value={newBin.number}
                    onChange={(e) => setNewBin({...newBin, number: e.target.value})}
                    className="w-full bg-lab-bg/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lab-sidebar transition-all font-medium text-lab-text placeholder:text-lab-muted/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-lab-muted ml-1">Location</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. CL 1 - South Wall"
                    value={newBin.location}
                    onChange={(e) => setNewBin({...newBin, location: e.target.value})}
                    className="w-full bg-lab-bg/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lab-sidebar transition-all font-medium text-lab-text placeholder:text-lab-muted/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-lab-muted ml-1">Capacity (Liters)</label>
                  <select 
                    value={newBin.capacity}
                    onChange={(e) => setNewBin({...newBin, capacity: e.target.value})}
                    className="w-full bg-lab-bg/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lab-sidebar transition-all font-medium appearance-none text-lab-text"
                  >
                    <option value="30L">30 Liters</option>
                    <option value="60L">60 Liters</option>
                    <option value="120L">120 Liters</option>
                  </select>
                </div>

                <div className="bg-amber-500/10 p-4 rounded-2xl flex gap-3 border border-amber-500/20">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                  <p className="text-[10px] text-amber-600 dark:text-amber-400 leading-relaxed font-bold uppercase tracking-widest">
                    New bins will be initialized with 0% fill level and marked as "Normal" by default.
                  </p>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-lab-sidebar text-white py-5 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:bg-lab-sidebar/90 transition-all active:scale-[0.98] mt-4"
                >
                  Create Bin
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bin Info Modal */}
      <AnimatePresence>
        {selectedBin && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBin(null)}
              className="absolute inset-0 bg-lab-text/20 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md glass-card rounded-[3rem] p-10 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black text-lab-text">Bin Details</h2>
                <button 
                  onClick={() => setSelectedBin(null)}
                  className="p-2 hover:bg-lab-bg rounded-xl transition-colors"
                >
                  <X className="w-6 h-6 text-lab-muted" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-lab-bg/50 rounded-2xl border border-lab-text/5">
                  <div className="w-12 h-12 bg-lab-sidebar rounded-2xl flex items-center justify-center text-white">
                    <Trash2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest">Bin ID</p>
                    <p className="font-black text-lg text-lab-text">#{selectedBin.number}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-lab-bg/50 rounded-2xl border border-lab-text/5">
                    <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest mb-1">Location</p>
                    <p className="font-bold text-sm text-lab-text">{selectedBin.location}</p>
                  </div>
                  <div className="p-4 bg-lab-bg/50 rounded-2xl border border-lab-text/5">
                    <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest mb-1">Last Emptied</p>
                    <p className="font-bold text-sm text-lab-text">{selectedBin.lastEmptied}</p>
                  </div>
                  <div className="p-4 bg-lab-bg/50 rounded-2xl border border-lab-text/5">
                    <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest mb-1">Fill Level</p>
                    <p className="font-bold text-sm text-lab-text">{selectedBin.fillLevel}%</p>
                  </div>
                  <div className="p-4 bg-lab-bg/50 rounded-2xl border border-lab-text/5">
                    <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest mb-1">Capacity</p>
                    <p className="font-bold text-sm text-lab-text">{selectedBin.capacity}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedBin(null)}
                  className="w-full bg-lab-sidebar text-white py-5 rounded-2xl font-black text-sm shadow-lg shadow-lab-sidebar/20 hover:scale-[1.02] active:scale-95 transition-all mt-4"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
