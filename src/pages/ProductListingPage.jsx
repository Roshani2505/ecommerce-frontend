import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, LayoutGrid, List, Search, X } from 'lucide-react';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const categoryFilter = searchParams.get('category');
  const sortFilter = searchParams.get('sort') || 'newest';

  const filteredProducts = useMemo(() => {
    let products = [...MOCK_PRODUCTS];
    if (categoryFilter) {
      products = products.filter(p => p.category === categoryFilter);
    }
    // Apply sorting
    switch (sortFilter) {
      case 'price-low': products.sort((a, b) => a.price - b.price); break;
      case 'price-high': products.sort((a, b) => b.price - a.price); break;
      case 'rating': products.sort((a, b) => b.rating - a.rating); break;
      default: break; // newest
    }
    return products;
  }, [categoryFilter, sortFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex mb-8 text-sm text-slate-500 dark:text-slate-400">
        <ol className="flex items-center gap-2">
          <li><a href="/" className="hover:text-primary">Home</a></li>
          <li>/</li>
          <li className="font-medium text-slate-900 dark:text-white">Products</li>
          {categoryFilter && (
            <>
              <li>/</li>
              <li className="font-medium text-slate-900 dark:text-white">{categoryFilter}</li>
            </>
          )}
        </ol>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Categories</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setSearchParams({})}
                className={cn(
                  "block w-full text-left px-3 py-2 rounded-md text-sm transition-colors",
                  !categoryFilter ? "bg-primary/10 text-primary font-semibold" : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
              >
                All Products
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSearchParams({ category: cat })}
                  className={cn(
                    "block w-full text-left px-3 py-2 rounded-md text-sm transition-colors",
                    categoryFilter === cat ? "bg-primary/10 text-primary font-semibold" : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Price Range</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Min" className="input-field py-1 px-2 text-sm" />
                <span className="text-slate-400">-</span>
                <input type="number" placeholder="Max" className="input-field py-1 px-2 text-sm" />
              </div>
              <button className="w-full btn-secondary py-1.5 text-sm">Apply</button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Availability</h3>
            <div className="space-y-2">
              {['In Stock', 'On Sale', 'New Arrivals'].map(label => (
                <label key={label} className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary" />
                  <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 card">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <button 
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 btn-secondary py-1.5"
              >
                <Filter className="w-4 h-4" /> Filters
              </button>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                Showing <span className="font-semibold text-slate-900 dark:text-white">{filteredProducts.length}</span> products
              </div>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="flex items-center gap-2 border-r border-slate-200 dark:border-slate-700 pr-4">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={cn("p-1.5 rounded", viewMode === 'grid' ? "bg-slate-100 dark:bg-slate-800 text-primary" : "text-slate-400")}
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={cn("p-1.5 rounded", viewMode === 'list' ? "bg-slate-100 dark:bg-slate-800 text-primary" : "text-slate-400")}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500 dark:text-slate-400 hidden sm:inline">Sort by:</span>
                <select 
                  value={sortFilter}
                  onChange={(e) => setSearchParams({ ...Object.fromEntries(searchParams), sort: e.target.value })}
                  className="bg-transparent text-sm font-semibold text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {categoryFilter && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Filters:</span>
              <button 
                onClick={() => setSearchParams({})}
                className="flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20 hover:bg-primary/20"
              >
                {categoryFilter} <X className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Product Grid */}
          <div className={cn(
            "grid gap-6",
            viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
          )}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 card">
              <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">No products found</h3>
              <p className="text-slate-500 dark:text-slate-400">Try adjusting your filters or search terms.</p>
              <button 
                onClick={() => setSearchParams({})}
                className="mt-4 btn-primary"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 h-full w-80 bg-white dark:bg-[#1e1e1e] z-[70] shadow-2xl p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-8">
                {/* Mobile Filter Sections */}
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Categories</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => {
                          setSearchParams({ category: cat });
                          setIsFilterOpen(false);
                        }}
                        className={cn(
                          "px-3 py-2 rounded-md text-xs font-medium border transition-colors",
                          categoryFilter === cat 
                            ? "bg-primary text-white border-primary" 
                            : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Price Range</h3>
                  <div className="flex items-center gap-2">
                    <input type="number" placeholder="Min" className="input-field py-2 px-3 text-sm" />
                    <span className="text-slate-400">-</span>
                    <input type="number" placeholder="Max" className="input-field py-2 px-3 text-sm" />
                  </div>
                </div>

                <div className="pt-8">
                  <button 
                    onClick={() => setIsFilterOpen(false)}
                    className="w-full btn-primary py-3"
                  >
                    Show Results
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
