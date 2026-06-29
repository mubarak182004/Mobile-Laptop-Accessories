import React from 'react';
import { motion } from 'framer-motion';

const DealsHero = () => {
  return (
    <section className="relative w-full min-h-[70vh] flex items-center justify-center bg-black bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-[#1a1a1a] to-black opacity-70"></div>
      {/* Content */}
      <motion.div
        className="relative z-10 text-center text-white p-6"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="inline-block bg-black/50 backdrop-blur-sm border border-[#D4AF37]/30 px-4 py-1 rounded-full mb-4 text-sm font-medium">
          🔥 MEGA DEALS
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          Save up to <span className="text-[#E4B941]">50% OFF</span> on Premium Electronics
        </h1>
        <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
          Discover exclusive discounts on smartphones, laptops, smart watches, and accessories.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-[#E4B941] to-[#D4AF37] text-black font-semibold rounded-full shadow-lg hover:shadow-xl transition"
          >
            Shop Deals
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-black/30 backdrop-blur-sm border border-[#D4AF37] text-[#D4AF37] font-semibold rounded-full hover:bg-black/50 transition"
          >
            Explore Collection
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default DealsHero;
