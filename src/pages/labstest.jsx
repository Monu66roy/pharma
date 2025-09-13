import React, { useState, useRef } from "react";
import { useSelector } from "react-redux";
import { selectLabTests } from "../store/labTestSlice";
import LabTestCard from "../components/LabTestCard";
import StepCard from "../components/StepCard";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const Labtest = () => {
  const tests = useSelector(selectLabTests);
  const [openIndex, setOpenIndex] = useState(null);
  const steps = [
    {
      step: 1,
      image:
        "https://pharmeasy.in/diagnostics/_next/image?url=https%3A%2F%2Fcdn.pharmeasy.in%2Fcms%2Fhomepage_assets%2Fprocess_works_1.png&w=1920&q=75",
      title: "Vaccinated Phlebotomists",
      description: "Only vaccinated phlebotomists are assigned orders to ensure safety.",
    },
    {
      step: 2,
      image:
        "https://pharmeasy.in/diagnostics/_next/image?url=https%3A%2F%2Fcdn.pharmeasy.in%2Fcms%2Fhomepage_assets%2Fprocess_works_2.png&w=1920&q=75",
      title: "Scheduled Appointments",
      description: "Book your preferred time slot and our phlebotomist will arrive on time.",
    },
    {
      step: 3,
      image:
        "https://pharmeasy.in/diagnostics/_next/image?url=https%3A%2F%2Fcdn.pharmeasy.in%2Fcms%2Fhomepage_assets%2Fprocess_works_3.png&w=1920&q=75",
      title: "Safe Sample Collection",
      description: "All samples are collected hygienically and transported securely to the lab.",
    },
    {
      step: 4,
      image:
        "https://pharmeasy.in/diagnostics/_next/image?url=https%3A%2F%2Fcdn.pharmeasy.in%2Fcms%2Fhomepage_assets%2Fprocess_works_3.png&w=1920&q=75",
      title: "Safe Sample Collection",
      description: "All samples are collected hygienically and transported securely to the lab.",
    },
    {
      step: 5,
      image:
        "https://pharmeasy.in/diagnostics/_next/image?url=https%3A%2F%2Fcdn.pharmeasy.in%2Fcms%2Fhomepage_assets%2Fprocess_works_3.png&w=1920&q=75",
      title: "Safe Sample Collection",
      description: "All samples are collected hygienically and transported securely to the lab.",
    },
    
  ];

  const faqs = [
    {
      question: "Can I book a lab or blood test online?",
      answer:
        "You can book a lab or a blood test at home with Pharma Labs. To schedule the same, visit Pharma.in/diagnostics or click on Lab Tests on the Pharma website or app.",
    },
    {
      question: "Are home sample collections available?",
      answer:
        "Yes, trained professionals can collect samples from your home, ensuring safe and hygienic testing.",
    },
    {
      question: "How do I get my test reports?",
      answer:
        "Reports are delivered digitally through the Pharma website and app. You’ll be notified as soon as they’re ready.",
    },
    {
      question: "Is there any discount on lab tests?",
      answer:
        "Pharma offers regular discounts and affordable pricing. Keep checking the app for the latest offers.",
    },
    {
      question: "Do I need a doctor’s prescription to order a blood test online?",
      answer:
        "You do not need a doctor’s prescription to book a blood test online. Anyone can book a test without a prescription.",
    },
    {
      question: "How do I prepare for a blood or a lab test?",
      answer:
        "The preparation for the blood or lab test depends on the nature of the test. There are some tests that require fasting for 10 to 12 hours prior to the test. For others, no preparation has to be done. The phlebotomist will inform you beforehand.",
    },
    {
      question: "How long does it take to get the results of a lab test?",
      answer:
        "Pharma Labs delivers test results in a timely manner, so quick medical action can be taken. Depending on the kind of test, it can take anywhere between 12 to 36 hours after sample collection to generate the reports.",
    },
    {
      question: "How much does an online lab test cost?",
      answer:
        "The price of a lab test starts from Rs. 200 onwards. The price varies, depending on the test, the location of sample collection, and availability of offers and discounts",
    },
    {
      question:
        "Are there any risks or potential complications associated with online blood or lab tests?",
      answer:
        "Booking an online test with Pharma is safe and reliable, as all safety protocols are adhered to. These home tests are as reliable and safe as a physical test done in a diagnostic centre.",
    },
  ];

  const toggleFAQ = (index) => setOpenIndex(openIndex === index ? null : index);

  // Ref for scrolling steps
  const scrollRef = useRef(null);
  const scrollSteps = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 px-8 md:px-35 py-8">
      <h1 className="text-3xl md:text-xl font-extrabold text-gray-700 mb-8">
        Book Your <span className="text-blue-500">Lab</span> and{" "}
        <span className="text-blue-500">Blood Tests</span> Online
      </h1>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="w-full lg:w-2/3 grid grid-cols-1 gap-6">
          {tests.map((test, index) => (
            <LabTestCard key={index} test={test} />
          ))}
        </div>
        <div className="w-full lg:w-1/3 sticky top-20">
          <div className="w-full flex flex-col justify-center items-center bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-md text-center text-white p-6">
            <p className="text-lg font-semibold">Please select a test to proceed</p>
            <button className="mt-4 bg-white text-blue-600 font-bold text-lg px-8 py-3 rounded-md shadow hover:bg-gray-100 transition">
              View Cart
            </button>
          </div>
        </div>
      </div>

      {/* Lab info */}
      <div className="mt-12 bg-white p-6">
        <h1 className="text-3xl font-extrabold mb-3 text-gray-600"> Lab tests at your doorstep </h1>
        <h2 className="text-lg font-bold mb-2 text-gray-700"> When do you Need a Lab Test? </h2>
        <p className="text-gray-600 leading-relaxed"> A lab test or blood test is needed if a doctor has prescribed it, or if you want to monitor your health parameters. A lab test is usually done to assess the general health, monitor if the symptoms are being caused due to certain illness, and to detect the efficiency of a treatment. </p>
        <p className="mt-3 text-gray-600 leading-relaxed"> Visiting a diagnostic centre can be time consuming, especially when there are long queues. Pharma Labs offers home blood test service, where an experienced phlebotomist will collect the sample at your location. This facility is offered in most major cities, with 500+ tests to choose from. </p>
        
        <h2 className="text-lg mt-6 font-bold mb-2 text-gray-700"> How are Lab Tests Performed? </h2>
        <p className="text-gray-600 leading-relaxed"> The process is simple and convenient. A phlebotomist from Pharma Labs will arrive at the specified time, and draw blood in a hygienic manner using sterilised and disposable needles. Samples are then sent to the lab for analysis. </p>
        <h2 className="text-lg mt-6 font-bold mb-2 text-gray-700"> Why Choose Pharma </h2> 
        <ul className="list-disc list-inside p-2 text-gray-600 leading-relaxed space-y-2"> 
          <li> Pharma makes booking simple — just visit the website and book tests within seconds. </li> 
          <li>Affordable pricing with discounts available from time to time.</li> 
          <li>User-friendly interface with regular updates to the website.</li> 
          <li>24/7 availability of services for your convenience.</li> 
          <li> Services spread across large and small cities, ensuring accessibility everywhere. </li> 
        </ul> 
      </div>

      {/* FAQ Section */}
      <div className="w-full bg-white p-6">
        <h1 className="text-2xl text-gray-700 font-extrabold mb-4">Frequently Asked Questions</h1>
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-gray-300 py-4 cursor-pointer" onClick={() => toggleFAQ(index)}>
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-gray-800">{faq.question}</p>
              <ChevronDown
                className={`w-6 h-6 text-gray-600 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}
              />
            </div>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 text-gray-600 leading-relaxed">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Steps Section with horizontal scroll */}
      <div className="w-full py-8">
        <h1 className="text-3xl font-extrabold mb-6 text-gray-600">
          How Our Test Process Works!
        </h1>
        <div className="relative">
          {/* Scroll Buttons */}
          <button
            onClick={() => scrollSteps("left")}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10 hover:bg-gray-100 transition"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <button
            onClick={() => scrollSteps("right")}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10 hover:bg-gray-100 transition"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          <div ref={scrollRef} className="flex gap-6 overflow-x-auto scroll-smooth ">
            {steps.map((s) => (
              <StepCard
                key={s.step}
                step={s.step}
                image={s.image}
                title={s.title}
                description={s.description}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Labtest;
