import React from "react";
import { motion } from "framer-motion";

// Placeholder brand logos (could be replaced with actual SVGs later)
const brands = [
  "Apple",
  "Samsung",
  "Vivo",
  "OPPO",
  "Redmi",
  "Realme",
  "Dell",
  "HP",
  "ASUS",
  "Garmin",
  "Amazfit",
];

const brandVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const TrustedBrands = () => (
  <section className="py-20 bg-matte-black text-white" id="trusted-brands">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-premium-gold mb-12">
        Trusted Brands
      </h2>
      <motion.div
        className="grid gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 items-center justify-center"
        variants={brandVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {brands.map((brand) => (
          <div
            key={brand}
            className="glass flex items-center justify-center h-20 rounded"
          >
            <span className="text-sm text-premium-gold font-medium">
              {brand}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default TrustedBrands;
