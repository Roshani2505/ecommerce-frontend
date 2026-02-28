import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, Clock, Zap } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_VENDORS } from '../constants';
import ProductCard from '../components/ProductCard';
import { motion } from 'motion/react';

export default function HomePage() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 4);
  const newArrivals = MOCK_PRODUCTS.slice(2, 6);
  const topVendors = MOCK_VENDORS;

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[400px] lg:h-[500px] overflow-hidden bg-slate-900">
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1920&h=1080&auto=format&fit=crop" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl space-y-6"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
              Empowering Small Businesses Worldwide
            </h1>
            <p className="text-lg text-slate-300">
              A professional multi-vendor platform designed for sustainable growth and seamless business operations.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary px-8 py-3 text-lg flex items-center gap-2">
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/signup?role=vendor" className="btn-secondary bg-white/10 border-white/20 text-white hover:bg-white/20 px-8 py-3 text-lg">
                Become a Vendor
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, title: 'Secure Payments', desc: 'Enterprise-grade security for all transactions.' },
            { icon: Truck, title: 'Fast Shipping', desc: 'Reliable logistics network for quick delivery.' },
            { icon: Clock, title: '24/7 Support', desc: 'Dedicated business support for vendors and customers.' },
            { icon: Zap, title: 'AI Recommendations', desc: 'Personalized shopping experience powered by AI.' },
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center"
            >
              <feature.icon className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Featured Products</h2>
            <p className="text-slate-500 dark:text-slate-400">Handpicked quality items for your business needs.</p>
          </div>
          <Link to="/products" className="text-primary font-semibold flex items-center gap-1 hover:underline">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Top Vendors */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Top Rated Vendors</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Partner with the most reliable businesses on our platform.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {topVendors.map((vendor) => (
              <motion.div 
                key={vendor.id}
                whileHover={{ scale: 1.01 }}
                className="card flex flex-col sm:flex-row items-center p-6 gap-6"
              >
                <img src={vendor.logo} alt={vendor.name} className="w-24 h-24 rounded-full border-4 border-slate-100 dark:border-slate-800" />
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{vendor.name}</h3>
                    {vendor.isTopSeller && <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded uppercase">⭐ Top Seller</span>}
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">{vendor.description}</p>
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-center text-amber-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 font-bold">{vendor.rating}</span>
                    </div>
                    <Link to={`/vendor/store/${vendor.id}`} className="text-primary text-sm font-semibold hover:underline">
                      Visit Store
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">New Arrivals</h2>
            <p className="text-slate-500 dark:text-slate-400">Stay ahead with the latest additions to our catalog.</p>
          </div>
          <Link to="/products?sort=newest" className="text-primary font-semibold flex items-center gap-1 hover:underline">
            Explore New <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-primary rounded-2xl p-8 lg:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="text-3xl font-bold mb-4">Subscribe to Business Insights</h2>
            <p className="text-primary-foreground/80">Get the latest product updates, vendor highlights, and business tips delivered to your inbox.</p>
          </div>
          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Enter your business email" 
              className="px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 min-w-[300px]"
            />
            <button className="px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-slate-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
