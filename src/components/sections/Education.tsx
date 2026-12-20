"use client";

import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaBookOpen,
  FaLaptopCode,
  FaAward,
  FaCode,
} from "react-icons/fa";

const educationItems = [
  {
    title: "Diploma in Engineering",
    subtitle: "Computer Science & Technology (CST)",
    institution: "Moulvibazar Polytechnic Institute",
    status: "Currently Studying",
    description:
      "Currently pursuing a Diploma in Engineering in Computer Science and Technology. Learning programming fundamentals, software development, and core computer science concepts.",
    details: "6th Semester",
    icon: FaGraduationCap,
  },
  {
    title: "Web Development Course",
    subtitle: "Programming Hero Level 1",
    institution: "Programming Hero",
    status: "Completed",
    description:
      "Successfully completed the Web Development Course and earned a Certificate of Completion with Excellence. Developed practical skills through hands-on projects and real-world development challenges.",
    details: "Batch 13 • Certificate with Excellence",
    icon: FaAward,
  },
  {
    title: "Next Level Development",
    subtitle: "Backend & Database Engineering",
    institution: "Programming Hero",
    status: "Currently Learning",
    description:
      "Continuing my journey toward Backend Engineering, Database Engineering, and AI Engineering. Exploring scalable backend development, PostgreSQL, TypeScript, and modern software architecture.",
    details: "Programming Hero Level 2",
    icon: FaLaptopCode,
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden px-5 py-24 md:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#00D5E8]">
            My Learning Journey
          </p>

          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Education & <span className="text-[#00D5E8]">Learning</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            My academic background and continuous learning journey in software
            development and engineering.
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#00D5E8]" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-[#00D5E8] via-[#00D5E8]/40 to-transparent md:left-1/2 md:-translate-x-1/2" />

          {educationItems.map((item, index) => {
            const isLeft = index % 2 === 0;
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  x: isLeft ? -35 : 35,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.65,
                  ease: "easeOut",
                }}
                className={`relative mb-14 flex w-full ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-4 top-9 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-[#0B1026] bg-[#00D5E8] shadow-[0_0_15px_rgba(0,213,232,0.5)] md:left-1/2">
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                </div>

                {/* Card Wrapper */}
                <div
                  className={`ml-10 w-full md:ml-0 md:w-[45%] ${
                    isLeft ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#111936]/60 p-6 backdrop-blur-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#00D5E8]/50 hover:bg-[#111936]/90 hover:shadow-[0_12px_35px_rgba(0,213,232,0.08)] md:p-8">
                    {/* Top Accent */}
                    <div className="absolute left-0 top-0 h-[2px] w-0 bg-[#00D5E8] transition-all duration-500 group-hover:w-full" />

                    {/* Icon & Status */}
                    <div className="mb-6 flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00D5E8]/20 bg-[#00D5E8]/10 text-xl text-[#00D5E8] transition-all duration-300 group-hover:bg-[#00D5E8] group-hover:text-[#0B1026]">
                        <Icon />
                      </div>

                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                          item.status === "Completed"
                            ? "border-green-400/20 bg-green-400/10 text-green-400"
                            : "border-[#00D5E8]/20 bg-[#00D5E8]/10 text-[#00D5E8]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="mb-2 text-xl font-bold text-white md:text-2xl">
                      {item.title}
                    </h3>

                    <h4 className="mb-5 text-sm font-semibold text-[#00D5E8]">
                      {item.subtitle}
                    </h4>

                    {/* Institution */}
                    <div className="mb-4 flex items-start gap-3 text-sm text-gray-300">
                      <FaBookOpen className="mt-1 shrink-0 text-[#00D5E8]" />
                      <span>{item.institution}</span>
                    </div>

                    {/* Description */}
                    <p className="text-sm leading-7 text-gray-400">
                      {item.description}
                    </p>

                    {/* Details */}
                    <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5 text-sm font-medium text-[#00D5E8]">
                      <FaCode />
                      <span>{item.details}</span>
                    </div>

                    {/* Decorative Number */}
                    <span className="pointer-events-none absolute bottom-3 right-5 text-6xl font-black text-white/[0.035]">
                      0{index + 1}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}