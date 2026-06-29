import React from "react";
import { motion } from "framer-motion";
import whoWeAreImage from "../assets/images/about/who-we-are.svg";

// Animation variants
const imageVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8 } },
};

const textContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      when: "beforeChildren",
    },
  },
};

const textItem = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const WhoWeAre = () => {
  return (
    <section className="bg-matte-black text-white py-[120px]" id="who-we-are">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12 max-w-7xl">
        {/* Left Image */}
        <motion.div
          className="md:w-5/12 w-full overflow-hidden rounded-3xl border border-yellow-500/40 shadow-[0_0_40px_rgba(255,196,0,0.15)]"
          variants={imageVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
        >
          <img
            src={whoWeAreImage}
            alt="Premium electronics showcase"
            className="w-full h-[520px] object-cover rounded-3xl"
          />
        </motion.div>

        {/* Right Text */}
        <motion.div
          className="md:w-7/12 w-full"
          variants={textContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl font-extrabold tracking-tight"
            variants={textItem}
          >
            Who We Are
          </motion.h2>
          <motion.div
            className="w-[70px] h-[4px] bg-premium-gold rounded my-4"
            variants={textItem}
          ></motion.div>

          <motion.p
            className="text-gray-300 text-lg leading-8 max-w-xl"
            variants={textItem}
          >
            MTECH Supreme is a modern electronics retailer dedicated to bringing the latest technology to customers across India. From flagship smartphones and high-performance laptops to premium smart watches and everyday accessories, we carefully select products from trusted global brands to ensure quality, reliability, and value.
          </motion.p>

          <motion.p
            className="text-gray-300 text-lg leading-8 max-w-xl mt-8"
            variants={textItem}
          >
            MTECH Supreme is committed to delivering genuine products, competitive pricing, exceptional customer service, and an effortless shopping experience. Our mission is to help customers stay connected with the latest innovations while building long-term trust through authenticity and excellence.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhoWeAre;



