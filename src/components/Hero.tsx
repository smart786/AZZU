"use client";

import { motion } from "framer-motion";
import { HiArrowNarrowDown } from "react-icons/hi";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[110svh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <div className="block md:hidden absolute inset-0">
          <img src="/assets/1.jpeg" alt="MD. AZZARUDDIN" className="w-full h-full object-cover" />
        </div>
        <div className="hidden md:block absolute inset-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover scale-110 grayscale-[30%] opacity-40">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-cinematic-view-of-a-mountain-valley-41005-large.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#050505]" />
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-16 flex flex-col items-center justify-center pt-40">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "1em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ duration: 2 }}
            className="text-[10px] md:text-xs font-poppins uppercase text-accent font-bold mb-12 block"
          >
            Visual Architect • Cinematographer
          </motion.span>
          
          <h1 className="text-6xl sm:text-8xl md:text-[12rem] font-bebas leading-[0.8] mb-16 tracking-tighter">
            <span className="block text-white">MD. AZZARUDDIN</span>
          </h1>

          <div className="flex flex-col sm:flex-row gap-8 mt-12 justify-center w-full px-12 sm:px-0">
            <button className="px-16 py-5 bg-accent text-black font-bebas text-xl hover:bg-white transition-all duration-700 rounded-sm">
              VIEW PORTFOLIO
            </button>
            <button className="px-16 py-5 border border-white/10 glass text-white font-bebas text-xl hover:border-accent transition-all duration-700 rounded-sm">
              WATCH SHOWREEL
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 text-accent text-2xl opacity-50"
      >
        <HiArrowNarrowDown />
      </motion.div>
    </section>
  );
}
