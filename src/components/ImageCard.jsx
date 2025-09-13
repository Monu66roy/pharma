import React from "react";
import { motion } from "framer-motion";

const ImageCard = ({ img, title, desc, index }) => {
  return (
    <motion.div
      className="relative w-full max-w-sm h-64 rounded-3xl overflow-hidden shadow-lg border border-gray-200 flex-shrink-0"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, type: "spring", stiffness: 120 }}
    >
      {/* Image */}
      <img
        src={img}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 ease-in-out"
      />

      {/* Overlay with title & description always visible */}
      <div className="absolute inset-0 flex flex-col justify-end rounded-3xl p-6 bg-gradient-to-t from-blue-500/70 to-transparent">
        <h3 className="text-white font-bold text-xl sm:text-2xl">{title}</h3>
        <p className="text-white text-sm sm:text-base mt-2">{desc}</p>
      </div>

      {/* Subtle shadow glow */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-1 rounded-full bg-blue-400 opacity-20 blur-lg"></div>
    </motion.div>
  );
};

export default ImageCard;
