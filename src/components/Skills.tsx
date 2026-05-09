"use client";

import { motion } from "framer-motion";

const equipment = [
  { name: "Sony FX3", cat: "Camera", img: "/assets/2.jpeg" },
  { name: "DJI Mavic 3 Pro", cat: "Drone", img: "/assets/4.jpeg" },
  { name: "DJI RS4", cat: "Gimbal", img: "/assets/6.jpeg" },
  { name: "Sony A7S III", cat: "Camera", img: "/assets/3.jpeg" },
];

export function Equipment() {
  return (
    <section id="equipment" className="py-32 md:py-60 bg-[#050505]">
      <div className="container mx-auto px-6 md:px-16">
        <div className="mb-40 text-center">
          <span className="text-accent font-poppins tracking-[0.8em] uppercase text-[10px] md:text-xs mb-10 block font-bold">
            The Gear
          </span>
          <h2 className="text-6xl md:text-[10rem] font-bebas tracking-tighter leading-none">
            PRO <span className="text-white/10">ARSENAL</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          {equipment.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="aspect-video overflow-hidden rounded-sm bg-zinc-900 border border-white/5 grayscale group-hover:grayscale-0 transition-all duration-1000">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" />
              </div>
              <div className="mt-10">
                <p className="text-accent text-[10px] font-poppins tracking-[0.4em] uppercase mb-2 font-bold opacity-50">{item.cat}</p>
                <h4 className="text-4xl md:text-6xl font-bebas tracking-wider">{item.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { FaVideo, FaMagic, FaCamera, FaImage, FaFilm, FaFillDrip } from "react-icons/fa";

const skills = [
  { name: "Premiere Pro", icon: <FaVideo /> },
  { name: "After Effects", icon: <FaMagic /> },
  { name: "DaVinci Resolve", icon: <FaFillDrip /> },
  { name: "Photoshop", icon: <FaImage /> },
  { name: "Lightroom", icon: <FaCamera /> },
  { name: "CapCut Pro", icon: <FaFilm /> },
];

export function Skills() {
  return (
    <section id="skills" className="py-32 md:py-60 bg-charcoal">
      <div className="container mx-auto px-6 md:px-16 text-center">
        <span className="text-accent font-poppins tracking-[0.8em] uppercase text-[10px] md:text-xs mb-10 block font-bold">
          Mastery
        </span>
        <h2 className="text-6xl md:text-[10rem] font-bebas tracking-tighter mb-40">
          TECHNICAL <span className="text-white/10">POWER</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center group"
            >
              <div className="text-5xl md:text-7xl text-white/20 group-hover:text-accent transition-all duration-700 mb-8 transform group-hover:scale-110 group-hover:rotate-12">
                {skill.icon}
              </div>
              <h3 className="text-2xl md:text-4xl font-bebas tracking-[0.2em] text-white/40 group-hover:text-white transition-colors">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
