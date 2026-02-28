import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  CreditCard, 
  Bell, 
  ChevronRight,
  Trophy,
  Star,
  Clock,
  Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="card p-6 text-center">
            <div className="relative inline-block mb-4">
              <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full border-4 border-slate-50 dark:border-slate-800" />
              <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full shadow-lg border-2 border-white dark:border-[#1e1e1e]">
                <Settings className="w-3 h-3" />
              </button>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Welcome back, {user.name.split(' ')[0]} 👋</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
          </div>

          <div className="card overflow-hidden">
            <nav className="flex flex-col">
              {[
                { icon: User, label: 'Personal Info', active: true },
                { icon: Shield, label: 'Security' },
                { icon: CreditCard, label: 'Payment Methods' },
                { icon: MapPin, label: 'Addresses' },
                { icon: Bell, label: 'Notifications' },
              ].map((item, i) => (
                <button 
                  key={i}
                  className={cn(
                    "flex items-center justify-between px-6 py-4 text-sm font-medium transition-colors border-l-4",
                    item.active 
                      ? "bg-primary/5 border-primary text-primary" 
                      : "border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-30" />
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Loyalty Section */}
          <section className="card p-8 bg-gradient-to-br from-primary to-primary-dark text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Trophy className="w-8 h-8 text-amber-300" />
                <div>
                  <h3 className="text-2xl font-bold">Loyalty Program</h3>
                  <p className="text-primary-foreground/80 text-sm">You are a {user.loyaltyTier} Member</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold">
                  <span>{user.loyaltyPoints} Points</span>
                  <span>500 Points to Gold</span>
                </div>
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '70%' }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                  />
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest opacity-60">
                  <span>Bronze</span>
                  <span>Silver</span>
                  <span>Gold</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="bg-white/10 p-3 rounded-xl border border-white/10">
                  <p className="text-xs opacity-80">Cashback</p>
                  <p className="text-lg font-bold">5%</p>
                </div>
                <div className="bg-white/10 p-3 rounded-xl border border-white/10">
                  <p className="text-xs opacity-80">Free Shipping</p>
                  <p className="text-lg font-bold">Always</p>
                </div>
                <div className="bg-white/10 p-3 rounded-xl border border-white/10">
                  <p className="text-xs opacity-80">Early Access</p>
                  <p className="text-lg font-bold">Yes</p>
                </div>
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-black/10 rounded-full blur-3xl" />
          </section>

          {/* Account Details */}
          <section className="card p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Account Details</h3>
              <button className="btn-secondary py-1.5 text-xs">Edit Profile</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <User className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <Mail className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.email}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <Phone className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone Number</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <MapPin className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Default Address</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Plot No. 45, Sector 18, Gurgaon, Haryana</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Recent Activity */}
          <section className="card p-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Recent Activity</h3>
            <div className="space-y-6">
              {[
                { icon: ShoppingCart, label: 'Order Placed', desc: 'Order #BM-92841 for $324.50', time: '2 hours ago' },
                { icon: Star, label: 'Review Posted', desc: 'You rated "Wireless Headphones" 5 stars', time: 'Yesterday' },
                { icon: Clock, label: 'Item Viewed', desc: 'You viewed "Ergonomic Office Chair"', time: '2 days ago' },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg mt-1">
                    <activity.icon className="w-4 h-4 text-slate-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{activity.label}</p>
                      <span className="text-xs text-slate-400">{activity.time}</span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{activity.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
