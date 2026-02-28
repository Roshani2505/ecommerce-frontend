import React from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import API from "../services/api"; // ✅ correct

export default function ProductCard({ product, onQuickView }) {

  // ✅ FIXED ADD TO CART
  const handleAddToCart = async () => {
    try {
      await API.post("/cart", {   // 🔥 IMPORTANT FIX
        productId: product.id,
        quantity: 1
      });

      alert("Added to cart ✅");

    } catch (err) {
  console.error("FULL ERROR:", err);
  console.log("SERVER:", err.response?.data);
  alert(err.response?.data?.message || "Error adding to cart");
}
  };

  const getBadgeColor = (badge) => {
    switch (badge.toLowerCase()) {
      case 'best seller': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'new arrival': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'on sale': return 'bg-red-100 text-red-800 border-red-200';
      case 'low stock': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'top rated': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <motion.div className="card group relative flex flex-col h-full">

      {/* Badges */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
        {product.badges?.map((badge) => (
          <span key={badge} className={cn(
            "text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider",
            getBadgeColor(badge)
          )}>
            {badge}
          </span>
        ))}
      </div>

      {/* Wishlist */}
      <button className="absolute top-2 right-2 z-10 p-1.5 bg-white rounded-full">
        <Heart className="w-4 h-4" />
      </button>

      {/* 🔥 FIXED IMAGE */}
      <Link to={`/product/${product.id}`} className="aspect-square bg-slate-100">
        <img 
          src={
            product.images?.[0] ||
            product.image ||
            "https://via.placeholder.com/300"
          }
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">

        <h3 className="text-sm font-semibold">
          {product.name}
        </h3>

        <div className="mt-auto">

          <div className="flex items-center gap-1 mb-2">
            <Star className="w-3 h-3" />
            <span>{product.rating || 4}</span>
          </div>

          <div className="flex justify-between items-center">

            <span className="font-bold">
              ₹{product.price}
            </span>

            {/* 🔥 ADD TO CART BUTTON */}
            <button 
              onClick={handleAddToCart}
              className="p-2 bg-slate-100 rounded hover:bg-primary hover:text-white"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>

          </div>
        </div>
      </div>
    </motion.div>
  );
}