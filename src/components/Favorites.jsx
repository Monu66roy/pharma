import React, { useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, ShoppingCart, BadgePercent } from "lucide-react";
import { removeItem, addToCart } from "../store/wishlistSlice";
import { motion, AnimatePresence } from "framer-motion";

// Custom hook to disable body scroll when the modal is open
const useLockBodyScroll = (isOpen) => {
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [isOpen]);
};

// Animation variants
const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const Favorites = ({ onClose }) => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.wishlist);
  const containerRef = useRef(null);

  useLockBodyScroll(true);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="favorites fixed inset-0 z-50 flex items-center justify-end"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

        {/* Sidebar */}
        <motion.div
          ref={containerRef}
          className="fav-container relative h-full w-full max-w-lg overflow-y-auto rounded-l-xl border-l border-gray-300 bg-white p-6 shadow-2xl"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
        >
          <h1 className="mb-4 text-center text-2xl font-bold text-blue-600">
            Wishlist
          </h1>

          {items.length > 0 && (
            <p className="text-center text-sm text-gray-500 mb-6">
              You have <span className="font-semibold">{items.length}</span> saved item(s).
            </p>
          )}

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full h-[25vh] flex flex-col items-center justify-center gap-3 rounded-xl bg-gray-100 p-6"
            >
              <Trash2 className="text-4xl text-gray-400" />
              <p className="text-base font-medium text-gray-500">
                Your wishlist is empty.
              </p>
            </motion.div>
          ) : (
            <motion.ul
              className="space-y-4"
              variants={listVariants}
              initial="hidden"
              animate="visible"
            >
              {items.map((item) => {
                const discount = item.discount || 10; // default 10% off
                const discountedPrice =
                  item.price - (item.price * discount) / 100;

                return (
                  <motion.li
                    key={item.id}
                    className="fav-card group flex items-center gap-4 overflow-hidden rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 p-4 text-white shadow hover:shadow-lg transition-all"
                    variants={itemVariants}
                  >
                    {/* Product Image */}
                    <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg">
                      <img
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        src={
                          item.image ||
                          "https://www.mobimeds.com.np/uploads/product/the-moms-co-natural-baby-powder-200gm.jpg"
                        }
                        alt={item.product}
                      />
                      {/* Discount Badge */}
                      <span className="absolute top-2 left-2 flex items-center gap-1 rounded-md bg-red-500 px-2 py-0.5 text-[10px] font-bold shadow">
                        <BadgePercent size={12} /> {discount}% OFF
                      </span>
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-grow flex-col justify-between">
                      <h1 className="text-sm font-semibold leading-tight">
                        {item.product}
                      </h1>
                      <p className="text-xs text-blue-100 line-clamp-2 mt-1">
                        {item.description || "No description available."}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <p className="text-sm font-bold">
                          NPR {discountedPrice}
                        </p>
                        <p className="text-xs line-through text-gray-300">
                          NPR {item.price}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-2 ml-auto">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center justify-center rounded-full p-1.5 bg-red-500/80 hover:bg-red-600"
                        onClick={() => dispatch(removeItem(item.id))}
                        aria-label={`Remove ${item.product} from wishlist`}
                      >
                        <Trash2 size={16} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center justify-center rounded-full p-1.5 bg-green-500/80 hover:bg-green-600"
                        onClick={() => dispatch(addToCart(item))}
                        aria-label={`Add ${item.product} to cart`}
                      >
                        <ShoppingCart size={16} />
                      </motion.button>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Favorites;
