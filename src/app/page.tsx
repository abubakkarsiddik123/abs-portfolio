import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

import CustomCursor from "@/components/CustomCursor";
import BackgroundEffects from "@/components/BackgroundEffects";

import EngineeringLab from "@/components/sections/EngineeringLab";
import BugDiary from "@/components/sections/BugDiary";
import Journey from "@/components/sections/Journey";
import Blog from "@/components/sections/Blog";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <BackgroundEffects />

      <Hero />
      <About />
      <Skills />
      <Education />
      <Projects />
      <EngineeringLab />
      <Journey />
      <BugDiary />
      <Blog />
      <Contact />

      <Footer />

      {/* Scroll Progress Bar */}
      <div
        id="scroll-progress"
        className="fixed left-0 top-0 z-[100] h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-[#00D5E8] via-[#00BFD1] to-[#0B1026] transition-transform duration-100"
      />
    </main>
  );
}
