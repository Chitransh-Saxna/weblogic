import React, { useState } from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "1",
    title: "Check Coverage Availability",
    description:
      "Lobortis vel id aliquet ultricies curabitur ridiculus eleifend bibendum ut",
  },
  {
    number: "2",
    title: "Survey Location",
    description:
      "Lobortis vel id aliquet ultricies curabitur ridiculus eleifend bibendum ut",
  },
  {
    number: "3",
    title: "Apply Contract",
    description:
      "Lobortis vel id aliquet ultricies curabitur ridiculus eleifend bibendum ut",
  },
  {
    number: "4",
    title: "Installation",
    description:
      "Lobortis vel id aliquet ultricies curabitur ridiculus eleifend bibendum ut",
  },
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      when: "beforeChildren",
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

const formVariants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

const ProcessSteps = () => {
  return (
    <motion.div
      className="w-full lg:w-1/2 p-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      <motion.h6 
        className="text-sm text-orange-500 font-semibold uppercase mb-2"
        variants={itemVariants}
      >
        How it works
      </motion.h6>
      <motion.h2 
        className="text-3xl font-bold mb-6"
        variants={itemVariants}
      >
        Simple Process to Apply Service.
      </motion.h2>
      <div className="space-y-6">
        {steps.map((step, index) => (
          <motion.div 
            key={index} 
            className="flex items-start space-x-4"
            variants={itemVariants}
          >
            <div className="w-10 h-10 rounded-full bg-yellow-400 text-white flex items-center justify-center font-bold text-lg">
              {step.number}
            </div>
            <div>
              <h4 className="text-lg font-semibold">{step.title}</h4>
              <p className="text-sm text-gray-600">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const QuoteForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    phone: "",
    email: "",
    package: "Basic Package",
    note: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <motion.div
      className="w-full lg:w-1/2 p-6 bg-white rounded-xl shadow-md"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={formVariants}
    >
      <h2 className="text-2xl font-bold mb-2">Get Free a Quote.</h2>
      <p className="text-sm text-gray-500 mb-6">
        Aliquam integer nisl nostra parturient conubia a augue curae auctor porta letius
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex space-x-4">
          <motion.input
            type="text"
            name="name"
            placeholder="Name"
            className="w-1/2 p-2 border rounded-md"
            value={formData.name}
            onChange={handleChange}
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          />
          <motion.input
            type="text"
            name="location"
            placeholder="Location"
            className="w-1/2 p-2 border rounded-md"
            value={formData.location}
            onChange={handleChange}
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          />
        </div>
        <div className="flex space-x-4">
          <motion.input
            type="text"
            name="phone"
            placeholder="Phone"
            className="w-1/2 p-2 border rounded-md"
            value={formData.phone}
            onChange={handleChange}
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          />
          <motion.input
            type="email"
            name="email"
            placeholder="Email"
            className="w-1/2 p-2 border rounded-md"
            value={formData.email}
            onChange={handleChange}
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          />
        </div>
        <motion.select
          name="package"
          className="w-full p-2 border rounded-md"
          value={formData.package}
          onChange={handleChange}
          whileFocus={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <option>Basic Package</option>
          <option>Standard Package</option>
          <option>Premium Package</option>
        </motion.select>
        <motion.textarea
          name="note"
          placeholder="Note"
          className="w-full p-2 border rounded-md"
          rows="4"
          value={formData.note}
          onChange={handleChange}
          whileFocus={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        ></motion.textarea>
        <motion.button
          type="submit"
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 px-4 rounded-md w-full"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          📅 Book now
        </motion.button>
      </form>
    </motion.div>
  );
};

const FormSection = () => {
  return (
    <section className="flex flex-col lg:flex-row items-start justify-center px-4 py-12 bg-gradient-to-br from-white to-purple-50">
      <ProcessSteps />
      <QuoteForm />
    </section>
  );
};

export default FormSection;