import React from 'react';
import { motion } from 'framer-motion';

const CountdownTimer = () => {
  // Placeholder countdown (static) – replace with real timer later
  return (
    <motion.div className="p-4 text-center text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-2xl font-bold">Deal ends in: 00:00:00</h2>
    </motion.div>
  );
};

export default CountdownTimer;
