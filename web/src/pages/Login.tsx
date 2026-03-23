import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Shield, ArrowRight, AlertCircle } from 'lucide-react';

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    // Simulate login delay
    setTimeout(() => {
      if (email === 'admin@lab.smartbin' && password === 'admin123') {
        onLogin();
      } else {
        setError('Invalid credentials. Please use the demo account.');
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-lab-bg relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-lab-sidebar/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass-card p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-lab-sidebar"></div>
          
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-lab-sidebar rounded-[2rem] text-white mb-6 shadow-xl shadow-lab-sidebar/20">
              <Trash2 className="w-10 h-10" />
            </div>
            <h1 className="text-3xl font-black text-lab-text">SmartBin Lab</h1>
            <p className="text-lab-muted font-bold uppercase tracking-widest text-[10px] mt-2">Authorized Personnel Only</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-lab-muted ml-1">Email Address</label>
              <input 
                required
                type="email" 
                placeholder="admin@lab.smartbin"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-lab-bg/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lab-sidebar transition-all font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-lab-muted ml-1">Password</label>
              <input 
                required
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-lab-bg/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lab-sidebar transition-all font-medium"
              />
            </div>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold border border-red-100"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              disabled={isLoading}
              type="submit"
              className="w-full bg-lab-sidebar text-white py-5 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:bg-lab-sidebar/90 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In to Dashboard
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-white/20 text-center">
            <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-lab-muted uppercase tracking-widest">
              <Shield className="w-3 h-3" />
              Secure Environment
            </div>
            <p className="text-[10px] text-lab-muted/50 mt-4">
              Demo: admin@lab.smartbin / admin123
            </p>
          </div>
        </div>

        <p className="text-center mt-8 text-[10px] font-bold text-lab-muted uppercase tracking-widest">
          © 2024 Laboratory Waste Management Systems
        </p>
      </motion.div>
    </div>
  );
}
