import { Link } from "react-router-dom";
import { FaCode } from "react-icons/fa6";
import { GoProjectRoadmap } from "react-icons/go";

const projects = [
  {
    id: 1,
    category: "featured",
    title: "XYZ Name",
    description:
      "Short description of your main project and what problem it solves.",
    fullDescription:
      "Detailed description and all libraries and languages involved in building this project.",
    // image: "your-image-url-here",
    // video: "your-video-url-here",
    // codeLink: "https://github.com",
    // viewLink: "https://your-live-site.com",
  },
  {
    id: 2,
    category: "foundational",
    title: "XYZ Name",
    description:
      "Short description of this practice build and key concepts learned.",
    fullDescription:
      "Detailed description and all libraries and languages involved in building this project.",
    // image: "your-image-url-here",
    // video: "your-video-url-here",
    // codeLink: "https://github.com",
    // viewLink: "https://your-live-site.com",
  },
  {
    id: 3,
    category: "foundational",
    title: "XYZ Name",
    description:
      "Short description of this practice build and key concepts learned.",
    fullDescription:
      "Detailed description and all libraries and languages involved in building this project.",
    // image: "your-image-url-here",
    // video: "your-video-url-here",
    // codeLink: "https://github.com",
    // viewLink: "https://your-live-site.com",
  },
];

const ProjectCard = ({ project, index }) => {
  return (
    <div
      style={{ animationDelay: `${160 + index * 100}ms` }}
      className="animate-fade-up group relative overflow-hidden flex flex-col justify-between bg-[#0f172a]/85 backdrop-blur-sm border border-gray-800/90 hover:border-cyan-400/60 rounded-2xl p-4 sm:p-5 w-full transition-all duration-300 ease-out hover:-translate-y-2 hover:bg-[#131c33] shadow-lg shadow-black/30 hover:shadow-xl hover:shadow-cyan-500/15"
    >
      {/* Subtle diagonal light sweep on hover */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

      <div>
        {/* Image Container with Smooth Zoom & Hover Overlay */}
        <div className="relative w-full h-44 sm:h-48 lg:h-52 bg-[#09090b] border border-gray-800 group-hover:border-gray-700 rounded-xl overflow-hidden flex items-center justify-center transition-colors duration-300">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
            />
          ) : (
            <span className="text-gray-500 text-sm transition-colors duration-300 group-hover:text-cyan-400/80">
              Project Preview
            </span>
          )}
        </div>

        {/* Title & Fill-Hover Description */}
        <div className="mt-4">
          <h2 className="text-purple-400 group-hover:text-cyan-300 font-bold text-xl lg:text-2xl tracking-wide transition-colors duration-300">
            {project.title}
          </h2>
          <p className="para-fill-hover cursor-default text-sm sm:text-base mt-2 leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      {/* Linear Divider & Glossy Buttons */}
      <div>
        <div className="h-px bg-linear-to-r from-cyan-500/30 via-gray-800 to-transparent my-4" />
        <div className="flex items-center gap-3">
          <a
            href={project.codeLink || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn relative overflow-hidden flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold text-sm sm:text-base rounded-xl px-4 py-2.5 shadow-md shadow-green-500/20 hover:shadow-green-400/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 ease-out"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full" />
            <span>Code</span>
            <FaCode
              size={18}
              className="transition-transform duration-300 group-hover/btn:rotate-12"
            />
          </a>

          <Link
            to="/project-details"
            state={{ project }}
            className="group/btn relative overflow-hidden flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold text-sm sm:text-base rounded-xl px-4 py-2.5 shadow-md shadow-green-500/20 hover:shadow-green-400/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 ease-out"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full" />
            <span>View</span>
            <GoProjectRoadmap
              size={18}
              className="transition-transform duration-300 group-hover/btn:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

const ProjectSection = ({ title, projectList }) => (
  <div className="mb-14 lg:mb-16">
    <div className="flex items-center gap-4 mb-8">
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-cyan-400 tracking-wide">
        {title}
      </h2>
      <div className="flex-1 h-px bg-linear-to-r from-cyan-500/40 via-gray-800 to-transparent" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {projectList.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  </div>
);

const Projects = () => {
  const featured = projects.filter((item) => item.category === "featured");
  const foundational = projects.filter(
    (item) => item.category === "foundational",
  );

  return (
    <section className="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
      {/* Subtle Ambient Background Orbs */}
      <div className="pointer-events-none absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl -z-10" />
      <div className="pointer-events-none absolute bottom-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl -z-10" />

      {/* Main Centered Header (Slides Down) */}
      <div className="text-center mb-12 lg:mb-16">
        <h1
          style={{ animationDelay: "60ms" }}
          className="animate-slide-down text-3xl sm:text-4xl lg:text-5xl font-bold bg-linear-to-r from-purple-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent tracking-wider"
        >
          PROJECTS
        </h1>
        <p
          style={{ animationDelay: "160ms" }}
          className="animate-slide-down para-fill-hover cursor-default mt-3 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg"
        >
          A showcase of my full end-to-end builds alongside foundational
          applications exploring core web concepts.
        </p>
      </div>

      {/* Category Sections */}
      <ProjectSection title="FEATURED PROJECT" projectList={featured} />
      <ProjectSection
        title="FOUNDATIONAL PRACTICE"
        projectList={foundational}
      />
    </section>
  );
};

export default Projects;