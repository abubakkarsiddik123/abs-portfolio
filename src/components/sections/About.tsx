"use client";

import { motion } from "framer-motion";
import {
  FaCode,
  FaDatabase,
  FaGraduationCap,
  FaLaptopCode,
} from "react-icons/fa";

const highlights = [
  {
    icon: FaCode,
    title: "Full Stack Development",
    description:
      "Building responsive web applications and developing REST APIs.",
  },
  {
    icon: FaDatabase,
    title: "Database Engineering",
    description: "Learning relational database design, SQL, and PostgreSQL.",
  },
  {
    icon: FaLaptopCode,
    title: "Backend Engineering",
    description:
      "Exploring backend architecture, authentication, and scalable systems.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 py-24 md:px-8 lg:px-12"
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

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#00D5E8] to-[#8B5CF6]" />
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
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
                My programming journey started with learning web development.
                Since then, I've been working with JavaScript, React, Next.js,
                Node.js, and Express.js to build full-stack applications.
              </p>

              <p>
                I'm currently continuing my learning journey through Programming
                Hero Next Level, focusing on backend development, TypeScript,
                PostgreSQL, and database design.
              </p>

              <p>
                My goal is to grow as an engineer by understanding problems
                deeply, writing maintainable code, and developing reliable
                software systems.
              </p>
            </div>

            {/* Education Info */}
            <div className="mt-9 flex items-start gap-4 rounded-2xl border border-white/10 bg-[#111936]/60 p-5 backdrop-blur-lg">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00D5E8]/10 text-[#00D5E8]">
                <FaGraduationCap size={23} />
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Diploma in Engineering
                </h4>

                <p className="mt-1 text-sm text-gray-400">
                  Computer Science and Technology (CST)
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Moulvibazar Polytechnic Institute · 6th Semester
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="space-y-5"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="group flex gap-5 rounded-2xl border border-white/10 bg-[#111936]/60 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#00D5E8]/40 hover:bg-[#111936]/90"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#00D5E8]/10 text-[#00D5E8] transition-colors duration-300 group-hover:bg-[#00D5E8] group-hover:text-[#0B1026]">
                    <Icon size={25} />
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            {/* Learning Mindset */}
            <div className="rounded-2xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/5 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B5CF6]">
                My Engineering Mindset
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-300">
                Understand the problem. Think through the logic. Design a
                solution. Build, test, and improve.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
