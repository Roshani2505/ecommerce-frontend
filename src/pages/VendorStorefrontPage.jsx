import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, Truck, CheckCircle2, Zap, Search, Filter } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_VENDORS } from '../constants';
import ProductCard from '../components/ProductCard';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function VendorStorefrontPage() {
  const { id } = useParams();
  const vendor = MOCK_VENDORS.find(v => v.id === id) || MOCK_VENDORS[0];
  const vendorProducts = MOCK_PRODUCTS.filter(p => p.vendorId === vendor.id);

  return (
    <div className="space-y-0">
      {/* Vendor Banner */}
      <section className="relative h-[300px] overflow-hidden">
        <img 
          src={vendor.banner} 
          alt={vendor.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white space-y-4">
            <img src={vendor.logo} alt={vendor.name} className="w-24 h-24 rounded-full border-4 border-white/20 mx-auto shadow-2xl" />
            <h1 className="text-4xl font-bold">{vendor.name}</h1>
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center text-amber-400">
                <Star className="w-5 h-5 fill-current" />
                <span className="ml-1 font-bold text-lg">{vendor.rating}</span>
              </div>
              <span className="text-white/60">|</span>
              <span className="text-sm font-medium">Professional Vendor</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="card p-6 space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white">About the Vendor</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {vendor.description}
              </p>
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                {vendor.isTopSeller && (
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-600 uppercase">
                    <Zap className="w-4 h-4" /> Top Seller
                  </div>
                )}
                {vendor.isFastShipper && (
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase">
                    <Truck className="w-4 h-4" /> Fast Shipper
                  </div>
                )}
                {vendor.isHighlyRated && (
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase">
                    <CheckCircle2 className="w-4 h-4" /> Highly Rated
                  </div>
                )}
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Store Categories</h3>
              <div className="space-y-2">
                {['All Products', 'New Arrivals', 'On Sale', 'Clearance'].map(cat => (
                  <button key={cat} className="block w-full text-left px-3 py-2 rounded-md text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-3 space-y-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 card">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="text" placeholder="Search in store..." className="input-field pl-10 py-1.5 text-sm text-slate-900 dark:text-white" />
              </div>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 btn-secondary py-1.5 text-sm">
                  <Filter className="w-4 h-4" /> Filter
                </button>
                <select className="bg-transparent text-sm font-semibold text-slate-900 dark:text-white focus:outline-none cursor-pointer">
                  <option>Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {vendorProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
