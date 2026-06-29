import React from "react";

const FAQ = () => (
  <section className="bg-gray-800 text-white py-20 text-center">
    <h2 className="text-4xl font-bold mb-6">Frequently Asked Questions</h2>
    <div className="max-w-3xl mx-auto space-y-4 text-left">
      <details className="bg-gray-900 rounded p-4">
        <summary className="cursor-pointer font-semibold">What is your return policy?</summary>
        <p className="mt-2">We accept returns within 30 days of purchase with a receipt.</p>
      </details>
      <details className="bg-gray-900 rounded p-4">
        <summary className="cursor-pointer font-semibold">Do you ship internationally?</summary>
        <p className="mt-2">Yes, we ship to most countries worldwide.</p>
      </details>
    </div>
  </section>
);

export default FAQ;
