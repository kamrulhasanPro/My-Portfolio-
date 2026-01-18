import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project }) => {
  const {
    id,
    title,
    image,
    description,
    techStack,
    liveLink,
    githubFrontend,
    githubBackend,
  } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="relative bg-[#0F2436] rounded-3xl overflow-hidden 
                 border border-primary/20 shadow-lg group flex flex-col"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-56 object-cover object-top 
                     group-hover:scale-110 transition duration-700"
        />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4 grow flex flex-col">
        <h3 className="text-white text-xl font-semibold">{title}</h3>

        {/* Fixed 2-line description */}
        <p className="text-gray-300 text-sm line-clamp-2">{description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap items-center gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1 rounded-full 
                         bg-primary/10 text-primary border border-primary/30"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* grow */}
        <div className="grow" />

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-2">
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm 
                         rounded-lg bg-primary text-black font-medium 
                         hover:opacity-90 transition"
            >
              <FaExternalLinkAlt /> Live
            </a>
          )}

          {githubFrontend && (
            <a
              href={githubFrontend}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm 
                         rounded-lg border border-white/20 text-white 
                         hover:bg-white/10 transition"
            >
              <FaGithub /> Frontend
            </a>
          )}

          {githubBackend && (
            <a
              href={githubBackend}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm 
                         rounded-lg border border-white/20 text-white 
                         hover:bg-white/10 transition"
            >
              <FaGithub /> Backend
            </a>
          )}
        </div>

        {/* View Details (Secondary Action) */}
        <Link
          to={`/project/${id}`}
          onClick={() => window.scrollTo({ top: 0 })}
          className="inline-block pt-3 text-sm text-primary hover:underline"
        >
          View Details →
        </Link>
      </div>

      {/* Glow */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 
                   group-hover:opacity-100 transition duration-500
                   bg-gradient-to-br from-primary/20 to-transparent"
      />
    </motion.div>
  );
};

export default ProjectCard;
