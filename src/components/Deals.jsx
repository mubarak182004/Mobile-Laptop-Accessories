import React from 'react';
import DealsHero from './DealsHero.jsx';
import CountdownTimer from './CountdownTimer.jsx';
import FlashSale from './FlashSale.jsx';
import TodayBestDeals from './TodayBestDeals.jsx';
import MobileDeals from './MobileDeals.jsx';
import LaptopDeals from './LaptopDeals.jsx';
import SmartWatchDeals from './SmartWatchDeals.jsx';
import LimitedOffer from './LimitedOffer.jsx';
import CouponSection from './CouponSection.jsx';
import FeatureCards from './FeatureCards.jsx';
import Newsletter from './Newsletter.jsx';

const Deals = () => {
  return (
    <div className="bg-black text-white min-h-screen pt-20">
      <DealsHero />
      <CountdownTimer />
      <FlashSale />
      <TodayBestDeals />
      <MobileDeals />
      <LaptopDeals />
      <SmartWatchDeals />
      <LimitedOffer />
      <CouponSection />
      <FeatureCards />
      <Newsletter />
    </div>
  );
};

export default Deals;
