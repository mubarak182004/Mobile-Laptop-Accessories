import React from "react";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Smartphones",
    description: "Latest Android and iPhone models from trusted brands.",
    brands: ["Apple", "Samsung", "Vivo", "OPPO", "Redmi", "Realme"],
    icon: (
      <svg className="w-8 h-8 text-premium-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 7h14M5 11h14M5 15h14M5 19h14" /></svg>
    ),
  },
  {
    title: "Laptops",
    description: "Business, Gaming, Student, and Professional laptops.",
    brands: ["Apple", "ASUS", "Dell", "HP"],
    icon: (
      <svg className="w-8 h-8 text-premium-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" /></svg>
    ),
  },
  {
    title: "Smart Watches",
    description: "Modern smart watches for fitness, productivity, and everyday life.",
    brands: ["Apple Watch", "Samsung", "Garmin", "Amazfit"],
    icon: (
      <svg className="w-8 h-8 text-premium-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" /></svg>
    ),
  },
  {
    title: "Accessories",
    description: "Complete your setup with quality accessories.",
    brands: ["Chargers", "Earbuds", "Power Banks", "Laptop Bags", "Mouse", "Keyboards", "Mobile Cases"],
    icon: (
      <svg className="w-8 h-8 text-premium-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6" /></svg>
    ),
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const WhatWeOffer = () => (
  <section className="py-20 bg-matte-black text-white" id="what-we-offer">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center text-premium-gold mb-12">
        What We Offer
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, idx) => (
          <motion.div
            key={card.title}
            className="glass p-6 flex flex-col items-center text-center"
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {card.icon}
            <h3 className="mt-4 text-xl font-semibold text-premium-gold">
              {card.title}
            </h3>
            <p className="mt-2 text-sm text-white/70">{card.description}</p>
            <p className="mt-2 text-xs text-white/50">
              Brands: {card.brands.join(", ")}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhatWeOffer;
