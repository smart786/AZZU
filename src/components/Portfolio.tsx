"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { HiPlay } from "react-icons/hi";

const categories = ["All", "Cinematic", "Drone", "Commercial"];

const projects = [
  { id: 1, title: "Royal Essence", category: "Cinematic", thumb: "/assets/2.jpeg" },
  { id: 2, title: "Urban Flight", category: "Drone", thumb: "/assets/3.jpeg" },
  { id: 3, title: "Style Edit", category: "Commercial", thumb: "/assets/4.jpeg" },
  { id: 4, title: "Glow Brand", category: "Commercial", thumb: "/assets/5.jpeg" },
  { id: 5, title: "Peak View", category: "Drone", thumb: "/assets/6.jpeg" },
  { id: 6, title: "Soulful Frame", category: "Cinematic", thumb: "/assets/7.jpeg" },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const filtered = projects.filter(p => filter === "All" ? true : p.category === filter);

  return (
    <section id="portfolio" className="py-32 md:py-60 bg-[#050505]">
      <div className="container mx-auto px-6 md:px-16">
        <div className="flex flex-col mb-32">
          <span className="text-accent font-poppins tracking-[0.6em] uppercase text-[10px] md:text-xs mb-8 block font-bold">
            Selected Works
          </span>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12">
            <h2 className="text-6xl md:text-9xl font-bebas tracking-tighter leading-none">
              THE <span className="text-white/20">GALLERY</span>
            </h2>
            
            <div className="flex flex-wrap gap-4 no-scrollbar overflow-x-auto w-full lg:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-8 py-3 text-[10px] font-poppins font-bold tracking-[0.4em] uppercase transition-all duration-700 ${
                    filter === cat ? "text-accent border-b border-accent" : "text-white/30 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Spacious Grid for Vertical Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-24">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                <div className="aspect-[3/4.5] overflow-hidden rounded-sm bg-zinc-900 border border-white/5 group-hover:border-accent/30 transition-all duration-700">
                  <img
                    src={project.thumb}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                  />
                  
                  {/* Overlay Interaction */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full glass flex items-center justify-center text-accent text-4xl transform scale-50 group-hover:scale-100 transition-transform duration-700">
                      <HiPlay className="ml-1" />
                    </div>
                  </div>
                </div>

                {/* Metadata with Spacing */}
                <div className="mt-8">
                  <span className="text-accent text-[9px] font-poppins tracking-[0.4em] uppercase mb-2 block font-bold">
                    {project.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bebas tracking-wider leading-none text-white/90">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All */}
        <div className="mt-40 text-center">
          <button className="px-20 py-6 border border-white/10 glass text-white font-bebas text-2xl hover:border-accent hover:text-accent transition-all duration-700 rounded-sm">
            LOAD ALL PROJECTS
          </button>
        </div>
      </div>
    </section>
  );
}
