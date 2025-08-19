
import { useState } from "react";
import { navbarData } from "../../constant";
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, ChevronDown, X, Menu } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const getSocialIcon = (iconName) => {
    const iconProps = { size: 18, className: "text-white hover:text-gray-200 transition-colors" };
    switch (iconName) {
      case 'facebook': return <Facebook {...iconProps} />;
      case 'twitter': return <Twitter {...iconProps} />;
      case 'instagram': return <Instagram {...iconProps} />;
      case 'youtube': return <Youtube {...iconProps} />;
      default: return null;
    }
  };

  const handleDropdownToggle = (itemId) => {
    setActiveDropdown(activeDropdown === itemId ? null : itemId);
  };

  return (
    <div className="w-full">
      {/* Top Bar */}
      <div className="bg-[#662B80] text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={16}  style={{ color: '#E5AA3F' }}/>
              <span className="text-sm">{navbarData.contactInfo.phone}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={16}  style={{ color: '#E5AA3F' }}/>
              <span className="text-sm">{navbarData.contactInfo.email}</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {navbarData.socialLinks.map((social) => (
              <motion.a key={social.id} href={social.url} className="p-2 bg-opacity-10 rounded-full hover:bg-opacity-20 transition-all">
                {getSocialIcon(social.icon)}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div className="flex items-center space-x-2" whileHover={{ scale: 1.05 }}>
              <img src={navbarData.logo.image} alt="logo" className="h-10 w-auto " />
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navbarData.navigationItems.map((item) => (
                <div key={item.id} className="relative group">
                  <motion.button
                    className="flex items-center space-x-1 text-gray-700 hover:text-[#E5AA3F] transition-colors py-2 px-1"
                    whileHover={{ y: -2 }}
                    onClick={() => item.hasDropdown && handleDropdownToggle(item.id)}
                  >
                    <span className="font-medium">{item.title}</span>
                    {item.hasDropdown && <ChevronDown size={16} className={`transform transition-transform ${activeDropdown === item.id ? 'rotate-180' : ''}`} />}
                  </motion.button>

                  {item.hasDropdown && activeDropdown === item.id && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg border py-2 z-50"
                    >
                      {item.dropdownItems.length > 0 ? (
                        item.dropdownItems.map((dropItem, index) => (
                          <a key={index} href={dropItem.url} className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors">
                            {dropItem.title}
                          </a>
                        ))
                      ) : (
                        <div className="px-4 py-2 text-gray-500 text-sm">No items available</div>
                      )}
                    </motion.div>
                  )}
                </div>
              ))}
              <motion.a
                href={navbarData.ctaButton.url}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {navbarData.ctaButton.text}
              </motion.a>
            </div>

            {/* Mobile Menu Icon */}
            <div className="md:hidden">
              <motion.button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-red-600 p-2"
                whileTap={{ scale: 0.95 }}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
          </div>

          {/* Mobile Nav */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t bg-white"
            >
              <div className="py-4 space-y-4">
                {navbarData.navigationItems.map((item) => (
                  <div key={item.id}>
                    <a href={item.url} className="block px-4 py-2 text-gray-700 hover:text-[#DBB235] hover:bg-[#DBB235] transition-colors">
                      {item.title}
                    </a>
                  </div>
                ))}
                <div className="px-4 pt-4 border-t">
                  <motion.a
                    href={navbarData.ctaButton.url}
                    className="block w-full text-center bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                    whileTap={{ scale: 0.95 }}
                  >
                    {navbarData.ctaButton.text}
                  </motion.a>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
