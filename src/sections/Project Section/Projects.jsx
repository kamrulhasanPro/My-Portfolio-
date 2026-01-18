import React from "react";
import { motion } from "framer-motion";
import { projectsData } from "../../assets/projects";
import ProjectCard from "../../Component/cards/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen bg-[#0B1C2C] py-20 px-6">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl md:text-5xl font-bold text-primary text-center mb-14"
      >
        My Projects
      </motion.h2>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>
    </section>
  );
}
