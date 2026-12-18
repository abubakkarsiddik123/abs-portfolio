"use client";

import { motion } from "framer-motion";
import {
  FaServer,
  FaDatabase,
  FaProjectDiagram,
  FaBrain,
  FaArrowUpRightFromSquare,
  FaCode,
  FaTerminal,
  FaLayerGroup,
  FaLightbulb,
} from "react-icons/fa";

const engineeringAreas = [
  {
    number: "01",
    title: "Backend Systems",
    subtitle: "Building the logic behind applications",
    description:
      "Exploring REST API development, authentication, authorization, backend architecture and server-side application design.",
    technologies: ["Node.js", "Express.js", "TypeScript", "JWT"],
    icon: FaServer,
    status: "BUILDING",
    statusColor: "text-cyan-400",
  },
  {
    number: "02",
    title: "Database Engineering",
    subtitle: "Designing structured and reliable data",
    description:
      "Learning relational database design, SQL queries, data modeling, relationships, constraints and database optimization.",
    technologies: ["PostgreSQL", "SQL", "Drizzle ORM"],
    icon: FaDatabase,
    status: "LEARNING",
    statusColor: "text-yellow-400",
  },
  {
    number: "03",
    title: "System Architecture",
    subtitle: "Understanding how systems work together",
    description:
      "Exploring application architecture, API communication, data flow, scalability and maintainable backend structures.",
    technologies: ["REST API", "Architecture", "Docker"],
    icon: FaProjectDiagram,
    status: "EXPLORING",
    statusColor: "text-cyan-400",
  },
  {
    number: "04",
    title: "AI Engineering",
    subtitle: "Exploring intelligent applications",
    description:
      "Exploring Large Language Models, AI integrations, AI-powered applications and intelligent agent workflows.",
    technologies: ["LLMs", "OpenRouter", "LangChain", "AI Agents"],
    icon: FaBrain,
    status: "EXPLORING",
    statusColor: "text-cyan-400",
  },
];

const experiments = [
  {
    title: "Authentication System",
    category: "BACKEND",
    description:
      "Exploring secure authentication, JWT verification and role-based authorization.",
    icon: FaCode,
    tech: "Node.js · Express.js · JWT",
  },
  {
    title: "Relational Database Design",
    category: "DATABASE",
    description:
      "Practicing table relationships, constraints, SQL queries and database structure.",
    icon: FaDatabase,
    tech: "PostgreSQL · SQL",
  },
  {
    title: "API Architecture",
    category: "SYSTEM DESIGN",
    description:
      "Understanding how API endpoints, middleware and database layers communicate.",
    icon: FaTerminal,
    tech: "REST API · Express.js",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function EngineeringLab() {
  return (
    <section
      id="engineering-lab"
      className="relative overflow-hidden px-5 py-24 text-[#E6EAF2] sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#00D5E8]" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#00D5E8]">
              Engineering Workspace
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Engineering <span className="text-[#00D5E8]">Lab.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">
                Beyond writing code. Exploring how systems are designed,
                databases are structured and intelligent applications are built.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#00D5E8]/20 bg-[#111936]/60 p-4 backdrop-blur-lg">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#00D5E8]/10">
                <FaLightbulb className="text-xl text-[#00D5E8]" />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">Mindset</p>
                <p className="mt-1 text-xs text-gray-400">
                  Learn · Experiment · Build · Improve
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Engineering Areas */}
        <div className="mb-20">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00D5E8]">
                01 / Focus Areas
              </p>
              <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                What I'm Exploring
              </h3>
            </div>

            <FaLayerGroup className="hidden text-3xl text-[#00D5E8]/50 sm:block" />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-5 sm:grid-cols-2"
          >
            {engineeringAreas.map((area) => {
              const Icon = area.icon;

              return (
                <motion.article
                  key={area.number}
                  variants={itemVariants}
                  className="group rounded-xl border border-white/10 bg-[#111936]/60 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#00D5E8]/40 sm:p-7"
                >
                  <div className="mb-7 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#00D5E8]/20 bg-[#00D5E8]/10">
                      <Icon className="text-xl text-[#00D5E8]" />
                    </div>

                    <span className="font-mono text-sm text-gray-600">
                      / {area.number}
                    </span>
                  </div>

                  <div className="mb-3">
                    <h4 className="text-xl font-bold transition-colors group-hover:text-[#00D5E8]">
                      {area.title}
                    </h4>

                    <p className="mt-1 text-xs text-gray-500">
                      {area.subtitle}
                    </p>
                  </div>

                  <p className="min-h-[72px] text-sm leading-7 text-gray-400">
                    {area.description}
                  </p>

                  <div className="my-5 h-px bg-white/10" />

                  <div className="flex flex-wrap gap-2">
                    {area.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 px-2.5 py-1.5 text-[11px] text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-gray-500">
                      CURRENT STATUS
                    </span>

                    <span
                      className={`text-[10px] font-bold tracking-[0.15em] ${area.statusColor}`}
                    >
                      ● {area.status}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Experiment Log */}
        <div className="mb-20">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00D5E8]">
              02 / Experiment Log
            </p>

            <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
              Things I'm Working On
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
              Practical concepts and experiments that help me understand how
              real-world software systems work.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-3"
          >
            {experiments.map((experiment, index) => {
              const Icon = experiment.icon;

              return (
                <motion.div
                  key={experiment.title}
                  variants={itemVariants}
                  className="group flex flex-col gap-5 rounded-xl border border-white/10 bg-[#111936]/60 p-5 backdrop-blur-lg transition-colors duration-300 hover:border-[#00D5E8]/30 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="flex shrink-0 items-center gap-4">
                    <span className="font-mono text-xs text-gray-600">
                      0{index + 1}
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#00D5E8]/10">
                      <Icon className="text-lg text-[#00D5E8]" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <p className="mb-1 text-[10px] font-bold tracking-[0.2em] text-[#00D5E8]">
                      {experiment.category}
                    </p>

                    <h4 className="text-base font-semibold text-white transition-colors group-hover:text-[#00D5E8]">
                      {experiment.title}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      {experiment.description}
                    </p>
                  </div>

                  <div className="shrink-0 sm:max-w-[200px] sm:text-right">
                    <p className="text-xs leading-6 text-gray-500">
                      {experiment.tech}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Engineering Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-[#00D5E8]/20 bg-[#111936]/60 p-7 backdrop-blur-lg sm:p-10 lg:p-12"
        >
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#00D5E8]">
                03 / Engineering Philosophy
              </p>

              <h3 className="max-w-2xl text-2xl font-bold leading-snug sm:text-3xl lg:text-4xl">
                Don't just make it work.
                <span className="text-[#00D5E8]">
                  {" "}
                  Understand why it works.
                </span>
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400">
                Every experiment, every bug and every project is an opportunity
                to improve my engineering mindset and build better software.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:max-w-[220px]">
              {["LEARN", "EXPERIMENT", "BUILD", "IMPROVE"].map(
                (item, index) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#00D5E8]/20 bg-[#00D5E8]/5 px-3 py-2 font-mono text-[10px] font-semibold tracking-wider text-[#00D5E8]"
                  >
                    0{index + 1} / {item}
                  </span>
                ),
              )}
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="font-mono text-xs tracking-[0.2em] text-gray-500">
            ALWAYS CURIOUS. ALWAYS ENGINEERING.
          </p>
        </div>
      </div>
    </section>
  );
}
