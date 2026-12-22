
"use client";

import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaExternalLinkAlt } from "react-icons/fa";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Education", id: "education" },
  { name: "Projects", id: "projects" },
  { name: "Engineering Lab", id: "engineering-lab" },
  { name: "Journey", id: "journey" },
  { name: "Bug Diary", id: "bug-diary" },
  { name: "Blog", id: "blog" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    navLinks.forEach(({ id }) => {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    });

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Navigate without changing the URL hash
  const handleNavigation = (id: string) => {
    closeMenu();

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/10 bg-[#0B1026]/90 py-3 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8 lg:px-12">

        {/* LOGO */}
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavigation("home");
          }}
          aria-label="Go to homepage"
          className="text-xl font-bold tracking-tight text-white transition-opacity duration-300 hover:opacity-80 sm:text-2xl"
        >
          dev.
          <span className="text-[#00D5E8]">abubakkar</span>
          .com
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-5 xl:gap-6 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavigation(link.id)}
              className={`group relative whitespace-nowrap py-2 text-xs font-medium transition-colors duration-300 xl:text-sm ${
                activeSection === link.id
                  ? "text-[#00D5E8]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {link.name}

              <span
                className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#00D5E8] transition-all duration-300 ${
                  activeSection === link.id
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          ))}
        </div>

        {/* CONTACT CTA */}
        <button
          type="button"
          onClick={() => handleNavigation("contact")}
          className="hidden items-center gap-2 rounded-full border border-[#00D5E8]/40 px-4 py-2.5 text-sm font-semibold text-[#00D5E8] transition-all duration-300 hover:border-[#00D5E8] hover:bg-[#00D5E8]/10 xl:flex"
        >
          Let's Talk
          <FaExternalLinkAlt size={13} />
        </button>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition-all duration-300 hover:border-[#00D5E8]/50 hover:text-[#00D5E8] lg:hidden"
        >
          {isMenuOpen ? <FaTimes size={19} /> : <FaBars size={19} />}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 top-full w-full overflow-hidden border-b border-white/10 bg-[#0B1026]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-6 py-4">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavigation(link.id)}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className={`w-full border-b border-white/5 py-3.5 text-left text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? "text-[#00D5E8]"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </motion.button>
              ))}

              <button
                type="button"
                onClick={() => handleNavigation("contact")}
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#00D5E8] px-5 py-3.5 text-sm font-semibold text-[#0B1026] transition-all hover:bg-[#00D5E8]/80"
              >
                Let's Talk
                <FaExternalLinkAlt size={13} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
