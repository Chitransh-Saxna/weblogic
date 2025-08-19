import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { heroData } from "../../constant";

const HeroSection = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.error("Video autoplay error:", err);
      });
    }
  }, []);

  return (
    <motion.section
      className="relative w-full h-screen overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={heroData.backgroundVideo.src} type={heroData.backgroundVideo.type} />
        </video>
        <div className="absolute inset-0 bg-purple-500/40 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 flex items-center justify-center h-full">
        <div className="text-center max-w-6xl mx-auto px-4 md:px-8">
          {/* Heading */}
          <motion.h1
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block">{heroData.content.mainHeading.line1}</span>
            <span className="block">{heroData.content.mainHeading.line2}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-base md:text-lg lg:text-xl text-gray-200 mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {heroData.content.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {heroData.content.ctaButtons.map((btn, index) => (
              <motion.a
                key={btn.id}
                href={btn.url}
                className={`
                  inline-block px-6 py-3 md:px-8 md:py-4 rounded-md font-medium text-base md:text-lg
                  transition-all duration-300 transform hover:scale-105 hover:shadow-2xl min-w-[160px] text-center
                  ${
                    btn.type === "primary"
                      ? "bg-yellow-500 text-black hover:bg-yellow-600"
                      : "border-2 border-white text-white hover:bg-white hover:text-black"
                  }
                `}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
              >
                {btn.text}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;
