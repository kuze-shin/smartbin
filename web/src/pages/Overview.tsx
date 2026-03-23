import { useState } from 'react';
import { Bell, Trash2, Users, CheckCircle2, Sun, Moon, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';
import { useApp } from '../context/AppContext';

export default function Overview() {
  const { bins, stats, janitorLogs, isDarkMode, toggleDarkMode } = useApp();

  // --- CONNECTING CRITICAL ALERTS (Targets Bin #01 & Full Status) ---
  const activeAlerts = bins.filter(bin => {
    const isHigh = bin.fillLevel > 80;
    const isFullStatus = (bin.status as string) === 'Full' || (bin.status as string) === 'Active';
    const isBin01 = bin.number === "01" && isHigh;

    return isHigh || isFullStatus || isBin01;
  });

  const statCards = [
    { label: 'Total Bins', value: stats.totalBins, icon: Trash2, color: 'bg-lab-sidebar' },
    { label: 'Janitors Active', value: stats.janitorsOnDuty, icon: Users, color: 'bg-emerald-500' },
    { label: 'Operational', value: stats.operationalBins, icon: CheckCircle2, color: 'bg-indigo-500' },
    { label: 'Alerts', value: activeAlerts.length, icon: AlertTriangle, color: 'bg-accent' },
  ];

  return (
    <div className="space-y-10">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-black text-lab-text">Dashboard</h1>
          <p className="text-lab-muted text-[10px] font-bold uppercase tracking-widest">Live Monitoring</p>
        </div>
        <div className="flex gap-3">
            <button onClick={toggleDarkMode} className="p-3 bg-lab-card rounded-2xl text-lab-muted hover:text-lab-sidebar transition-all">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="relative p-3 bg-lab-card rounded-2xl text-lab-muted">
                <Bell size={20} />
                {activeAlerts.length > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full animate-pulse" />}
            </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div key={stat.label} className="glass-card p-6 rounded-[2rem] flex justify-between items-start hover:shadow-lg transition-shadow">
            <div>
              <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-black text-lab-text">{stat.value}</h3>
            </div>
            <div className={clsx("p-3 rounded-2xl text-white shadow-md", stat.color)}>
              <stat.icon size={20} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Critical Alerts List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-lg font-black text-lab-text">Critical Alerts</h2>
            <span className="text-[10px] font-bold bg-accent/10 text-accent px-2 py-1 rounded-full uppercase">
               {activeAlerts.length} Active
            </span>
          </div>
          
          <div className="space-y-4">
            {activeAlerts.map(bin => (
              <div key={bin.id} className="glass-card p-5 rounded-[1.5rem] border-l-4 border-l-accent flex items-center justify-between group">
                <div>
                  <p className="font-bold text-lab-text text-sm">Bin #{bin.number}</p>
                  <p className="text-[10px] text-lab-muted font-bold uppercase">{bin.location}</p>
                </div>
                <div className="text-right">
                  <span className="text-accent font-black">{bin.fillLevel}%</span>
                  <p className="text-[8px] font-bold text-lab-muted uppercase">FULL</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Table */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-black text-lab-text px-2">Recent Activity</h2>
          <div className="glass-card rounded-[2.5rem] overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-lab-card/50">
                <tr>
                  <th className="p-6 text-[10px] font-bold text-lab-muted uppercase tracking-widest">Janitor</th>
                  <th className="p-6 text-[10px] font-bold text-lab-muted uppercase tracking-widest">Task</th>
                  <th className="p-6 text-[10px] font-bold text-lab-muted uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-lab-text/5">
                {janitorLogs.slice(0, 5).map(log => (
                  <tr key={log.id} className="hover:bg-lab-card/30">
                    <td className="p-6 font-bold text-lab-text text-sm">{log.name}</td>
                    <td className="p-6 text-xs text-lab-muted">{log.assignment}</td>
                    <td className="p-6 font-bold text-indigo-500 text-[10px] uppercase">{log.timeRange}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}