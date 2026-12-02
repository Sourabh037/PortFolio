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
    <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
      {/* Top Go Back Button */}
      <button
        onClick={() => navigate("/projects")}
        className="mb-6 lg:mb-8 inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 text-sm sm:text-base font-semibold transition-colors cursor-pointer"
      >
        <RiArrowGoBackFill size={18} /> Back to Projects
      </button>

      {/* Main Details Card */}
      <div className="bg-[#0f172a] border border-gray-800 rounded-2xl p-5 sm:p-8 lg:p-10 shadow-xl shadow-black/40">
        {/* Image & Video Slider */}
        <div className="relative w-full h-60 sm:h-96 lg:h-130 bg-[#09090b] border border-gray-800 rounded-xl overflow-hidden flex items-center justify-center">
          {activeSlide === 0 ? (
            project.image ? (
              <img
                src={project.image}
                alt={project.title || "Project preview"}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-gray-500 text-sm sm:text-base">
                Slide 1: Project Screenshot Preview
              </span>
            )
          ) : project.video ? (
            <video
              src={project.video}
              controls
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <span className="text-gray-500 text-sm sm:text-base">
              Slide 2: Demo Video Preview
            </span>
          )}

          {/* Previous / Next Arrows */}
          <button
            onClick={toggleSlide}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-5 bg-[#0f172a]/90 hover:bg-cyan-400 text-white hover:text-black p-2.5 sm:p-3 rounded-full border border-gray-700 transition-colors cursor-pointer"
          >
            <FaChevronLeft size={16} />
          </button>
          <button
            onClick={toggleSlide}
            aria-label="Next slide"
            className="absolute right-3 sm:right-5 bg-[#0f172a]/90 hover:bg-cyan-400 text-white hover:text-black p-2.5 sm:p-3 rounded-full border border-gray-700 transition-colors cursor-pointer"
          >
            <FaChevronRight size={16} />
          </button>

          {/* Slide Dots / Tabs Indicator */}
          <div className="absolute bottom-3 sm:bottom-4 flex gap-2 bg-[#0f172a]/90 px-3 py-1.5 rounded-full border border-gray-800">
            <button
              onClick={() => setActiveSlide(0)}
              className={`text-xs sm:text-sm font-semibold px-3 py-0.5 rounded-full transition-colors cursor-pointer ${
                activeSlide === 0
                  ? "bg-cyan-400 text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Image
            </button>
            <button
              onClick={() => setActiveSlide(1)}
              className={`text-xs sm:text-sm font-semibold px-3 py-0.5 rounded-full transition-colors cursor-pointer ${
                activeSlide === 1
                  ? "bg-cyan-400 text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Video
            </button>
          </div>
        </div>

        {/* Title, Short Description & Top Live Button */}
        <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 lg:gap-8">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-purple-400 tracking-wide">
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
            className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold text-sm sm:text-base rounded-xl px-6 lg:px-8 py-3 lg:py-3.5 transition-all duration-300 hover:scale-105 shrink-0"
          >
            Live <LuLaptopMinimal size={20} />
          </a>
        </div>

        <div className="h-px bg-gray-800 my-8 lg:my-10"></div>

        {/* Detailed About Section */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 tracking-wide mb-3">
            ABOUT THIS PROJECT
          </h2>
          <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed whitespace-pre-line max-w-4xl">
            {project.fullDescription ||
              "Detailed description including key features, libraries, and programming languages used to build this application."}
          </p>
        </div>

        <div className="h-px bg-gray-800 my-8 lg:my-10"></div>

        {/* Bottom Action Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => navigate("/projects")}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white font-bold text-sm sm:text-base rounded-xl px-6 lg:px-8 py-3 lg:py-3.5 transition-all duration-300 cursor-pointer"
          >
            Go Back <RiArrowGoBackFill size={18} />
          </button>
          <a
            href={project.viewLink || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold text-sm sm:text-base rounded-xl px-8 lg:px-10 py-3 lg:py-3.5 transition-all duration-300 hover:scale-105"
          >
            Live <LuLaptopMinimal size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;