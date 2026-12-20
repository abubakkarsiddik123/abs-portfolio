"use client";

import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

import {
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaBrain,
  FaRocket,
  FaArrowRight,
  FaChevronDown,
} from "react-icons/fa";

const journeySteps = [
  {
    number: "01",
    period: "MERN STACK DEVELOPMENT",
    title: "Started My MERN Stack Journey",
    subtitle: "Building Full Stack Web Applications",
    description:
      "Started my journey as a full stack web developer by learning how to build dynamic and responsive applications using MongoDB, Express.js, React, and Node.js. Focused on connecting frontend interfaces with backend APIs and databases to build complete web applications.",
    topics: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
      "REST APIs",
    ],
    status: "COMPLETED",
    icon: FaLaptopCode,
  },
  {
    number: "02",
    period: "FULL STACK DEVELOPMENT",
    title: "Exploring Full Stack Development",
    subtitle: "Building Real-World Applications",
    description:
      "Started building complete web applications by connecting frontend interfaces with backend APIs and databases.",
    topics: ["React", "Next.js", "Node.js", "Express.js", "MongoDB"],
    status: "COMPLETED",
    icon: FaLaptopCode,
  },
  {
    number: "03",
    period: "BACKEND DEVELOPMENT",
    title: "Moving Deeper Into Backend",
    subtitle: "Understanding How Systems Work",
    description:
      "Focused on server-side development, REST APIs, authentication, authorization, and backend application architecture.",
    topics: ["Node.js", "Express.js", "TypeScript", "REST APIs", "JWT"],
    status: "IN PROGRESS",
    icon: FaServer,
  },
  {
    number: "04",
    period: "DATABASE ENGINEERING",
    title: "Understanding Database Engineering",
    subtitle: "Designing and Managing Data",
    description:
      "Learning relational database design, SQL, PostgreSQL, data relationships, constraints, and database optimization.",
    topics: ["PostgreSQL", "SQL", "Database Design", "Drizzle ORM"],
    status: "IN PROGRESS",
    icon: FaDatabase,
  },
  {
    number: "05",
    period: "NEXT LEVEL",
    title: "Building Scalable Systems",
    subtitle: "Going Beyond Basic Development",
    description:
      "Exploring scalable backend architecture, Docker, DevOps, advanced database concepts, and modern backend technologies.",
    topics: ["System Architecture", "Docker", "Redis", "NestJS"],
    status: "LEARNING",
    icon: FaRocket,
  },
  {
    number: "06",
    period: "FUTURE DIRECTION",
    title: "Exploring AI Engineering",
    subtitle: "The Next Chapter",
    description:
      "Working toward understanding AI engineering, AI agents, and the integration of intelligent capabilities into software systems.",
    topics: ["AI Engineering", "AI Agents", "LangChain", "LLM Integration"],
    status: "EXPLORING",
    icon: FaBrain,
  },
];

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = Math.min(
      journeySteps.length - 1,
      Math.floor(latest * journeySteps.length),
    );

    setActiveIndex(index);
  });

  const progress = ((activeIndex + 1) / journeySteps.length) * 100;

  const activeStep = journeySteps[activeIndex];
  const Icon = activeStep.icon;

  const statusStyle =
    activeStep.status === "COMPLETED"
      ? "text-green-400 bg-green-400/5 border-green-400/20"
      : activeStep.status === "IN PROGRESS"
        ? "text-[#00D5E8] bg-[#00D5E8]/5 border-[#00D5E8]/20"
        : activeStep.status === "LEARNING"
          ? "text-yellow-400 bg-yellow-400/5 border-yellow-400/20"
          : "text-gray-400 bg-white/5 border-white/10";

  return (
    <>
      {/* Sticky Journey Section */}
      <section
        id="journey"
        ref={sectionRef}
        style={{
          height: `${journeySteps.length * 100}svh`,
        }}
        className="relative"
      >
        <div className="sticky top-0 flex h-svh min-h-[600px] flex-col justify-center overflow-hidden px-margin-mobile md:px-gutter">
          <div className="mx-auto flex w-full max-w-5xl flex-col">
            {/* Header */}
            <div className="mb-7 text-center md:mb-10">
              <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-[#00D5E8] sm:text-sm">
                MY DEVELOPMENT PATH
              </p>

              <h2 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                My <span className="text-[#00D5E8]">Journey</span>
              </h2>

              <p className="mx-auto mt-4 hidden max-w-2xl text-sm leading-relaxed text-gray-400 sm:block">
                Every step has taught me something new. Explore my journey from
                programming fundamentals to backend, database, and AI
                engineering.
              </p>
            </div>

            {/* Journey Card */}
            <div className="relative mx-auto w-full max-w-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.number}
                  initial={{ opacity: 0, y: 35, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -25, scale: 0.98 }}
                  transition={{
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                  className="relative overflow-hidden rounded-2xl border border-[#00D5E8]/20 bg-[#111936]/80 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-8 md:p-10"
                >
                  {/* Top Accent */}
                  <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#00D5E8] to-transparent" />

                  {/* Card Header */}
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D5E8]/20 bg-[#00D5E8]/10">
                        <Icon className="text-lg text-[#00D5E8]" />
                      </div>

                      <div>
                        <p className="text-[10px] font-bold tracking-[0.15em] text-gray-500 sm:text-xs">
                          JOURNEY MILESTONE
                        </p>
                        <p className="mt-1 text-xs font-semibold tracking-wider text-[#00D5E8]">
                          {activeStep.period}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1.5 text-[10px] font-bold tracking-wider ${statusStyle}`}
                    >
                      {activeStep.status}
                    </span>
                  </div>

                  {/* Number */}
                  <div className="mb-3">
                    <span className="text-5xl font-bold tracking-tight text-white/[0.07] sm:text-6xl">
                      {activeStep.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl md:text-3xl">
                    {activeStep.title}
                  </h3>

                  <p className="mt-3 text-sm font-medium text-[#00D5E8] sm:text-base">
                    {activeStep.subtitle}
                  </p>

                  {/* Description */}
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                    {activeStep.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-7">
                    <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-gray-500">
                      TECHNOLOGIES & CONCEPTS
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {activeStep.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300 transition-colors duration-300 hover:border-[#00D5E8]/40 hover:text-[#00D5E8]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <div className="mt-8 h-px w-full bg-gradient-to-r from-[#00D5E8]/40 via-white/10 to-transparent" />

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      DEVELOPMENT MILESTONE
                    </span>

                    <span className="text-xs font-semibold text-[#00D5E8]">
                      {activeStep.number} / 06
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress Indicator */}
            <div className="mx-auto mt-7 w-full max-w-3xl">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-widest text-gray-500">
                  MY PROGRESS
                </span>

                <span className="text-xs font-bold text-[#00D5E8]">
                  {activeStep.number} / 06
                </span>
              </div>

              <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-[#00D5E8]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>

              <div className="mt-4 flex justify-between">
                {journeySteps.map((step, index) => (
                  <div
                    key={step.number}
                    className="flex flex-col items-center gap-2"
                  >
                    <div
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        index <= activeIndex
                          ? "scale-125 bg-[#00D5E8] shadow-[0_0_10px_rgba(0,213,232,0.5)]"
                          : "bg-white/20"
                      }`}
                    />

                    <span
                      className={`hidden text-[9px] font-semibold sm:block ${
                        index === activeIndex
                          ? "text-[#00D5E8]"
                          : "text-gray-600"
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Scroll Hint */}
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
              <span className="tracking-widest">SCROLL TO EXPLORE</span>
              <FaChevronDown className="animate-bounce text-[#00D5E8]" />
            </div>
          </div>
        </div>
      </section>

      {/* Future Goal */}
      <section className="relative px-margin-mobile py-24 md:px-gutter">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00D5E8]/30 bg-[#00D5E8]/10">
            <FaRocket className="text-xl text-[#00D5E8]" />
          </div>

          <p className="mb-4 text-xs font-bold tracking-[0.25em] text-[#00D5E8]">
            THE JOURNEY CONTINUES
          </p>

          <h3 className="text-2xl font-bold text-white md:text-3xl">
            Still Learning. Still Building.
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-400 md:text-base">
            My goal is to become an engineer who can design, build, and
            understand scalable software systems. There is always something new
            to learn.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#00D5E8] transition-all duration-300 hover:gap-5"
          >
            Let's Connect
            <FaArrowRight />
          </a>
        </motion.div>
      </section>
    </>
  );
}
