import React from "react";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const OurPromise = () => (
  <motion.section
    className="glass p-8 max-w-4xl mx-auto my-12 text-center"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={fadeIn}
  >
    <h2 className="text-3xl font-bold text-premium-gold mb-4">Our Commitment</h2>
    <p className="text-lg text-white">
      At MTECH Supreme we promise authentic, premium products, fast delivery, and world‑class support. Our mission is to bring you the latest technology with confidence and convenience.
    </p>
  </motion.section>
);

export default OurPromise;
