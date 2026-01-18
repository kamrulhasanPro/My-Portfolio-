import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { projectsData } from "../../assets/projects";
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaGithub,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.id === parseInt(id));

  const [activeImg, setActiveImg] = useState(0);

  if (!project) {
    return (
      <p className="text-white text-center pt-32 text-xl">Project not found.</p>
    );
  }

  const {
    title,
    image,
    images: allImage = [],
    deepIntro,
    techStack,
    liveLink,
    githubFrontend,
    githubBackend,
    features,
    challenges,
    improvements,
  } = project;

  const images = [image, ...allImage];

  const nextImg = () => setActiveImg((prev) => (prev + 1) % images.length);

  const prevImg = () =>
    setActiveImg((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  return (
    <section className="min-h-screen md:max-w-8/12 mx-auto bg-[#0B1C2C] py-10 px-4">
      <div className="max-w-5xl mx-auto bg-[#102535] p-6 rounded-2xl border border-primary/20">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-primary mb-5 font-semibold cursor-pointer"
        >
          <FaArrowLeft /> Back to Projects
        </button>

        {/* ===== Image Gallery ===== */}
        <PhotoProvider>
          <div className="relative mb-6">
            <PhotoView src={images[activeImg]}>
              <img
                src={images[activeImg]}
                alt={title}
                className="w-full h-56 sm:h-72 md:h-80 object-cover object-top rounded-xl mx-auto cursor-zoom-in"
              />
            </PhotoView>

            {images.length > 1 && (
              <>
                <button
                  onClick={prevImg}
                  className="absolute left-3 top-1/2 -translate-y-1/2 
                             bg-black/50 text-white p-2 rounded-full"
                >
                  <FaChevronLeft />
                </button>
                <button
                  onClick={nextImg}
                  className="absolute right-3 top-1/2 -translate-y-1/2 
                             bg-black/50 text-white p-2 rounded-full"
                >
                  <FaChevronRight />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {images.map((img, idx) => (
                <PhotoView key={idx} src={img}>
                  <img
                    src={img}
                    onClick={() => setActiveImg(idx)}
                    className={`h-14 aspect-square object-cover rounded cursor-pointer
                      ${activeImg === idx ? "ring-2 ring-primary" : ""}`}
                  />
                </PhotoView>
              ))}
            </div>
          )}
        </PhotoProvider>

        {/* Title */}
        <h2 className="text-3xl text-primary font-bold mb-4">{title}</h2>

        {/* Intro */}
        <p className="text-gray-300 mb-6">{deepIntro}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-sm rounded-full 
                         bg-primary/20 text-primary border border-primary/40"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10">
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              className="flex justify-center items-center gap-2 border border-primary bg-primary/50 text-white hover:bg-primary duration-300 hover:text-black py-2 rounded-lg font-semibold"
            >
              <FaExternalLinkAlt /> Live
            </a>
          )}

          {githubFrontend && (
            <a
              href={githubFrontend}
              target="_blank"
              className="flex justify-center items-center gap-2 border border-primary text-primary py-2 rounded-lg hover:bg-primary/50 hover:text-white duration-300"
            >
              <FaGithub /> Frontend
            </a>
          )}

          {githubBackend && (
            <a
              href={githubBackend}
              target="_blank"
              className="flex justify-center items-center gap-2 border border-primary text-primary py-2 rounded-lg hover:bg-primary/50 hover:text-white duration-300"
            >
              <FaGithub /> Backend
            </a>
          )}
        </div>

        {/* Features */}
        {features?.length > 0 && (
          <>
            <h3 className="text-xl text-white font-semibold mb-2">
              Key Features
            </h3>
            <ul className="list-disc ml-6 text-gray-300 mb-8 space-y-1">
              {features.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </>
        )}

        {/* Challenges */}
        {challenges?.length > 0 && (
          <>
            <h3 className="text-xl text-white font-semibold mb-2">
              Challenges Faced
            </h3>
            <ul className="list-disc ml-6 text-gray-300 mb-8 space-y-1">
              {challenges.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </>
        )}

        {/* Improvements */}
        {improvements?.length > 0 && (
          <>
            <h3 className="text-xl text-white font-semibold mb-2">
              Future Improvements
            </h3>
            <ul className="list-disc ml-6 text-gray-300 space-y-1">
              {improvements.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
