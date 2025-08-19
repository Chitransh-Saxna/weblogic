import React from 'react';
import { motion } from "framer-motion";
import { footerData } from '../../constant';
import {
    FaFacebook,
    FaTwitter,
    FaInstagram,
    FaYoutube,

} from 'react-icons/fa';
import {  Phone} from "lucide-react";

const FiberionFooter = () => {
    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                when: "beforeChildren"
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 }
        }
    };

    const fadeInVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 }
    };

    // Social media icon mapping
    const getSocialIcon = (iconName) => {
        const icons = {
            facebook: <FaFacebook size={16} />,
            twitter: <FaTwitter size={16} />,
            instagram: <FaInstagram size={16} />,
            youtube: <FaYoutube size={16} />
        };
        return icons[iconName.toLowerCase()] || iconName;
    };

    return (
        <footer className="bg-white">
            {/* Main Footer Content */}
            <motion.div
                className="bg-gray-50 py-12"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={containerVariants}
            >
                <div className="container mx-auto px-6">
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8"
                        variants={containerVariants}
                    >
                        {/* Company Info */}
                        <motion.div
                            className="lg:col-span-2"
                            variants={itemVariants}
                        >
                            {/* Company Logo */}
                            <div className="flex items-center mb-4">
                                <motion.div
                                    className="flex items-center space-x-2"
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <img
                                        src={footerData.companyInfo.logo}
                                        alt="logo"
                                        className="h-10 w-auto"
                                    />
                                </motion.div>
                            </div>

                            <motion.p
                                className="text-gray-600 mb-6 leading-relaxed"
                                variants={itemVariants}
                            >
                                {footerData.companyInfo.description}
                            </motion.p>

                            {/* Customer Support */}
                            <motion.div
                                className="bg-purple-600 text-white p-4 rounded-lg inline-block hover:bg-purple-700 transition-colors duration-300"
                                whileHover={{ scale: 1.03 }}
                                variants={itemVariants}
                            >
                                <div className="flex items-center">
                                    <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-3">
                                        <Phone size={16} style={{ color: '#E5AA3F' }} />
                                    </div>
                                    <div>
                                        <div className="text-xs font-medium opacity-90">
                                            {footerData.companyInfo.customerSupport.text}
                                        </div>
                                        <div className="text-lg font-bold text-yellow-300">
                                            {footerData.companyInfo.customerSupport.phone}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Product Links */}
                        <motion.div variants={itemVariants}>
                            <motion.h4
                                className="font-semibold text-gray-800 mb-4"
                                variants={itemVariants}
                            >
                                {footerData.footerLinks.product.title}
                            </motion.h4>
                            <ul className="space-y-3">
                                {footerData.footerLinks.product.links.map((link, index) => (
                                    <motion.li
                                        key={index}
                                        variants={itemVariants}
                                        whileHover={{ x: 5 }}
                                    >
                                        <a
                                            href={link.url}
                                            className="text-gray-600 hover:text-purple-600 transition-colors duration-200 flex items-center"
                                        >
                                            <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                                            {link.text}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Support Links */}
                        <motion.div variants={itemVariants}>
                            <motion.h4
                                className="font-semibold text-gray-800 mb-4"
                                variants={itemVariants}
                            >
                                {footerData.footerLinks.support.title}
                            </motion.h4>
                            <ul className="space-y-3">
                                {footerData.footerLinks.support.links.map((link, index) => (
                                    <motion.li
                                        key={index}
                                        variants={itemVariants}
                                        whileHover={{ x: 5 }}
                                    >
                                        <a
                                            href={link.url}
                                            className="text-gray-600 hover:text-purple-600 transition-colors duration-200 flex items-center"
                                        >
                                            <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                                            {link.text}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Company Links */}
                        <motion.div variants={itemVariants}>
                            <motion.h4
                                className="font-semibold text-gray-800 mb-4"
                                variants={itemVariants}
                            >
                                {footerData.footerLinks.company.title}
                            </motion.h4>
                            <ul className="space-y-3">
                                {footerData.footerLinks.company.links.map((link, index) => (
                                    <motion.li
                                        key={index}
                                        variants={itemVariants}
                                        whileHover={{ x: 5 }}
                                    >
                                        <a
                                            href={link.url}
                                            className="text-gray-600 hover:text-purple-600 transition-colors duration-200 flex items-center"
                                        >
                                            <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
                                            {link.text}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Bottom Footer */}
            <motion.div
                className="bg-gray-100 py-6 border-t border-gray-200"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInVariants}
                transition={{ duration: 0.8 }}
            >
                <div className="container mx-auto px-6">
                    <motion.div
                        className="flex flex-col md:flex-row items-center justify-between"
                        variants={containerVariants}
                    >
                        {/* Copyright */}
                        <motion.div
                            className="text-gray-600 text-sm mb-4 md:mb-0"
                            variants={itemVariants}
                        >
                            Copyright © {footerData.copyright.year} {footerData.copyright.company}, {footerData.copyright.rights} {footerData.copyright.credits}
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            className="flex space-x-3"
                            variants={itemVariants}
                        >
                            {footerData.socialLinks.map((social) => (
                                <motion.a
                                    key={social.id}
                                    href={social.url}
                                    className={`w-10 h-10 ${social.bgColor} text-white rounded-full flex items-center justify-center hover:scale-110 transform transition-all duration-300 shadow-lg hover:shadow-xl font-bold`}
                                    aria-label={social.name}
                                    whileHover={{ scale: 1.1, rotate: 10 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    {getSocialIcon(social.icon)}
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>
        </footer>
    );
};

export default FiberionFooter;