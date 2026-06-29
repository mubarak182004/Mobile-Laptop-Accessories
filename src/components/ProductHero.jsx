import React from 'react';
import { motion } from 'framer-motion';

export default function ProductHero() {
  return (
    <section className="relative w-full overflow-hidden bg-black py-20 lg:py-28 pt-[120px] md:pt-[140px] flex items-center justify-center border-b border-white/5">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(228,185,65,0.15),transparent_40%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.03),transparent_30%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E4B941]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Gold Light Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E4B941]/30 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-6 text-center z-10 flex flex-col items-center gap-6">
        {/* Animated Accent Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex justify-center items-center gap-2 px-4 py-1.5 rounded-full border border-[#E4B941]/40 bg-black/60 backdrop-blur-sm w-fit mx-auto"
        >
          <span className="w-2 h-2 rounded-full bg-[#E4B941] animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-white">MTECH Supreme Showcase</span>
        </motion.div>

        {/* Animated Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="text-4xl md:text-5xl lg:text-[64px] font-[800] text-white tracking-tight leading-none"
        >
          Premium <span className="bg-gradient-to-r from-[#E4B941] to-[#F7D87E] bg-clip-text text-transparent">Products</span>
        </motion.h1>

        {/* Animated Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-[#BDBDBD] font-medium text-base md:text-lg lg:text-xl max-w-2xl leading-relaxed"
        >
          Explore our collection of premium Mobile Phones, Laptops, and Smart Watches from the world's leading brands.
        </motion.p>
      </div>
    </section>
  );
}
