import React, { useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ToastContext } from "../contexts/ToastContext";
import {
  MdCheckCircle,
  MdClose,
  MdWarning,
  MdInfo,
  MdCancel,
} from "react-icons/md";

export default function Toast() {
  const { toast } = useContext(ToastContext);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (toast) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  if (!toast || !visible) return null;

  const variants = {
    success: {
      color:
        "bg-gradient-to-r from-green-50 to-emerald-50 text-green-800 border-green-200",
      icon: MdCheckCircle,
      iconColor: "text-green-600",
      accentColor: "bg-green-500",
    },
    error: {
      color:
        "bg-gradient-to-r from-red-50 to-rose-50 text-red-800 border-red-200",
      icon: MdCancel,
      iconColor: "text-red-600",
      accentColor: "bg-red-500",
    },
    warning: {
      color:
        "bg-gradient-to-r from-yellow-50 to-amber-50 text-yellow-800 border-yellow-200",
      icon: MdWarning,
      iconColor: "text-yellow-600",
      accentColor: "bg-yellow-500",
    },
    info: {
      color:
        "bg-gradient-to-r from-gray-50 to-slate-50 text-gray-800 border-gray-200",
      icon: MdInfo,
      iconColor: "text-gray-600",
      accentColor: "bg-gray-500",
    },
  };

  const variant = variants[toast.type] || variants.info;
  const IconComponent = variant.icon;

  const handleClose = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed top-6 right-6 z-[9998] max-w-sm"
        initial={{ opacity: 0, x: 100, scale: 0.8 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 100, scale: 0.8 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
        role="alert"
      >
        <motion.div
          className={`relative overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-md ${variant.color}`}
          whileHover={{ scale: 1.02, y: -2 }}
          layout
        >
          {/* Accent Bar */}
          <div
            className={`absolute left-0 top-0 bottom-0 w-1 ${variant.accentColor}`}
          />

          {/* Content */}
          <div className="p-4 pl-6">
            <div className="flex items-start space-x-3">
              <motion.div
                className="flex-shrink-0 mt-0.5"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <IconComponent className={`w-6 h-6 ${variant.iconColor}`} />
              </motion.div>

              <div className="flex-1 min-w-0">
                <motion.p
                  className="font-semibold text-sm leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {toast.message}
                </motion.p>
              </div>

              <motion.button
                onClick={handleClose}
                className="flex-shrink-0 p-1 rounded-full hover:bg-black/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <MdClose className="w-4 h-4 text-gray-500" />
              </motion.button>
            </div>
          </div>

          {/* Progress Bar */}
          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-black/10"
            initial={{ width: "100%" }}
            animate={{ width: "0%" }}
            transition={{ duration: 4, ease: "linear" }}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
