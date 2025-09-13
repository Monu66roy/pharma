import React, { useState} from "react";
import { motion, AnimatePresence } from "framer-motion";
import AboutHeaderSec from "../components/AboutHeaderSec";
import { MapPin } from "lucide-react";
import SneakPeekGallery from "../components/SneakPeekGallery";
const aboutData = [
  {
    title: "Order Medicines & Healthcare Products Online",
    content:
      "PharmEasy offers 1 lakh+ medicines and health products across various categories through its retail partners spread across the country. You can place an order on our website/app and we will deliver your medicine order in as low as 4 hours, with guaranteed delivery in 24-48* hrs! Pay online or opt for COD.",
    button: "Order Medicines Now",
  },
  {
    title: "Book diagnostic tests online",
    content:
      "Simply book a lab test and have your test sample collected from the comfort of your home. Get your test results delivered online.",
    button: "Book a Lab Test Now",
  },
  {
    title: "Authoritative & Trustworthy Content",
    content:
      "Our team of experts work hard to provide reliable, accurate and trusted information. Our objective is to make healthcare services accessible and deliver credible, carefully handpicked, validated and well-curated healthcare content. All our medicine and healthcare content is strictly moderated by our team of healthcare experts, qualified and trusted doctors, pharmacists, and editors.",
    button: "Know more About our Editorial Policy",
  },
];

const About = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const handleHoverStart = (index) => setActiveIndex(index);
  const handleHoverEnd = () => setActiveIndex(null);

  return (
    <>
      <AboutHeaderSec />
      <div className="w-full flex flex-col items-center gap-6 px-2 py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="w-full max-w-[79vw] flex flex-col gap-6">
          {aboutData.map((item, index) => (
            <motion.div
              key={index}
              className="w-full bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-2xl transition-shadow duration-300"
              onHoverStart={() => handleHoverStart(index)}
              onHoverEnd={handleHoverEnd}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex justify-between items-center p-6">
                <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                  {item.title}
                </h2>
                <motion.span
                  className="text-3xl text-gray-500"
                  animate={{ rotate: activeIndex === index ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  +
                </motion.span>
              </div>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    className="px-6 pb-6 text-gray-700 border-t border-gray-200"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  >
                    <p className="leading-relaxed">{item.content}</p>
                    <button className="px-5 mt-5 py-2 bg-blue-600 rounded-lg text-white font-medium shadow-md hover:bg-blue-700 transition-all duration-300">
                      {item.button}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="w-full px-6 md:px-20 lg:px-40 py-8 bg-gray-50">
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
          What is Pharma?
        </h1>
        <p className="text-lg md:text-xl text-gray-600 font-semibold">
          Pharma is a consumer healthcare “super app”.
        </p>
        <p className="text-base md:text-lg mt-3 leading-relaxed text-gray-700 max-w-4xl">
          Pharma is a consumer healthcare “super app” that provides consumers with
          on-demand, home delivered access to a wide range of prescription, OTC
          pharmaceutical, other consumer healthcare products, comprehensive diagnostic
          test services, and teleconsultations thereby serving their healthcare needs.
        </p>
        <p className="text-base italic text-gray-500 mt-4">
          To change the face of healthcare in Nepal, one consumer at a time.
        </p>
        <div className="w-full mt-18 grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-blue-600">
              25 Million
            </h1>
            <p className="mt-2 text-gray-600">
              Registered Users as of Jun 30, 2021
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-blue-600">
              8.8 Million
            </h1>
            <p className="mt-2 text-gray-600">
              PharmEasy Orders as of FY21
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-blue-600">
              2.4 Million
            </h1>
            <p className="mt-2 text-gray-600">
              Transacting customers as of FY21
            </p>
          </motion.div>
        </div>
      </div>
      <div className="w-full h-[17vh] bg-blue-800 text-white flex items-center justify-center overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap border-b-[1px] border-t-[1px] border-blue-200 text-[2.5rem] md:text-4xl lg:text-6xl uppercase font-extrabold"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            duration: 140,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {Array(6)
            .fill(
              "Our ultimate goal is to provide affordable healthcare to one and all. Our ultimate goal is to provide affordable healthcare to one and all. Our ultimate goal is to provide affordable healthcare to one and all."
            )
            .map((text, i) => (
              <span key={i} className="mr-16">
                {text}
              </span>
            ))}
        </motion.div>
      </div>
      <div className="w-full  px-6 md:px-18 lg:px-28 py-16 bg-gradient-to-b bg-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="max-w-4xl  mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Core Values of PharmEasy
          </h2>
          <p className="text-lg md:text-xl leading-relaxed mt-4 text-gray-600">
            To further our vision and goals, we came up with the following core values. 
            Our values are highly instrumental in deciding where we want to go and how we will get there.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full mt-12 relative"
        >
          <img
            className="w-full h-[100vh] object-contain"
            src="https://assets.pharmeasy.in/web-assets/about_us/values.png?dim=1440x1440&q=75"
            alt="Core Values of PharmEasy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 via-transparent to-transparent pointer-events-none"></div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute bottom-10 left-10 text-white"
          >
            <h3 className="text-2xl md:text-3xl font-semibold drop-shadow-lg">
              Empowering Healthcare With Strong Values
            </h3>
          </motion.div>
        </motion.div>
      </div>
      <SneakPeekGallery/>
      <div className="w-full px-6 md:px-18 lg:px-35 py-4 md:py-18 lg:py-5 flex flex-col gap-4 justify-center">
        <h1 className="text-3xl font-extrabold text-gray-800">Rewards & Recognition</h1>
        <p className="text-[18px] leading-[1.5] w-[88%] mb-5 text-gray-900">We were rated among the ‘Most Trusted Brands in 2016’ by World Consulting and Research Corporation Rewards 0. PharmEasy featured on CB Insights “The Digital Health 150” list in 2020, which ranks the most promising startups in the digital health sector, a list that US-based firms usually dominate.</p>
        <div className="flex gap-10">
          <img className="w-[100px] h-[80px] mb-5" src="https://assets.pharmeasy.in/web-assets/_next/icons/wcrc.png?dim=256x256&q=75" alt="logo" />
          <img className="w-[80px] h-[100px] mb-5" src="https://assets.pharmeasy.in/web-assets/_next/icons/digital_health.png?dim=256x256&q=75" alt="" />
        </div>
      </div>
      <div className="w-full border-b-[1px] border-blue-100 px-6 md:px-18 lg:px-35 py-12 bg-gradient-to-b flex flex-col gap-8">
        <h1 className="text-3xl md:text-3xl font-extrabold text-gray-800">
          Get in touch with us
        </h1>
        <div className="w-full flex flex-col lg:flex-row gap-8 items-center lg:items-start">
          <a
            href="https://www.google.com/maps?q=27.6675,85.3256&hl=en&z=15"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full lg:w-1/2 h-[300px] lg:h-[400px] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
          >
            <iframe
              className="w-full h-full border-none"
              src="https://www.google.com/maps?q=27.6675,85.3256&hl=en&z=15&output=embed"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </a>
          <div className="w-full lg:w-1/2 bg-white  p-8 flex flex-col justify-center">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-gray-800" />
              Kathmandu Office
            </h3>
            <p className="text-lg text-gray-700 mt-4 leading-relaxed">
              Office No. 201, Kumaripati, Lalitpur – Near Big Mart, Bagmati Province, Nepal
            </p>
            <a
              href="https://www.google.com/maps?q=27.6675,85.3256&hl=en&z=15"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 px-6 py-3 bg-blue-500 text-white font-medium rounded-[10px] shadow-md hover:bg-blue-700 transition-all w-fit"
            >
              View on Google Maps →
            </a>
          </div>
        </div>
      </div>
      <div className="w-full px-6 md:px-12 lg:px-20 py-12 bg-gradient-to-b ">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-300 group">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-green-50 rounded-full group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="50" height="50" viewBox="0 0 50 50">
                  <g fill="none" fill-rule="evenodd">
                      <path fill="#F4F7FB" d="M49.935 25.034c0 13.659-11.162 24.731-24.93 24.731-13.77 0-24.932-11.072-24.932-24.73C.073 11.374 11.235.302 25.004.302c13.77 0 24.931 11.073 24.931 24.731"></path>
                      <path fill="#3CCEA5" d="M13.863 40.483l4.214-.411a.626.626 0 0 1 .505.18l3.192 3.205c.338.34.92.188 1.046-.274l2.871-10.568a.618.618 0 0 0-.387-.741l-8.49-3.099a.624.624 0 0 0-.82.423L13.2 39.71a.62.62 0 0 0 .664.774"></path>
                      <path fill="#3EC19D" d="M16.17 28.54l-1.332 5.005.959.014c.841 0 1.682.632 1.888 1.446l.287 1.201c.185.794.985 1.181 1.744.814l1.15-.529c.78-.346 1.847-.122 2.36.53l.82.956c.047.057.096.107.147.153l1.647-6.061-9.67-3.528z"></path>
                      <path fill="#3CCEA5" d="M36.364 40.483l-4.215-.411a.626.626 0 0 0-.504.18l-3.193 3.205a.626.626 0 0 1-1.046-.274l-2.87-10.568a.618.618 0 0 1 .386-.741l8.491-3.099a.624.624 0 0 1 .819.423l2.796 10.511a.62.62 0 0 1-.664.774"></path>
                      <path fill="#3EC19D" d="M34.057 28.54l1.33 5.005-.957.014c-.841 0-1.683.632-1.888 1.446l-.287 1.201c-.185.794-.986 1.181-1.745.814l-1.15-.529c-.779-.346-1.846-.122-2.36.53l-.82.956a1.516 1.516 0 0 1-.147.153l-1.646-6.061 9.67-3.528z"></path>
                    <g transform="translate(19.23 16.98)">
                      <path fill="#F4F6FA" d="M-.726 9.477H9.621V-.787H-.726z"></path>
                    </g>
                    <path fill="#3CCEA5" d="M38.289 21.865c-.513-.652-.513-1.71 0-2.362l.78-.977c.533-.631.349-1.466-.41-1.833l-1.15-.55c-.76-.345-1.252-1.302-1.047-2.117l.267-1.18c.185-.815-.37-1.467-1.21-1.487h-1.294c-.841 0-1.682-.672-1.888-1.466l-.287-1.221c-.205-.794-.985-1.16-1.765-.815l-1.149.53c-.76.366-1.826.122-2.34-.51l-.82-.976c-.534-.632-1.396-.632-1.93 0l-.82.977c-.513.63-1.58.875-2.36.509l-1.15-.53c-.76-.346-1.56.02-1.744.815l-.287 1.221c-.206.794-1.047 1.466-1.888 1.466h-1.314c-.82.02-1.375.672-1.19 1.486l.267 1.181c.205.815-.288 1.772-1.047 2.118l-1.15.55c-.759.366-.964 1.2-.43 1.832l.8.977c.513.651.513 1.71 0 2.362l-.8.957c-.534.651-.329 1.465.43 1.832l1.15.55c.76.366 1.252 1.323 1.047 2.117l-.267 1.222c-.185.794.37 1.466 1.19 1.466l1.314.02c.841 0 1.682.631 1.888 1.445l.287 1.202c.185.794.985 1.18 1.744.814l1.15-.53c.78-.345 1.847-.121 2.36.53l.82.957c.534.651 1.396.651 1.93 0l.82-.957c.514-.651 1.58-.875 2.34-.53l1.15.53c.779.367 1.559-.02 1.764-.814l.287-1.202c.206-.814 1.047-1.445 1.888-1.445l1.293-.02c.842 0 1.396-.672 1.211-1.466l-.267-1.222c-.205-.794.288-1.75 1.047-2.117l1.15-.55c.759-.367.943-1.18.41-1.832l-.78-.957z"></path>
                    <path fill="#3EC19D" d="M34.907 21.563c-.382-.485-.382-1.274 0-1.76l.582-.729c.397-.47.26-1.092-.306-1.365l-.857-.41c-.566-.258-.933-.972-.78-1.579l.198-.88c.138-.607-.275-1.093-.902-1.108h-.964c-.627 0-1.254-.5-1.407-1.092l-.215-.911c-.152-.592-.734-.865-1.315-.607l-.857.394c-.566.274-1.361.091-1.744-.38l-.612-.728c-.398-.47-1.04-.47-1.438 0l-.612.729c-.382.47-1.178.653-1.759.38l-.857-.395c-.566-.258-1.162.015-1.3.607l-.214.91c-.153.592-.78 1.093-1.408 1.093h-.979c-.612.015-1.025.501-.887 1.108l.199.88c.153.607-.214 1.32-.78 1.579l-.857.41c-.566.273-.72.895-.321 1.365l.596.729c.383.486.383 1.275 0 1.76l-.596.714c-.398.486-.245 1.092.321 1.366l.857.41c.566.273.933.986.78 1.578l-.199.91c-.138.592.275 1.093.887 1.093l.98.016c.627 0 1.254.47 1.407 1.077l.214.895c.138.592.734.88 1.3.607l.857-.394c.581-.258 1.377-.091 1.76.394l.611.714c.398.485 1.04.485 1.438 0l.612-.714c.383-.485 1.178-.652 1.744-.394l.857.394c.581.274 1.163-.015 1.315-.607l.215-.895c.153-.607.78-1.077 1.407-1.077l.964-.016c.627 0 1.04-.5.902-1.092l-.198-.911c-.153-.592.214-1.305.78-1.579l.857-.41c.566-.273.703-.88.306-1.365l-.582-.714z"></path>
                    <path stroke="#FFF" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.886" d="M20.466 21.14l2.779 2.665 6.297-6.247"></path>
                  </g>
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800">1 Lakh+ Products</h3>
            <p className="mt-3 text-gray-600 leading-relaxed">
              We maintain strict quality controls on all our partner retailers, ensuring you always get standard quality products.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-300 group">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-green-50 rounded-full group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="50" height="50" viewBox="0 0 50 50">
                  <g fill="none" fill-rule="evenodd">
                    <g transform="translate(0 .069)">
                      <path fill="#F4F7FB" d="M49.87 24.966c0 13.716-11.164 24.836-24.935 24.836C11.164 49.802 0 38.682 0 24.966 0 11.249 11.164.13 24.935.13 38.706.13 49.87 11.249 49.87 24.966"></path>
                    </g>
                    <g transform="translate(0 .069)">
                      <path fill="#F4F7FB" d="M49.87 24.966c0 13.716-11.164 24.836-24.935 24.836C11.164 49.802 0 38.682 0 24.966 0 11.249 11.164.13 24.935.13 38.706.13 49.87 11.249 49.87 24.966"></path>
                    </g>
                      <path fill="#3EC19D" d="M24.935 6.55c-.285.122-14.876 5.774-14.876 5.781v10.623c0 7.365 2.092 16.986 14.876 20.565C37.688 39.94 39.78 30.151 39.78 22.954c.031-3.633.031-10.623.031-10.623 0-.007-14.507-5.636-14.876-5.782"></path>
                      <path fill="#3CCEA5" d="M24.935 9.603c-.238.102-12.419 4.82-12.419 4.827v8.868c0 6.148 1.747 14.18 12.42 17.168 10.646-2.988 12.392-11.16 12.392-17.168.026-3.033.026-8.868.026-8.868 0-.007-12.11-4.706-12.419-4.827"></path>
                      <path fill="#FFF" d="M26.958 20.916h-4.046v-1.12c0-.927.62-1.767 1.532-1.974 1.33-.306 2.514.675 2.514 1.918v1.176zm-1.543 4.8l.302 1.718a.226.226 0 0 1-.223.263l-1.04.002a.224.224 0 0 1-.224-.263l.302-1.72c.012-.06-.019-.118-.071-.153a.926.926 0 0 1-.405-1.019.916.916 0 0 1 .65-.662.947.947 0 0 1 1.214.899.931.931 0 0 1-.434.782c-.052.035-.083.092-.071.153zm3.543-4.8h-.844v-1.104c0-1.408-1.129-2.847-2.528-3.12-2.038-.401-3.83 1.12-3.83 3.048v1.176h-.848c-.701 0-1.272.563-1.272 1.258v7.205c0 .695.57 1.258 1.272 1.258h8.05a1.27 1.27 0 0 0 1.276-1.262v-7.198a1.27 1.27 0 0 0-1.276-1.261z"></path>
                    </g>
                    </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800">Secure Payment</h3>
            <p className="mt-3 text-gray-600 leading-relaxed">
              Enjoy 100% secure and trusted payment protection with multiple payment options.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-300 group">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-green-50 rounded-full group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="50" height="50" viewBox="0 0 50 50">
                  <g fill="none" fill-rule="evenodd">
                    <g transform="translate(0 .069)">
                      <path fill="#F4F7FB" d="M49.87 24.966c0 13.716-11.164 24.836-24.935 24.836C11.164 49.802 0 38.682 0 24.966 0 11.249 11.164.13 24.935.13 38.706.13 49.87 11.249 49.87 24.966"></path></g>
                      <path fill="#3CCEA5" d="M9.001 17.218v18.568a2.272 2.272 0 0 0 2.274 2.265h24.553a2.272 2.272 0 0 0 2.274-2.265V17.218h-29.1z"></path>
                      <path fill="#3BB896" d="M34.464 15.407a1.362 1.362 0 0 1-1.364-1.36c0-.75.61-1.358 1.364-1.358.753 0 1.364.608 1.364 1.359 0 .75-.61 1.359-1.364 1.359m-21.825 0a1.362 1.362 0 0 1-1.364-1.36c0-.75.61-1.358 1.364-1.358.753 0 1.364.608 1.364 1.359 0 .75-.61 1.359-1.364 1.359m23.19-4.53H11.274A2.271 2.271 0 0 0 9 13.143v4.076h29.1v-4.076a2.272 2.272 0 0 0-2.273-2.264"></path>
                      <path fill="#606060" d="M12.639 14.727a.68.68 0 0 1-.682-.68v-3.17a.68.68 0 0 1 .682-.679.68.68 0 0 1 .682.68v3.17a.68.68 0 0 1-.682.679m21.825 0a.68.68 0 0 1-.682-.68v-3.17a.68.68 0 0 1 .682-.679.68.68 0 0 1 .682.68v3.17a.68.68 0 0 1-.682.679"></path>
                      <path fill="#F4F7FB" d="M17.872 25.496h.47c.263 0 .518-.015.766-.045s.47-.096.668-.197c.197-.1.357-.246.478-.438.121-.191.182-.448.182-.77 0-.414-.142-.75-.425-1.013-.283-.262-.652-.393-1.108-.393-.364 0-.69.104-.978.31a1.75 1.75 0 0 0-.63.869l-1.927-.514c.122-.393.294-.735.516-1.028.223-.292.486-.53.79-.717a3.53 3.53 0 0 1 1-.416c.365-.09.744-.136 1.138-.136a4.7 4.7 0 0 1 1.32.181c.415.121.78.3 1.093.537.313.237.564.534.751.891.187.358.28.774.28 1.247 0 .574-.161 1.086-.485 1.534-.324.449-.774.743-1.35.884v.03c.687.101 1.208.393 1.563.877.353.483.53 1.058.53 1.723 0 .513-.098.967-.295 1.36a2.934 2.934 0 0 1-.797.99c-.334.267-.72.468-1.16.604-.44.136-.898.204-1.374.204-.445 0-.864-.048-1.259-.144a3.542 3.542 0 0 1-1.07-.445 3.022 3.022 0 0 1-.826-.779 3.442 3.442 0 0 1-.532-1.14l1.943-.515c.11.444.308.786.591 1.028s.668.363 1.153.363c.243 0 .473-.04.69-.12a1.86 1.86 0 0 0 .577-.34 1.578 1.578 0 0 0 .539-1.218c0-.342-.074-.622-.22-.838a1.481 1.481 0 0 0-.562-.499 2.436 2.436 0 0 0-.766-.234 5.952 5.952 0 0 0-.834-.06h-.44v-1.633zm8.041 1.043c0 .332.023.718.068 1.156.046.438.14.854.281 1.247.142.393.349.725.622.997s.637.408 1.092.408c.456 0 .82-.136 1.093-.408a2.66 2.66 0 0 0 .622-.997 5.26 5.26 0 0 0 .28-1.247c.046-.438.069-.824.069-1.156 0-.333-.023-.718-.068-1.156a5.261 5.261 0 0 0-.281-1.247 2.659 2.659 0 0 0-.622-.997c-.273-.272-.637-.408-1.093-.408-.455 0-.819.136-1.092.408a2.66 2.66 0 0 0-.622.997 5.252 5.252 0 0 0-.28 1.247c-.046.438-.069.823-.069 1.156m-1.82 0c0-.846.068-1.57.204-2.169.137-.599.316-1.103.539-1.51a3.6 3.6 0 0 1 .75-.983 3.253 3.253 0 0 1 1.685-.808c.268-.04.503-.061.705-.061.203 0 .438.02.706.06a3.25 3.25 0 0 1 1.684.808c.278.248.529.575.751.983.223.408.402.912.539 1.511.136.6.205 1.323.205 2.169 0 .846-.069 1.57-.205 2.169-.137.6-.316 1.103-.539 1.51a3.601 3.601 0 0 1-.75.983 3.236 3.236 0 0 1-1.685.809c-.268.04-.503.06-.706.06-.202 0-.437-.02-.705-.06a3.24 3.24 0 0 1-1.684-.809 3.593 3.593 0 0 1-.751-.982c-.223-.408-.402-.912-.539-1.511-.136-.6-.205-1.323-.205-2.17"></path>
                      <path fill="#3CCEA5" d="M36.342 43.203a8.153 8.153 0 0 1-6.13-2.738 8.112 8.112 0 0 1-2.063-5.913c.25-4.324 3.844-7.711 8.183-7.711.158 0 .318.004.477.013 4.515.26 7.976 4.134 7.716 8.637-.25 4.325-3.845 7.712-8.183 7.712"></path>
                      <path fill="#F4F7FB" d="M36.332 26.047v1.587-1.587c-4.76 0-8.705 3.716-8.979 8.46a8.9 8.9 0 0 0 2.264 6.485 8.948 8.948 0 0 0 6.725 3.005c4.76 0 8.704-3.716 8.978-8.46a8.9 8.9 0 0 0-2.264-6.485 8.947 8.947 0 0 0-6.724-3.005m0 1.587c.143 0 .286.004.431.013 4.083.234 7.202 3.726 6.966 7.799-.227 3.929-3.492 6.963-7.387 6.963a7.33 7.33 0 0 1-.432-.012c-4.082-.234-7.201-3.726-6.966-7.799.228-3.929 3.492-6.964 7.387-6.964"></path>
                      <path stroke="#FFF" stroke-linecap="round" stroke-linejoin="round" stroke-width=".84" d="M35.144 35.735l-2.081-2.076 2.081-2.077"></path>
                      <path stroke="#FFF" stroke-linecap="round" stroke-linejoin="round" stroke-width=".84" d="M33.106 33.65h5.635c.48 0 .87.388.87.867v3.077c0 .48-.39.868-.87.868h-1.529"></path>
                    </g>
                  </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800">Easy Return</h3>
            <p className="mt-3 text-gray-600 leading-relaxed">
              Our dynamic return window ensures a smooth and flexible return process for healthcare products.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
