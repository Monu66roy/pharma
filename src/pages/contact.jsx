import React, { useEffect } from "react";
import { MdEmail, MdLocationOn, MdPhone, MdPerson, MdMessage, MdCall } from "react-icons/md";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { sendMessage, resetStatus } from "../store/contactSlice";
import { Toaster } from "react-hot-toast";

const InputField = ({ icon: Icon, type = "text", placeholder, register, error, ...rest }) => (
  <div className="relative">
    {Icon && <Icon className={`absolute left-3 ${type === "textarea" ? "top-3" : "top-1/2 -translate-y-1/2"} text-gray-400 text-lg`} />}
    {type === "textarea" ? (
      <textarea
        placeholder={placeholder}
        rows={3}
        {...register}
        className={`border rounded-lg p-3 pl-10 w-full focus:outline-none focus:ring-2 focus:ring-blue-200 resize-none ${
          error ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
        }`}
        {...rest}
      />
    ) : type === "select" ? (
      <select
        {...register}
        className={`border rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-200 ${
          error ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
        }`}
        {...rest}
      >
        {rest.children}
      </select>
    ) : (
      <input
        type={type}
        placeholder={placeholder}
        {...register}
        className={`border rounded-lg p-3 pl-10 w-full focus:outline-none focus:ring-2 focus:ring-blue-200 ${
          error ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
        }`}
        {...rest}
      />
    )}
    {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
  </div>
);

const Contact = () => {
  const dispatch = useDispatch();
  const { loading, success } = useSelector((state) => state.contact);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  useEffect(() => {
    if (success) {
      reset();
      dispatch(resetStatus());
    }
  }, [success, reset, dispatch]);

  const onSubmit = (data) => dispatch(sendMessage(data));

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  const address = [
    {
      title: "Registered Address",
      email: "raytushar92011@gmail.com",
      phone: "+977 9827892011",
      location: "Nepal, Lalitpur, Kathmandu, Nakhu, Nepal Medicity",
      image: "https://www.fintecharbor.com/wp-content/uploads/2023/08/2023-08-26-1-a-min-1200x900.jpg"
    },
    {
      title: "Corporate Address",
      email: "tushar90parshad@gmail.com",
      phone: "+977 9827892011",
      location: "74-75 Scindia House, 1st Floor, Connaught Place, New Delhi - 110001",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-YBARMzF0wi83bu-VmVbMriKeOHaNR4U8BA&s"
    },
  ];

  const services = [
    { title: "24/7 Support", desc: "Our team is available round the clock to answer your queries.", img: "https://www.shutterstock.com/image-vector/24-hours-medical-servises-247-260nw-2303513365.jpg" },
    { title: "Expert Guidance", desc: "Receive advice from professionals with years of experience.", img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=400&q=80" },
    { title: "Fast Response", desc: "We prioritize urgent queries and ensure timely replies.", img: "https://cheekandscott.com/wp-content/uploads/2019/08/lab-prices-slider-Recovered.jpg" },
  ];

  return (
    <div className="w-full bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-[80vh]">
      <Toaster position="top-right" />

      {/* Hero Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://www.rm-solutions.com/hubfs/Blog%20Header%20%2886%29.png')" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        {/* <motion.div variants={itemVariants} className="relative z-10 px-6 md:px-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-300 mb-4">
            Phar<span className="text-blue-400">ma</span>
          </h1>
          <p className="text-gray-300 text-sm md:text-lg max-w-[60%] mx-auto leading-[1.8]">
            Our support team is ready to assist you. Reach out anytime for guidance and help. Whether it’s a product inquiry,
            feedback, or technical support, we are here to make your experience smooth and reliable.
          </p>
        </motion.div> */}
      </motion.div>

      {/* Addresses */}
      <motion.div initial="hidden" animate="visible" variants={containerVariants} className="w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-6 mt-10 px-6 md:px-0">
        {address.map((addr, idx) => (
          <motion.div key={idx} variants={itemVariants} whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }} className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 transition-all duration-300">
            <img src={addr.image} alt={addr.title} className="rounded-xl mb-4 w-full h-40 object-cover" />
            <h3 className="text-lg md:text-xl font-semibold mb-4 text-gray-800">{addr.title}</h3>
            <div className="space-y-3 text-sm md:text-base">
              <div className="flex items-center gap-3"><div className="bg-blue-100 p-2 rounded-full"><MdEmail className="text-blue-600 text-lg" /></div><p className="text-gray-700">{addr.email}</p></div>
              <div className="flex items-center gap-3"><div className="bg-green-100 p-2 rounded-full"><MdPhone className="text-green-600 text-lg" /></div><p className="text-gray-700">{addr.phone}</p></div>
              <div className="flex items-start gap-3"><div className="bg-red-100 p-2 rounded-full"><MdLocationOn className="text-red-600 text-lg" /></div><p className="text-gray-700 leading-snug">{addr.location}</p></div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Services */}
      <motion.div initial="hidden" animate="visible" variants={containerVariants} className="w-full max-w-7xl mx-auto mt-12 px-6 md:px-0">
        <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-bold mb-4 text-gray-800 text-center">Why Contact Us?</motion.h2>
        <motion.p variants={itemVariants} className="text-gray-700 text-center max-w-3xl mx-auto mb-8">
          We believe in delivering personalized support to every customer. Our dedicated team ensures that all inquiries
          are answered promptly and professionally. Explore our services, ask questions, or share your feedback with us.
        </motion.p>
        <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-6">
          {services.map((item, idx) => (
            <motion.div key={idx} variants={itemVariants} className="bg-white rounded-2xl shadow-lg p-5 text-center hover:scale-105 transition-transform">
              <img src={item.img} alt={item.title} className="w-full h-32 object-cover rounded-xl mb-3" />
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Map & Form */}
      <motion.div initial="hidden" animate="visible" variants={containerVariants} className="w-full max-w-7xl mx-auto mt-12 px-6 md:px-0 mb-20 flex flex-col md:flex-row ">
        <motion.div variants={itemVariants} className="md:w-1/2 h-80 md:h-auto overflow-hidden shadow-lg relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.1234567890123!2d85.3240!3d27.7172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190a2c2c0c0b%3A0x1234567890abcdef!2sDemo%20Pharmacy%20Kathmandu!5e0!3m2!1sen!2snp!4v1234567890!5m2!1sen!2snp"
            width="100%" height="100%" className="border-0" allowFullScreen loading="lazy" title="Demo Pharmacy Map"
          />
          <div className="absolute top-3 left-3 bg-white bg-opacity-90 px-3 py-1 rounded-lg shadow">
            <p className="text-xs font-semibold text-gray-800">Demo Pharmacy Location</p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="md:w-1/2 bg-white p-6 md:p-10 shadow-xl border border-gray-200">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">Get in Touch</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <InputField icon={MdPerson} placeholder="Name *" register={register("name", { required: "Name is required" })} error={errors.name} />
            <InputField icon={MdEmail} type="email" placeholder="Email *" register={register("email", { required: "Email is required", pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" } })} error={errors.email} />
            <InputField icon={MdCall} type="tel" placeholder="Phone *" register={register("phone", { required: "Phone number is required", pattern: { value: /^[0-9]{10,15}$/, message: "10-15 digits required" } })} error={errors.phone} />
            <InputField type="select" register={register("reason", { required: "Please select a reason" })} error={errors.reason}>
              <option value="">---Select Reason---</option>
              <option value="General Inquiry">General Inquiry</option>
              <option value="Support">Support</option>
              <option value="Feedback">Feedback</option>
            </InputField>
            <InputField icon={MdMessage} type="textarea" placeholder="Comment *" register={register("comment", { required: "Comment is required" })} error={errors.comment} />

            <button type="submit" disabled={loading} className={`w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition transform hover:scale-105 shadow-md ${loading ? "opacity-50 cursor-not-allowed" : ""}`}>
              {loading ? "Sending..." : "Submit"}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Contact;
