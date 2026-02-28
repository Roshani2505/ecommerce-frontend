import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  TrendingUp, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  Search,
  Filter,
  Download,
  Plus,
  Zap
} from 'lucide-react';
import { 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  XAxis, 
  YAxis,
  AreaChart,
  Area
} from 'recharts';
import { MOCK_PRODUCTS } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const REVENUE_DATA = [
  { name: 'Mon', revenue: 4500, orders: 12 },
  { name: 'Tue', revenue: 5200, orders: 15 },
  { name: 'Wed', revenue: 3800, orders: 10 },
  { name: 'Thu', revenue: 6100, orders: 18 },
  { name: 'Fri', revenue: 5900, orders: 16 },
  { name: 'Sat', revenue: 7200, orders: 22 },
  { name: 'Sun', revenue: 6800, orders: 20 },
];

const POPULAR_PRODUCTS = [
  { name: 'Wireless Headphones', sales: 145, revenue: 43500 },
  { name: 'Ergonomic Chair', sales: 89, revenue: 16800 },
  { name: 'Smart Watch', sales: 112, revenue: 8960 },
  { name: 'Leather Wallet', sales: 230, revenue: 10350 },
];

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#121212]">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-[#1e1e1e] border-r border-slate-200 dark:border-slate-800">
        <div className="p-6">
          <div className="flex items-center gap-2 text-primary font-bold text-xl">
            <LayoutDashboard className="w-6 h-6" />
            VendorHub
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {[
            { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
            { id: 'products', icon: Package, label: 'Products' },
            { id: 'orders', icon: ShoppingCart, label: 'Orders' },
            { id: 'customers', icon: Users, label: 'Customers' },
            { id: 'analytics', icon: TrendingUp, label: 'Analytics' },
            { id: 'referrals', icon: Zap, label: 'Referrals' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                activeTab === item.id 
                  ? "bg-primary/10 text-primary" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
            <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=100&h=100&auto=format&fit=crop" className="w-10 h-10 rounded-full" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">TechHub Solutions</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Premium Vendor</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Welcome back! Here's what's happening with your store today.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="btn-secondary flex items-center gap-2 py-2">
                <Download className="w-4 h-4" /> Export Report
              </button>
              <button className="btn-primary flex items-center gap-2 py-2">
                <Plus className="w-4 h-4" /> Add Product
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Total Revenue', value: '$45,231.89', trend: '+12.5%', isUp: true, icon: TrendingUp },
              { label: 'Total Orders', value: '1,245', trend: '+8.2%', isUp: true, icon: ShoppingCart },
              { label: 'Active Customers', value: '892', trend: '-2.4%', isUp: false, icon: Users },
              { label: 'Low Stock Items', value: '12', trend: 'Critical', isUp: false, icon: AlertCircle, isAlert: true },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    <stat.icon className={cn("w-5 h-5", stat.isAlert ? "text-red-500" : "text-primary")} />
                  </div>
                  <button className="text-slate-400 hover:text-slate-600">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                  <span className={cn(
                    "text-xs font-bold flex items-center",
                    stat.isUp ? "text-emerald-500" : stat.isAlert ? "text-red-500" : "text-red-500"
                  )}>
                    {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.trend}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900 dark:text-white">Revenue Performance</h3>
                <select className="bg-transparent text-sm font-semibold text-slate-500 focus:outline-none">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                </select>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={REVENUE_DATA}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0f766e" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#0f766e" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#0f766e" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-bold text-slate-900 dark:text-white mb-6">Popular Products</h3>
              <div className="space-y-6">
                {POPULAR_PRODUCTS.map((prod, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                        #{i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-[120px]">{prod.name}</p>
                        <p className="text-xs text-slate-500">{prod.sales} sales</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-primary">${prod.revenue.toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <button className="w-full btn-secondary mt-8 py-2 text-sm">View All Products</button>
            </div>
          </div>

          {/* Recent Inventory Table */}
          <div className="card overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-bold text-slate-900 dark:text-white">Inventory Management</h3>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" placeholder="Search inventory..." className="input-field pl-9 py-1.5 text-sm w-full sm:w-64" />
                </div>
                <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800">
                  <Filter className="w-4 h-4 text-slate-500" />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="px-6 py-4">Product</th>
                    <th className="px-6 py-4">SKU</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {MOCK_PRODUCTS.slice(0, 5).map((product) => (
                    <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={product.images[0]} className="w-8 h-8 rounded bg-slate-100" />
                          <span className="text-sm font-medium text-slate-900 dark:text-white">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">PROD-{product.id}00</td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">${product.price}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{product.stock} units</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                          product.stock > 10 ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                        )}>
                          {product.stock > 10 ? 'In Stock' : 'Low Stock'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-primary">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 text-center">
              <button className="text-sm font-bold text-primary hover:underline">View Full Inventory</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
