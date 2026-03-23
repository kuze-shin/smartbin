import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Trash2, Users, LogOut, Settings, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Sidebar({ 
  onLogout, 
  isCollapsed, 
  onToggle 
}: { 
  onLogout: () => void;
  isCollapsed: boolean;
  onToggle: () => void;
}) {
  const navItems = [
    { name: 'Overview', path: '/', icon: LayoutDashboard },
    { name: 'Bin Status', path: '/bins', icon: Trash2 },
    { name: 'Janitors', path: '/janitors', icon: Users },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className={cn(
      "bg-lab-sidebar h-screen text-white flex flex-col fixed left-0 top-0 z-50 transition-all duration-300",
      isCollapsed ? "w-20" : "w-64"
    )}>
      <div className={cn(
        "p-6 flex items-center gap-3 relative",
        isCollapsed && "justify-center px-0"
      )}>
        <div className="bg-white/10 p-2 rounded-lg shrink-0">
          <Trash2 className="w-6 h-6 text-white/80" />
        </div>
        {!isCollapsed && (
          <motion.h1 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tight whitespace-nowrap"
          >
            SmartBin
          </motion.h1>
        )}
        
        <button 
          onClick={onToggle}
          className={cn(
            "absolute -right-3 top-6 bg-lab-sidebar border border-white/10 rounded-full p-1 hover:bg-lab-sidebar-active transition-all z-50",
            isCollapsed && "rotate-180"
          )}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 px-2 space-y-1 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={isCollapsed ? item.name : undefined}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-lab-sidebar-active text-white shadow-lg" 
                  : "text-white/60 hover:bg-lab-sidebar-hover hover:text-white",
                isCollapsed && "justify-center px-0"
              )
            }
          >
            <item.icon className="w-5 h-5 shrink-0" />
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-medium whitespace-nowrap"
              >
                {item.name}
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button 
          onClick={onLogout}
          title={isCollapsed ? "Logout" : undefined}
          className={cn(
            "flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-400/10 transition-all duration-200 group",
            isCollapsed && "justify-center px-0"
          )}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!isCollapsed && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );
}
