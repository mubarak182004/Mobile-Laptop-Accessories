import React from 'react';

const CouponSection = () => {
  return (
    <section className="py-8 text-center bg-black/30 backdrop-blur-sm text-white">
      <h2 className="text-2xl font-bold mb-4">Special Coupon</h2>
      <p>Use code <span className="bg-gold text-black px-2 py-1 rounded">MTECH2024</span> for extra discount!</p>
    </section>
  );
};

export default CouponSection;
