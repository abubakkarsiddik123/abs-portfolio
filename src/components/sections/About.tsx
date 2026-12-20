"use client";

import { motion } from "framer-motion";

import {
  FaCode,
  FaDatabase,
  FaGraduationCap,
  FaLaptopCode,
  FaServer,
  FaLightbulb,
  FaBullseye,
  FaRocket,
} from "react-icons/fa";

const highlights = [
  {
    icon: FaCode,
    number: "01",
    title: "Full Stack Development",
    description:
      "Building responsive web applications by connecting modern frontend interfaces with backend services and APIs.",
  },
  {
    icon: FaServer,
    number: "02",
    title: "Backend Engineering",
    description:
      "Exploring REST API development, authentication, authorization, and maintainable backend architecture.",
  },
  {
    icon: FaDatabase,
    number: "03",
    title: "Database Engineering",
    description:
      "Strengthening my understanding of relational database design, SQL, PostgreSQL, and data management.",
  },
];

const interests = [
  "Learning new technologies",
  "Exploring system architecture",
  "Solving programming problems",
  "Building practical projects",
];

const principles = [
  {
    icon: FaLightbulb,
    title: "Think Before Coding",
    description: "Understand the problem and plan the solution.",
  },
  {
    icon: FaBullseye,
    title: "Focus on Fundamentals",
    description: "Build strong concepts instead of memorizing code.",
  },
  {
    icon: FaRocket,
    title: "Keep Improving",
    description: "Learn from mistakes and improve through practice.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 py-24 md:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5E8]">
            Get To Know Me
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            About <span className="text-[#00D5E8]">Me</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            A little introduction to my journey, interests, and the engineering
            mindset I am developing.
          </p>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#00D5E8]" />
        </motion.div>

        {/* Main About Content */}
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#00D5E8]" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D5E8]">
                Who I Am
              </span>
            </div>

            <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl">
              Turning Ideas Into
              <span className="text-[#00D5E8]"> Real Applications.</span>
            </h3>

            <div className="mt-7 space-y-5 text-sm leading-8 text-gray-400 sm:text-base">
              <p>
                Hello! I'm Abu Bakkar Siddik, a Full Stack Web Developer
                passionate about building modern web applications and solving
                practical problems through programming.
              </p>

              <p>
                My programming journey started with learning the fundamentals of
                web development. As I progressed, I explored JavaScript, React,
                Next.js, Node.js, and Express.js to understand how complete web
                applications work.
              </p>

              <p>
                Building full-stack projects helped me discover a particular
                interest in backend development. I enjoy understanding how APIs
                work, how authentication is implemented, and how applications
                communicate with databases.
              </p>

              <p>
                Currently, I am continuing my journey through Programming Hero
                Next Level, focusing on TypeScript, PostgreSQL, database design,
                backend architecture, and AI engineering.
              </p>

              <p>
                I believe in learning through practical experience,
                understanding concepts deeply, and improving my ability to solve
                problems independently.
              </p>
            </div>

            {/* Education */}
            <div className="mt-9 rounded-2xl border border-white/10 bg-[#111936]/60 p-5 backdrop-blur-lg transition-colors hover:border-[#00D5E8]/30 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00D5E8]/10 text-[#00D5E8]">
                  <FaGraduationCap size={23} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#00D5E8]">
                    Education
                  </p>

                  <h4 className="mt-2 font-semibold text-white">
                    Diploma in Engineering
                  </h4>

                  <p className="mt-1 text-sm text-gray-400">
                    Computer Science and Technology (CST)
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    Moulvibazar Polytechnic Institute · 6th Semester
                  </p>
                </div>
              </div>
            </div>

            {/* Personal Interests */}
            <div className="mt-8">
              <h4 className="text-lg font-bold text-white">Beyond Coding</h4>

              <p className="mt-2 text-sm leading-7 text-gray-400">
                I also enjoy activities that help me explore new ideas and
                continuously expand my knowledge.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-white/10 bg-[#111936]/60 px-4 py-2 text-xs font-medium text-gray-300 transition-colors hover:border-[#00D5E8]/40 hover:text-[#00D5E8]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            {/* Focus Areas */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#00D5E8]" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D5E8]">
                What I Focus On
              </span>
            </div>

            <div className="space-y-5">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.12,
                    }}
                    className="group rounded-2xl border border-white/10 bg-[#111936]/60 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#00D5E8]/40"
                  >
                    <div className="flex items-start gap-5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#00D5E8]/10 text-[#00D5E8] transition-all duration-300 group-hover:bg-[#00D5E8] group-hover:text-[#0B1026]">
                        <Icon size={25} />
                      </div>

                      <div className="flex-1">
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <h4 className="text-base font-semibold text-white sm:text-lg">
                            {item.title}
                          </h4>

                          <span className="text-xs font-bold text-gray-600">
                            {item.number}
                          </span>
                        </div>

                        <p className="text-sm leading-7 text-gray-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Engineering Mindset */}
            <div className="mt-8 rounded-2xl border border-[#00D5E8]/20 bg-[#111936]/60 p-6 backdrop-blur-lg sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D5E8]">
                My Engineering Mindset
              </p>

              <h4 className="mt-4 text-xl font-bold leading-snug text-white">
                Understand. Think. Build. Improve.
              </h4>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                I try to understand the problem first, break it into smaller
                parts, think through the logic, and then build a solution that
                can be tested and improved.
              </p>

              <div className="mt-7 space-y-5">
                {principles.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <Icon
                        className="mt-1 shrink-0 text-[#00D5E8]"
                        size={17}
                      />

                      <div>
                        <h5 className="text-sm font-semibold text-white">
                          {item.title}
                        </h5>

                        <p className="mt-1 text-xs leading-6 text-gray-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
