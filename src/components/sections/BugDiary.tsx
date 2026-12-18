"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaBug,
  FaTerminal,
  FaCheckCircle,
  FaCode,
  FaDatabase,
  FaArrowRight,
  FaTimes,
  FaLightbulb,
  FaExclamationTriangle,
} from "react-icons/fa";

const bugs = [
  {
    id: "01",
    title: "TypeScript Export Error",
    technology: "TYPESCRIPT",
    category: "Build Error",
    status: "SOLVED",
    error: "Export doesn't exist in target module",
    description:
      "The application failed to compile because I was importing a function that was not exported by the target module.",
    cause:
      "The imported function name did not match any available export from the module.",
    solution:
      "I checked the available exports in the package and replaced the incorrect import with a supported function.",
    learning:
      "Always verify package exports before importing functions. Similar-looking icon names are not necessarily available.",
    icon: FaCode,
  },
  {
    id: "02",
    title: "Cannot Drop Database",
    technology: "POSTGRESQL",
    category: "Database Error",
    status: "SOLVED",
    error: "cannot drop the currently open database",
    description:
      "PostgreSQL refused to drop a database because I was connected to that same database.",
    cause:
      "PostgreSQL does not allow dropping the database to which the current session is connected.",
    solution:
      "I switched to another database, such as postgres, and then executed the DROP DATABASE command.",
    learning:
      "Before dropping a database, check the active database connection. Database sessions matter when performing database operations.",
    icon: FaDatabase,
  },
  {
    id: "03",
    title: "React Icon Import Error",
    technology: "NEXT.JS",
    category: "Build Error",
    status: "SOLVED",
    error: "Export doesn't exist in target module",
    description:
      "The Next.js build failed because an imported React Icon component was unavailable in the selected icon package.",
    cause:
      "The icon name was incorrect or was not exported from the selected react-icons package.",
    solution:
      "I replaced the unavailable icon with a supported icon export from react-icons/fa.",
    learning:
      "Check the correct icon package and exported component name before using an icon.",
    icon: FaCode,
  },
  {
    id: "04",
    title: "Database Connection Issue",
    technology: "POSTGRESQL",
    category: "Database",
    status: "IN PROGRESS",
    error: "Connection refused",
    description:
      "A database connection can fail when the PostgreSQL server is unavailable or the connection configuration is incorrect.",
    cause:
      "Possible causes include an inactive database server, incorrect port or incorrect connection settings.",
    solution:
      "Check the PostgreSQL server status, connection string, port and database credentials before retrying.",
    learning:
      "Database connection issues require checking both the server and the application configuration.",
    icon: FaDatabase,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut" as const,
    },
  },
};

export default function BugDiary() {
  const [selectedBug, setSelectedBug] = useState<(typeof bugs)[number] | null>(
    null,
  );

  const featuredBug = bugs[1];

  return (
    <section
      id="bug-diary"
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
              Developer Journal / 04
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
                Bug <span className="text-[#00D5E8]">Diary.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-8 text-gray-400 sm:text-base">
                Every bug has a lesson. Real coding problems, debugging
                experiences and the solutions I discover along the way.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-lg border border-[#00D5E8]/20 bg-[#111936]/60 px-4 py-3">
              <FaBug className="text-xl text-[#00D5E8]" />

              <div>
                <p className="text-lg font-bold text-white">{bugs.length}</p>
                <p className="text-[10px] tracking-widest text-gray-500">
                  RECORDED ISSUES
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Featured Bug */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 overflow-hidden rounded-2xl border border-white/10 bg-[#111936]/60 backdrop-blur-lg"
        >
          {/* Terminal Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              <FaTerminal className="text-[#00D5E8]" />

              <span className="text-xs font-semibold tracking-widest text-gray-300">
                FEATURED BUG
              </span>
            </div>

            <span className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-green-400">
              <FaCheckCircle />
              SOLVED
            </span>
          </div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            {/* Error Terminal */}
            <div className="border-b border-white/10 p-5 sm:p-7 lg:border-b-0 lg:border-r">
              <div className="mb-5 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />

                <span className="ml-2 font-mono text-[10px] text-gray-500">
                  postgres — terminal
                </span>
              </div>

              <p className="mb-3 font-mono text-xs text-[#00D5E8]">
                $ psql -U postgres
              </p>

              <p className="mb-3 font-mono text-xs text-gray-400">
                postgres=# DROP DATABASE school;
              </p>

              <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                <p className="mb-2 flex items-center gap-2 font-mono text-xs text-red-400">
                  <FaExclamationTriangle />
                  ERROR
                </p>

                <p className="font-mono text-xs leading-6 text-red-300">
                  {featuredBug.error}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-md border border-[#00D5E8]/20 bg-[#00D5E8]/5 px-3 py-1.5 text-[10px] text-[#00D5E8]">
                  POSTGRESQL
                </span>

                <span className="rounded-md border border-white/10 px-3 py-1.5 text-[10px] text-gray-400">
                  DATABASE ERROR
                </span>
              </div>
            </div>

            {/* Featured Solution */}
            <div className="flex flex-col justify-center p-5 sm:p-7">
              <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-[#00D5E8]">
                WHAT WENT WRONG?
              </p>

              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Cannot Drop Database
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                I tried to delete the database while connected to that same
                database. PostgreSQL prevented the operation.
              </p>

              <div className="my-6 h-px bg-white/10" />

              <p className="mb-2 text-[10px] font-bold tracking-[0.25em] text-[#00D5E8]">
                WHAT I LEARNED
              </p>

              <p className="text-sm leading-7 text-gray-400">
                Switch to another database before dropping the target database.
              </p>

              <button
                onClick={() => setSelectedBug(featuredBug)}
                className="mt-7 flex w-fit items-center gap-3 text-sm font-semibold text-[#00D5E8] transition-all hover:gap-5"
              >
                Read Full Solution
                <FaArrowRight className="text-xs" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bug Collection */}
        <div>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00D5E8]">
                01 / Debugging Records
              </p>

              <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                Bug Collection
              </h3>
            </div>

            <p className="text-xs text-gray-500">
              Problems are lessons in disguise.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4 md:grid-cols-2"
          >
            {bugs.map((bug) => {
              const Icon = bug.icon;

              return (
                <motion.article
                  key={bug.id}
                  variants={itemVariants}
                  className="group rounded-xl border border-white/10 bg-[#111936]/60 p-5 backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#00D5E8]/40 sm:p-6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00D5E8]/10">
                        <Icon className="text-lg text-[#00D5E8]" />
                      </div>

                      <span className="font-mono text-xs text-gray-500">
                        BUG #{bug.id}
                      </span>
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1 text-[9px] font-bold tracking-widest ${
                        bug.status === "SOLVED"
                          ? "border-green-500/20 bg-green-500/5 text-green-400"
                          : "border-yellow-500/20 bg-yellow-500/5 text-yellow-400"
                      }`}
                    >
                      {bug.status}
                    </span>
                  </div>

                  <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-[#00D5E8]">
                    {bug.technology} / {bug.category}
                  </p>

                  <h4 className="text-lg font-bold text-white transition-colors group-hover:text-[#00D5E8]">
                    {bug.title}
                  </h4>

                  <div className="mt-4 rounded-lg border border-red-500/10 bg-red-500/5 p-3">
                    <p className="mb-1 text-[9px] font-bold tracking-widest text-red-400">
                      ERROR MESSAGE
                    </p>

                    <p className="font-mono text-xs leading-6 text-gray-400">
                      {bug.error}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedBug(bug)}
                    className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#00D5E8] transition-all group-hover:gap-4"
                  >
                    View Solution
                    <FaArrowRight className="text-[10px]" />
                  </button>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Footer Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 border-t border-white/10 pt-12 text-center"
        >
          <FaLightbulb className="mx-auto mb-5 text-3xl text-[#00D5E8]" />

          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Debugging is not failure.
          </h3>

          <p className="mt-3 text-sm text-gray-400">
            It's part of becoming a better engineer.
          </p>

          <p className="mt-8 font-mono text-[10px] tracking-[0.3em] text-gray-600">
            FIND THE BUG · UNDERSTAND THE CAUSE · LEARN THE LESSON
          </p>
        </motion.div>
      </div>

      {/* Solution Modal */}
      <AnimatePresence>
        {selectedBug && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBug(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#050A18]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="my-auto w-full max-w-2xl rounded-2xl border border-[#00D5E8]/20 bg-[#0E1831] p-6 shadow-2xl sm:p-8"
            >
              <div className="mb-7 flex items-start justify-between gap-4">
                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.25em] text-[#00D5E8]">
                    BUG #{selectedBug.id} / SOLUTION
                  </p>

                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    {selectedBug.title}
                  </h3>

                  <p className="mt-2 text-xs text-gray-500">
                    {selectedBug.technology} · {selectedBug.category}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedBug(null)}
                  aria-label="Close solution"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition hover:border-[#00D5E8]/40 hover:text-[#00D5E8]"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="mb-2 text-xs font-bold tracking-widest text-red-400">
                    01 / ERROR
                  </p>

                  <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                    <p className="font-mono text-xs leading-6 text-red-300">
                      {selectedBug.error}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold tracking-widest text-[#00D5E8]">
                    02 / PROBLEM
                  </p>

                  <p className="text-sm leading-7 text-gray-400">
                    {selectedBug.description}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold tracking-widest text-[#00D5E8]">
                    03 / ROOT CAUSE
                  </p>

                  <p className="text-sm leading-7 text-gray-400">
                    {selectedBug.cause}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold tracking-widest text-[#00D5E8]">
                    04 / SOLUTION
                  </p>

                  <div className="rounded-lg border border-green-500/20 bg-green-500/5 p-4">
                    <p className="text-sm leading-7 text-gray-300">
                      {selectedBug.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold tracking-widest text-yellow-400">
                    05 / KEY LEARNING
                  </p>

                  <p className="text-sm leading-7 text-gray-400">
                    {selectedBug.learning}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedBug(null)}
                className="mt-8 w-full rounded-lg bg-[#00D5E8] px-5 py-3 text-sm font-bold text-[#0B1026] transition hover:bg-[#00BFD1]"
              >
                Got It
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
