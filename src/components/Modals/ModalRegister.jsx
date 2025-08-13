import React from "react";
import { useContext } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiUser, FiLock, FiMail, FiUserPlus } from "react-icons/fi";
import { AuthContext } from "../../contexts/AuthContext";
import { ToastContext } from "../../contexts/ToastContext";

export default function ModalRegister({ open, onClose }) {
  const { showToast } = useContext(ToastContext);
  const { baseUrl, setUser } = useContext(AuthContext);
  const [username, setUsername] = React.useState("");
  const [name, setName] = React.useState("");
  const [profileImage, setProfileImage] = React.useState(null);
  const [password, setPassword] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  function handleRegisterRequest(e) {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData();
    formData.append("username", username);
    formData.append("name", name);
    formData.append("password", password);
    formData.append("image", profileImage);

    axios
      .post(`${baseUrl}/register`, formData)
      .then((response) => {
        console.log(response.data);
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("User", JSON.stringify(response.data.user));
        setUser(response.data.user);
        showToast(
          "Welcome! Your account has been created successfully.",
          "success"
        );
        onClose();
      })
      .catch((error) => {
        showToast(
          error.response?.data?.message ||
            "Registration failed. Please try again.",
          "error"
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Backdrop - Full Screen Overlay */}
        <motion.div
          className="absolute inset-0 bg-gray-900/85 backdrop-blur-lg fullscreen-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 9998,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-100"
          style={{ zIndex: 10000 }}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-gray-600 to-red-600 px-6 py-8 text-white">
            <motion.button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-colors"
              disabled={isLoading}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiX className="h-5 w-5" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center space-x-3 mb-2">
                <FiUserPlus className="h-6 w-6" />
                <h2 className="text-2xl font-bold">Join Us</h2>
              </div>
              <p className="text-white/80">
                Create your account to get started
              </p>
            </motion.div>
          </div>

          {/* Form */}
          <motion.form
            className="p-6 space-y-5"
            onSubmit={handleRegisterRequest}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Username Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label
                htmlFor="username"
                className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3"
              >
                <FiUser className="h-4 w-4 text-red-500" />
                <span>Username</span>
              </label>
              <motion.input
                id="username"
                type="text"
                placeholder="Choose a unique username"
                className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 bg-gray-50 hover:bg-white"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={isLoading}
                whileFocus={{ scale: 1.02 }}
              />
            </motion.div>

            {/* Name Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <label
                htmlFor="name"
                className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3"
              >
                <FiUser className="h-4 w-4 text-red-500" />
                <span>Full Name</span>
              </label>
              <motion.input
                id="name"
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 bg-gray-50 hover:bg-white"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={isLoading}
                whileFocus={{ scale: 1.02 }}
              />
            </motion.div>

            {/* Profile Image Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <label
                htmlFor="profileImage"
                className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3"
              >
                <FiMail className="h-4 w-4 text-red-500" />
                <span>Profile Picture</span>
              </label>
              <motion.input
                id="profileImage"
                type="file"
                accept="image/*"
                className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 bg-gray-50 hover:bg-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
                onChange={(e) => setProfileImage(e.target.files[0])}
                disabled={isLoading}
              />
            </motion.div>

            {/* Password Field */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              <label
                htmlFor="password"
                className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3"
              >
                <FiLock className="h-4 w-4 text-red-500" />
                <span>Password</span>
              </label>
              <motion.input
                id="password"
                type="password"
                placeholder="Create a secure password"
                className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 bg-gray-50 hover:bg-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                whileFocus={{ scale: 1.02 }}
              />
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className={`w-full py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                isLoading
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg hover:shadow-red-500/25"
              }`}
              disabled={isLoading}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              whileHover={!isLoading ? { scale: 1.02, y: -2 } : {}}
              whileTap={!isLoading ? { scale: 0.98 } : {}}
            >
              {isLoading ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <FiUserPlus className="h-5 w-5" />
                  <span>Create Account</span>
                </>
              )}
            </motion.button>
          </motion.form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
