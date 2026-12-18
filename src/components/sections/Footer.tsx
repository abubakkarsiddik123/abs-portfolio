
"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaArrowUp,
  FaHeart,
  FaCode,
} from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-margin-mobile md:px-gutter">

      <div className="max-w-container-max mx-auto py-14 md:py-16 relative z-10">

        {/* TOP SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-12"
        >

          {/* BRAND */}
          <div>
            <a
              href="#home"
              className="inline-block text-2xl md:text-3xl font-bold text-white tracking-tight"
            >
              ABU BAKKAR
              <span className="text-[#00D5E8]">.</span>
            </a>

            <p className="text-[#00D5E8] text-sm font-medium mt-3 tracking-wide">
              Full Stack Web Developer
            </p>

            <p className="text-gray-400 text-sm leading-relaxed mt-5 max-w-md">
              Building scalable web applications and exploring the world
              of Backend Engineering, Database Engineering, and AI.
            </p>

            {/* SOCIAL LINKS */}
            <div className="flex items-center gap-3 mt-7">

              <a
                href="https://github.com/abubakkarsiddik123"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#00D5E8] hover:border-[#00D5E8] hover:bg-[#00D5E8]/10 transition-all duration-300"
              >
                <FaGithub className="text-lg" />
              </a>

              <a
                href="https://linkedin.com/in/abubakkarsiddik07"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#00D5E8] hover:border-[#00D5E8] hover:bg-[#00D5E8]/10 transition-all duration-300"
              >
                <FaLinkedin className="text-lg" />
              </a>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="md:justify-self-end md:w-full md:max-w-xs">

            <h3 className="text-white font-semibold text-lg mb-6">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group flex items-center gap-2 text-gray-400 text-sm hover:text-[#00D5E8] transition-colors duration-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D5E8]/40 group-hover:bg-[#00D5E8] transition-colors" />
                  {link.name}
                </motion.a>
              ))}
            </div>
          </div>

        </motion.div>

        {/* DIVIDER */}
        <div className="border-t border-white/10" />

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 pt-7">

          {/* COPYRIGHT */}
          <p className="text-gray-500 text-xs text-center md:text-left">
            © {currentYear} Abu Bakkar Siddik. All rights reserved.
          </p>

          {/* BUILT WITH */}
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <span>Built with</span>
            <FaCode className="text-[#00D5E8]" />
            <span>and</span>
            <FaHeart className="text-red-400" />
            <span>using Next.js & TypeScript</span>
          </div>

          {/* BACK TO TOP */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
            className="w-11 h-11 rounded-xl bg-[#00D5E8]/10 border border-[#00D5E8]/30 text-[#00D5E8] flex items-center justify-center hover:bg-[#00D5E8] hover:text-[#0B1026] transition-all duration-300"
          >
            <FaArrowUp />
          </motion.button>

        </div>
      </div>
    </footer>
  );
}
