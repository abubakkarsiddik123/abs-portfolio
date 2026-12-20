
"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";



import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaGithub,
  FaCode,
  FaLightbulb,
  FaRocket,
  FaLayerGroup,
  FaCheckCircle,
} from "react-icons/fa";


const projects = {
  ideavault: {
    title: "IdeaVault",
    subtitle: "Startup Idea Sharing Platform",
    category: "Full Stack Web Application",
    image: "/project1.png",
    description:
      "IdeaVault is a full-stack platform where users can create, explore, search, and discuss startup ideas. It provides a space for people to share their innovative thoughts and discover ideas from others.",
    technologies: [
      "Next.js",
      "React.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Tailwind CSS",
    ],
    features: [
      "User authentication",
      "Create and share startup ideas",
      "Explore ideas from other users",
      "Search and discover ideas",
      "Interactive user experience",
    ],
    challenges: [
      "Building a smooth authentication flow between the frontend and backend.",
      "Designing an organized data structure for startup ideas and user information.",
      "Connecting frontend interfaces with backend APIs.",
    ],
    improvements: [
      "Add real-time discussion features.",
      "Introduce user profiles and activity tracking.",
      "Improve idea recommendation and discovery.",
    ],
    live: "https://ideavault-ecru.vercel.app",
    github: null,
    githubLabel: null,
  },

  rentora: {
    title: "Rentora",
    subtitle: "Property Rental & Booking Platform",
    category: "Full Stack Web Application",
    image: "/project2.png",
    description:
      "Rentora is a property rental platform where users can explore rental properties, make bookings, and manage their rental activities. It includes role-based functionality for tenants, property owners, and administrators.",
    technologies: [
      "Next.js",
      "React.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "Tailwind CSS",
    ],
    features: [
      "User authentication and role management",
      "Property listing and management",
      "Property booking system",
      "Admin dashboard",
      "Owner approval workflow",
      "Stripe payment integration",
    ],
    challenges: [
      "Managing different user roles and their permissions.",
      "Connecting frontend and backend authentication.",
      "Integrating the booking workflow with payment processing.",
    ],
    improvements: [
      "Add advanced property search and filtering.",
      "Improve the user notification system.",
      "Introduce more detailed booking analytics.",
    ],
    live: "https://rentora-client-two.vercel.app",
    github: null,
    githubLabel: null,
  },

  eventhive: {
    title: "EventHive",
    subtitle: "Event Management & Ticket Booking API",
    category: "Backend Development",
    image: "/project3.png",
    description:
      "EventHive is an event management backend API where users can explore events, organizers can manage their events, and attendees can book tickets. It provides RESTful API endpoints with authentication and role-based authorization.",
    technologies: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "JWT",
      "bcryptjs",
    ],
    features: [
      "User registration and login",
      "JWT-based authentication",
      "Role-based authorization",
      "Event creation and management",
      "Event booking and cancellation",
      "Booking management APIs",
    ],
    challenges: [
      "Implementing JWT authentication and protected routes.",
      "Managing attendee and organizer permissions.",
      "Designing relational database tables and relationships.",
      "Handling event booking and seat availability.",
    ],
    improvements: [
      "Add automated API testing.",
      "Improve booking concurrency handling.",
      "Add event search, filtering, and pagination.",
      "Build a frontend interface for the API.",
    ],
    live: "https://event-hive-server-one.vercel.app",
    github:
      "https://github.com/abubakkarsiddik123/eventhive-server",
    githubLabel: "Backend Repository",
  },

  suncart: {
    title: "SunCart",
    subtitle: "E-commerce Web Application",
    category: "Full Stack Web Application",
    image: "/project4.png",
    description:
      "SunCart is a web application built with modern frontend and backend technologies. It focuses on providing users with a responsive shopping experience and an organized application structure.",
    technologies: [
      "Next.js",
      "React.js",
      "MongoDB",
      "Better Auth",
      "Tailwind CSS",
    ],
    features: [
      "User authentication",
      "Responsive user interface",
      "Product-focused application experience",
      "Database integration",
    ],
    challenges: [
      "Connecting the frontend application with database-backed functionality.",
      "Managing authentication and application state.",
      "Creating a responsive interface for different screen sizes.",
    ],
    improvements: [
      "Expand product management functionality.",
      "Add a complete shopping cart and checkout workflow.",
      "Introduce order tracking and payment features.",
    ],
    live: null,
    github: null,
    githubLabel: null,
  },

  wanderlust: {
    title: "Wanderlust",
    subtitle: "Travel & Exploration Platform",
    category: "Full Stack Web Application",
    image: "/project5.png",
    description:
      "Wanderlust is a web application developed with Next.js and modern web technologies. The project focuses on building a responsive and user-friendly travel-related experience.",
    technologies: [
      "Next.js",
      "React.js",
      "MongoDB",
      "Better Auth",
      "HeroUI",
      "Tailwind CSS",
    ],
    features: [
      "User authentication",
      "Responsive interface",
      "Reusable UI components",
      "Database integration",
    ],
    challenges: [
      "Building a consistent interface with reusable components.",
      "Integrating authentication into the application.",
      "Maintaining a responsive layout across devices.",
    ],
    improvements: [
      "Add destination search and filtering.",
      "Introduce trip planning functionality.",
      "Add user reviews and travel recommendations.",
    ],
    live: null,
    github: null,
    githubLabel: null,
  },
};

export default function ProjectDetailsPage() {
  const params = useParams();
  const slug = params.slug as string;

  const project = projects[slug as keyof typeof projects];

  if (!project) {
    return (
      <>

        <main className="flex min-h-screen items-center justify-center px-5 text-center">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Project Not Found
            </h1>

            <p className="mt-3 text-gray-400">
              The project you are looking for does not exist.
            </p>

            <Link
              href="/#projects"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#00D5E8] px-6 py-3 font-semibold text-[#0B1026]"
            >
              <FaArrowLeft />
              Back to Projects
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      {/* Navbar */}

      <main className="min-h-screen px-5 pb-20 pt-32 text-white sm:px-8 lg:px-16">
        <div className="mx-auto max-w-6xl">

          {/* Back Button */}
          <Link
            href="/#projects"
            className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#00D5E8]"
          >
            <FaArrowLeft />
            Back to Projects
          </Link>

          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid items-center gap-10 lg:grid-cols-2"
          >
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#00D5E8]">
                {project.category}
              </p>

              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>

              <h2 className="mt-4 text-xl text-gray-300 sm:text-2xl">
                {project.subtitle}
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-gray-400">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#00D5E8] px-6 py-3 font-semibold text-[#0B1026] transition hover:bg-[#00baca]"
                  >
                    Live Preview
                    <FaExternalLinkAlt size={13} />
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#00D5E8]/50 px-6 py-3 font-semibold text-[#00D5E8] transition hover:bg-[#00D5E8]/10"
                  >
                    <FaGithub size={18} />
                    {project.githubLabel}
                  </a>
                )}
              </div>
            </div>

            {/* Project Image */}
            <div className="relative overflow-hidden rounded-2xl border border-[#00D5E8]/20 bg-[#111936]/60 p-2">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </motion.section>

          {/* Technology Stack */}
          <motion.section
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-24"
          >
            <SectionHeading
              icon={<FaLayerGroup />}
              title="Technology Stack"
              subtitle="Technologies and tools used in this project."
            />

            <div className="mt-8 flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-[#00D5E8]/20 bg-[#111936]/60 px-5 py-3 text-sm font-medium text-gray-200 transition hover:border-[#00D5E8] hover:text-[#00D5E8]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </motion.section>

          {/* Features */}
          <motion.section
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-20"
          >
            <SectionHeading
              icon={<FaCheckCircle />}
              title="Key Features"
              subtitle="Main functionalities of this application."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#111936]/60 p-5 transition hover:border-[#00D5E8]/40"
                >
                  <span className="mt-1 text-[#00D5E8]">
                    <FaCheckCircle />
                  </span>

                  <p className="text-sm leading-6 text-gray-300">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Challenges and Improvements */}
          <div className="mt-20 grid gap-8 lg:grid-cols-2">

            {/* Challenges */}
            <motion.section
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-[#111936]/60 p-6 sm:p-8"
            >
              <SectionHeading
                icon={<FaCode />}
                title="Development Challenges"
                subtitle="Important technical areas addressed during development."
              />

              <ul className="mt-7 space-y-5">
                {project.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-3 text-sm leading-7 text-gray-300"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#00D5E8]" />
                    {challenge}
                  </li>
                ))}
              </ul>
            </motion.section>

            {/* Improvements */}
            <motion.section
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-[#111936]/60 p-6 sm:p-8"
            >
              <SectionHeading
                icon={<FaRocket />}
                title="Future Improvements"
                subtitle="Potential features and improvements for the future."
              />

              <ul className="mt-7 space-y-5">
                {project.improvements.map((improvement) => (
                  <li
                    key={improvement}
                    className="flex items-start gap-3 text-sm leading-7 text-gray-300"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#00D5E8]" />
                    {improvement}
                  </li>
                ))}
              </ul>
            </motion.section>
          </div>

          {/* Bottom CTA */}
          <motion.section
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 rounded-2xl border border-[#00D5E8]/20 bg-[#111936]/60 px-6 py-12 text-center sm:px-10"
          >
            <FaLightbulb className="mx-auto text-3xl text-[#00D5E8]" />

            <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
              Interested in My Work?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
              Feel free to explore more of my projects and get in touch
              if you would like to discuss an opportunity.
            </p>

            <Link
              href="/#contact"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#00D5E8] px-7 py-3 font-semibold text-[#0B1026] transition hover:bg-[#00baca]"
            >
              Contact Me
              <FaExternalLinkAlt size={12} />
            </Link>
          </motion.section>
        </div>
      </main>
    </>
  );
}

function SectionHeading({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="text-xl text-[#00D5E8]">{icon}</span>

        <h2 className="text-2xl font-bold sm:text-3xl">
          {title}
        </h2>
      </div>

      <p className="mt-3 text-sm leading-7 text-gray-400">
        {subtitle}
      </p>
    </div>
  );
}
