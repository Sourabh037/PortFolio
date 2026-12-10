import { Link } from "react-router-dom";
import {
  FaUserAstronaut,
  FaLaptopCode,
  FaBullseye,
  FaLightbulb,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import { GoProjectRoadmap } from "react-icons/go";

const About = () => {
  const qaCards = [
    {
      id: 1,
      question: "Who Am I?",
      Icon: FaUserAstronaut,
      color: "text-cyan-400",
      border: "hover:border-cyan-400/60",
      glow: "hover:shadow-cyan-500/15",
      answer:
        "Hi, I'm Sourabh—an IGNOU graduate and frontend developer who loves turning ideas into clean, responsive websites using React and Tailwind CSS. I'm also actively expanding into backend development with Python and SQL.",
    },
    {
      id: 2,
      question: "What Am I Currently Doing?",
      Icon: FaLaptopCode,
      color: "text-purple-400",
      border: "hover:border-purple-400/60",
      glow: "hover:shadow-purple-500/15",
      answer:
        "Currently an intern at NicheVision Technologies Solution, building a company website structure across frontend (React, Tailwind CSS) and backend (Python, SQL). Focused on shipping real-world projects, sharpening problem-solving skills, and connecting React frontends to live databases./ Building full-stack web foundations at NicheVision Technologies Solution with React, Tailwind CSS, Python, and SQL—turning real-world problems into database-backed React apps.",
    },
    {
      id: 3,
      question: "What Is My Goal?",
      Icon: FaBullseye,
      color: "text-emerald-400",
      border: "hover:border-emerald-400/60",
      glow: "hover:shadow-emerald-500/15",
      answer:
       "My goal is to become a skilled full-stack software and app developer with AI integration, capable of designing, building, and deploying complete, user-friendly web and mobile applications from scratch./ Aiming to grow into a full-stack software and mobile app developer integrating AI features to design, build, and deploy end-to-end, user-friendly applications from scratch.",
    },
    {
      id: 4,
      question: "Why Did I Choose This Goal?",
      Icon: FaLightbulb,
      color: "text-yellow-400",
      border: "hover:border-yellow-400/60",
      glow: "hover:shadow-yellow-500/15",
      answer:
        "I chose this path because I love the immediacy of building—writing code and watching my own web and mobile applications come alive on screen.",
    },
  ];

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
          ABOUT ME
        </h1>
        <p
          style={{ animationDelay: "160ms" }}
          className="animate-slide-down text-gray-300 mt-3 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl font-medium"
        >
          Hello! Here are a few quick questions to get to know me better.
        </p>
      </div>

      {/* 2x2 Responsive Q&A Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {qaCards.map(
          ({ id, question, answer, Icon, color, border, glow }, index) => (
            <div
              key={id}
              style={{ animationDelay: `${180 + index * 100}ms` }}
              className={`animate-fade-up group relative overflow-hidden bg-[#0f172a]/85 backdrop-blur-sm border border-gray-800/90 ${border} rounded-2xl p-6 sm:p-8 shadow-lg shadow-black/30 hover:shadow-xl ${glow} hover:bg-[#131c33] transition-all duration-300 ease-out hover:-translate-y-1.5 flex flex-col justify-between`}
            >
              {/* Subtle diagonal light sweep on hover */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="p-3 rounded-xl bg-[#09090b] border border-gray-800 shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-gray-700">
                    <Icon size={22} className={color} />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 transition-colors duration-300 group-hover:text-cyan-300">
                    {question}
                  </h2>
                </div>

                <p className="para-fill-hover cursor-default text-sm sm:text-base lg:text-lg leading-relaxed">
                  {answer}
                </p>
              </div>
            </div>
          ),
        )}
      </div>

      {/* Bottom Full-Width Personal Note / Summary Card */}
      <div
        style={{ animationDelay: "580ms" }}
        className="animate-fade-up group relative overflow-hidden mt-6 lg:mt-8 bg-[#0f172a]/85 backdrop-blur-sm border border-gray-800/90 hover:border-cyan-400/50 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-lg shadow-black/30 hover:shadow-xl hover:shadow-cyan-500/10 hover:bg-[#131c33] transition-all duration-300 ease-out hover:-translate-y-1"
      >
        {/* Subtle diagonal light sweep on hover */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

        <div className="flex items-center gap-3.5 mb-4">
          <div className="p-3 rounded-xl bg-[#09090b] border border-gray-800 shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
            <FaWandMagicSparkles size={22} className="text-pink-400" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 transition-colors duration-300 group-hover:text-cyan-300">
            In Short: Beyond the Code
          </h2>
        </div>

        <p className="para-fill-hover cursor-default text-sm sm:text-base lg:text-lg leading-relaxed max-w-4xl">
          Outside of coursework and web development, I love experimenting with
          game scripting in Luau (Roblox Studio) and learning C++. Whether it's
          polishing a UI layout or debugging a tricky script, I'm always curious
          to build something new and level up my craft.
        </p>

        {/* Navigation Links to Skills & Projects */}
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/projects"
            className="group/btn relative overflow-hidden inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm sm:text-base rounded-xl px-6 py-3 shadow-lg shadow-cyan-400/25 hover:shadow-cyan-400/45 hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 ease-out"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full" />
            <span>Explore My Projects</span>
            <GoProjectRoadmap
              size={20}
              className="transition-transform duration-300 group-hover/btn:translate-x-1"
            />
          </Link>

          <Link
            to="/skills"
            className="inline-flex items-center gap-2 bg-transparent hover:bg-purple-400/15 text-purple-400 hover:text-purple-300 border border-purple-400/80 hover:border-purple-300 font-bold text-sm sm:text-base rounded-xl px-6 py-3 hover:-translate-y-0.5 hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 ease-out"
          >
            View Full Tech Stack
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;