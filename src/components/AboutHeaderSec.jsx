import React from 'react';
import { motion } from 'framer-motion';

const AboutHeaderSec = () => {
  return (
    <section className='w-full h-[76vh] relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-500 overflow-hidden'>
      <div className='container mx-auto flex flex-col md:flex-row items-center h-full px-6 md:px-20'>
        <div className='md:w-1/2 flex flex-col justify-center h-full text-white'>
          <motion.p 
            className='text-xl md:text-2xl tracking-tight mb-5'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Welcome to Nepal's Leading Digital Healthcare Platform
          </motion.p>
          <motion.h1
            className='text-3xl md:text-5xl font-extrabold mb-6'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            We Focus on Simplifying Healthcare & Impacting Lives!
          </motion.h1>
          <motion.button
            className='bg-white text-blue-800 font-semibold py-3 px-6 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 w-max'
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.button>
        </div>
        <div className='md:w-1/2 flex justify-center items-center relative mt-10 md:mt-0'>
          <motion.div
            className='w-100 h-full md:w-123 md:h-full rounded-3xl relative overflow-hidden'
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <img 
              src='https://blog.meditsimple.com/wp-content/uploads/2021/02/medicine-pharmacy-main.png' 
              alt='Healthcare' 
              className='w-full mt-10 h-full object-cover rounded-3xl'
            />
          </motion.div>
          <div className='absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full opacity-30 blur-2xl animate-pulse'></div>
          <div className='absolute -bottom-10 -left-10 w-32 h-32 bg-white rounded-full opacity-20 blur-xl animate-pulse'></div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeaderSec;
