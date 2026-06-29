import React from "react";
import { motion } from "framer-motion";

const categories = [
  {
    id: "mobile",
    title: "Mobile",
    description: "Cases, Chargers, Power Banks, Earbuds & More",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "laptop",
    title: "Laptop",
    description: "Bags, Mouse, Keyboard, Cooling Pads & More",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "watch",
    title: "Smart Watches",
    description: "Premium Smart Watches & Accessories",
    img: "file:///C:/Users/mubar/.gemini/antigravity-ide/brain/35dba240-ed48-48ac-ae13-48c2d3f2c01/smartwatch_vertical_card_1782564558035.png",
  },
];

const sectionVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" },
  }),
};

export default function ShopByCategory() {
  return (
    <section className="relative w-full overflow-hidden bg-black py-16" id="shop-by-category">
      {/* Header */}
      <motion.div
        className="max-w-4xl mx-auto text-center px-4"
        variants={sectionVariant}
        initial="hidden"
        animate="visible"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Shop by Category</h2>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
          Discover premium accessories carefully selected for your everyday digital lifestyle.
        </p>
      </motion.div>

      {/* Cards Grid */}
      <motion.div
        className="mt-12 max-w-6xl mx-auto px-4 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        animate="visible"
        variants={sectionVariant}
        custom={2}
      >
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.id}
            className="group relative bg-white/5 backdrop-blur-xl border border-white/20 rounded-3xl shadow-lg overflow-hidden group-hover:border-[#E4B941]"
            whileHover={{
              scale: 1.03,
              boxShadow: "0 25px 45px rgba(228,185,65,0.35)"
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            variants={sectionVariant}
            custom={idx + 3}
          >
            <div className="relative h-64 overflow-hidden">
              <motion.img
                src={cat.img}
                alt={cat.title}
                className="object-cover w-full h-full"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="p-6 text-center">
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-2">{cat.title}</h3>
              <p className="text-sm md:text-base text-white/70 mb-4">{cat.description}</p>
              <motion.button
                className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#E4B941] to-[#D4AF37] text-white font-medium rounded-full transition-all duration-300 hover:scale-105 shadow-[0_0_12px_#E4B941] group-hover:shadow-lg group-hover:shadow-[#E4B941]/50"
                whileHover={{ y: -2 }}
                whileTap={{ y: 1 }}
              >
                Explore Collection
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-[#E4B941] to-[#D4AF37] opacity-0 transition-opacity duration-300 group-hover:opacity-50 pointer-events-none" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
