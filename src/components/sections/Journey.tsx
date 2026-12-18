"use client";

import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaBrain,
  FaRocket,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

const journeySteps = [
  {
    number: "01",
    period: "THE BEGINNING",
    title: "Started My Programming Journey",
    subtitle: "Building the Foundation",
    description:
      "Started learning programming fundamentals, problem-solving, and the core concepts of web development.",
    topics: ["HTML", "CSS", "JavaScript", "Programming Fundamentals"],
    status: "COMPLETED",
    icon: FaCode,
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
  return (
    <section
      id="journey"
      className="relative overflow-hidden py-24 px-margin-mobile md:px-gutter"
    >
      <div className="max-w-container-max mx-auto">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-[#00D5E8] text-sm font-semibold tracking-[0.3em] mb-4">
            MY DEVELOPMENT PATH
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My <span className="text-[#00D5E8]">Journey</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5 leading-relaxed">
            Every step has taught me something new. Here is my journey from
            learning programming fundamentals to exploring backend, database,
            and AI engineering.
          </p>
        </motion.div>

        {/* TIMELINE */}
        <div className="relative max-w-5xl mx-auto">
          {/* CENTER LINE */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />

          <div className="space-y-14 md:space-y-20">
            {journeySteps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  initial={{
                    opacity: 0,
                    y: 50,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.65,
                    delay: 0.1,
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-16"
                >
                  {/* TIMELINE NODE */}
                  <div className="absolute left-5 md:left-1/2 top-7 z-20 -translate-x-1/2">
                    <div className="w-10 h-10 rounded-full bg-[#0B1026] border-2 border-[#00D5E8] flex items-center justify-center shadow-[0_0_15px_rgba(0,213,232,0.15)]">
                      <Icon className="text-[#00D5E8] text-sm" />
                    </div>
                  </div>

                  {/* CARD POSITION */}
                  <div
                    className={`pl-16 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-10"
                        : "md:col-start-2 md:pl-10 md:mt-16"
                    }`}
                  >
                    <div className="group relative rounded-2xl border border-white/10 bg-[#111936]/60 backdrop-blur-lg p-6 md:p-8 transition-all duration-300 hover:border-[#00D5E8]/40">
                      {/* TOP ROW */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                        <span className="text-[#00D5E8] text-xs font-bold tracking-[0.18em]">
                          {step.period}
                        </span>

                        <span
                          className={`text-[10px] font-bold tracking-wider px-3 py-1.5 rounded-full border ${
                            step.status === "COMPLETED"
                              ? "text-green-400 border-green-400/20 bg-green-400/5"
                              : step.status === "IN PROGRESS"
                                ? "text-[#00D5E8] border-[#00D5E8]/20 bg-[#00D5E8]/5"
                                : step.status === "LEARNING"
                                  ? "text-yellow-400 border-yellow-400/20 bg-yellow-400/5"
                                  : "text-gray-400 border-white/10 bg-white/5"
                          }`}
                        >
                          {step.status}
                        </span>
                      </div>

                      {/* NUMBER */}
                      <p className="text-5xl font-bold text-white/[0.06] mb-2">
                        {step.number}
                      </p>

                      {/* TITLE */}
                      <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[#00D5E8] transition-colors duration-300">
                        {step.title}
                      </h3>

                      <p className="text-[#00D5E8] text-sm font-medium mt-2">
                        {step.subtitle}
                      </p>

                      {/* DESCRIPTION */}
                      <p className="text-gray-400 text-sm leading-7 mt-5">
                        {step.description}
                      </p>

                      {/* TECHNOLOGIES */}
                      <div className="flex flex-wrap gap-2 mt-6">
                        {step.topics.map((topic) => (
                          <span
                            key={topic}
                            className="text-xs text-gray-300 bg-white/[0.04] border border-white/10 rounded-md px-3 py-2 transition-colors duration-300 hover:border-[#00D5E8]/40 hover:text-[#00D5E8]"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>

                      {/* BOTTOM ACCENT */}
                      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#00D5E8] group-hover:w-full transition-all duration-500 rounded-full" />
                    </div>
                  </div>

                  {/* EMPTY SIDE */}
                  <div
                    className={`hidden md:block ${
                      isLeft ? "md:col-start-2" : "md:col-start-1"
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* FUTURE GOAL */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto mt-24 text-center"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl border border-[#00D5E8]/30 bg-[#00D5E8]/10 mb-6">
            <FaRocket className="text-[#00D5E8] text-xl" />
          </div>

          <p className="text-[#00D5E8] text-xs font-bold tracking-[0.25em] mb-4">
            THE JOURNEY CONTINUES
          </p>

          <h3 className="text-2xl md:text-3xl font-bold text-white">
            Still Learning. Still Building.
          </h3>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed mt-4 max-w-xl mx-auto">
            My goal is to become an engineer who can design, build, and
            understand scalable software systems. There is always something new
            to learn.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 mt-8 text-[#00D5E8] text-sm font-semibold hover:gap-5 transition-all duration-300"
          >
            Let's Connect
            <FaArrowRight />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
