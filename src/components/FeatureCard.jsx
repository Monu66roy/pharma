// FeatureCard.jsx
import React from "react";
import { motion } from "framer-motion";

const FeatureCard = ({ icon, title, desc, index }) => {
  return (
    <motion.div
      className="bg-white rounded-2xl p-6 flex flex-col items-center justify-start shadow-lg hover:shadow-blue-500/50 transition-shadow duration-300 cursor-pointer relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: index * 0.2 }}
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        className="absolute w-28 h-28 rounded-full bg-blue-400/20 top-5 z-0 animate-pulse"
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.3, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="flex items-center justify-center w-20 h-20 mt-5 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-lg z-10"
        whileHover={{ rotate: 15, scale: 1.15 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        <i className={`${icon} text-3xl`}></i>
      </motion.div>
      <div className="flex flex-col text-center mt-6 px-2 z-10">
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{desc}</p>
      </div>

      <motion.div
        className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-500 to-blue-300 rounded-tr-2xl rounded-br-2xl"
        initial={{ height: 0 }}
        whileHover={{ height: "100%" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
    </motion.div>
  );
};

export default FeatureCard;
