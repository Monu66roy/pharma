import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaLock, FaFacebook, FaGoogle } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import toast, { Toaster } from "react-hot-toast";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accesskey, setAccesskey] = useState("");
  const [isNewUser, setIsNewUser] = useState(false); // toggle for signup

  const togglePassword = () => setShowPassword(!showPassword);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isNewUser) {
      // Sign In logic
      if (role === "user") {
        if (email === "tusharroy92011@gmail.com" && password === "1234") {
          toast.success("User login successful!");
        } else {
          toast.error("Incorrect User credentials!");
        }
      }

      if (role === "admin") {
        if (
          email === "tusharroy92011@gmail.com" &&
          password === "admin123" &&
          accesskey === "123456789"
        ) {
          toast.success("Admin login successful!");
        } else {
          toast.error("Invalid Admin credentials or key!");
        }
      }
    } else {
      // Signup logic
      if (email && password) {
        toast.success("Signup successful! Please login.");
        setIsNewUser(false); // switch back to login
      } else {
        toast.error("Please fill all required fields!");
      }
    }
  };

  return (
    <div className="w-full h-[100vh] flex justify-center items-center bg-gradient-to-r from-blue-50 via-white to-blue-100">
      <Toaster position="top-right" reverseOrder={false} />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-[90%] md:w-[75%] lg:w-[65%] h-[80vh] flex rounded-3xl shadow-2xl overflow-hidden bg-white"
      >
        <div className="hidden md:flex w-1/2 flex-col justify-center items-center bg-blue-500 p-10 text-white">
          <motion.h1
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-extrabold tracking-tight"
          >
            Simplify Management With Our Dashboard
          </motion.h1>
          <p className="mt-4 text-sm leading-[1.6] opacity-90">
            Manage your e-commerce platform with ease. Admins control, users explore.
          </p>
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
            className="w-[80%] mt-8"
            src="https://cdn3d.iconscout.com/3d/premium/thumb/medical-team-3d-icon-png-download-6723356.png"
            alt="illustration"
          />
        </div>
        <div className="w-full md:w-1/2 h-full flex flex-col justify-center items-center px-10 py-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
            Phar<span className="text-blue-500">ma</span>
          </h1>
          <h2 className="text-2xl font-bold mt-2 text-gray-800">
            {isNewUser ? (
              <>
                Welcome <span className="text-blue-500">New User</span>
              </>
            ) : (
              <>
                Welcome <span className="text-blue-500">Back</span>
              </>
            )}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            {isNewUser
              ? "Create your account"
              : `Login to your ${role === "admin" ? "Admin" : "User"} account`}
          </p>
          {!isNewUser && (
            <div className="flex gap-4 mt-4 mb-4">
              <button
                onClick={() => setRole("user")}
                className={`px-4 py-1 rounded-full text-sm font-medium transition ${
                  role === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                User
              </button>
              <button
                onClick={() => setRole("admin")}
                className={`px-4 py-1 rounded-full text-sm font-medium transition ${
                  role === "admin"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Admin
              </button>
            </div>
          )}
          <AnimatePresence mode="wait">
            <motion.form
              key={isNewUser ? "signup" : role}
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="w-full md:w-[80%] flex flex-col gap-4"
            >
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full pl-10 pr-3 py-2 border border-blue-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              <div className="relative">
                <FaLock className="absolute left-3 top-3 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-10 border-blue-200 pr-10 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
                <span
                  onClick={togglePassword}
                  className="absolute right-3 top-3 cursor-pointer text-gray-500 hover:text-blue-500"
                >
                  {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </span>
              </div>
              {!isNewUser && role === "admin" && (
                <input
                  type="text"
                  value={accesskey}
                  onChange={(e) => setAccesskey(e.target.value)}
                  placeholder="Admin Key / Code"
                  className="w-full border-blue-200 pl-3 pr-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              )}

              {!isNewUser && (
                <button
                  type="button"
                  className="self-end text-xs text-gray-500 hover:text-blue-500 hover:underline"
                >
                  Forgot Password?
                </button>
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="mt-2 bg-blue-500 text-white font-semibold py-2 rounded-lg shadow-md hover:bg-blue-600 transition"
              >
                {isNewUser
                  ? "Sign Up"
                  : role === "admin"
                  ? "Admin Login"
                  : "User Login"}
              </motion.button>
              {!isNewUser && role === "user" && (
                <div className="flex flex-col gap-3 mt-3">
                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 w-full py-2 border border-blue-500 rounded-lg hover:bg-gray-100 transition"
                  >
                    <FaGoogle className="text-blue-500" /> Continue with Google
                  </button>
                  <button
                    type="button"
                    className="flex items-center justify-center gap-2 w-full py-2 border border-blue-500 rounded-lg hover:bg-gray-100 transition"
                  >
                    <FaFacebook className="text-blue-500" /> Continue with Facebook
                  </button>
                </div>
              )}

              <p className="text-center text-sm text-gray-500 mt-2">
                {isNewUser ? (
                  <>
                    Already have an account?{" "}
                    <span
                      onClick={() => setIsNewUser(false)}
                      className="text-blue-500 cursor-pointer hover:underline"
                    >
                      Login
                    </span>
                  </>
                ) : (
                  <>
                    New user?{" "}
                    <span
                      onClick={() => setIsNewUser(true)}
                      className="text-blue-500 cursor-pointer hover:underline"
                    >
                      Sign Up
                    </span>
                  </>
                )}
              </p>
            </motion.form>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default SignIn;
