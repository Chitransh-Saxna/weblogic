import React from 'react';
import { motion } from 'framer-motion';
import { Users, Wifi, Shield, Zap } from 'lucide-react';
import { pageData } from '../../constant';

const AboutSection = () => {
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

  const leftContentVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, rotate: -180 },
    visible: {
      opacity: 1,
      rotate: 0,
      transition: { 
        duration: 1,
        type: "spring",
        stiffness: 60
      }
    }
  };

  const statVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="flex flex-col lg:flex-row gap-8 lg:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Left Content */}
          <motion.div 
            className="lg:w-1/2"
            variants={leftContentVariants}
          >
            <motion.h4 
              className="text-xs md:text-sm font-semibold text-yellow-500 uppercase mb-3 tracking-wider"
              variants={leftContentVariants}
            >
              {pageData.hero.tagline}
            </motion.h4>

            <motion.h1 
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4"
              variants={leftContentVariants}
            >
              {pageData.hero.heading.line1}<br />
              {pageData.hero.heading.line2}
            </motion.h1>

            <motion.p 
              className="text-gray-600 mb-6 text-base sm:text-lg leading-relaxed max-w-xl"
              variants={leftContentVariants}
            >
              {pageData.hero.description}
            </motion.p>

            {/* Service Feature */}
            <motion.div 
              className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-4 sm:p-6 text-white mb-6 max-w-lg"
              variants={leftContentVariants}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-yellow-500 rounded-full p-2">
                  <Wifi className="w-5 h-5" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold">{pageData.hero.featureBox.title}</h3>
              </div>
              <p className="text-purple-100 text-sm">
                {pageData.hero.featureBox.description}
              </p>
            </motion.div>

            {/* Happy Clients */}
            <motion.div 
              className="flex items-center gap-3"
              variants={statVariants}
            >
              <div className="flex -space-x-2">
                {pageData.hero.happyClients.avatars.map((avatar, index) => (
                  <div 
                    key={index} 
                    className={`w-10 h-10 rounded-full bg-gradient-to-r ${avatar.color} border-2 border-white flex items-center justify-center`}
                  >
                    <Users className="w-4 h-4 text-white" />
                  </div>
                ))}
              </div>
              <div>
                <div className="text-xl font-bold text-gray-900">{pageData.hero.happyClients.count}</div>
                <div className="text-gray-600 text-xs">{pageData.hero.happyClients.label}</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="lg:w-1/2 flex justify-center"
            variants={imageVariants}
          >
            <div className="relative w-full max-w-md h-[300px] sm:h-[350px] md:h-[400px] bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl overflow-hidden shadow-lg">
              <img 
                src={pageData.hero.image.src}
                alt={pageData.hero.image.alt}
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;