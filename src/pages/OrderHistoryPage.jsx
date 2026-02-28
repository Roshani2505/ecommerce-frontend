import React from 'react';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Search,
  ExternalLink,
  RotateCcw,
  MessageSquare
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const MOCK_ORDERS = [
  {
    id: 'BM-92841',
    date: 'Oct 24, 2023',
    total: 324.50,
    status: 'processing',
    items: [
      { name: 'Premium Wireless Headphones', price: 299.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=100&h=100&auto=format&fit=crop' }
    ]
  },
  {
    id: 'BM-88120',
    date: 'Oct 12, 2023',
    total: 45.00,
    status: 'delivered',
    items: [
      { name: 'Minimalist Leather Wallet', price: 45.00, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=100&h=100&auto=format&fit=crop' }
    ]
  }
];

export default function OrderHistoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Order History</h1>
          <p className="text-slate-500 dark:text-slate-400">Track and manage your recent purchases.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Search orders..." className="input-field pl-10 py-2 w-full sm:w-64 text-slate-900 dark:text-white" />
        </div>
      </div>

      <div className="space-y-6">
        {MOCK_ORDERS.map((order) => (
          <div key={order.id} className="card overflow-hidden">
            {/* Order Header */}
            <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Order Placed</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{order.date}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">${order.total.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Order #</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{order.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                  View Invoice <ExternalLink className="w-3 h-3" />
                </button>
                <div className="h-4 w-px bg-slate-200 dark:bg-slate-700" />
                <button className="text-xs font-bold text-primary hover:underline">Order Details</button>
              </div>
            </div>

            {/* Order Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Items List */}
                <div className="lg:col-span-2 space-y-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <img src={item.image} className="w-20 h-20 rounded-lg bg-slate-100 object-cover" />
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900 dark:text-white">{item.name}</h4>
                        <p className="text-sm text-slate-500">${item.price.toFixed(2)}</p>
                        <div className="flex gap-3 mt-2">
                          <button className="btn-primary px-3 py-1 text-xs">Buy it again</button>
                          <button className="btn-secondary px-3 py-1 text-xs">View product</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Status & Actions */}
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Order Status</h4>
                    
                    {/* Tracking Timeline */}
                    <div className="relative pl-8 space-y-6">
                      <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-800" />
                      
                      {[
                        { label: 'Order Received', icon: CheckCircle2, status: 'completed' },
                        { label: 'Processing', icon: Clock, status: order.status === 'processing' ? 'active' : 'completed' },
                        { label: 'Shipped', icon: Truck, status: order.status === 'delivered' ? 'completed' : 'pending' },
                        { label: 'Delivered', icon: Package, status: order.status === 'delivered' ? 'completed' : 'pending' },
                      ].map((step, i) => (
                        <div key={i} className="relative">
                          <div className={cn(
                            "absolute -left-8 top-0 w-6 h-6 rounded-full flex items-center justify-center z-10",
                            step.status === 'completed' ? "bg-emerald-500 text-white" : 
                            step.status === 'active' ? "bg-primary text-white animate-pulse" : 
                            "bg-slate-100 dark:bg-slate-800 text-slate-400"
                          )}>
                            <step.icon className="w-3.5 h-3.5" />
                          </div>
                          <p className={cn(
                            "text-sm font-bold",
                            step.status === 'completed' ? "text-slate-900 dark:text-white" : 
                            step.status === 'active' ? "text-primary" : 
                            "text-slate-400"
                          )}>{step.label}</p>
                          {step.status === 'active' && <p className="text-[10px] text-slate-500">Estimated delivery: Oct 28</p>}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button className="btn-secondary py-2 text-xs flex items-center justify-center gap-1">
                      <RotateCcw className="w-3 h-3" /> Return
                    </button>
                    <button className="btn-secondary py-2 text-xs flex items-center justify-center gap-1">
                      <MessageSquare className="w-3 h-3" /> Support
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
