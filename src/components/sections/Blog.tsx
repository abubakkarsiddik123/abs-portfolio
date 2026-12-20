"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaExternalLinkAlt,
  FaDatabase,
  FaBug,
  FaServer,
  FaCode,
  FaRocket,
  FaLaptopCode,
  FaBookOpen,
} from "react-icons/fa";

const blogs = [
  {
    id: "postgresql-challenges",
    number: "01",
    category: "DATABASE",
    title: "My First PostgreSQL Challenges",
    description:
      "Learning PostgreSQL was an important step in my development journey. From database connections to SQL errors, every challenge helped me understand relational databases better.",
    readTime: "5 min read",
    icon: FaDatabase,
    featured: true,
  },
  {
    id: "debugging-react-errors",
    number: "02",
    category: "DEBUGGING",
    title: "When a Small Import Breaks the Build",
    description:
      "A simple React icon import error stopped my application from building. This experience taught me the importance of checking documentation and debugging carefully.",
    readTime: "4 min read",
    icon: FaBug,
  },
  {
    id: "jwt-authentication",
    number: "03",
    category: "BACKEND",
    title: "Understanding JWT Authentication",
    description:
      "Exploring how JSON Web Tokens work, how protected routes are implemented, and how authentication helps secure backend applications.",
    readTime: "7 min read",
    icon: FaServer,
  },
  {
    id: "eventhive-development",
    number: "04",
    category: "PROJECT BUILDING",
    title: "Building My EventHive API",
    description:
      "My experience working with Express.js, TypeScript, PostgreSQL, JWT authentication, role-based authorization, and event booking APIs.",
    readTime: "6 min read",
    icon: FaCode,
  },
  {
    id: "javascript-to-typescript",
    number: "05",
    category: "LEARNING",
    title: "Learning TypeScript After JavaScript",
    description:
      "Moving from JavaScript to TypeScript introduced a new way of thinking about types, functions, and application structure.",
    readTime: "5 min read",
    icon: FaLaptopCode,
  },
  {
    id: "backend-engineering-journey",
    number: "06",
    category: "CAREER JOURNEY",
    title: "My Journey Towards Backend Engineering",
    description:
      "How my interest in full-stack development gradually led me towards backend engineering, database design, and scalable systems.",
    readTime: "6 min read",
    icon: FaRocket,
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

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function Blog() {
  const featuredBlog = blogs.find((blog) => blog.featured);
  const regularBlogs = blogs.filter((blog) => !blog.featured);

  return (
    <section
      id="blog"
      className="relative overflow-hidden px-5 py-24 text-[#E6EAF2] sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-[#00D5E8]">
            My Blog & Articles
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Ideas, Experiences & <span className="text-[#00D5E8]">Lessons</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Sharing my development journey, technical challenges, learning
            experiences, and lessons along the way.
          </p>
        </motion.div>

        {/* Featured Article */}
        {featuredBlog && (
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative mb-10 overflow-hidden rounded-2xl border border-[#00D5E8]/20 bg-[#111936]/60 p-6 backdrop-blur-lg transition-all duration-300 hover:border-[#00D5E8]/50 sm:p-9 lg:p-12"
          >
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <div className="mb-6 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#00D5E8]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#00D5E8]">
                    FEATURED STORY
                  </span>

                  <span className="text-xs text-gray-500">
                    {featuredBlog.category}
                  </span>
                </div>

                <h3 className="max-w-2xl text-3xl font-bold leading-tight transition-colors duration-300 group-hover:text-[#00D5E8] sm:text-4xl lg:text-5xl">
                  {featuredBlog.title}
                </h3>

                <p className="mt-5 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">
                  {featuredBlog.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    href={`/blog/${featuredBlog.id}`}
                    className="inline-flex items-center gap-3 rounded-lg bg-[#00D5E8] px-6 py-3 text-sm font-bold text-[#0B1026] transition-all duration-300 hover:bg-[#00baca]"
                  >
                    Read Article
                    <FaArrowRight />
                  </Link>

                  <span className="text-sm text-gray-400">
                    <FaBookOpen className="mr-2 inline text-[#00D5E8]" />
                    {featuredBlog.readTime}
                  </span>
                </div>
              </div>

              <div className="hidden h-48 w-48 items-center justify-center rounded-full border border-[#00D5E8]/20 bg-[#00D5E8]/5 lg:flex">
                <featuredBlog.icon className="text-7xl text-[#00D5E8]/80" />
              </div>
            </div>

            <span className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[#00D5E8]/5 blur-3xl" />
          </motion.article>
        )}

        {/* Regular Blog Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {regularBlogs.map((blog) => {
            const Icon = blog.icon;

            return (
              <motion.article
                key={blog.id}
                variants={cardVariants}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#111936]/60 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#00D5E8]/50 hover:shadow-xl hover:shadow-[#00D5E8]/5"
              >
                {/* Card Header */}
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00D5E8]/20 bg-[#00D5E8]/10">
                    <Icon className="text-xl text-[#00D5E8]" />
                  </div>

                  <span className="text-sm font-bold tracking-widest text-gray-600">
                    / {blog.number}
                  </span>
                </div>

                {/* Category */}
                <p className="mb-3 text-xs font-bold tracking-[0.15em] text-[#00D5E8]">
                  {blog.category}
                </p>

                {/* Title */}
                <h3 className="text-xl font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#00D5E8]">
                  {blog.title}
                </h3>

                {/* Description */}
                <p className="mt-4 flex-1 text-sm leading-7 text-gray-400">
                  {blog.description}
                </p>

                {/* Footer */}
                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-gray-500">{blog.readTime}</span>

                  <Link
                    href={`/blog/${blog.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D5E8] transition-all duration-300 hover:gap-3"
                  >
                    Read Article
                    <FaArrowRight />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 border-t border-white/10 pt-10 text-center"
        >
          <p className="text-sm text-gray-400">
            Every challenge is an opportunity to learn something new.
          </p>

          <p className="mt-2 text-sm font-semibold text-[#00D5E8]">
            Keep Learning. Keep Building. Keep Growing.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
