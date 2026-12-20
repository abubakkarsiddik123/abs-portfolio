"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "IdeaVault",
    slug: "ideavault",
    subtitle: "Startup Idea Sharing Platform",
    description:
      "A full-stack platform where users can create, explore, search and discuss startup ideas with secure authentication.",
    image: "/project-1.png",
    technologies: ["Next.js", "Express.js", "MongoDB", "Better Auth"],
    live: "https://ideavault-ecru.vercel.app",
    github: "https://github.com/abubakkarsiddik123/ideavault",
    type: "Full Stack Application",
  },
  {
    number: "02",
    title: "Rentora",
    slug: "rentora",
    subtitle: "Rental Property Management Platform",
    description:
      "A rental platform where users can explore properties, manage bookings and handle secure payments.",
    image: "/project-2.png",
    technologies: ["Next.js", "Express.js", "MongoDB", "Better Auth", "Stripe"],
    live: "https://rentora-client-two.vercel.app",
    github: "https://github.com/abubakkarsiddik123/rentora-client",
    type: "Full Stack Application",
  },
  {
    number: "03",
    title: "EventHive",
    slug: "eventhive",
    subtitle: "Event Management & Ticket Booking API",
    description:
      "A backend API where organizers can manage events and attendees can book tickets with secure JWT authentication and role-based authorization.",
    image: "/project-3.png",
    technologies: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "JWT"],
    live: "https://event-hive-server-one.vercel.app",
    github: "https://github.com/abubakkarsiddik123/eventhive-server",
    type: "Backend API",
  },
  {
    number: "04",
    title: "SunCart",
    slug: "suncart",
    subtitle: "Modern E-commerce Application",
    description:
      "A modern web application built with a focus on responsive UI, authentication and smooth user experience.",
    image: "/project-4.png",
    technologies: ["Next.js", "React", "MongoDB", "Better Auth"],
    live: "https://sun-cart-phi.vercel.app/",
    github: "https://github.com/abubakkarsiddik123/SunCart",
    type: "Full Stack Application",
  },
  {
    number: "05",
    title: "Wanderlust",
    slug: "wanderlust",
    subtitle: "Travel & Exploration Platform",
    description:
      "A web application designed to provide users with a smooth and engaging travel exploration experience.",
    image: "/project-5.png",
    technologies: ["Next.js", "React", "MongoDB", "Better Auth", "HeroUI"],
    live: "https://wanderlust-kappa-black.vercel.app/",
    github: "https://github.com/abubakkarsiddik123/wanderlust",
    type: "Web Application",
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
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden px-5 py-24 text-[#E6EAF2] sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-[#00D5E8]">
            My Recent Work
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Selected <span className="text-[#00D5E8]">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            A collection of projects where I turn ideas into functional web
            applications and backend solutions.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              variants={itemVariants}
              className={`group min-w-0 ${index === 0 ? "md:col-span-2" : ""}`}
            >
              {/* Project Image */}
              <div
                className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#111936]/60 ${
                  index === 0
                    ? "aspect-[16/8] lg:aspect-[16/7]"
                    : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 768px) 100vw, 1200px"
                      : "(max-width: 768px) 100vw, 600px"
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1026]/90 via-[#0B1026]/10 to-transparent" />

                {/* Project Number */}
                <div className="absolute bottom-5 left-5">
                  <p className="text-xs font-semibold tracking-[0.25em] text-[#00D5E8]">
                    PROJECT / {project.number}
                  </p>

                  <p className="mt-2 text-sm font-medium text-white/80">
                    {project.type}
                  </p>
                </div>

                {/* External Preview Icon */}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} live`}
                    className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0B1026]/70 text-white backdrop-blur-md transition-all duration-300 hover:border-[#00D5E8] hover:bg-[#00D5E8] hover:text-[#0B1026]"
                  >
                    <FaExternalLinkAlt className="text-sm" />
                  </a>
                )}
              </div>

              {/* Project Details */}
              <div className="px-1 pt-6">
                <div className="mb-3">
                  <h3 className="text-2xl font-bold transition-colors duration-300 group-hover:text-[#00D5E8] sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-[#00D5E8]/80">
                    {project.subtitle}
                  </p>
                </div>

                <p className="max-w-2xl text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-white/10 bg-[#111936]/60 px-3 py-1.5 text-xs font-medium text-gray-300 transition-colors duration-300 hover:border-[#00D5E8]/50 hover:text-[#00D5E8]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  {/* View Details */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#00D5E8] px-5 py-2.5 text-sm font-semibold text-[#0B1026] transition-all duration-300 hover:bg-[#00baca] hover:shadow-lg hover:shadow-[#00D5E8]/20"
                  >
                    View Details
                    <FaExternalLinkAlt className="text-xs" />
                  </Link>

                  {/* Live Preview */}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors duration-300 hover:text-[#00D5E8]"
                    >
                      Live Preview
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  )}

                  {/* Source Code */}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors duration-300 hover:text-[#00D5E8]"
                    >
                      <FaGithub className="text-base" />
                      Source Code
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-col items-center justify-center border-t border-white/10 pt-12 text-center"
        >
          <p className="text-sm text-gray-400">
            Interested in exploring more of my work?
          </p>

          <a
            href="https://github.com/abubakkarsiddik123"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-3 rounded-lg border border-[#00D5E8]/40 px-6 py-3 text-sm font-semibold text-[#00D5E8] transition-all duration-300 hover:bg-[#00D5E8] hover:text-[#0B1026]"
          >
            <FaGithub className="text-lg" />
            Explore My GitHub
            <FaExternalLinkAlt className="text-xs" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
