"use client";

import { motion } from "framer-motion";

const techRows = [
  [
    { name: "JavaScript", icon: "javascript" },
    { name: "TypeScript", icon: "typescript" },
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "Node.js", icon: "nodejs" },
    { name: "Express.js", icon: "express" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MongoDB", icon: "mongodb" },
  ],
  [
    { name: "Tailwind CSS", icon: "tailwindcss" },
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "github" },
    { name: "Docker", icon: "docker" },
    { name: "Redis", icon: "redis" },
    { name: "NestJS", icon: "nestjs" },
  ],
  [
    { name: "Prisma", icon: "prisma" },
    { name: "Postman", icon: "postman" },
    { name: "VS Code", icon: "vscode" },
    { name: "Vercel", icon: "vercel" },
  ],
  [
    { name: "Figma", icon: "figma" },
    { name: "AWS", icon: "amazonwebservices" },
  ],
];

export default function Skills() {
  return (
    <section
      id="skills"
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
            My Development Tools
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Tech <span className="text-[#00D5E8]">Stack</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#00D5E8]" />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Technologies and tools I use to build modern web applications and
            explore backend engineering.
          </p>
        </motion.div>

        {/* Pyramid Technology Grid */}
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-3 sm:gap-5">
          {techRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex w-full flex-wrap justify-center gap-2 sm:gap-3 md:gap-4"
            >
              {row.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{
                    opacity: 0,
                    y: 25,
                    scale: 0.85,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: rowIndex * 0.12 + index * 0.045,
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.08,
                    transition: { duration: 0.2 },
                  }}
                  className="group relative flex h-[100px] w-[100px] cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/10 bg-[#111936]/60 backdrop-blur-lg transition-all duration-300 hover:border-[#00D5E8]/50 hover:bg-[#111936]/90 hover:shadow-[0_0_25px_rgba(0,213,232,0.15)] sm:h-[112px] sm:w-[112px] sm:rounded-2xl"
                >
                  {/* Card Inner Glow */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#00D5E8]/[0.08] via-transparent to-[#00D5E8]/[0.03] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Tech Icon */}
                  <div className="relative flex h-12 w-12 items-center justify-center">
                    <img
                      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech.icon}/${tech.icon}-original.svg`}
                      alt={tech.name}
                      loading="lazy"
                      className="h-9 w-9 object-contain opacity-75 grayscale transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0 sm:h-10 sm:w-10"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";

                        const fallback = e.currentTarget
                          .nextElementSibling as HTMLElement;

                        if (fallback) {
                          fallback.style.display = "flex";
                        }
                      }}
                    />

                    {/* Icon Fallback */}
                    <span className="hidden h-9 w-9 items-center justify-center rounded-lg bg-[#00D5E8]/10 text-xs font-bold text-[#00D5E8]">
                      {tech.name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>

                  {/* Tech Name */}
                  <span className="relative whitespace-nowrap text-[10px] font-medium tracking-wide text-gray-400 transition-colors duration-300 group-hover:text-[#00D5E8] sm:text-xs">
                    {tech.name}
                  </span>

                  {/* Bottom Highlight */}
                  <div className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[#00D5E8] transition-all duration-300 group-hover:w-2/3" />
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "96px", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mx-auto mb-5 h-px bg-gradient-to-r from-transparent via-[#00D5E8] to-transparent"
          />

          <p className="text-xs tracking-[0.2em] text-gray-500 sm:text-sm">
            ALWAYS LEARNING · ALWAYS BUILDING
          </p>

          <p className="mt-3 text-sm text-gray-400">
            Exploring Backend Engineering, Database Systems & AI Engineering
          </p>
        </motion.div>
      </div>
    </section>
  );
}
