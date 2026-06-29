import React from 'react';
import { motion } from 'framer-motion';

export default function CategoryTabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'mobile', label: 'Mobile', icon: '📱' },
    { id: 'laptop', label: 'Laptop', icon: '💻' },
    { id: 'watch', label: 'Smart Watches', icon: '⌚' }
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    
    // Smooth scroll to the target category container on the page
    const element = document.getElementById(`${tabId}-category-section`);
    if (element) {
      const offset = 120; // offset for the sticky header / navigation bar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="w-full flex justify-center sticky top-[80px] z-40 bg-black/80 backdrop-blur-md py-6 border-b border-white/5">
      <div className="flex bg-white/5 border border-white/10 rounded-full p-1.5 max-w-lg w-full mx-4 shadow-2xl relative">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`relative flex-1 flex items-center justify-center gap-2 py-3 text-sm md:text-base font-semibold rounded-full transition-colors duration-300 z-10 ${
                isActive ? 'text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              
              {isActive && (
                <motion.div
                  layoutId="activeCategoryTab"
                  className="absolute inset-0 bg-gradient-to-r from-[#E4B941] to-[#F7D87E] rounded-full -z-10 shadow-[0_0_20px_rgba(228,185,65,0.4)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
