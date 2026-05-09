"use client";

import { motion } from "framer-motion";
import { HiOutlineHeart, HiOutlineVideoCamera, HiOutlineCloudUpload, HiOutlineColorSwatch } from "react-icons/hi";

const services = [
  { title: "Wedding Films", icon: <HiOutlineHeart />, desc: "Cinematic documentation of your special day." },
  { title: "Drone Shoots", icon: <HiOutlineCloudUpload />, desc: "High-resolution 4K aerial cinematography." },
  { title: "Commercial Ads", icon: <HiOutlineVideoCamera />, desc: "Premium brand storytelling and promos." },
  { title: "Color Grading", icon: <HiOutlineColorSwatch />, desc: "Industry-standard color correction." },
];

export default function Services() {
  return (
    <section id="services" className="py-32 md:py-60 bg-charcoal">
      <div className="container mx-auto px-6 md:px-16 text-center">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-accent font-poppins tracking-[0.8em] uppercase text-[10px] md:text-xs mb-10 block font-bold"
        >
          Expertise
        </motion.span>
        <h2 className="text-6xl md:text-[10rem] font-bebas tracking-tighter mb-40">
          PREMIUM <span className="text-white/10">SERVICES</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group text-left p-12 md:p-20 glass border border-white/5 hover:border-accent/20 transition-all duration-700"
            >
              <div className="text-6xl text-accent mb-12 group-hover:scale-110 transition-transform duration-700 origin-left">
                {service.icon}
              </div>
              <h3 className="text-4xl md:text-6xl font-bebas tracking-wider mb-8">{service.title}</h3>
              <p className="text-lg md:text-xl font-poppins text-white/40 leading-relaxed tracking-tight group-hover:text-white/60 transition-colors">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
