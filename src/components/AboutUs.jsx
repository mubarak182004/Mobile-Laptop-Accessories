import React from "react";
import AboutHero from "./AboutHero.jsx";
import WhoWeAre from "./WhoWeAre.jsx";
import WhatWeOffer from "./WhatWeOffer.jsx";
import WhyChooseUs from "./WhyChooseUs.jsx";
import OurPromise from "./OurPromise.jsx";
import TrustedBrands from "./TrustedBrands.jsx";
import Testimonials from "./Testimonials.jsx";
import StoreGallery from "./StoreGallery.jsx";
import FAQ from "./FAQ.jsx";
import CallToAction from "./CallToAction.jsx";

const AboutUs = () => (
  <div className="bg-matte-black text-white">
    <AboutHero />
    <WhoWeAre />
    <WhatWeOffer />
    <WhyChooseUs />
    <OurPromise />
    <TrustedBrands />
    <Testimonials />
    <StoreGallery />
    <FAQ />
    <CallToAction />
  </div>
);
export default AboutUs;
