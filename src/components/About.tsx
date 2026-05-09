"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "EXPERIENCE", value: "02" },
  { label: "PROJECTS", value: "150+" },
  { label: "CLIENTS", value: "80+" },
  { label: "AWARDS", value: "05" },
];

export default function About() {
  return (
    <section id="about" className="py-32 md:py-60 bg-[#050505] relative">
      <div className="container mx-auto px-6 md:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-24 lg:gap-40">
          {/* Portrait DP */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/5 aspect-[3/4] relative group"
          >
            <div className="absolute inset-0 border border-accent/20 -translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700" />
            <img
              src="/assets/dp (1).jpeg"
              alt="MD. AZZARUDDIN"
              className="w-full h-full object-cover rounded-sm relative z-10"
            />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/5 blur-3xl -z-10" />
          </motion.div>

          {/* Content */}
          <div className="w-full lg:w-3/5">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-accent font-poppins tracking-[0.6em] uppercase text-[10px] md:text-xs mb-8 block font-bold"
            >
              The Visionary
            </motion.span>
            <h2 className="text-5xl md:text-9xl font-bebas leading-[0.8] mb-12 tracking-tighter">
              CRAFTING <br />
              <span className="text-white/20">MEMORIES</span>
            </h2>
            <p className="text-xl md:text-3xl font-poppins text-white/60 leading-relaxed mb-20 tracking-tight">
              Azzaruddin is a professional Cinematographer & Video Editor with 2 years of deep expertise in 
              high-end production. Based in India, specializing in cinematic storytelling that transforms 
              simple moments into visual masterpieces.
            </p>

            <div className="grid grid-cols-2 gap-10 md:gap-20">
              {stats.map((stat, i) => (
                <div key={stat.label} className="group">
                  <span className="text-5xl md:text-8xl font-bebas text-white group-hover:text-accent transition-colors duration-500">
                    {stat.value}
                  </span>
                  <p className="text-[10px] md:text-xs font-poppins tracking-[0.5em] text-white/30 uppercase mt-4">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
