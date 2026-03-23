import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { Bin, JanitorLog, LabStats } from '../types';
import { MOCK_BINS, MOCK_JANITOR_LOGS } from '../constants';

interface AppContextType {
  bins: Bin[];
  janitorLogs: JanitorLog[];
  stats: LabStats;
  user: any;
  socket: Socket | null;
  addBin: (bin: Omit<Bin, 'id' | 'level' | 'status' | 'fillLevel' | 'lastEmptied'>) => void;
  addJanitorLog: (log: Partial<JanitorLog> & Pick<JanitorLog, 'name' | 'assignment' | 'attendance'>) => void;
  updateUser: (userData: any) => void;
  deleteBin: (id: string) => void;
  deleteJanitorLog: (id: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [bins, setBins] = useState<Bin[]>(MOCK_BINS);
  const [janitorLogs, setJanitorLogs] = useState<JanitorLog[]>(MOCK_JANITOR_LOGS);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [accentColor, setAccentColor] = useState(() => localStorage.getItem('lab-accent') || '#E67E22');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('lab-theme');
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // --- DYNAMIC STATS (Single Source of Truth) ---
  const stats: LabStats = {
    totalBins: bins.length,
    operationalBins: bins.filter(b => b.fillLevel <= 80).length,
    janitorsOnDuty: janitorLogs.filter(log => log.attendance === 'Present').length,
    activeAlerts: bins.filter(b => b.fillLevel > 80 || (b.status as string) === 'Full').length
  };

  // --- HELPER FUNCTIONS ---
  const addJanitorLog = useCallback((newLogData: Partial<JanitorLog> & Pick<JanitorLog, 'name' | 'assignment' | 'attendance'>) => {
    const now = new Date();
    const newLog: JanitorLog = {
      workHours: '8',
      ...newLogData,
      id: Math.random().toString(36).substr(2, 9),
      date: newLogData.date || now.toLocaleDateString(),
      timeRange: newLogData.timeRange || `${now.getHours() % 12 || 12}:00 PM`
    };
    setJanitorLogs(prev => [newLog, ...prev]);
  }, []);

  const addBin = (newBinData: any) => {
    const newBin: Bin = { ...newBinData, id: Math.random().toString(36).substr(2, 9), level: 'Low', status: 'Operational', fillLevel: 0, lastEmptied: 'Just now' };
    setBins(prev => [newBin, ...prev]);
  };

  useEffect(() => {
    const newSocket = io("http://10.21.217.207:5000", { transports: ["websocket"] });

    newSocket.on('sensor_update', (data: any) => {
      if (data && data.binId) {
        // Clean ID logic: Turns "Bin-01" or "1" into "01" to match UI
        const cleanId = data.binId.toString().replace('Bin-0', '').replace('Bin-', '').replace(/^0+/, '');
        const formattedId = cleanId.padStart(2, '0');
        
        setBins(prevBins => prevBins.map(bin => {
          if (bin.number === formattedId || bin.id === data.binId) {
            // Auto-log if emptied
            if (bin.fillLevel > 80 && data.fillLevel < 10) {
              addJanitorLog({ name: "System Auto-Log", assignment: `Bin #${formattedId} Emptied`, attendance: "Present", timeRange: "Cleanup Completed" });
            }
            return { 
              ...bin, 
              fillLevel: Math.round(data.fillLevel), 
              status: data.fillLevel > 80 ? 'Full' : 'Operational',
              lastEmptied: data.fillLevel < 10 ? 'Just now' : bin.lastEmptied
            };
          }
          return bin;
        }));
      }
    });

    setSocket(newSocket);
    return () => { newSocket.disconnect(); };
  }, [addJanitorLog]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem('lab-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);
  const deleteBin = (id: string) => setBins(prev => prev.filter(b => b.id !== id));
  const deleteJanitorLog = (id: string) => setJanitorLogs(prev => prev.filter(l => l.id !== id));

  return (
    <AppContext.Provider value={{ bins, janitorLogs, stats, user: { name: 'Ether X', role: 'Admin' }, socket, addBin, addJanitorLog, updateUser: () => {}, deleteBin, deleteJanitorLog, isDarkMode, toggleDarkMode, accentColor, setAccentColor }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp error');
  return context;
};