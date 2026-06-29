import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaLinkedinIn } from 'react-icons/fa';

// Helper data
const infoCards = [
  { icon: <FaMapMarkerAlt className='text-3xl text-premium-gold' />, title: 'Store Address', text: 'MTECH Supreme\nAmbur, Tamil Nadu\nIndia' },
  { icon: <FaPhoneAlt className='text-3xl text-premium-gold' />, title: 'Phone', text: '+91 98765 43210' },
  { icon: <FaEnvelope className='text-3xl text-premium-gold' />, title: 'Email', text: 'support@mtechsupreme.com' },
  { icon: <FaClock className='text-3xl text-premium-gold' />, title: 'Working Hours', text: 'Mon – Sat\n9:00 AM – 8:00 PM' },
];

const faqItems = [
  { q: 'How can I contact customer support?', a: 'You can reach us via phone, email, or the contact form on this page. Our team is available Monday‑Saturday 9 AM‑8 PM.' },
  { q: 'Are all products genuine?', a: 'Yes, we sell only authentic, brand‑new products with official warranties.' },
  { q: 'Do you provide warranty?', a: 'All items come with the manufacturer’s warranty. Details are provided on each product page.' },
  { q: 'Can I visit your store?', a: 'Absolutely! Our showroom is open Monday‑Saturday from 9 AM to 8 PM.' },
  { q: 'What payment methods do you accept?', a: 'We accept credit/debit cards, UPI, net banking, and cash on delivery where applicable.' },
];

const ContactUs = () => {
  return (
    <section className='bg-matte-black text-white'>
      {/* HERO */}
      <motion.div
        className='relative flex items-center justify-center min-h-screen bg-gradient-to-b from-[#111] to-black overflow-hidden pt-[80px]'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className='absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_left,_#e4b941_0%,_transparent_70%)]' />
        <div className='relative z-10 text-center max-w-2xl px-4'>
          <h1 className='text-5xl md:text-6xl font-extrabold text-white mb-4'>Contact MTECH Supreme</h1>
          <p className='text-lg text-gray-300 mb-6'>We're here to help you with smartphones, laptops, smart watches, and premium accessories.</p>
          <p className='text-base text-gray-400 mb-8'>Have questions about our products or services? Our team is always ready to assist you with expert guidance and excellent customer support.</p>
          <div className='flex flex-col sm:flex-row justify-center gap-4'>
            <a href='tel:+919876543210' className='inline-block px-6 py-3 bg-premium-gold text-black font-semibold rounded-full hover:bg-[#d4a437] transition'>Call Now</a>
            <a href='#products' className='inline-block px-6 py-3 bg-transparent border border-premium-gold text-premium-gold font-semibold rounded-full hover:bg-premium-gold hover:text-black transition'>Shop Products</a>
          </div>
        </div>
      </motion.div>

      {/* INFO CARDS */}
      <motion.div
        className='container mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl'
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
      >
        {infoCards.map((card, idx) => (
          <motion.div
            key={idx}
            className='bg-glass rounded-3xl border border-yellow-500/40 p-6 backdrop-blur-sm shadow-[0_0_30px_rgba(255,196,0,0.2)] hover:shadow-[0_0_40px_rgba(255,196,0,0.4)] transition-shadow duration-300'
            whileHover={{ y: -8, scale: 1.02 }}
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            <div className='flex items-center mb-4'>{card.icon}</div>
            <h3 className='text-xl font-semibold text-premium-gold mb-2'>{card.title}</h3>
            <p className='whitespace-pre-line text-gray-300 text-sm leading-relaxed'>{card.text}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* CONTACT FORM & STORE INFO */}
      <div className='container mx-auto px-4 py-16 max-w-7xl flex flex-col lg:flex-row gap-12'>
        {/* Form */}
        <motion.div
          className='flex-1 bg-glass rounded-3xl p-8 border border-yellow-500/40 backdrop-blur-sm shadow-[0_0_30px_rgba(255,196,0,0.2)]'
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className='text-2xl font-bold text-premium-gold mb-6'>Send us a Message</h2>
          <form className='space-y-4'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <input type='text' placeholder='Full Name' required className='w-full p-3 rounded bg-black/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-premium-gold' />
              <input type='email' placeholder='Email Address' required className='w-full p-3 rounded bg-black/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-premium-gold' />
            </div>
            <input type='tel' placeholder='Phone Number' required className='w-full p-3 rounded bg-black/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-premium-gold' />
            <input type='text' placeholder='Subject' required className='w-full p-3 rounded bg-black/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-premium-gold' />
            <textarea placeholder='Message' required rows={5} className='w-full p-3 rounded bg-black/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-premium-gold' />
            <button type='submit' className='w-full py-3 bg-premium-gold text-black font-semibold rounded hover:bg-[#d4a437] transition'>Send Message</button>
          </form>
        </motion.div>

        {/* Store Info */}
        <motion.div
          className='flex-1 bg-glass rounded-3xl p-8 border border-yellow-500/40 backdrop-blur-sm shadow-[0_0_30px_rgba(255,196,0,0.2)]'
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className='text-2xl font-bold text-premium-gold mb-4'>Visit Our Store</h2>
          <p className='text-gray-300 mb-4'>Explore the latest collection of smartphones, laptops, smart watches, and premium accessories. Experience our products firsthand with expert assistance from our friendly staff.</p>
          <ul className='space-y-2 text-gray-300'>
            <li>✓ Genuine Products</li>
            <li>✓ Official Warranty</li>
            <li>✓ Trusted Brands</li>
            <li>✓ Secure Shopping</li>
          </ul>
        </motion.div>
      </div>

      {/* GOOGLE MAP */}
      <motion.div
        className='container mx-auto px-4 mb-16 max-w-7xl'
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div className='relative rounded-3xl overflow-hidden border-4 border-premium-gold shadow-[0_0_40px_rgba(255,196,0,0.3)]'>
          <iframe
            title='MTECH Supreme Location'
            src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434507815!2d144.96305731531892!3d-37.81410797975159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43c5b1b6b1%3A0x5045675218ce6e0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1617181920211!5m2!1sen!2sus'
            width='100%'
            height='450'
            style={{ border: 0 }}
            allowFullScreen=''
            loading='lazy'
          />
          <a href='https://www.google.com/maps/search/?api=1&query=Ambur%20Tamil%20Nadu%20India' target='_blank' rel='noopener noreferrer' className='absolute bottom-4 right-4 bg-premium-gold text-black px-4 py-2 rounded-full shadow-lg hover:bg-[#d4a437] transition'>Get Directions</a>
        </div>
      </motion.div>

      {/* BUSINESS HOURS */}
      <motion.div
        className='container mx-auto px-4 mb-16 max-w-7xl'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className='bg-glass rounded-3xl p-8 border border-yellow-500/40 backdrop-blur-sm shadow-[0_0_30px_rgba(255,196,0,0.2)]'>
          <h2 className='text-2xl font-bold text-premium-gold mb-6'>Business Hours</h2>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            {['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map((day, i) => (
              <div key={i} className='text-gray-300'>
                <p className='font-semibold'>{day}</p>
                <p>{day === 'Sunday' ? 'Closed' : '9:00 AM – 8:00 PM'}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* SOCIAL MEDIA */}
      <motion.div
        className='container mx-auto px-4 mb-16 max-w-7xl flex justify-center gap-6'
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {[
          { Icon: FaFacebookF, href: 'https://facebook.com' },
          { Icon: FaInstagram, href: 'https://instagram.com' },
          { Icon: FaWhatsapp, href: 'https://wa.me/919876543210' },
          { Icon: FaYoutube, href: 'https://youtube.com' },
          { Icon: FaLinkedinIn, href: 'https://linkedin.com' },
        ].map((item, idx) => (
          <motion.a
            key={idx}
            href={item.href}
            target='_blank'
            rel='noopener noreferrer'
            className='w-12 h-12 flex items-center justify-center rounded-full bg-black/30 text-white text-2xl border border-premium-gold hover:bg-premium-gold hover:text-black transition'
            whileHover={{ scale: 1.1, rotate: 5, boxShadow: '0 0 15px rgba(228,185,65,0.8)' }}
          >
            <item.Icon />
          </motion.a>
        ))}
      </motion.div>

      {/* FAQ ACCORDION */}
      <motion.div
        className='container mx-auto px-4 mb-16 max-w-7xl'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className='text-2xl font-bold text-premium-gold mb-6'>Frequently Asked Questions</h2>
        <div className='space-y-4'>
          {faqItems.map((item, idx) => (
            <details key={idx} className='bg-glass rounded-2xl p-4 border border-yellow-500/40 backdrop-blur-sm'>
              <summary className='cursor-pointer text-lg font-medium text-gray-200 flex justify-between items-center'>
                {item.q}
                <span className='transition-transform duration-200'>▼</span>
              </summary>
              <p className='mt-2 text-gray-300'>{item.a}</p>
            </details>
          ))}
        </div>
      </motion.div>

      {/* CALL TO ACTION */}
      <motion.div
        className='bg-gradient-to-r from-[#111] via-[#222] to-[#111] py-20'
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className='container mx-auto px-4 text-center max-w-4xl'>
          <h2 className='text-4xl font-extrabold text-premium-gold mb-4'>Need Expert Assistance?</h2>
          <p className='text-gray-300 mb-8'>Our team is always ready to help you choose the perfect smartphone, laptop, smart watch, or accessory.</p>
          <div className='flex flex-col sm:flex-row justify-center gap-4'>
            <a href='tel:+919876543210' className='inline-block px-8 py-3 bg-premium-gold text-black font-semibold rounded-full hover:bg-[#d4a437] transition'>Contact Now</a>
            <a href='#products' className='inline-block px-8 py-3 bg-transparent border border-premium-gold text-premium-gold font-semibold rounded-full hover:bg-premium-gold hover:text-black transition'>Explore Products</a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactUs;
