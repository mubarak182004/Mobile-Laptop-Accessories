import React from "react";
import { motion } from "framer-motion";
import watchImg from "../assets/smartwatch_product_only.png";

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
    img: watchImg,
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
              className="group relative bg-black rounded-3xl border border-gray-700 overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(228,185,65,0.18)] hover:border-[#E4B941]"
              whileHover={{ y: -12, scale: 1.03, boxShadow: "0 20px 50px rgba(228,185,65,0.18)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              variants={sectionVariant}
              custom={idx + 3}
            >
              <div className="relative h-64 overflow-hidden rounded-t-3xl">
                <motion.img
                  src={cat.img}
                  alt={cat.title}
                  className="object-cover w-full h-full"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl md:text-3xl font-semibold text-white mb-2 transition-colors duration-300 group-hover:text-[#E4B941]">
                  {cat.title}
                </h3>
                <p className="text-sm md:text-base text-gray-400 mb-4 transition-colors duration-300 group-hover:text-gray-300">
                  {cat.description}
                </p>
                <motion.button
                  className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#E4B941] to-[#D4AF37] text-white font-medium rounded-full transition-transform duration-300 hover:scale-105 shadow-[0_0_12px_#E4B941]"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 1 }}
                >
                  Explore Collection
                  <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
