import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  ArrowRightLeft, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  ChevronRight,
  Minus,
  Plus,
  AlertTriangle,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_VENDORS } from '../constants';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';
import ProductCard from '../components/ProductCard';
import { motion } from 'motion/react';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];
  const vendor = MOCK_VENDORS.find(v => v.id === product.vendorId) || MOCK_VENDORS[0];
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();

  const relatedProducts = MOCK_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex mb-8 text-sm text-slate-500 dark:text-slate-400">
        <ol className="flex items-center gap-2">
          <li><Link to="/" className="hover:text-primary">Home</Link></li>
          <li>/</li>
          <li><Link to="/products" className="hover:text-primary">Products</Link></li>
          <li>/</li>
          <li><Link to={`/products?category=${product.category}`} className="hover:text-primary">{product.category}</Link></li>
          <li>/</li>
          <li className="font-medium text-slate-900 dark:text-white truncate">{product.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
            <img 
              src={product.images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, i) => (
              <button 
                key={i}
                onClick={() => setActiveImage(i)}
                className={cn(
                  "aspect-square rounded-lg overflow-hidden border-2 transition-all",
                  activeImage === i ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                )}
              >
                <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link to={`/vendor/store/${product.vendorId}`} className="text-sm font-bold text-primary hover:underline">
                {product.vendorName}
              </Link>
              <span className="text-slate-300">|</span>
              <div className="flex items-center text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="ml-1 text-sm font-bold text-slate-700 dark:text-slate-300">{product.rating}</span>
                <span className="ml-1 text-xs text-slate-400">({product.reviewCount} reviews)</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">{product.name}</h1>
            
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">${product.price}</span>
              {product.originalPrice && (
                <span className="text-xl text-slate-400 line-through">${product.originalPrice}</span>
              )}
              {product.originalPrice && (
                <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-bold rounded">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                </span>
              )}
            </div>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Stock Warning */}
          {product.stock < 5 && (
            <div className="flex items-center gap-2 p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800 rounded-lg text-orange-800 dark:text-orange-400 text-sm font-medium">
              <AlertTriangle className="w-4 h-4" />
              Only {product.stock} left in stock - order soon!
            </div>
          )}

          {/* Options */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-6">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Quantity</label>
                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-bold text-slate-900 dark:text-white">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">&nbsp;</label>
                <button 
                  onClick={() => addToCart(product, quantity)}
                  className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" /> Add to Cart
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 btn-secondary py-2.5 flex items-center justify-center gap-2">
                <Heart className="w-4 h-4" /> Wishlist
              </button>
              <button className="flex-1 btn-secondary py-2.5 flex items-center justify-center gap-2">
                <ArrowRightLeft className="w-4 h-4" /> Compare
              </button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck className="w-6 h-6 text-primary" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Secure Transaction</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <Truck className="w-6 h-6 text-primary" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RotateCcw className="w-6 h-6 text-primary" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">30-Day Returns</span>
            </div>
          </div>

          {/* Vendor Info Card */}
          <div className="card p-4 bg-slate-50 dark:bg-slate-800/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img src={vendor.logo} alt={vendor.name} className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-700" />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{vendor.name}</h4>
                  <div className="flex items-center text-amber-500 text-xs">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="ml-1 font-bold">{vendor.rating} Vendor Rating</span>
                  </div>
                </div>
              </div>
              <Link to={`/vendor/store/${vendor.id}`} className="text-xs font-bold text-primary hover:underline">
                Visit Store
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {vendor.isTopSeller && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded uppercase">
                  <Zap className="w-3 h-3" /> Top Seller
                </span>
              )}
              {vendor.isFastShipper && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded uppercase">
                  <Truck className="w-3 h-3" /> Fast Shipper
                </span>
              )}
              {vendor.isHighlyRated && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded uppercase">
                  <CheckCircle2 className="w-3 h-3" /> Highly Rated
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mb-16">
        <div className="flex border-b border-slate-200 dark:border-slate-800 mb-8">
          {['Description', 'Specifications', 'Reviews'].map((tab, i) => (
            <button 
              key={tab}
              className={cn(
                "px-6 py-3 text-sm font-bold uppercase tracking-wider border-b-2 transition-colors",
                i === 0 ? "border-primary text-primary" : "border-transparent text-slate-400 hover:text-slate-600"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="max-w-3xl space-y-6">
          <p className="text-slate-600 dark:text-slate-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <ul className="space-y-2">
            {[
              { label: 'Brand', value: product.brand },
              { label: 'Material', value: product.material || 'N/A' },
              { label: 'Category', value: product.category },
              { label: 'Stock Status', value: product.stock > 0 ? 'In Stock' : 'Out of Stock' },
            ].map((spec) => (
              <li key={spec.label} className="flex py-2 border-b border-slate-100 dark:border-slate-800">
                <span className="w-32 text-sm font-bold text-slate-400 uppercase">{spec.label}</span>
                <span className="text-sm text-slate-900 dark:text-white">{spec.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommended Products */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Recommended for You</h2>
          <Link to="/products" className="text-primary font-semibold flex items-center gap-1 hover:underline">
            View More <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
