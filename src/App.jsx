import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import heroImg from './assets/showroom.jpg';
import './App.css';
import logo from "./assets/MTectSupremelogo.png";
import ShopByCategory from "./components/ShopByCategory.jsx";
import Products from "./components/Products.jsx";
import Deals from "./components/Deals.jsx";
import ContactUs from "./components/ContactUs.jsx";
import AboutUs from "./components/AboutUs.jsx";
import { useCart } from './context/CartContext.jsx';

// SVG Icons

const UserIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
);
const CartIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
);

function App() {
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      if (hash === 'products') {
        setCurrentView('products');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === 'deals') {
        setCurrentView('deals');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === 'about') {
        setCurrentView('about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === 'contact') {
        setCurrentView('contact');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCurrentView('home');
        if (hash === 'categories') {
          setTimeout(() => {
            const elem = document.getElementById('shop-by-category');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        } else if (hash === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="w-full min-h-screen bg-black">
      {/* Navigation Bar */}
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="fixed top-0 left-0 w-full h-[80px] z-50 flex items-center justify-between px-6 md:px-12 bg-black/40 backdrop-blur-md border-b border-white/10"
      >
        {/* Left Side: Logo */}
        <div className="flex items-center gap-4">
          <img src={logo} alt="MTECH Supreme Logo" className="h-10 w-10 md:h-12 md:w-12 lg:h-16 lg:w-16 object-contain" />
          <span className="text-white font-bold text-xl tracking-wide">MTECH Supreme</span>
        </div>

        {/* Center: Navigation Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {['Home', 'Products', 'Categories', 'Deals', 'About Us', 'Contact'].map((item) => {
            const linkHash = item.toLowerCase().replace(' ', '-');
            const isActive = (currentView === 'products' && linkHash === 'products') || 
                             (currentView === 'home' && linkHash === 'home' && window.location.hash !== '#categories') ||
                             (currentView === 'home' && linkHash === 'categories' && window.location.hash === '#categories') ||
                             (currentView === 'about' && linkHash === 'about-us');

            // For About Us, use explicit hash "about"
            const hrefHash = linkHash === 'about-us' ? '#about' : `#${linkHash}`;
            return (
              <a 
                key={item} 
                href={hrefHash} 
                className={`text-sm font-medium transition-colors duration-300 hover:text-[#D4AF37] ${isActive ? 'text-[#D4AF37]' : 'text-white'}`}
              >
                {item}
              </a>
            );
          })}
        </div>

        {/* Right Side: Icons */}
        <div className="flex items-center gap-6 text-white">
          <button className="hover:text-[#D4AF37] transition-colors"><UserIcon /></button>
          <button className="relative hover:text-[#D4AF37] transition-colors">
            <CartIcon />
            {/* Gold Notification Badge */}
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#D4AF37] border-2 border-black text-[9px] font-bold text-black">
              2
            </span>
          </button>
        </div>
      </motion.nav>

      {/* View Wrapper with Page Fade Transitions */}
      <AnimatePresence mode="wait">
        {currentView === 'products' ? (
          <motion.div
            key="products-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <Products />
          </motion.div>
        ) : currentView === 'deals' ? (
          <motion.div
            key="deals-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <Deals />
          </motion.div>
        ) : currentView === 'contact' ? (
          <motion.div
            key="contact-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <ContactUs />
          </motion.div>
        ) : currentView === 'about' ? (
          <motion.div
            key="about-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            <AboutUs />
          </motion.div>
        ) : (
          <motion.div
            key="home-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            {/* Hero Section */}
            <motion.section 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              id="home" 
              className="relative flex items-center justify-center min-h-screen w-full overflow-hidden pt-[80px]"
              style={{
                background: `linear-gradient(90deg, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.30) 70%, rgba(0,0,0,0.10) 100%), url(${heroImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                className="w-full max-w-4xl mx-auto px-6 flex flex-col items-center gap-6 relative z-10 text-center"
              >
                {/* Badge */}
                <div className="flex justify-center items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/60 bg-black/50 backdrop-blur-sm w-fit mx-auto">
                  <svg className="w-4 h-4 text-[#D4AF37]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-medium text-white tracking-wide">Premium Mobile & Laptop Accessories</span>
                </div>

                {/* Heading */}
                <h1 className="text-4xl md:text-5xl lg:text-[56px] font-[800] text-white leading-[1.1] text-center">
                  Upgrade Your Digital Lifestyle<br/>
                  With Premium Accessories
                </h1>

                {/* Description */}
                <p className="text-[#E5E7EB] font-medium text-base md:text-lg leading-relaxed text-center max-w-2xl">
                  Discover our curated collection of high-end accessories designed to elevate your everyday tech experience. Superior quality, unmatched style.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap justify-center items-center gap-6 mt-4 w-full">
                  <a href="#products" className="flex items-center justify-center gap-2 px-8 py-4 bg-[#D4AF37] hover:bg-[#F3E5AB] text-black font-semibold rounded-lg transition-all duration-300 w-full sm:w-auto hover:-translate-y-1 hover:shadow-lg hover:shadow-[#D4AF37]/30">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Shop Now
                  </a>
                  <a href="#products" className="flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white text-white font-semibold rounded-lg backdrop-blur-md transition-all duration-300 w-full sm:w-auto hover:-translate-y-1 hover:shadow-lg hover:shadow-white/10">
                    Explore Collection
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            </motion.section>
            {/* Shop By Category Section */}
            <ShopByCategory />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
