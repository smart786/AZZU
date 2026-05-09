"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Groom",
    text: "MD. Azzaruddin captured our wedding with such elegance. The cinematic trailer felt like a Netflix production. Highly recommended!",
    avatar: "https://i.pravatar.cc/150?u=rahul"
  },
  {
    name: "Sneha Reddy",
    role: "Event Planner",
    text: "Tinku Digitals is my go-to for all luxury event coverage. Their drone shots are unmatched in the industry.",
    avatar: "https://i.pravatar.cc/150?u=sneha"
  },
  {
    name: "Vikram Singh",
    role: "Brand Manager",
    text: "The commercial ad they produced for our brand was stunning. The color grading and transitions were top-notch.",
    avatar: "https://i.pravatar.cc/150?u=vikram"
  }
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent font-poppins tracking-[0.3em] uppercase text-sm"
          >
            Client Reviews
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bebas mt-4"
          >
            Testimonials
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative h-[400px] md:h-[300px]">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ 
                  opacity: active === idx ? 1 : 0, 
                  scale: active === idx ? 1 : 0.9,
                  y: active === idx ? 0 : 20,
                  zIndex: active === idx ? 10 : 0
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col items-center text-center px-6"
              >
                <div className="text-6xl text-accent/20 mb-8">
                  <FaQuoteLeft />
                </div>
                <p className="text-xl md:text-2xl font-poppins text-white/80 italic leading-relaxed mb-8">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-accent/30" />
                  <div className="text-left">
                    <h4 className="font-bebas text-xl tracking-wider">{t.name}</h4>
                    <p className="text-[10px] font-poppins tracking-widest text-accent uppercase">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-3 h-3 rounded-full transition-all duration-500 ${
                  active === i ? "bg-accent w-10" : "bg-white/10"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
