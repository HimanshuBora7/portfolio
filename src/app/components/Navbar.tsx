"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Code2 } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-white/40 py-5" : "py-5"
      }`}
    >
      <div className="relative max-w-6xl mx-auto px-8 flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center gap-3 group transition-all duration-300 hover:scale-[1.03]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-md">
            <Code2 className="h-5 w-5 text-white transition-transform duration-300 group-hover:rotate-12" />
          </div>

          <span className="text-2xl font-semibold tracking-tight">
            Himanshu
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-10 text-lg font-semibold tracking-wide">
          <Link
            href="#projects"
            className="hover:text-violet-600 transition-colors"
          >
            Projects
          </Link>
          <Link
            href="#about"
            className="hover:text-violet-600 transition-colors"
          >
            About
          </Link>
          <Link
            href="#experience"
            className="hover:text-violet-600 transition-colors"
          >
            Experience
          </Link>
          <Link
            href="#contact"
            className="hover:text-violet-600 transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
      <div
        className="
    absolute
    p-0.8
    bottom-0
    left-0
    h-px
    w-full
    bg-gradient-to-r
    from-transparent
    via-violet-400/70
    to-cyan-400/70
    "
      />
    </motion.nav>
  );
}
