import { useState } from 'react';
import { Settings as SettingsIcon, Shield, Bell, Palette, ChevronRight, User, Globe, Lock, Eye, Moon, Sun, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';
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
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 }
};

type SettingSection = 'General' | 'Security' | 'Notifications' | 'Appearance';

export default function Settings() {
  const [activeSection, setActiveSection] = useState<SettingSection>('General');

  const sections = [
    { id: 'General', icon: User, title: 'General', description: 'Account and profile settings' },
    { id: 'Security', icon: Shield, title: 'Security', description: 'Password and access controls' },
    { id: 'Notifications', icon: Bell, title: 'Notifications', description: 'Alert and message preferences' },
    { id: 'Appearance', icon: Palette, title: 'Appearance', description: 'Theme and layout options' },
  ] as const;

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      <header>
        <h1 className="text-4xl font-bold text-lab-text">Settings</h1>
        <p className="text-lab-muted mt-2">Manage your application preferences</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-4 space-y-4">
          {sections.map((section) => (
            <motion.button
              key={section.id}
              variants={item}
              onClick={() => setActiveSection(section.id)}
              className={clsx(
                "w-full flex items-center gap-4 p-5 rounded-3xl transition-all text-left group",
                activeSection === section.id 
                  ? "bg-lab-sidebar text-white shadow-lg shadow-lab-sidebar/20" 
                  : "glass-card hover:bg-lab-sidebar/5"
              )}
            >
              <div className={clsx(
                "p-3 rounded-2xl transition-colors",
                activeSection === section.id 
                  ? "bg-white/20" 
                  : "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white dark:bg-accent/20"
              )}>
                <section.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm">{section.title}</h3>
                <p className={clsx(
                  "text-[10px] font-medium mt-0.5",
                  activeSection === section.id ? "text-white/70" : "text-lab-muted"
                )}>
                  {section.description}
                </p>
              </div>
              <ChevronRight className={clsx(
                "w-4 h-4 transition-transform",
                activeSection === section.id ? "translate-x-1" : "text-lab-muted group-hover:translate-x-1"
              )} />
            </motion.button>
          ))}
        </div>

        {/* Content Area */}
        <motion.div variants={item} className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-card p-8 rounded-[2.5rem] min-h-[500px]"
            >
              {activeSection === 'General' && <GeneralSettings />}
              {activeSection === 'Security' && <SecuritySettings />}
              {activeSection === 'Notifications' && <NotificationSettings />}
              {activeSection === 'Appearance' && <AppearanceSettings />}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}

function GeneralSettings() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 pb-6 border-b border-white/20">
        <div className="w-16 h-16 rounded-3xl bg-accent flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-accent/20">
          EX
        </div>
        <div>
          <h3 className="text-xl font-bold text-lab-text">Ether X</h3>
          <p className="text-lab-muted text-sm">Administrator</p>
        </div>
        <button className="ml-auto bg-accent/10 text-accent px-6 py-2 rounded-full text-sm font-bold hover:bg-accent hover:text-white transition-all dark:bg-accent/20">
          Change Avatar
        </button>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-lab-muted ml-1">Full Name</label>
            <input type="text" defaultValue="Ether X" className="w-full bg-lab-bg/30 dark:bg-lab-text/5 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-accent transition-all text-lab-text" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-lab-muted ml-1">Email Address</label>
            <input type="email" defaultValue="admin@lab.smartbin" className="w-full bg-lab-bg/30 dark:bg-lab-text/5 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-accent transition-all text-lab-text" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-lab-muted ml-1">Language</label>
          <div className="flex items-center gap-3 bg-lab-bg/30 dark:bg-lab-text/5 p-4 rounded-2xl">
            <Globe className="w-5 h-5 text-lab-muted" />
            <select className="bg-transparent border-none focus:ring-0 text-sm font-bold flex-1">
              <option>English (US)</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>
        </div>
      </div>

      <div className="pt-6">
        <button className="bg-lab-sidebar text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all active:scale-95">
          Save Changes
        </button>
      </div>
    </div>
  );
}

function SecuritySettings() {
  return (
    <div className="space-y-8">
      <h3 className="text-xl font-bold text-lab-text">Security & Access</h3>
      
      <div className="space-y-4">
        <div className="p-6 rounded-3xl glass-card flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-500 dark:bg-amber-500/30">
            <Lock className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm text-lab-text">Two-Factor Authentication</h4>
            <p className="text-xs text-lab-muted mt-0.5">Add an extra layer of security to your account</p>
          </div>
          <button className="bg-lab-sidebar text-white px-4 py-2 rounded-xl text-xs font-bold">Enable</button>
        </div>

        <div className="p-6 rounded-3xl glass-card flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-500 dark:bg-blue-500/30">
            <Eye className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm text-lab-text">Login History</h4>
            <p className="text-xs text-lab-muted mt-0.5">Review your recent account activity</p>
          </div>
          <button className="text-accent px-4 py-2 rounded-xl text-xs font-bold hover:bg-accent/10 dark:text-accent dark:hover:bg-accent/20">View All</button>
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-lab-muted ml-1">Change Password</h4>
        <div className="space-y-4">
          <input type="password" placeholder="Current Password" className="w-full bg-lab-bg/30 dark:bg-lab-text/5 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-accent transition-all text-lab-text" />
          <input type="password" placeholder="New Password" className="w-full bg-lab-bg/30 dark:bg-lab-text/5 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-accent transition-all text-lab-text" />
          <button className="bg-accent/10 text-accent px-8 py-4 rounded-2xl font-bold hover:bg-accent hover:text-white transition-all dark:bg-accent/20">Update Password</button>
        </div>
      </div>
    </div>
  );
}

function NotificationSettings() {
  const [settings, setSettings] = useState({
    binFull: true,
    janitorArrival: false,
    weeklyReport: true,
    systemAlerts: true
  });

  return (
    <div className="space-y-8">
      <h3 className="text-xl font-bold text-lab-text">Notification Preferences</h3>
      
      <div className="space-y-2">
        {[
          { id: 'binFull', title: 'Bin Full Alerts', desc: 'Notify when a bin reaches 90% capacity' },
          { id: 'janitorArrival', title: 'Janitor Check-in', desc: 'Notify when a janitor logs their arrival' },
          { id: 'weeklyReport', title: 'Weekly Analytics', desc: 'Receive a summary of laboratory waste data' },
          { id: 'systemAlerts', title: 'System Updates', desc: 'Important news about application features' },
        ].map((item) => (
          <div key={item.id} className="flex items-center justify-between p-6 rounded-3xl hover:bg-lab-sidebar/5 transition-colors">
            <div>
              <h4 className="font-bold text-sm text-lab-text">{item.title}</h4>
              <p className="text-xs text-lab-muted mt-0.5">{item.desc}</p>
            </div>
            <button 
              onClick={() => setSettings(prev => ({ ...prev, [item.id]: !prev[item.id as keyof typeof settings] }))}
              className={clsx(
                "w-12 h-6 rounded-full transition-all relative",
                settings[item.id as keyof typeof settings] ? "bg-lab-sidebar" : "bg-lab-muted/30"
              )}
            >
              <div className={clsx(
                "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                settings[item.id as keyof typeof settings] ? "left-7" : "left-1"
              )} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AppearanceSettings() {
  const { isDarkMode, toggleDarkMode, accentColor, setAccentColor } = useApp();

  return (
    <div className="space-y-8">
      <h3 className="text-xl font-bold text-lab-text">Appearance</h3>
      
      <div className="space-y-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-lab-muted ml-1">Theme Mode</h4>
        <div className="grid grid-cols-2 gap-4">
          {[
            { id: 'Light', icon: Sun, label: 'Light', active: !isDarkMode },
            { id: 'Dark', icon: Moon, label: 'Dark', active: isDarkMode },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if ((item.id === 'Dark' && !isDarkMode) || (item.id === 'Light' && isDarkMode)) {
                  toggleDarkMode();
                }
              }}
              className={clsx(
                "flex flex-col items-center gap-3 p-6 rounded-3xl border-2 transition-all",
                item.active 
                  ? "border-accent bg-accent/10 text-accent" 
                  : "border-transparent bg-lab-bg/50 hover:bg-lab-bg text-lab-muted dark:bg-lab-text/5 dark:hover:bg-lab-text/10"
              )}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs font-bold">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="space-y-4 pt-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-lab-muted ml-1">Accent Color</h4>
          <div className="flex gap-4">
            {['#E67E22', '#5C7C8A', '#27AE60', '#8E44AD', '#C0392B'].map((color) => (
              <button 
                key={color}
                onClick={() => setAccentColor(color)}
                className={clsx(
                  "w-10 h-10 rounded-full border-4 shadow-sm hover:scale-110 transition-all",
                  accentColor === color ? "border-lab-text scale-110" : "border-white"
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
