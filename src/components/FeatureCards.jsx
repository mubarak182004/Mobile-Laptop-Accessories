import React from "react";

const FeatureCards = () => {
  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="p-6 bg-black/30 backdrop-blur-md rounded-xl border border-[#D4AF37]/30 text-center">
          <h3 className="text-xl font-bold text-[#E4B941] mb-2">Free Shipping</h3>
          <p className="text-gray-300">On orders over ₹5,000</p>
        </div>
        <div className="p-6 bg-black/30 backdrop-blur-md rounded-xl border border-[#D4AF37]/30 text-center">
          <h3 className="text-xl font-bold text-[#E4B941] mb-2">24/7 Support</h3>
          <p className="text-gray-300">We are here to help</p>
        </div>
        <div className="p-6 bg-black/30 backdrop-blur-md rounded-xl border border-[#D4AF37]/30 text-center">
          <h3 className="text-xl font-bold text-[#E4B941] mb-2">Secure Payments</h3>
          <p className="text-gray-300">All major cards accepted</p>
        </div>
        <div className="p-6 bg-black/30 backdrop-blur-md rounded-xl border border-[#D4AF37]/30 text-center">
          <h3 className="text-xl font-bold text-[#E4B941] mb-2">Premium Warranty</h3>
          <p className="text-gray-300">2‑year coverage</p>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
