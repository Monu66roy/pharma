import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { nextImage, prevImage, setImageIndex } from "../store/gallerySlice";

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

const SneakPeekGallery = () => {
  const dispatch = useDispatch();
  const { images, currentIndex, direction } = useSelector(
    (state) => state.gallery
  );

  return (
    <div className="w-full px-6 md:px-18 lg:px-35 py-10 bg-gradient-to-b bg-white">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
        A sneak peek behind the scenes
      </h1>
      <p className="text-lg md:text-xl leading-relaxed mt-4 text-gray-600">
        We believe that great work culture is a vital ingredient to a company’s
        success. Our team members are encouraged to take ownership and work as a
        unit. Every team member inspires and motivates other members to
        contribute to the team’s success.
      </p>

      <div className="gallery mt-6 flex flex-col items-center justify-center">
        <div className="flex justify-center items-center gap-4">
          <button
            onClick={() => dispatch(prevImage())}
            className="w-[40px] h-[40px] rounded-full border-[1px] border-blue-800 flex items-center justify-center hover:bg-blue-800 hover:text-white transition"
          >
            <i className="ri-skip-left-line text-lg"></i>
          </button>

          <div className="w-[65vw] h-[60vh] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.img
                key={currentIndex}
                src={images[currentIndex]}
                alt="sneak peek"
                className="rounded-[12px] object-cover w-full h-full shadow-lg"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6 }}
              />
            </AnimatePresence>
          </div>

          <button
            onClick={() => dispatch(nextImage())}
            className="w-[40px] h-[40px] rounded-full border-[1px] border-blue-800 flex items-center justify-center hover:bg-blue-800 hover:text-white transition"
          >
            <i className="ri-skip-right-line text-lg"></i>
          </button>
        </div>

        <div className="w-[65vw] gap-3 overflow-hidden flex mt-6 mb-4 h-[18vh]">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`thumb-${index}`}
              onClick={() => dispatch(setImageIndex(index))}
              className={`w-[20vw] cursor-pointer rounded-[10px] object-cover h-full transition-all duration-300 ${
                currentIndex === index
                  ? "ring-4 ring-blue-600 scale-105"
                  : "opacity-70 hover:opacity-100"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SneakPeekGallery;
