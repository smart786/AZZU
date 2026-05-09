"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-[#050505] flex flex-col items-center justify-center"
        >
          <div className="relative">
            {/* Animated Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center"
            >
              <h1 className="text-5xl md:text-7xl font-bebas tracking-tighter text-white mb-2">
                MD. AZZARUDDIN
              </h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="h-[2px] bg-accent"
              />
              <motion.p
                initial={{ opacity: 0, letterSpacing: "0.5em" }}
                animate={{ opacity: 1, letterSpacing: "0.3em" }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-[10px] md:text-xs font-poppins text-accent uppercase font-bold mt-4"
              >
                TINKU DIGITALS
              </motion.p>
            </motion.div>

            {/* Circular Progress */}
            <div className="absolute -inset-10 -z-10">
              <svg className="w-full h-full rotate-[-90deg]">
                <motion.circle
                  cx="50%"
                  cy="50%"
                  r="120"
                  fill="none"
                  stroke="rgba(212, 175, 55, 0.1)"
                  strokeWidth="1"
                />
                <motion.circle
                  cx="50%"
                  cy="50%"
                  r="120"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  strokeDasharray="753"
                  initial={{ strokeDashoffset: 753 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </svg>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-20 text-[10px] font-poppins tracking-[0.5em] text-white/30 uppercase"
          >
            Initializing Cinematic Experience
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
