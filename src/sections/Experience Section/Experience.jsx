import React from "react";
import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";

const experiences = [
  {
    role: "Frontend Developer Intern",
    company: "SMART IT CONSULTANCY",
    employmentType: "Internship",
    location: "Mirpur-10",
    startDate: "01-April-2026",
    endDate: "Present",
    description:
      "Contributed to frontend development, bug fixes, and production improvements in a collaborative team environment, with hands-on exposure to Git-based workflows, Docker, Coolify, and deployment processes.",
    responsibilities: [
      "Contributed to frontend development and bug fixes in an existing production web application.",
      "Worked with Git-based development workflows, including branching, testing, and production merges.",
      "Gained practical experience with Docker, Coolify, and production deployment on an Ubuntu-based VPS environment.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Git",
      "Docker",
      "Coolify",
    ],
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42 } },
};

export default function Experience() {
  const experience = experiences[0];

  return (
    <section
      id="experience"
      className="bg-[#0B1C2C] py-12 px-4 sm:px-6 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Title */}
        <div className="flex items-center justify-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-primary relative inline-block mb-12"
        >
          Experience
          <span className="absolute -bottom-3 left-0 w-28 h-1 bg-gradient-to-r from-primary to-[#2DD4BF] rounded-full"></span>
        </motion.h2>
        </div>
        {/* Compact spacing before card */}
        <div className="mt-4" />

        {/* Featured experience card - simplified visuals, responsive */}
        <motion.article
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          whileHover={{ y: -3 }}
          className="mx-auto max-w-5xl rounded-2xl border border-primary/10 bg-[#102535] p-4 sm:p-5 lg:p-6 shadow-sm"
        >
          <div className="grid gap-4 md:grid-cols-3 md:items-start">
            {/* Left column: date, role, company, badge */}
            <div className="md:col-span-1 md:pr-6 md:border-r md:border-primary/10">
              <motion.p
                variants={item}
                className="text-sm font-medium text-[#2DD4BF]"
              >
                {experience.startDate} — {experience.endDate}
              </motion.p>

              <motion.h3
                variants={item}
                className="mt-2 text-lg font-semibold text-white sm:text-xl"
              >
                {experience.role}
              </motion.h3>

              <motion.div
                variants={item}
                className="mt-1 text-sm text-gray-300 flex items-center gap-3"
              >
                <span className="font-medium">{experience.company}</span>
                <span className="text-gray-500">·</span>
                <span className="flex items-center gap-1 text-gray-300">
                  <FiMapPin className="text-gray-300" aria-hidden />
                  <span className="text-sm">{experience.location}</span>
                </span>
              </motion.div>

              <motion.div variants={item} className="mt-3">
                <span className="inline-flex rounded-full border border-primary/25 bg-[#34D399]/8 px-2.5 py-1 text-xs font-medium uppercase text-primary">
                  {experience.employmentType}
                </span>
              </motion.div>
            </div>

            {/* Right column: description, responsibilities, technologies */}
            <div className="md:col-span-2">
              <motion.p
                variants={item}
                className="mb-3 text-sm text-gray-300 sm:text-base"
              >
                {experience.description}
              </motion.p>

              <motion.ul
                variants={item}
                className="mb-3 space-y-2 text-sm text-gray-200"
              >
                {experience.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-primary shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </motion.ul>

              <motion.div variants={item}>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-[#2DD4BF]">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ y: -2, scale: 1.02 }}
                      className="rounded-full border border-primary/20 bg-[#0B1C2C] px-2.5 py-1 text-xs font-medium text-gray-200"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
