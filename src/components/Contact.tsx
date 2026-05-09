"use client";

import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlineChatAlt2 } from "react-icons/hi";
import { SiInstagram, SiWhatsapp, SiYoutube } from "react-icons/si";

export default function Contact() {
  const instagramUrl = "https://www.instagram.com/clicks.by.azzu?igsh=MXVrZ3BvdjZ4cWN6Zw==";
  const whatsappUrl = "https://wa.me/917013260056";

  return (
    <section id="contact" className="py-32 md:py-60 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-16">
        <div className="flex flex-col lg:flex-row gap-24 lg:gap-40">
          {/* Left */}
          <div className="w-full lg:w-1/2">
            <span className="text-accent font-poppins tracking-[0.6em] uppercase text-[10px] md:text-xs mb-10 block font-bold">
              Collaboration
            </span>
            <h2 className="text-6xl md:text-[10rem] font-bebas leading-[0.8] mb-16 tracking-tighter">
              LET'S <br />
              <span className="text-white/20">CREATE</span>
            </h2>
            
            <div className="space-y-16 mt-20">
              <div className="flex items-center gap-8 group">
                <div className="w-20 h-20 rounded-full glass flex items-center justify-center text-accent text-3xl group-hover:bg-accent group-hover:text-black transition-all duration-700">
                  <SiInstagram />
                </div>
                <div>
                  <p className="text-[10px] font-poppins tracking-[0.4em] uppercase text-white/20 font-bold mb-2">Instagram</p>
                  <a href={instagramUrl} target="_blank" className="text-2xl md:text-4xl font-bebas tracking-wider text-white hover:text-accent transition-colors">
                    @clicks.by.azzu
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-8 group">
                <div className="w-20 h-20 rounded-full glass flex items-center justify-center text-accent text-3xl group-hover:bg-accent group-hover:text-black transition-all duration-700">
                  <HiOutlineMail />
                </div>
                <div>
                  <p className="text-[10px] font-poppins tracking-[0.4em] uppercase text-white/20 font-bold mb-2">Email</p>
                  <p className="text-2xl md:text-4xl font-bebas tracking-wider text-white">tinkudigitals@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-full lg:w-1/2 glass p-10 md:p-24 rounded-sm border border-white/5"
          >
            <form className="space-y-12">
              <div className="space-y-4">
                <label className="text-[10px] font-poppins tracking-[0.5em] uppercase text-white/20 font-bold">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-accent text-white font-poppins text-xl transition-all" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-poppins tracking-[0.5em] uppercase text-white/20 font-bold">Project Goal</label>
                <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-accent text-white font-poppins text-xl transition-all" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-poppins tracking-[0.5em] uppercase text-white/20 font-bold">Message</label>
                <textarea rows={3} className="w-full bg-transparent border-b border-white/10 py-4 focus:outline-none focus:border-accent text-white font-poppins text-xl transition-all" />
              </div>
              <button className="w-full py-8 bg-accent text-black font-bebas text-3xl hover:bg-white transition-all duration-700 rounded-sm flex items-center justify-center gap-6">
                START PROJECT <HiOutlineChatAlt2 />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Floating Icons */}
      <div className="fixed bottom-10 right-10 flex flex-col gap-6 z-[150]">
        <motion.a
          href={instagramUrl}
          target="_blank"
          whileHover={{ scale: 1.1, y: -5 }}
          className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white rounded-full flex items-center justify-center text-3xl md:text-5xl shadow-2xl"
        >
          <SiInstagram />
        </motion.a>
        <motion.a
          href={whatsappUrl}
          target="_blank"
          whileHover={{ scale: 1.1, y: -5 }}
          className="w-16 h-16 md:w-20 md:h-20 bg-[#25D366] text-white rounded-full flex items-center justify-center text-3xl md:text-5xl shadow-2xl shadow-[#25D366]/20"
        >
          <SiWhatsapp />
        </motion.a>
      </div>
    </section>
  );
}
