import { User, Mail, Shield, LogOut, Calendar, MapPin, Phone, Edit2, Key, Bell, Globe, Briefcase, Clock, Activity, Award } from 'lucide-react';
import { motion } from 'motion/react';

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

export default function Profile({ onLogout }: { onLogout: () => void }) {
  const user = {
    name: 'Ether X',
    role: 'Laboratory Administrator',
    email: 'ether.x@laboratory.com',
    phone: '+1 (555) 123-4567',
    location: 'Main Laboratory, Block A',
    joined: 'March 2024',
    accessLevel: 'Full Administrative Access',
    department: 'Laboratory Operations',
    employeeId: 'LAB-2024-001',
    timezone: 'UTC +8 (Manila)',
    lastLogin: 'Today, 08:45 AM',
    lastPasswordChange: '2 months ago',
    status: 'Active',
    bio: 'Dedicated laboratory administrator with over 8 years of experience in managing high-stakes research environments and optimizing operational workflows.'
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-5xl mx-auto space-y-10 pb-20"
    >
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6">
        <div className="text-center md:text-left">
          <h1 className="text-5xl font-black text-lab-text tracking-tight">My Profile</h1>
          <p className="text-lab-muted mt-3 font-medium text-lg">Manage your personal identity and laboratory credentials</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white text-lab-text px-6 py-3 rounded-2xl flex items-center gap-2 font-bold hover:bg-white/80 transition-all shadow-md active:scale-95 border border-white/40">
            <Bell className="w-4 h-4" />
            Notifications
          </button>
          <button className="bg-lab-sidebar text-white px-8 py-3 rounded-2xl flex items-center gap-2 font-bold hover:bg-lab-sidebar-active transition-all shadow-lg active:scale-95">
            <Edit2 className="w-4 h-4" />
            Edit Profile
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sidebar Column */}
        <div className="lg:col-span-4 space-y-8">
          {/* Main Profile Card */}
          <motion.div variants={item} className="glass-card p-10 rounded-[3rem] text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-2 bg-lab-sidebar" />
            
            <div className="relative inline-block mb-8">
              <div className="w-40 h-40 rounded-[2.5rem] bg-lab-sidebar mx-auto flex items-center justify-center text-white text-5xl font-black shadow-2xl shadow-lab-sidebar/30 transform group-hover:scale-105 transition-transform duration-500">
                EX
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 rounded-2xl border-4 border-white flex items-center justify-center shadow-lg">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
              </div>
            </div>

            <h2 className="text-3xl font-black text-lab-text">{user.name}</h2>
            <p className="text-lab-sidebar font-bold text-sm mt-2 flex items-center justify-center gap-2">
              <Award className="w-4 h-4" />
              {user.role}
            </p>
            
            <p className="mt-6 text-lab-muted text-sm leading-relaxed font-medium px-4">
              {user.bio}
            </p>

            <div className="mt-10 pt-10 border-t border-lab-bg/30 space-y-5 text-left">
              <div className="flex items-center gap-4 text-lab-muted text-sm font-bold">
                <div className="w-10 h-10 rounded-xl bg-lab-bg/20 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-lab-sidebar" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">Member Since</p>
                  <p className="text-lab-text">{user.joined}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-lab-muted text-sm font-bold">
                <div className="w-10 h-10 rounded-xl bg-lab-bg/20 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-lab-sidebar" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">Security Clearance</p>
                  <p className="text-lab-text">{user.accessLevel}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div variants={item} className="grid grid-cols-2 gap-4">
            <div className="glass-card p-6 rounded-[2rem] text-center">
              <p className="text-2xl font-black text-lab-sidebar">124</p>
              <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest mt-1">Logs Filed</p>
            </div>
            <div className="glass-card p-6 rounded-[2rem] text-center">
              <p className="text-2xl font-black text-lab-sidebar">12</p>
              <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest mt-1">Projects</p>
            </div>
          </motion.div>

          {/* Sign Out Button */}
          <motion.button 
            variants={item}
            onClick={onLogout}
            className="w-full bg-red-50 text-red-600 p-6 rounded-[2rem] font-black flex items-center justify-center gap-4 hover:bg-red-100 transition-all group shadow-sm hover:shadow-md active:scale-95"
          >
            <LogOut className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            Sign Out Account
          </motion.button>
        </div>

        {/* Content Column */}
        <div className="lg:col-span-8 space-y-8">
          {/* Information Grid */}
          <motion.div variants={item} className="glass-card p-12 rounded-[3.5rem] space-y-12">
            {/* Contact Information */}
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-lab-sidebar rounded-full" />
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-lab-muted">Contact Information</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="space-y-2 group">
                  <p className="text-[11px] font-bold text-lab-muted uppercase tracking-widest flex items-center gap-2">
                    <Mail className="w-3 h-3" />
                    Email Address
                  </p>
                  <p className="text-lg text-lab-text font-black group-hover:text-lab-sidebar transition-colors">{user.email}</p>
                </div>
                <div className="space-y-2 group">
                  <p className="text-[11px] font-bold text-lab-muted uppercase tracking-widest flex items-center gap-2">
                    <Phone className="w-3 h-3" />
                    Phone Number
                  </p>
                  <p className="text-lg text-lab-text font-black group-hover:text-lab-sidebar transition-colors">{user.phone}</p>
                </div>
                <div className="space-y-2 group">
                  <p className="text-[11px] font-bold text-lab-muted uppercase tracking-widest flex items-center gap-2">
                    <Globe className="w-3 h-3" />
                    Timezone
                  </p>
                  <p className="text-lg text-lab-text font-black group-hover:text-lab-sidebar transition-colors">{user.timezone}</p>
                </div>
              </div>
            </section>

            {/* Work Details */}
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-lab-sidebar rounded-full" />
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-lab-muted">Work Details</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="space-y-2 group">
                  <p className="text-[11px] font-bold text-lab-muted uppercase tracking-widest flex items-center gap-2">
                    <MapPin className="w-3 h-3" />
                    Primary Location
                  </p>
                  <p className="text-lg text-lab-text font-black group-hover:text-lab-sidebar transition-colors">{user.location}</p>
                </div>
                <div className="space-y-2 group">
                  <p className="text-[11px] font-bold text-lab-muted uppercase tracking-widest flex items-center gap-2">
                    <Briefcase className="w-3 h-3" />
                    Department
                  </p>
                  <p className="text-lg text-lab-text font-black group-hover:text-lab-sidebar transition-colors">{user.department}</p>
                </div>
                <div className="space-y-2 group">
                  <p className="text-[11px] font-bold text-lab-muted uppercase tracking-widest flex items-center gap-2">
                    <Activity className="w-3 h-3" />
                    Employee ID
                  </p>
                  <p className="text-lg text-lab-text font-black group-hover:text-lab-sidebar transition-colors">{user.employeeId}</p>
                </div>
                <div className="space-y-2 group">
                  <p className="text-[11px] font-bold text-lab-muted uppercase tracking-widest flex items-center gap-2">
                    <Shield className="w-3 h-3" />
                    Work Status
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <p className="text-lg text-lab-text font-black group-hover:text-lab-sidebar transition-colors">{user.status}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Security & Activity */}
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-lab-sidebar rounded-full" />
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-lab-muted">Security & Activity</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-6 rounded-3xl bg-lab-bg/20 border border-white/40 hover:bg-lab-bg/30 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                      <Clock className="w-6 h-6 text-lab-sidebar" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest">Last Login</p>
                      <p className="text-sm font-black text-lab-text">{user.lastLogin}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-6 rounded-3xl bg-lab-bg/20 border border-white/40 hover:bg-lab-bg/30 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                      <Key className="w-6 h-6 text-lab-sidebar" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-lab-muted uppercase tracking-widest">Password Changed</p>
                      <p className="text-sm font-black text-lab-text">{user.lastPasswordChange}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
