import React from 'react';

const Newsletter = () => {
  return (
    <section className="py-12 bg-black/30 backdrop-blur-sm text-center text-white">
      <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
      <p className="mb-4">Subscribe to our newsletter for the latest deals.</p>
      <form className="flex justify-center gap-2">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-2 rounded-md bg-black/50 text-white placeholder-gray-400 focus:outline-none"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-[#E4B941] text-black font-semibold rounded-md hover:bg-[#D4AF37] transition"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default Newsletter;
