import { motion } from "framer-motion";
import { serviceData } from "../../constant";

const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.2 },
    }),
};

const WhatWeOffer = () => {
    return (
        <section className="py-12 px-6 md:px-16 bg-white">
            {/* Top Content */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-[10vw] mb-10">
                <div>
                    <motion.h4
                        className="text-sm font-semibold text-yellow-500 uppercase mb-2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        What we offer
                    </motion.h4>

                    <motion.h2
                        className="text-4xl font-bold text-gray-900 leading-snug mb-4"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Fast, Reliable, and Affordable <br /> Internet Solutions
                    </motion.h2>
                </div>

                <div>
                    <motion.p
                        className="text-gray-500 mb-6 max-w-xl"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                    >
                        Magnis ridiculus vel metus libero dis hac tristique. Si volutpat
                        tellus ipsum eros leo accumsan hac bibendum.
                    </motion.p>

                    <motion.button
                        className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 px-4 rounded"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                    >
                        Discover more
                    </motion.button>
                </div>
            </div>

            {/* Service Cards */}
            <div className="grid md:grid-cols-3 gap-6">
                {serviceData.map((item, index) => (

                    <motion.div
                        key={index}
                        custom={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={cardVariants}
                        className="bg-purple-50 p-6 rounded-lg shadow-md"
                    >
                        <div className="bg-purple-100 w-16 h-16 flex items-center justify-center rounded-full mb-4 text-purple-600 text-2xl">
                            {item.icon}
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {item.title}
                        </h3>

                        <p className="text-gray-600 text-sm mb-4">{item.description}</p>

                        <button className="bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-medium py-2 px-4 rounded">
                            {item.button}
                        </button>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default WhatWeOffer;
