import React from "react";
import { motion } from "framer-motion";

const AboutHero = () => {
  const container = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative h-screen bg-gradient-to-b from-matte-black via-black to-black overflow-hidden">
      {/* Background overlay with subtle gold light streaks */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(228,185,65,0.15),transparent)]" />
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center h-full text-center p-6"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-premium-gold mb-4">
          About MTECH Supreme
        </h1>
        <h2 className="text-xl md:text-2xl text-white mb-6">
          Your Trusted Destination for Premium Electronics
        </h2>
        <p className="max-w-2xl mx-auto text-white/80 mb-8">
          Discover the latest smartphones, laptops, smart watches, and accessories from the world's leading brands. At MTECH Supreme, we are committed to delivering genuine products, competitive pricing, and a seamless shopping experience.
        </p>
        <div className="flex gap-4">
          <a
            href="#products"
            className="px-6 py-2 bg-premium-gold text-matte-black font-medium rounded-full hover:shadow-lg transition-shadow"
          >
            Shop Now
          </a>
          <a
            href="#contact"
            className="px-6 py-2 border border-premium-gold text-premium-gold font-medium rounded-full hover:bg-premium-gold hover:text-matte-black transition-colors"
          >
            Contact Us
          </a>
        </div>
      </motion.div>
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 glass" />
    </section>
  );
};

export default AboutHero;
