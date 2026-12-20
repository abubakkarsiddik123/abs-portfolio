
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaCode,
  FaExternalLinkAlt,
  FaArrowDown,
  FaDownload,
  FaDatabase,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/abubakkarsiddik123",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/abubakkarsiddik07",
    icon: FaLinkedin,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 md:px-8 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 order-2 text-center lg:order-1 lg:text-left"
        >
          {/* Intro Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#00D5E8]/20 bg-[#00D5E8]/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00D5E8]" />

            <span className="text-xs font-medium tracking-wide text-[#00D5E8] sm:text-sm">
              Welcome to my portfolio
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl">
            Hi, I'm

            <span className="mt-2 block bg-gradient-to-r from-[#00D5E8] to-[#7DF5FF] bg-clip-text text-transparent">
              Abu Bakkar Siddik
            </span>
          </h1>

          {/* Designation */}
          <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
            <FaCode className="text-[#00D5E8]" size={20} />

            <h2 className="text-lg font-semibold text-gray-200 sm:text-xl md:text-2xl">
              Full Stack Web Developer
            </h2>
          </div>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg lg:mx-0">
            I build responsive web applications and REST APIs with a focus on
            clean code, practical problem-solving, and reliable backend
            development.
          </p>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-500 lg:mx-0">
            Currently advancing my skills in Backend Engineering, PostgreSQL,
            Database Design, and AI Engineering.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">

            {/* Projects */}
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[#00D5E8] px-7 py-3.5 text-sm font-bold text-[#0B1026] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7DF5FF] hover:shadow-lg hover:shadow-[#00D5E8]/20"
            >
              View Projects

              <FaExternalLinkAlt
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            {/* Contact */}
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00D5E8]/50 hover:bg-white/5"
            >
              Contact Me
              <FaExternalLinkAlt size={13} />
            </Link>

            {/* Resume */}
            <a
              href="/resume.pdf"
              download="Abu-Bakkar-Siddik-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[#00D5E8]/30 bg-[#00D5E8]/5 px-7 py-3.5 text-sm font-semibold text-[#00D5E8] transition-all duration-300 hover:-translate-y-1 hover:bg-[#00D5E8]/10"
            >
              Download Resume
              <FaDownload size={14} />
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center justify-center gap-5 lg:justify-start">
            <span className="text-xs font-medium uppercase tracking-widest text-gray-500">
              Connect
            </span>

            <div className="h-px w-8 bg-white/15" />

            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${name} profile`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 hover:border-[#00D5E8]/40 hover:bg-[#00D5E8]/10 hover:text-[#00D5E8]"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative order-1 mx-auto flex w-full max-w-[340px] items-center justify-center lg:order-2 lg:max-w-[440px]"
        >
          {/* Background Glow */}
          <div className="absolute inset-5 rounded-full bg-[#00D5E8]/10 blur-[90px]" />

          {/* Outer Ring */}
          <div className="absolute aspect-square w-[92%] rounded-full border border-[#00D5E8]/20" />

          {/* Inner Dashed Ring */}
          <div className="absolute aspect-square w-[82%] rounded-full border border-dashed border-[#00D5E8]/30" />

          {/* Profile Image */}
          <div className="relative aspect-square w-[78%] overflow-hidden rounded-full border-2 border-[#00D5E8]/40 bg-[#111936] shadow-[0_0_60px_rgba(0,213,232,0.12)]">
            <Image
              src="/profile.png"
              alt="Abu Bakkar Siddik - Full Stack Web Developer"
              fill
              priority
              sizes="(max-width: 768px) 260px, 380px"
              className="object-cover"
            />
          </div>

          {/* Backend Badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-1 top-[20%] rounded-xl border border-white/10 bg-[#111936]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:right-0"
          >
            <p className="text-xs font-semibold text-[#00D5E8]">
              Backend
            </p>

            <p className="mt-1 text-[10px] text-gray-400">
              Engineering Focus
            </p>
          </motion.div>

          {/* PostgreSQL Badge */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-1 -left-1 rounded-xl border border-white/10 bg-[#111936]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:left-0"
          >
            <div className="flex items-center gap-2">
              <FaDatabase className="text-[#00D5E8]" size={13} />

              <p className="text-xs font-semibold text-white">
                PostgreSQL
              </p>
            </div>

            <p className="mt-1 text-[10px] text-gray-400">
              Database Learning
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gray-500 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">
          Scroll to explore
        </span>

        <FaArrowDown size={16} />
      </motion.div>
    </section>
  );
}
