import React from "react";
import { motion } from "framer-motion";

const HeroSection = () => {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 120 },
    },
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const heroSubtitle = e.target.message.value;
    console.log(heroSubtitle);
  };

  return (
    // Right: Contact Form
    <motion.div className="flex-1">
      <motion.div
        variants={itemVariants}
        className="bg-[#102535] p-6 sm:p-8 rounded-2xl shadow-lg border border-primary/20"
      >
        <h3 className="text-xl sm:text-2xl text-white font-semibold mb-4">
          Update Hero Subtitle
        </h3>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <textarea
            required
            name="message"
            placeholder="Your Message"
            rows="5"
            className="p-3 rounded-lg bg-[#0B1C2C] border border-primary/30 text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#34D399] via-[#2DD4BF] to-[#34D399] text-black font-semibold py-3 rounded-lg shadow-lg transition-transform cursor-pointer"
            type="submit"
          >
            update hero
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default HeroSection;
