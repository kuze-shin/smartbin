import React, { useState, useEffect } from 'react';
import { Activity, Wifi, WifiOff, Database } from 'lucide-react';
import { clsx } from 'clsx';
import { useApp } from '../context/AppContext';

export default function SensorMonitor() {
  const { bins, socket } = useApp();
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  
  const bin1 = bins.find(b => b.number === '1');

  useEffect(() => {
    if (!socket) {
      setIsConnected(false);
      return;
    }

    const handleConnect = () => setIsConnected(true);
    const handleDisconnect = () => setIsConnected(false);
    const handleUpdate = () => setLastUpdate(new Date());

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('sensor_update', handleUpdate);

    setIsConnected(socket.connected);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('sensor_update', handleUpdate);
    };
  }, [socket]);

  if (!bin1) return null;

  const timeSinceUpdate = lastUpdate
    ? Math.floor((Date.now() - lastUpdate.getTime()) / 1000)
    : null;

  return (
    <div className="fixed bottom-6 right-6 glass-card rounded-2xl p-4 shadow-lg max-w-xs">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-lab-text/10">
          <Database className="w-4 h-4 text-lab-text" />
          <h3 className="text-sm font-black text-lab-text">Arduino Monitor</h3>
        </div>

        {/* Connection Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isConnected ? (
              <>
                <Wifi className="w-4 h-4 text-emerald-500" />
                <span className="text-[10px] font-bold text-emerald-600 uppercase">Connected</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-red-500" />
                <span className="text-[10px] font-bold text-red-600 uppercase">Disconnected</span>
              </>
            )}
          </div>
          <div className={clsx(
            "w-2 h-2 rounded-full animate-pulse",
            isConnected ? "bg-emerald-500" : "bg-red-500"
          )} />
        </div>

        {/* Sensor Data */}
        <div className="space-y-2 pt-2 border-t border-lab-text/10">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-lab-muted uppercase">Bin 1 Fill Level</span>
            <span className="text-sm font-black text-lab-text">{bin1.fillLevel}%</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-lab-muted uppercase">Status</span>
            <span className={clsx(
              "text-[10px] font-black uppercase",
              bin1.fillLevel > 80 ? "text-red-500" :
              bin1.fillLevel > 60 ? "text-amber-500" :
              bin1.fillLevel > 30 ? "text-blue-500" :
              "text-emerald-500"
            )}>
              {bin1.status}
            </span>
          </div>

          {/* Last Update */}
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-lab-muted uppercase">Last Update</span>
            <span className="text-[10px] font-bold text-lab-text">
              {timeSinceUpdate !== null ? (
                timeSinceUpdate < 60 
                  ? `${timeSinceUpdate}s ago`
                  : `${Math.floor(timeSinceUpdate / 60)}m ago`
              ) : 'Never'}
            </span>
          </div>
        </div>

        {/* Live Indicator */}
        <div className="flex items-center gap-2 pt-2 border-t border-lab-text/10 text-[10px]">
          <Activity className="w-3 h-3 text-lab-muted" />
          <span className="text-lab-muted font-bold uppercase">
            {isConnected ? "Listening for data..." : "Waiting for connection"}
          </span>
        </div>
      </div>
    </div>
  );
}
