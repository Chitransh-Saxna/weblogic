import React from 'react';
import { motion } from 'framer-motion';
import { whyChooseUsData } from '../../constant';

const WhyChooseUs = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        when: "beforeChildren"
      }
    }
  };

  const leftVariants = {
    hidden: { x: -60, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const rightVariants = {
    hidden: { x: 60, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const featureVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  // Icon Components
  const iconComponents = {
    fiber: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    ),
    security: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9L10,17Z"/>
      </svg>
    ),
    business: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/>
      </svg>
    ),
    support: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10h5v-2h-5c-4.34 0-8-3.66-8-8s3.66-8 8-8 8 3.66 8 8c0 1.57-.46 3.03-1.24 4.26L12.93 15H9v5a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-6.74c.59-1.42.93-2.97.99-4.59.06-.49.01-.98-.02-1.47C20.52 6.48 16.52 2 12 2z"/>
      </svg>
    )
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Left Content */}
          <motion.div className="space-y-6" variants={leftVariants}>
            {/* Tagline */}
            <motion.p 
              className="text-xs font-semibold text-yellow-500 uppercase tracking-wider"
              variants={leftVariants}
            >
              {whyChooseUsData.section.tagline}
            </motion.p>

            {/* Heading */}
            <motion.h2 
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight"
              variants={leftVariants}
            >
              {whyChooseUsData.section.heading.line1}<br />
              {whyChooseUsData.section.heading.line2}
            </motion.h2>

            {/* CTA Button */}
            <motion.button 
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors"
              variants={leftVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {whyChooseUsData.section.button.text}
            </motion.button>

            {/* Image */}
            <motion.div 
              className="aspect-video w-full bg-gray-100 rounded-xl overflow-hidden shadow-lg"
              variants={leftVariants}
              whileHover={{ scale: 1.02 }}
            >
              <img 
                src={whyChooseUsData.section.image.src} 
                alt={whyChooseUsData.section.image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div className="space-y-6" variants={rightVariants}>
            {/* Right Heading & Description */}
            <motion.div className="space-y-4" variants={rightVariants}>
              <motion.h3 
                className="text-xl sm:text-2xl font-bold text-gray-900"
                variants={rightVariants}
              >
                {whyChooseUsData.rightContent.heading}
              </motion.h3>
              
              <motion.p 
                className="text-gray-600 text-base"
                variants={rightVariants}
              >
                {whyChooseUsData.rightContent.description}
              </motion.p>
            </motion.div>

            {/* Features Grid */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              variants={containerVariants}
            >
              {whyChooseUsData.rightContent.features.map((feature) => (
                <motion.div
                  key={feature.id}
                  className={`${feature.bgColor} p-4 rounded-xl shadow-md`}
                  variants={featureVariants}
                  whileHover={{ y: -5 }}
                >
                  {/* Icon */}
                  <div className={`${feature.iconBg} w-10 h-10 rounded-full flex items-center justify-center mb-3`}>
                    {iconComponents[feature.icon]}
                  </div>

                  {/* Content */}
                  <h4 className="text-lg font-semibold mb-1 text-gray-900">
                    {feature.title}
                  </h4>
                  
                  <p className="text-sm text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;