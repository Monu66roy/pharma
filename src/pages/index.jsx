import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FeatureCard from "../components/FeatureCard";
import ImageCard from "../components/ImageCard";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import SpecialOfferCard from "../components/SpecialOfferCard";
import FeedbackCard from "../components/FeedbackCard";

const HeroSection = () => {
  const { slides,specialoffer, floatingDecorations, features, imageCards2, ProductData } = useSelector(
    (state) => state.hero
  );

  const imageCards = imageCards2.slice(0, 3);
  const products = ProductData.slice(0, 5);
  const special = specialoffer.slice(0,5);

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const variants = {
    enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <div className="w-full">
      <div className="relative w-full h-[80vh] flex justify-center items-center overflow-hidden bg-gradient-to-r from-blue-800 to-blue-500">
        {floatingDecorations.map((item) => (
          <motion.img
            key={item.id}
            src={item.img}
            alt="decoration"
            className="absolute pointer-events-none"
            style={{ top: item.top, left: item.left, width: item.size, height: item.size }}
            animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={slides[current].id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="flex w-full h-full justify-center items-center px-4 sm:px-16"
          >
            <div className="w-full md:w-1/2 text-white">
              <h1 className="text-2xl sm:text-[2.8rem] font-extrabold leading-[1.3] uppercase drop-shadow-md">
                {slides[current].title}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-gray-100">
                {slides[current].desc}
              </p>
              <div className="flex flex-col sm:flex-row mt-8 sm:mt-10 gap-4 sm:gap-6">
                <motion.button
                  className="bg-black text-white px-6 sm:px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-gray-800 transition"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  onClick={() => (window.location.href = slides[current].link1)}
                >
                  {slides[current].btn1}
                </motion.button>
                <motion.button
                  className="bg-white text-black px-6 sm:px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-gray-200 transition"
                  animate={{ opacity: [1, 0.7, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  onClick={() => (window.location.href = slides[current].link2)}
                >
                  {slides[current].btn2}
                </motion.button>
              </div>
            </div>
            <motion.div className="w-full md:w-1/2 flex justify-center items-center mt-8 md:mt-0">
              <img
                className="object-contain w-full sm:w-[28rem] md:w-[38rem] h-auto drop-shadow-2xl"
                src={slides[current].img}
                alt={slides[current].title}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-6 flex gap-3">
          {slides.map((_, idx) => (
            <div
              key={idx}
              className={`w-3 h-3 rounded-full transition-all duration-500 ${
                idx === current ? "bg-white scale-125" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              desc={feature.desc}
              index={idx}
            />
          ))}
      </div>
      <div className="bg-white py-16 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">Our Categories</h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {imageCards.map((card, index) => (
            <ImageCard key={card.id} img={card.img} title={card.title} desc={card.desc} index={index} />
          ))}
        </div>
      </div>
      <div className="w-full px-6 sm:px-8 lg:px-12 py-10 bg-gray-50">
        <div className="flex border-b-[1px] border-blue-200 flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <h1 className="text-2xl sm:text-3xl mb-1 font-bold text-gray-800 tracking-tight">
            Trending Products
          </h1>
          <Link
            className="text-blue-600 hover:text-blue-700 hover:underline flex items-center gap-2 text-sm sm:text-base font-medium"
            to="/shop/products"
          >
            View All <i className="ri-arrow-right-line"></i>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-5 lg:gap-5">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
      </div>
      <div className="w-full h-[80vh] flex px-20 sm:px-24  py-8 gap-4">
        <div  className="w-1/2 p-10 flex bg-blue-200 h-full rounded-[10px] overflow-hidden">
          <div className= "w-1/2">
            <span className="discount-persentage text-[12px] font-bold px-6 py-2 text-gray-200 rounded-full  bg-red-600">20% OFF</span>
            <h2 className="text-5xl  hover:text-blue-600  sm:text-3xl font-bold text-gray-800 tracking-tight mt-10">Black Garlic Oil</h2>
            <p className="text-gray-600 text-[16px] mt-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit, blanditiis!</p>
            <p className="discount-price line-through text-gray-400 mt-4"><span>NPR 2000.00</span></p>
            <p className="real-price font-bold text-blue-700 mt-2  text-[20px]"><span>NPR 1200.00</span></p>
            <button className="px-12 py-2 hover:bg-blue-500 text-white rounded-full mt-4 font-bold bg-blue-800">
              Get Now
            </button>
          </div>
          <img className="w-1/2 object-cover" src="https://bazaarica.com/wp-content/uploads/2024/07/10d2783d-9543-44b3-ba58-20977cd8b331-thumbnail-770x770-1.png" alt="" />
        </div >
        <div className="w-1/2 h-full gap-4 flex flex-col rounded-[10px] overflow-hidden">
          <div className="w-full flex h-1/2 overflow-hidden bg-pink-200 p-5 rounded-[10px]">
            <div className="w-1/2">
              <span className="discount-persentage text-[12px] font-bold px-4 py-1.5 text-gray-200 rounded-full  bg-red-600">20% OFF</span>
              <h2 className="text-4xl  hover:text-blue-600  sm:text-2xl font-bold text-gray-800 tracking-tight mt-5">Dental Care Set for Vivid and Bright Smiles</h2>
              <p className="discount-price text-[10px] mt-1 line-through text-gray-400"><span>NPR 1200.00</span></p>
              <p className="real-price font-bold text-blue-700 "><span>NPR 800.00</span></p>
            </div> 
            <img className="w-1/2 h-full object-cover mt-5" src="https://img.pikbest.com/origin/09/29/90/07VpIkbEsTrgv.png!sw800" alt="" />
          </div>
          <div className="w-full flex h-1/2 overflow-hidden bg-yellow-100 p-5 rounded-[10px]">
            <div className="w-full">
              <span className="discount-persentage text-[12px] font-bold px-4 py-1.5 text-gray-200 rounded-full  bg-red-600">20% OFF</span>
              <h2 className="text-4xl  hover:text-blue-600  sm:text-2xl font-bold text-gray-800 tracking-tight mt-5">Banana Flavoured Thoospasrt</h2>
              <p className="discount-price line-through text-gray-400 text-[10px] mt-1"><span>NPR 1200.00</span></p>
              <p className="real-price font-bold text-blue-700"><span>NPR 800.00</span></p>
            </div> 
            <img className=" h-full object-contain" src="https://almansourcosmetic.com/wp-content/uploads/2022/06/collgatt852-1.png" alt="" />
          </div>
        </div>
      </div>
      <div className="w-full flex flex-col h-[80vh] px-6 sm:px-10 py-6 gap-6">
        <div className="w-full border-b border-blue-100 flex justify-between items-center h-[5vh]">
          <h2 className="text-3xl mb-2 font-bold text-gray-800 tracking-tight">Special Offer For You</h2>
          <Link to={'/shop/products'} className="text-blue-700 hover:text-blue-800 text-[16px]" href="#">
            View All <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
        <div className="w-full overflow-x-auto">
          <div className="flex gap-5 py-4 min-w-max">
            {special.map((product, index) => (
              <SpecialOfferCard key={index} {...product}/>
            ))}
        </div>
      </div>
      </div>
      <div className="feedback flex-col w-full h-[60vh] flex px-10">
          <div className="w-full border-b-[1px] border-blue-100 h-[5vh] flex justify-between items-center">
            <h3 className="text-3xl mb-4 font-bold text-gray-800 tracking-tight">What Our Client Say</h3>
            <a className="text-blue-500 hover:text-blue-800 text-[16px]" href="#">View All <i className="ri-arrow-right-line"></i></a>
          </div>
          <div className="feedbackcard-container justify-center mt-5 w-full flex gap-6 flex-wrap">
            <FeedbackCard
              name="John Doe"
              username="johndoe"
              image="https://media.istockphoto.com/id/1682296067/photo/happy-studio-portrait-or-professional-man-real-estate-agent-or-asian-businessman-smile-for.jpg?s=612x612&w=0&k=20&c=9zbG2-9fl741fbTWw5fNgcEEe4ll-JegrGlQQ6m54rg="
              rating={4}
              message="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium, quas. Amet perferendis fugiat repellat!"
            />
            <FeedbackCard
              name="Jane Smith"
              username="janesmith"
              image="https://randomuser.me/api/portraits/women/44.jpg"
              rating={5}
              message="Amazing service! I would highly recommend this to anyone."
            />
            <FeedbackCard
              name="Jane Smith"
              username="janesmith"
              image="https://randomuser.me/api/portraits/women/44.jpg"
              rating={5}
              message="Amazing service! I would highly recommend this to anyone."
            />
          </div>
      </div>
    </div>
  );
};

export default HeroSection;
