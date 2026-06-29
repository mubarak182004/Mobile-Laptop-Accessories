import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Component Imports
import ProductHero from './ProductHero.jsx';
import CategoryTabs from './CategoryTabs.jsx';
import ProductCard from './ProductCard.jsx';

// Asset Imports
import iphone15Img from "../assets/iphone15.png";
import iphone16Img from "../assets/iphone17.jpg";
import iphone16ProImg from "../assets/iphonepro16series.jpg";
import iphone16ProMaxImg from "../assets/iphone14promax.jpg";
import macbookAirImg from "../assets/MacBook Air.jpg";
import macbookNeoImg from "../assets/MacBookNeo.jpg";
import macbookProImg from "../assets/MacBook Pro 14.jpg";
import watchImg from "../assets/smartwatch_product_only.png";
import vivoV40Pro from "../assets/images/products/mobile/vivo-v40-pro.png";
import redmiNote14ProImg from "../assets/images/products/mobile/redmi-note-14-pro.png";



import oppoReno14ProImg from "../assets/images/products/mobile/oppo-reno-14-pro.png";
import oppoF29ProImg from "../assets/images/products/mobile/oppo-f29-pro.png";

// Product Data
const productsData = [
  // ==================== MOBILE PRODUCTS ====================
  // Vivo
  {
    id: 'm1',
    category: 'mobile',
    brand: 'Vivo',
    name: 'Vivo V50',
    rating: 4.8,
    price: 649,
    oldPrice: 699,
    discount: '7% OFF',
    img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.78" AMOLED', processor: 'Dimensity 9300', battery: '5000 mAh', camera: '50MP Tri-Camera' }
  },
  {
    id: 'm2',
    category: 'mobile',
    brand: 'Vivo',
    name: 'Vivo X200',
    rating: 4.9,
    price: 899,
    oldPrice: 999,
    discount: '10% OFF',
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.8" 120Hz LTPO', processor: 'Snapdragon 8 Gen 4', battery: '5500 mAh', camera: '200MP Quad-Camera' }
  },
  {
    id: 'm3',
    category: 'mobile',
    brand: 'Vivo',
    name: 'Vivo V40 Pro',
    rating: 4.7,
    price: 549,
    oldPrice: 599,
    discount: '8% OFF',
    img: vivoV40Pro,
    specs: { display: '6.67" AMOLED', processor: 'Dimensity 8200', battery: '4800 mAh', camera: '50MP Dual-Camera' }
  },
  {
    id: 'm4',
    category: 'mobile',
    brand: 'Vivo',
    name: 'Vivo T4 5G',
    rating: 4.5,
    price: 329,
    oldPrice: 349,
    discount: '6% OFF',
    img: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.55" LCD', processor: 'Snapdragon 695', battery: '5000 mAh', camera: '64MP Main' }
  },
  // iPhone
  {
    id: 'm5',
    category: 'mobile',
    brand: 'iPhone',
    name: 'iPhone 16 Pro Max',
    rating: 5.0,
    price: 1199,
    oldPrice: 1299,
    discount: 'Save $100',
    img: iphone16ProMaxImg,
    specs: { display: '6.9" Super Retina', processor: 'A18 Pro', battery: '4685 mAh', camera: '48MP Fusion Tele' }
  },
  {
    id: 'm6',
    category: 'mobile',
    brand: 'iPhone',
    name: 'iPhone 16 Pro',
    rating: 4.9,
    price: 999,
    img: iphone16ProImg,
    specs: { display: '6.3" Super Retina', processor: 'A18 Pro', battery: '3582 mAh', camera: '48MP Tri-Camera' }
  },
  {
    id: 'm7',
    category: 'mobile',
    brand: 'iPhone',
    name: 'iPhone 16',
    rating: 4.8,
    price: 799,
    oldPrice: 849,
    discount: '6% OFF',
    img: iphone16Img,
    specs: { display: '6.1" Super Retina', processor: 'A18 Bionic', battery: '3561 mAh', camera: '48MP Dual' }
  },
  {
    id: 'm8',
    category: 'mobile',
    brand: 'iPhone',
    name: 'iPhone 15',
    rating: 4.7,
    price: 699,
    oldPrice: 799,
    discount: '12% OFF',
    img: iphone15Img,
    specs: { display: '6.1" OLED Display', processor: 'A16 Bionic', battery: '3349 mAh', camera: '48MP Main' }
  },
  // Redmi
  {
    id: 'm9',
    category: 'mobile',
    brand: 'Redmi',
    name: 'Redmi Note 14 Pro+',
    rating: 4.8,
    price: 429,
    oldPrice: 479,
    discount: '10% OFF',
    img: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.67" 1.5K AMOLED', processor: 'Dimensity 7300-Ultra', battery: '6200 mAh', camera: '50MP OIS' }
  },
  {
    id: 'm10',
    category: 'mobile',
    brand: 'Redmi',
    name: 'Redmi Note 14 Pro',
    rating: 4.6,
    price: 349,
    img: redmiNote14ProImg,
    specs: { display: '6.67" AMOLED', processor: 'Snapdragon 7s Gen 3', battery: '5500 mAh', camera: '50MP Main' }
  },
  {
    id: 'm11',
    category: 'mobile',
    brand: 'Redmi',
    name: 'Redmi Note 14',
    rating: 4.4,
    price: 249,
    oldPrice: 279,
    discount: '11% OFF',
    img: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.67" OLED', processor: 'Dimensity 7025-Ultra', battery: '5110 mAh', camera: '50MP Dual' }
  },
  {
    id: 'm12',
    category: 'mobile',
    brand: 'Redmi',
    name: 'Redmi 14C',
    rating: 4.2,
    price: 149,
    img: 'https://images.unsplash.com/photo-1570891836654-d4961a7b6929?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.88" 120Hz LCD', processor: 'Helio G81-Ultra', battery: '5160 mAh', camera: '50MP Main' }
  },
  // Realme
  {
    id: 'm13',
    category: 'mobile',
    brand: 'Realme',
    name: 'Realme GT 7',
    rating: 4.8,
    price: 799,
    oldPrice: 849,
    discount: '$50 Off',
    img: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.78" Eco2 OLED', processor: 'Snapdragon 8 Elite', battery: '6500 mAh', camera: '50MP Triple' }
  },
  {
    id: 'm14',
    category: 'mobile',
    brand: 'Realme',
    name: 'Realme GT 6',
    rating: 4.7,
    price: 599,
    img: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.78" 8T LTPO', processor: 'Snapdragon 8s Gen 3', battery: '5500 mAh', camera: '50MP Dual OIS' }
  },
  {
    id: 'm15',
    category: 'mobile',
    brand: 'Realme',
    name: 'Realme Narzo 80 Pro',
    rating: 4.5,
    price: 319,
    oldPrice: 359,
    discount: '11% OFF',
    img: 'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.7" curved AMOLED', processor: 'Dimensity 7050', battery: '5000 mAh', camera: '50MP' }
  },
  {
    id: 'm16',
    category: 'mobile',
    brand: 'Realme',
    name: 'Realme P3 Pro',
    rating: 4.3,
    price: 279,
    img: 'https://images.unsplash.com/photo-1565630916779-e303be97b6f5?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.67" 120Hz LCD', processor: 'Snapdragon 6 Gen 1', battery: '5000 mAh', camera: '50MP Triple' }
  },
  // OPPO
  {
    id: 'm17',
    category: 'mobile',
    brand: 'OPPO',
    name: 'OPPO Reno 14 Pro',
    rating: 4.8,
    price: 699,
    oldPrice: 749,
    discount: 'Save $50',
    img: oppoReno14ProImg,
    specs: { display: '6.7" OLED Quad-Curved', processor: 'Dimensity 9200+', battery: '5000 mAh', camera: '50MP Tri-OIS' }
  },
  {
    id: 'm18',
    category: 'mobile',
    brand: 'OPPO',
    name: 'OPPO Reno 14',
    rating: 4.6,
    price: 499,
    img: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.7" AMOLED', processor: 'Dimensity 8200', battery: '5000 mAh', camera: '50MP Dual' }
  },
  {
    id: 'm19',
    category: 'mobile',
    brand: 'OPPO',
    name: 'OPPO F29 Pro',
    rating: 4.5,
    price: 399,
    oldPrice: 429,
    discount: '7% OFF',
    img: oppoF29ProImg,
    specs: { display: '6.7" AMOLED 120Hz', processor: 'Snapdragon 7 Gen 3', battery: '5000 mAh', camera: '50MP Triple' }
  },
  {
    id: 'm20',
    category: 'mobile',
    brand: 'OPPO',
    name: 'OPPO A5 Pro',
    rating: 4.2,
    price: 229,
    img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80',
    specs: { display: '6.7" LCD Screen', processor: 'Dimensity 6300', battery: '5100 mAh', camera: '50MP Main' }
  },

  // ==================== LAPTOP PRODUCTS ====================
  // Apple MacBook
  {
    id: 'l1',
    category: 'laptop',
    brand: 'Apple MacBook',
    name: 'MacBook Air M4',
    rating: 4.9,
    price: 1099,
    oldPrice: 1199,
    discount: 'New Release',
    img: macbookAirImg,
    specs: { ram: '16GB Unified', storage: '256GB SSD', display: '13.6" Liquid Retina', cpu: 'Apple M4 Chip' }
  },
  {
    id: 'l2',
    category: 'laptop',
    brand: 'Apple MacBook',
    name: 'MacBook Air 15 M4',
    rating: 4.8,
    price: 1299,
    img: macbookNeoImg,
    specs: { ram: '16GB Unified', storage: '512GB SSD', display: '15.3" Liquid Retina', cpu: 'Apple M4 Chip' }
  },
  {
    id: 'l3',
    category: 'laptop',
    brand: 'Apple MacBook',
    name: 'MacBook Pro 14 M4 Pro',
    rating: 5.0,
    price: 1999,
    oldPrice: 2199,
    discount: '$200 OFF',
    img: macbookProImg,
    specs: { ram: '24GB Unified', storage: '512GB SSD', display: '14.2" Liquid Retina XDR', cpu: 'Apple M4 Pro' }
  },
  {
    id: 'l4',
    category: 'laptop',
    brand: 'Apple MacBook',
    name: 'MacBook Pro 16 M4 Max',
    rating: 5.0,
    price: 3499,
    img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '48GB Unified', storage: '1TB SSD', display: '16.2" Liquid Retina XDR', cpu: 'Apple M4 Max' }
  },
  // ASUS
  {
    id: 'l5',
    category: 'laptop',
    brand: 'ASUS',
    name: 'ASUS ROG Strix G16',
    rating: 4.8,
    price: 1399,
    oldPrice: 1499,
    discount: '7% OFF',
    img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '16GB DDR5', storage: '1TB PCIe SSD', display: '16" WQXGA 240Hz', cpu: 'Intel Core i9-14900HX' }
  },
  {
    id: 'l6',
    category: 'laptop',
    brand: 'ASUS',
    name: 'ASUS Zenbook 14 OLED',
    rating: 4.7,
    price: 949,
    img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '16GB LPDDR5X', storage: '1TB SSD', display: '14" 3K 120Hz OLED', cpu: 'Intel Core Ultra 7' }
  },
  {
    id: 'l7',
    category: 'laptop',
    brand: 'ASUS',
    name: 'ASUS Vivobook S15',
    rating: 4.5,
    price: 749,
    oldPrice: 799,
    discount: '$50 Off',
    img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '16GB LPDDR5X', storage: '512GB SSD', display: '15.6" 3K 120Hz OLED', cpu: 'Snapdragon X Plus' }
  },
  {
    id: 'l8',
    category: 'laptop',
    brand: 'ASUS',
    name: 'ASUS TUF Gaming A15',
    rating: 4.6,
    price: 999,
    img: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '16GB DDR5', storage: '512GB PCIe SSD', display: '15.6" FHD 144Hz', cpu: 'AMD Ryzen 7 7735HS' }
  },
  // Dell
  {
    id: 'l9',
    category: 'laptop',
    brand: 'Dell',
    name: 'Dell XPS 13',
    rating: 4.8,
    price: 1299,
    oldPrice: 1399,
    discount: 'Best Seller',
    img: 'https://images.unsplash.com/photo-1496181130204-7552cc1524e2?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '16GB LPDDR5X', storage: '512GB SSD', display: '13.4" InfinityEdge OLED', cpu: 'Intel Core Ultra 7' }
  },
  {
    id: 'l10',
    category: 'laptop',
    brand: 'Dell',
    name: 'Dell Inspiron 15',
    rating: 4.3,
    price: 549,
    img: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '8GB DDR4', storage: '512GB SSD', display: '15.6" FHD 120Hz', cpu: 'Intel Core i5-1335U' }
  },
  {
    id: 'l11',
    category: 'laptop',
    brand: 'Dell',
    name: 'Dell Latitude 7450',
    rating: 4.5,
    price: 1149,
    oldPrice: 1249,
    discount: 'Enterprise Gold',
    img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '16GB LPDDR5', storage: '512GB SSD', display: '14.0" WUXGA ComfortView', cpu: 'Intel Core Ultra 5' }
  },
  {
    id: 'l12',
    category: 'laptop',
    brand: 'Dell',
    name: 'Dell Alienware m16',
    rating: 4.9,
    price: 1899,
    img: 'https://images.unsplash.com/photo-1629131726617-6091278148b5?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '32GB DDR5', storage: '1TB SSD', display: '16" QHD+ 240Hz', cpu: 'AMD Ryzen 9 7845HX' }
  },
  // HP
  {
    id: 'l13',
    category: 'laptop',
    brand: 'HP',
    name: 'HP Spectre x360',
    rating: 4.8,
    price: 1449,
    oldPrice: 1599,
    discount: '10% OFF',
    img: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '16GB LPDDR5X', storage: '1TB SSD', display: '14" 2.8K OLED 120Hz Touch', cpu: 'Intel Core Ultra 7' }
  },
  {
    id: 'l14',
    category: 'laptop',
    brand: 'HP',
    name: 'HP Envy x360',
    rating: 4.6,
    price: 849,
    img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '16GB LPDDR5', storage: '512GB SSD', display: '15.6" FHD IPS Touch', cpu: 'AMD Ryzen 7 7730U' }
  },
  {
    id: 'l15',
    category: 'laptop',
    brand: 'HP',
    name: 'HP Pavilion 15',
    rating: 4.4,
    price: 649,
    oldPrice: 699,
    discount: '7% OFF',
    img: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '16GB DDR4', storage: '512GB SSD', display: '15.6" FHD IPS Micro-edge', cpu: 'Intel Core i7-1355U' }
  },
  {
    id: 'l16',
    category: 'laptop',
    brand: 'HP',
    name: 'HP Victus 16',
    rating: 4.5,
    price: 899,
    img: 'https://images.unsplash.com/photo-1602080858428-57174f9431cf?auto=format&fit=crop&w=600&q=80',
    specs: { ram: '16GB DDR5', storage: '512GB PCIe SSD', display: '16.1" FHD 144Hz', cpu: 'AMD Ryzen 5 7640HS' }
  },

  // ==================== SMART WATCH PRODUCTS ====================
  {
    id: 'w1',
    category: 'watch',
    brand: 'Apple Watch',
    name: 'Apple Watch Series 10',
    rating: 4.9,
    price: 399,
    oldPrice: 429,
    discount: 'Premium Choice',
    img: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80',
    specs: { displaySize: '46mm Always-On OLED', batteryLife: 'Up to 18 Hours', bluetooth: 'v5.3', charging: 'Fast USB-C' }
  },
  {
    id: 'w2',
    category: 'watch',
    brand: 'Samsung',
    name: 'Samsung Galaxy Watch Ultra',
    rating: 4.8,
    price: 649,
    img: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80',
    specs: { displaySize: '1.5" Super AMOLED', batteryLife: 'Up to 100 Hours', bluetooth: 'v5.3', charging: 'Wireless Fast' }
  },
  {
    id: 'w3',
    category: 'watch',
    brand: 'Garmin',
    name: 'Garmin Venu 3',
    rating: 4.7,
    price: 449,
    oldPrice: 499,
    discount: '$50 Save',
    img: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=600&q=80',
    specs: { displaySize: '1.4" AMOLED Screen', batteryLife: 'Up to 14 Days', bluetooth: 'v5.2', charging: 'Garmin proprietary' }
  },
  {
    id: 'w4',
    category: 'watch',
    brand: 'Amazfit',
    name: 'Amazfit Balance',
    rating: 4.6,
    price: 229,
    img: watchImg,
    specs: { displaySize: '1.5" HD AMOLED', batteryLife: 'Up to 14 Days', bluetooth: 'v5.2', charging: 'Magnetic base' }
  }
];

export default function Products() {
  const [activeTab, setActiveTab] = useState('mobile');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [maxPrice, setMaxPrice] = useState(3500);
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null); // Quick View Modal

  // Get brands dynamically depending on which category is active
  const brands = useMemo(() => {
    const list = productsData
      .filter((p) => p.category === activeTab)
      .map((p) => p.brand);
    return ['All', ...new Set(list)];
  }, [activeTab]);

  // Handle resetting filters when category tab changes
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSelectedBrand('All');
    // Set realistic max price slider boundary based on category
    if (tabId === 'laptop') {
      setMaxPrice(3500);
    } else if (tabId === 'mobile') {
      setMaxPrice(1300);
    } else {
      setMaxPrice(700);
    }
  };

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    return productsData
      .filter((p) => {
        // Category check
        const matchesCategory = p.category === activeTab;
        // Search query check
        const matchesSearch =
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase());
        // Brand check
        const matchesBrand = selectedBrand === 'All' || p.brand === selectedBrand;
        // Price check
        const matchesPrice = p.price <= maxPrice;

        return matchesCategory && matchesSearch && matchesBrand && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'newest') {
          // Sort items by new badge presence / reverse order
          const aVal = a.discount && a.discount.toLowerCase().includes('new') ? 1 : 0;
          const bVal = b.discount && b.discount.toLowerCase().includes('new') ? 1 : 0;
          return bVal - aVal;
        }
        return 0; // Default: Featured (original array order)
      });
  }, [activeTab, searchQuery, selectedBrand, maxPrice, sortBy]);

  return (
    <div className="w-full min-h-screen bg-black text-white pb-20">
      {/* Products Hero */}
      <ProductHero />

      {/* Category Horizontal Navigation Tab */}
      <CategoryTabs activeTab={activeTab} setActiveTab={handleTabChange} />

      {/* Search & Filter Shell */}
      <div className="max-w-6xl mx-auto px-4 mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-xl flex flex-wrap items-center gap-6 justify-between"
        >
          {/* Search Field */}
          <div className="flex-1 min-w-[280px] relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search products or brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-white placeholder-white/35 focus:outline-none focus:border-[#E4B941] focus:ring-1 focus:ring-[#E4B941] transition-all duration-300"
            />
          </div>

          {/* Filter Options Row */}
          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
            {/* Brand Filter */}
            <div className="flex flex-col gap-1.5 flex-1 sm:flex-initial">
              <label className="text-[10px] uppercase font-bold tracking-widest text-[#E4B941]">Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-black/60 border border-white/10 text-white text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-[#E4B941] cursor-pointer min-w-[130px] transition-colors"
              >
                {brands.map((b) => (
                  <option key={b} value={b} className="bg-black text-white">{b}</option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="flex flex-col gap-1.5 flex-1 min-w-[180px]">
              <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-[#E4B941]">
                <span>Max Price</span>
                <span>${maxPrice}</span>
              </div>
              <input
                type="range"
                min={50}
                max={activeTab === 'laptop' ? 3500 : activeTab === 'mobile' ? 1300 : 700}
                step={activeTab === 'laptop' ? 100 : activeTab === 'mobile' ? 50 : 25}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#E4B941] h-1.5 bg-black/60 rounded-lg appearance-none cursor-pointer border border-white/5"
              />
            </div>

            {/* Sort Filter */}
            <div className="flex flex-col gap-1.5 flex-1 sm:flex-initial">
              <label className="text-[10px] uppercase font-bold tracking-widest text-[#E4B941]">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-black/60 border border-white/10 text-white text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-[#E4B941] cursor-pointer min-w-[140px] transition-colors"
              >
                <option value="featured" className="bg-black text-white">Featured</option>
                <option value="newest" className="bg-black text-white">Newest</option>
                <option value="price-low" className="bg-black text-white">Price: Low to High</option>
                <option value="price-high" className="bg-black text-white">Price: High to Low</option>
              </select>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Dynamic Products Grid Section */}
      <main className="max-w-6xl mx-auto px-4 mt-12" id={`${activeTab}-category-section`}>
        {/* Sub-header of section */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight capitalize text-white">
            {activeTab} Collection
          </h2>
          <span className="text-sm font-semibold text-[#E4B941]/80">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} found
          </span>
        </div>

        {filteredProducts.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setSelectedProduct}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full py-20 flex flex-col items-center justify-center gap-4 text-center border border-dashed border-white/10 rounded-3xl bg-white/[0.01]"
          >
            <svg className="w-12 h-12 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-bold text-white/80">No products match your filters</h3>
            <p className="text-sm text-white/40 max-w-sm">
              Try adjusting your search terms, changing the brand filter, or increasing the max price slider.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedBrand('All');
                setMaxPrice(activeTab === 'laptop' ? 3500 : activeTab === 'mobile' ? 1300 : 700);
              }}
              className="mt-2 px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#E4B941] text-white text-xs font-bold rounded-xl transition-all duration-300"
            >
              Clear All Filters
            </button>
          </motion.div>
        )}
      </main>

      {/* QUICK VIEW GLASSMORPHISM DIALOG */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark Blur Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative max-w-3xl w-full bg-black/60 border border-white/15 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-2xl z-10 grid grid-cols-1 md:grid-cols-2 p-6 md:p-8 gap-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white hover:border-white/20 transition-all duration-300 z-20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Product Visual Container */}
              <div className="relative flex items-center justify-center p-6 bg-white/[0.02] border border-white/5 rounded-2xl h-72 md:h-full">
                {selectedProduct.discount && (
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 text-[10px] font-bold bg-[#E4B941] text-black rounded-full shadow-md uppercase">
                    {selectedProduct.discount}
                  </span>
                )}
                <img
                  src={selectedProduct.img}
                  alt={selectedProduct.name}
                  className="max-h-full max-w-full object-contain filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.6)]"
                />
              </div>

              {/* Product Info Block */}
              <div className="flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-[#E4B941] uppercase tracking-wider block mb-1">
                    {selectedProduct.brand}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-2">
                    {selectedProduct.name}
                  </h2>

                  {/* Star rating */}
                  <div className="flex items-center gap-1.5 mb-6">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.round(selectedProduct.rating) ? 'text-[#E4B941]' : 'text-white/20'
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs text-white/50">({selectedProduct.rating} / 5.0 Rating)</span>
                  </div>

                  {/* Specifications Block */}
                  <h4 className="text-sm font-bold text-white mb-2 uppercase tracking-wide">Key Specifications</h4>
                  <div className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-2 mb-6">
                    {selectedProduct.specs && Object.entries(selectedProduct.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center text-xs">
                        <span className="text-white/40 font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                        <span className="text-white/90 font-bold max-w-[200px] truncate">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal Price & Actions */}
                <div className="border-t border-white/10 pt-6 flex items-center justify-between gap-6">
                  <div className="flex flex-col">
                    {selectedProduct.oldPrice && (
                      <span className="text-xs text-white/30 line-through font-semibold">
                        ${selectedProduct.oldPrice.toLocaleString()}
                      </span>
                    )}
                    <span className="text-2xl md:text-3xl font-[900] text-white">
                      ${selectedProduct.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="px-6 py-3 border border-white/10 hover:border-white/20 text-white font-bold text-sm rounded-xl transition-all duration-300"
                    >
                      Close
                    </button>
                    <button
                      className="px-6 py-3 bg-gradient-to-r from-[#E4B941] to-[#D4AF37] hover:from-[#F7D87E] hover:to-[#E4B941] text-black font-bold text-sm rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(228,185,65,0.3)]"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
