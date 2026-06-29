import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function ProductCard({ product, onQuickView }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addItem } = useCart();
  const { showToast } = useToast();

  // Helper to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    const count = Math.round(rating || 5);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`w-4 h-4 ${i <= count ? 'text-[#E4B941]' : 'text-white/20'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group relative flex flex-col bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-[#E4B941]/60 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500"
    >
      {/* Dynamic Overlay Shadow on Hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#E4B941]/0 via-transparent to-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Image & Top Badges */}
      <div className="relative h-64 overflow-hidden bg-black/40 flex items-center justify-center p-6">
        {/* Discount Badge */}
        {product.discount && (
          <div className="absolute top-4 left-4 z-20 px-3 py-1 text-[11px] font-bold tracking-wider uppercase bg-gradient-to-r from-[#E4B941] to-[#F7D87E] text-black rounded-full shadow-lg">
            {product.discount}
          </div>
        )}

        {/* Action Buttons Overlay */}
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
          {/* Wishlist Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsWishlisted(!isWishlisted)}
            className={`p-2.5 rounded-full border backdrop-blur-md transition-all duration-300 ${
              isWishlisted
                ? 'bg-[#E4B941] border-[#E4B941] text-black shadow-[0_0_15px_#E4B941]'
                : 'bg-black/60 border-white/10 text-white hover:text-[#E4B941] hover:border-[#E4B941]/40'
            }`}
          >
            <svg className="w-4.5 h-4.5" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </motion.button>

          {/* Quick View Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onQuickView(product)}
            className="p-2.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-md text-white hover:text-[#E4B941] hover:border-[#E4B941]/40 transition-all duration-300"
          >
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </motion.button>
        </div>

        {/* Product Image */}
        <motion.img
          src={product.img}
          alt={product.name}
          className="max-h-full max-w-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)]"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Product Information */}
      <div className="flex-1 p-6 flex flex-col justify-between relative z-10 bg-black/25">
        <div>
          {/* Brand Name */}
          <span className="text-[11px] font-bold text-[#E4B941] tracking-widest uppercase mb-1 block">
            {product.brand}
          </span>
          {/* Product Name */}
          <h3 className="text-lg md:text-xl font-bold text-white tracking-tight mb-2 group-hover:text-[#E4B941] transition-colors duration-300">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-4">
            <div className="flex">{renderStars(product.rating)}</div>
            {product.rating && (
              <span className="text-xs text-white/40 ml-1">({product.rating})</span>
            )}
          </div>

          {/* Specifications (Laptops / Watches list specs) */}
          {product.specs && (
            <div className="space-y-1.5 mb-4 border-t border-white/5 pt-3">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center text-xs">
                  <span className="text-white/40 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <span className="text-white/70 font-semibold truncate max-w-[160px]">{value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Area: Price & Action */}
        <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between gap-4">
          {/* Prices */}
          <div className="flex flex-col">
            {product.oldPrice && (
              <span className="text-xs text-white/30 line-through font-medium">
                ₹{(product.oldPrice * 100).toLocaleString('en-IN')}
              </span>
            )}
            <span className="text-lg md:text-xl font-[850] text-white">
              ₹{(product.price * 100).toLocaleString('en-IN')}
            </span>
          </div>

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              addItem({ id: product.id, name: product.name, brand: product.brand, price: product.price, img: product.img });
              showToast('Product Added Successfully');
            }}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#E4B941] to-[#D4AF37] hover:from-[#F7D87E] hover:to-[#E4B941] text-black font-bold text-sm rounded-xl transition-all duration-300 shadow-[0_4px_12px_rgba(228,185,65,0.2)] hover:shadow-[0_4px_20px_rgba(228,185,65,0.45)] hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
