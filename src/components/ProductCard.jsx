import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaStar, FaStarHalfAlt, FaRegStar, FaShoppingCart } from "react-icons/fa";

const ProductCard = ({ 
  title, 
  image, 
  price, 
  discount, 
  rating, 
  description 
}) => {
  const [quantity, setQuantity] = useState(0);

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 0 ? prev - 1 : 0));

  const renderStars = () => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <>
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} className="text-yellow-400 text-[12px]" />
        ))}
        {halfStar && <FaStarHalfAlt className="text-yellow-400 text-[12px]" />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaRegStar key={`empty-${i}`} className="text-yellow-400 text-[12px]" />
        ))}
      </>
    );
  };

  // Convert discount string like "20%" to number
  const discountValue = parseInt(discount);

  // Calculate final price if discount exists
  const finalPrice = discountValue > 0 
    ? Math.round(price - (price * discountValue) / 100)
    : price;

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.05 }}
      className="relative cursor-pointer w-[17.5vw] mb-5 h-[50vh] bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out flex flex-col"
    >
      <div className="flex-1 w-full overflow-hidden rounded-t-2xl flex justify-center items-center bg-pink-50">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
        />
        {discountValue > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-bold shadow-md z-10"
          >
            {discount} OFF
          </motion.div>
        )}
      </div>

      <div className="flex-1 p-3 flex flex-col gap-3">
        <div>
          <h3 className="text-[18px] font-semibold text-gray-800">{title}</h3>
          <div className="flex items-center gap-1 text-xs mt-1">
            {renderStars()}
            <span className="text-gray-500 ml-1 text-[10px]">({rating})</span>
          </div>
          <p className="text-gray-500 text-[12px] mt-1 line-clamp-2">{description}</p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <p className="text-blue-600 font-bold text-[16px]">NPR {finalPrice}</p>
            {discountValue > 0 && (
              <p className="text-gray-400 line-through text-[12px]">NPR {price}</p>
            )}
          </div>

          <div className="flex items-center gap-2 mt-1">
            <button
              onClick={decrement}
              className="bg-gray-200 text-gray-700 px-2 py-1 rounded-lg text-sm font-bold hover:bg-gray-300"
            >
              -
            </button>
            <span className="text-sm font-semibold">{quantity}</span>
            <button
              onClick={increment}
              className="bg-gray-200 text-gray-700 px-2 py-1 rounded-lg text-sm font-bold hover:bg-gray-300"
            >
              +
            </button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="ml-auto bg-blue-600 p-2 rounded-lg text-white hover:bg-blue-700"
            >
              <FaShoppingCart size={14} />
            </motion.button>
          </div>
        </div>
      </div>

      {discountValue > 0 && (
        <div className="absolute top-0 right-0 w-12 h-12 bg-blue-600 text-white text-xs font-bold flex items-center justify-center rotate-45 origin-top-right shadow-lg">
          {discount}
        </div>
      )}
    </motion.div>
  );
};

export default ProductCard;
