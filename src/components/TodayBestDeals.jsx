import React from 'react';
import { motion } from 'framer-motion';

const TodayBestDeals = () => {
  return (
    <section className="py-8 text-center text-white bg-black/30 backdrop-blur-sm">
      <motion.h2 initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.6}} className="text-2xl font-bold mb-4">
        Today’s Best Deals
      </motion.h2>
      <div className="text-lg">Placeholder for top deals.</div>
    </section>
  );
};

export default TodayBestDeals;
