"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Equipment", href: "#equipment" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${
        scrolled ? "py-4 glass border-b border-white/5" : "py-8 md:py-12 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 md:px-16 flex justify-between items-center">
        <Link href="#home" className="flex flex-col">
          <span className="text-xl md:text-2xl font-bebas tracking-[0.1em] text-white">
            MD. AZZARUDDIN
          </span>
          <span className="text-[8px] md:text-[10px] font-poppins tracking-[0.5em] text-accent font-bold uppercase">
            TINKU DIGITALS
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-12">
          <div className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[10px] font-poppins font-bold tracking-[0.3em] uppercase text-white/40 hover:text-white transition-all duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="h-6 w-[1px] bg-white/10 mx-4" />
          <button className="px-8 py-3 border border-accent/20 text-accent font-bebas text-sm hover:bg-accent hover:text-black transition-all duration-500 rounded-sm">
            HIRE ME
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden w-12 h-12 flex items-center justify-center text-3xl text-white glass rounded-full"
          onClick={() => setIsOpen(true)}
        >
          <HiMenuAlt4 />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-black/98 z-[200] lg:hidden backdrop-blur-2xl flex flex-col p-12"
          >
            <div className="flex justify-end">
              <button className="text-4xl text-white" onClick={() => setIsOpen(false)}>
                <HiX />
              </button>
            </div>
            <div className="flex flex-col space-y-8 mt-20">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-5xl font-bebas tracking-widest text-white hover:text-accent transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
