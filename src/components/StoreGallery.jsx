import React from "react";
import { motion } from "framer-motion";

// Placeholder images array – replace with real images later
const placeholderImages = Array.from({ length: 6 }, (_, i) => `https://via.placeholder.com/400x300?text=Gallery+${i + 1}`);

const imageVariant = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

const StoreGallery = () => (
  <section className="py-20 bg-matte-black text-white" id="store-gallery">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-premium-gold mb-12">
        Store Gallery
      </h2>
      <motion.div
        className="grid gap-6 sm:grid-cols-2 md:grid-cols-3"
        variants={imageVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {placeholderImages.map((src, idx) => (
          <div key={idx} className="overflow-hidden rounded-lg shadow-lg glass">
            <img src={src} alt={`Gallery ${idx + 1}`} className="w-full h-auto transform hover:scale-105 transition" />
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default StoreGallery;
