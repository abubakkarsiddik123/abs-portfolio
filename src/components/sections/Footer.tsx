"use client";

import Link from "next/link";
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
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Engineering Lab", href: "#engineering-lab" },
  { name: "Journey", href: "#journey" },
  { name: "Bug Diary", href: "#bug-diary" },
  { name: "Blog", href: "#blog" },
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
      <div className="relative z-10 mx-auto max-w-container-max py-14 md:py-16">
        {/* TOP SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-2"
        >
          {/* BRAND */}
          <div>
            <Link
              href="#home"
              className="inline-block text-2xl font-bold tracking-tight text-white md:text-3xl"
            >
              ABU BAKKAR
              <span className="text-[#00D5E8]">.</span>
            </Link>

            <p className="mt-3 text-sm font-medium tracking-wide text-[#00D5E8]">
              Full Stack Web Developer
            </p>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-gray-400">
              Building scalable web applications and exploring the world of
              Backend Engineering, Database Engineering, and AI.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://github.com/abubakkarsiddik123"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition-all duration-300 hover:border-[#00D5E8] hover:bg-[#00D5E8]/10 hover:text-[#00D5E8]"
              >
                <FaGithub className="text-lg" />
              </a>

              <a
                href="https://linkedin.com/in/abubakkarsiddik07"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition-all duration-300 hover:border-[#00D5E8] hover:bg-[#00D5E8]/10 hover:text-[#00D5E8]"
              >
                <FaLinkedin className="text-lg" />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="md:justify-self-end md:w-full md:max-w-sm">
            <h3 className="mb-6 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-gray-400 transition-colors duration-300 hover:text-[#00D5E8]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00D5E8]/40 transition-colors group-hover:bg-[#00D5E8]" />
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* DIVIDER */}
        <div className="border-t border-white/10" />

        {/* BOTTOM SECTION */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 md:flex-row">
          {/* COPYRIGHT */}
          <p className="text-center text-xs text-gray-500 md:text-left">
            © {currentYear} Abu Bakkar Siddik. All rights reserved.
          </p>

          {/* BUILT WITH */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500">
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
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D5E8]/30 bg-[#00D5E8]/10 text-[#00D5E8] transition-all duration-300 hover:bg-[#00D5E8] hover:text-[#0B1026]"
          >
            <FaArrowUp />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
