
import { motion } from 'framer-motion';
import { FaPhoneAlt } from 'react-icons/fa'; // React Icons se phone icon import
import { contactData } from '../../constant'; // Object import

const ContactBar = () => {
  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2, // children ko ek-ek karke animate kare
        duration: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      className="w-full p-4 flex flex-col md:flex-row items-center justify-between text-white"
      style={{
        background: 'linear-gradient(90deg, #b24592 0%, #f15f79 100%)', // Gradient
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      }}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Main Text */}
      <motion.h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-0" variants={itemVariants}>
        {contactData.mainText}
      </motion.h2>

      {/* Support Sections */}
      <div className="flex flex-col sm:flex-row gap-4">
        {contactData.supportInfo.map((item) => (
          <motion.div
            key={item.id}
            className="flex items-center gap-2"
            variants={itemVariants}
          >
            {/* Icon */}
            <motion.div
              className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center p-2"
              whileHover={{ scale: 1.1, rotate: 10 }} // Hover animation
            >
              <FaPhoneAlt size={24} className="text-white" />
            </motion.div>

            {/* Text Content */}
            <div className="flex flex-col text-sm">
              <span className="font-semibold text-xs">{item.label}</span>
              <span className="font-bold text-base">{item.phoneNumber}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ContactBar;