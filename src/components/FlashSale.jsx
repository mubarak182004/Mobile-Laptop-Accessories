import React from 'react';
import { motion } from 'framer-motion';

const FlashSale = () => {
  return (
    <section className="py-8 text-center text-white bg-black/30 backdrop-blur-sm">
      <motion.h2 initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.6}} className="text-2xl font-bold mb-4">
        Flash Sale
      </motion.h2>
      <div className="text-xl">Featured flash sale product goes here.</div>
    </section>
  );
};

export default FlashSale;
