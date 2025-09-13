import React, { useState } from 'react';

const Footer = () => {
  const [sendmessage, setSendMessage] = useState('');
  const menuItems = [
    { label: 'Home', href: '/' },
    {
      label: 'Shop',
      href: '#',
      children: [
        { label: 'All Products', href: '/shop/products' },
        { label: 'Categories', href: '#' },
        { label: 'Best Sellers', href: '#' },
      ],
    },
    { label: 'About', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Blog', href: '#' },
    {
      label: 'Pages',
      href: '#',
      children: [
        { label: 'FAQ', href: '#' },
        { label: 'Shipping & Returns', href: '#' },
        { label: 'Terms & Privacy', href: '#' },
      ],
    },
  ];

  return (
    <>
      <div className="footer-container relative w-full bg-blue-950 text-white px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="flex flex-col gap-4 animate-fadeIn">
          <h1 className="text-4xl font-bold tracking-tight">
            Phar<span className="text-blue-500">ma</span>
          </h1>
          <p className="text-sm md:w-[18rem] text-gray-300 leading-relaxed">
            At our pharmacy, we are dedicated to providing top-notch healthcare solutions with quality, safety, and personalized care.
          </p>
        </div>
        <div className="flex flex-col gap-3 animate-fadeIn delay-100">
          <h1 className="text-[20px] font-semibold pb-2">Quick Links</h1>
          {menuItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="text-sm text-gray-300 hover:text-blue-400 transition duration-300"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-3 animate-fadeIn delay-200">
          <h1 className="text-[20px] font-semibold pb-2">Contact Us</h1>
          <p className="text-[0.9rem]">Tushar Parshad Roy</p>
          <p className="text-[0.9rem]">raytushar92011@gmail.com</p>
          <p className="text-[0.9rem]">+9779827892011</p>
          <div className="flex gap-2 mt-2">
            <input
              type="text"
              placeholder="Send message"
              value={sendmessage}
              onChange={(e) => setSendMessage(e.target.value)}
              className="w-full px-3 py-2 text-[12px] rounded-md border border-gray-600 bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
            />
            <button
              onClick={() => { console.log(sendmessage); setSendMessage(''); }}
              className="bg-blue-500 hover:bg-blue-700 text-white w-[100px] text-[12px] rounded-md font-semibold transition duration-300"
            >
              Send
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-3 animate-fadeIn delay-300">
          <h1 className="text-[20px] font-semibold pb-2">Address Details</h1>
          <p className="flex items-center gap-2">
            <i className="ri-map-pin-line"></i> Lalitpur, Nepal Medicity, 45600
          </p>
          <div className="flex gap-3 mt-5">
            <i className="ri-facebook-circle-fill text-[25px] hover:text-blue-500 cursor-pointer transition duration-300"></i>
            <i className="ri-instagram-fill text-[25px] hover:text-pink-500 cursor-pointer transition duration-300"></i>
            <i className="ri-linkedin-box-fill text-[25px] hover:text-blue-400 cursor-pointer transition duration-300"></i>
            <i className="ri-twitter-fill text-[25px] hover:text-blue-300 cursor-pointer transition duration-300"></i>
            <i className="ri-whatsapp-fill text-[25px] hover:text-green-400 cursor-pointer transition duration-300"></i>
          </div>
        </div>
        <span className="absolute top-10 left-5 w-6 h-6 bg-blue-500 rounded-full animate-bounce-slow opacity-30"></span>
        <span className="absolute top-32 right-10 w-8 h-8 bg-pink-500 rounded-full animate-bounce-slow opacity-30"></span>
        <span className="absolute bottom-20 left-20 w-5 h-5 bg-green-500 rounded-full animate-bounce-slow opacity-30"></span>
      </div>
      <div className="w-full py-4 bg-blue-950 text-center text-gray-400 text-sm border-t border-gray-700 animate-fadeIn delay-400">
        <p>Copyright © 2023 Pharma. All rights reserved.</p>
      </div>
    </>
  );
};

export default Footer;
