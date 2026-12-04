import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LuLaptopMinimal } from "react-icons/lu";
import { RiArrowGoBackFill } from "react-icons/ri";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

const ProjectDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const project = state?.project || {};

  // 0 = Image slide, 1 = Video slide
  const [activeSlide, setActiveSlide] = useState(0);

  const toggleSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <section className="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
      {/* Subtle Ambient Background Orbs */}
      <div className="pointer-events-none absolute top-24 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl -z-10" />
      <div className="pointer-events-none absolute bottom-20 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl -z-10" />

      {/* Top Go Back Button */}
      <button
        onClick={() => navigate("/projects")}
        style={{ animationDelay: "50ms" }}
        className="animate-slide-down group mb-6 lg:mb-8 inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 text-sm sm:text-base font-semibold transition-colors duration-300 cursor-pointer"
      >
        <RiArrowGoBackFill
          size={18}
          className="transition-transform duration-300 group-hover:-translate-x-1"
        />
        <span>Back to Projects</span>
      </button>

      {/* Main Details Card */}
      <div
        style={{ animationDelay: "120ms" }}
        className="animate-fade-up bg-[#0f172a]/85 backdrop-blur-sm border border-gray-800/90 rounded-2xl p-5 sm:p-8 lg:p-10 shadow-xl shadow-black/40"
      >
        {/* Image & Video Slider */}
        <div className="group/slider relative w-full h-60 sm:h-96 lg:h-130 bg-[#09090b] border border-gray-800 hover:border-gray-700 rounded-xl overflow-hidden flex items-center justify-center transition-colors duration-300">
          {activeSlide === 0 ? (
            project.image ? (
              <img
                key="image-slide"
                src={project.image}
                alt={project.title || "Project preview"}
                className="animate-fade-up w-full h-full object-cover transition-transform duration-700 ease-out group-hover/slider:scale-[1.02]"
              />
            ) : (
              <span
                key="image-placeholder"
                className="animate-fade-up text-gray-500 text-sm sm:text-base"
              >
                Slide 1: Project Screenshot Preview
              </span>
            )
          ) : project.video ? (
            <video
              key="video-slide"
              src={project.video}
              controls
              className="animate-fade-up w-full h-full object-contain bg-black"
            />
          ) : (
            <span
              key="video-placeholder"
              className="animate-fade-up text-gray-500 text-sm sm:text-base"
            >
              Slide 2: Demo Video Preview
            </span>
          )}

          {/* Previous / Next Arrows */}
          <button
            onClick={toggleSlide}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-5 bg-[#0f172a]/85 backdrop-blur-md hover:bg-cyan-400 text-white hover:text-black p-2.5 sm:p-3 rounded-full border border-gray-700 hover:border-cyan-400 shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <FaChevronLeft size={16} />
          </button>
          <button
            onClick={toggleSlide}
            aria-label="Next slide"
            className="absolute right-3 sm:right-5 bg-[#0f172a]/85 backdrop-blur-md hover:bg-cyan-400 text-white hover:text-black p-2.5 sm:p-3 rounded-full border border-gray-700 hover:border-cyan-400 shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <FaChevronRight size={16} />
          </button>

          {/* Slide Dots / Tabs Indicator */}
          <div className="absolute bottom-3 sm:bottom-4 flex gap-1.5 bg-[#0f172a]/90 backdrop-blur-md p-1.5 rounded-full border border-gray-800 shadow-lg">
            <button
              onClick={() => setActiveSlide(0)}
              className={`text-xs sm:text-sm font-semibold px-3.5 py-1 rounded-full transition-all duration-300 cursor-pointer ${
                activeSlide === 0
                  ? "bg-cyan-400 text-black shadow-md shadow-cyan-400/30"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Image
            </button>
            <button
              onClick={() => setActiveSlide(1)}
              className={`text-xs sm:text-sm font-semibold px-3.5 py-1 rounded-full transition-all duration-300 cursor-pointer ${
                activeSlide === 1
                  ? "bg-cyan-400 text-black shadow-md shadow-cyan-400/30"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Video
            </button>
          </div>
        </div>

        {/* Title, Short Description & Top Live Button */}
        <div
          style={{ animationDelay: "220ms" }}
          className="animate-fade-up mt-8 lg:mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 lg:gap-8"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-linear-to-r from-purple-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent tracking-wide">
              {project.title || "Project Name"}
            </h1>
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg mt-2">
              {project.description || "Short description of the project."}
            </p>
          </div>

          <a
            href={project.viewLink || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold text-sm sm:text-base rounded-xl px-6 lg:px-8 py-3 lg:py-3.5 shadow-lg shadow-green-500/25 hover:shadow-green-400/45 hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 ease-out shrink-0"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gralineardient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
            <span>Live</span>
            <LuLaptopMinimal
              size={20}
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </a>
        </div>

        {/* Fading Gradient Divider */}
        <div className="h-px bg-linear-to-r from-cyan-500/40 via-gray-800 to-transparent my-8 lg:my-10" />

        {/* Detailed About Section */}
        <div style={{ animationDelay: "320ms" }} className="animate-fade-up">
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 tracking-wide mb-3">
            ABOUT THIS PROJECT
          </h2>
          <p className="para-fill-hover cursor-default text-sm sm:text-base lg:text-lg leading-relaxed whitespace-pre-line max-w-4xl">
            {project.fullDescription ||
              "Detailed description including key features, libraries, and programming languages used to build this application."}
          </p>
        </div>

        {/* Fading Gradient Divider */}
        <div className="h-px bg-linear-to-r from-purple-500/40 via-gray-800 to-transparent my-8 lg:my-10" />

        {/* Bottom Action Buttons */}
        <div
          style={{ animationDelay: "400ms" }}
          className="animate-fade-up flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => navigate("/projects")}
            className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-gray-800/90 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 text-white font-bold text-sm sm:text-base rounded-xl px-6 lg:px-8 py-3 lg:py-3.5 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 ease-out cursor-pointer"
          >
            <span>Go Back</span>
            <RiArrowGoBackFill
              size={18}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </button>

          <a
            href={project.viewLink || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold text-sm sm:text-base rounded-xl px-8 lg:px-10 py-3 lg:py-3.5 shadow-lg shadow-green-500/25 hover:shadow-green-400/45 hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 ease-out"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
            <span>Live</span>
            <LuLaptopMinimal
              size={20}
              className="transition-transform duration-300 group-hover:scale-110"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;