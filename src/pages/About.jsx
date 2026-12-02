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
      answer:
        "Hi, I'm Sourabh—a student at [Your College Name] and a passionate Frontend Developer. I love turning ideas into clean, responsive websites using React and Tailwind CSS, while actively exploring backend development with Python and SQL.",
    },
    {
      id: 2,
      question: "What Am I Currently Doing?",
      Icon: FaLaptopCode,
      color: "text-purple-400",
      border: "hover:border-purple-400/60",
      answer:
        "Right now, I am building [Your Current Project Name] to sharpen my real-world problem-solving skills. Next on my roadmap, I plan to build [Next Project Idea, e.g., a full-stack task or notes app] to connect my React frontends with a real database.",
    },
    {
      id: 3,
      question: "What Is My Goal?",
      Icon: FaBullseye,
      color: "text-emerald-400",
      border: "hover:border-emerald-400/60",
      answer:
        "My goal is to become a skilled Full-Stack Software Developer capable of designing, building, and deploying complete, user-friendly applications from scratch.",
    },
    {
      id: 4,
      question: "Why Did I Choose This Goal?",
      Icon: FaLightbulb,
      color: "text-yellow-400",
      border: "hover:border-yellow-400/60",
      answer:
        "I chose software development because I enjoy the mix of logic and creativity—writing code and immediately seeing it come alive on screen. Solving everyday problems through clean UI and reliable code keeps me excited to learn every day.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
      {/* Main Centered Header */}
      <div className="text-center mb-12 lg:mb-16">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-purple-400 tracking-wider">
          ABOUT ME
        </h1>
        <p className="text-gray-300 mt-3 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl font-medium">
          Hello! Here are a few quick questions to get to know me better.
        </p>
      </div>

      {/* 2x2 Responsive Q&A Grid (1 col mobile, 2 cols laptop & big monitor) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {qaCards.map(({ id, question, answer, Icon, color, border }) => (
          <div
            key={id}
            className={`bg-[#0f172a] border border-gray-800 ${border} rounded-2xl p-6 sm:p-8 shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="p-3 rounded-xl bg-[#09090b] border border-gray-800 shrink-0">
                  <Icon size={22} className={color} />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-400">
                  {question}
                </h2>
              </div>
              <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed">
                {answer}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Full-Width Personal Note / Summary Card */}
      <div className="mt-6 lg:mt-8 bg-[#0f172a] border border-gray-800 hover:border-cyan-400/50 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-lg shadow-black/30 transition-all duration-300">
        <div className="flex items-center gap-3.5 mb-4">
          <div className="p-3 rounded-xl bg-[#09090b] border border-gray-800 shrink-0">
            <FaWandMagicSparkles size={22} className="text-pink-400" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-400">
            In Short: Beyond the Code
          </h2>
        </div>
        <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-4xl">
          Outside of coursework and web development, I love experimenting with
          game scripting in Luau (Roblox Studio) and learning C++. Whether it's
          polishing a UI layout or debugging a tricky script, I'm always curious
          to build something new and level up my craft.
        </p>

        {/* Navigation Links to Skills & Projects */}
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm sm:text-base rounded-xl px-6 py-3 transition-all duration-300 hover:scale-105"
          >
            Explore My Projects <GoProjectRoadmap size={20} />
          </Link>
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 bg-transparent hover:bg-purple-400/10 text-purple-400 border border-purple-400 font-bold text-sm sm:text-base rounded-xl px-6 py-3 transition-all duration-300"
          >
            View Full Tech Stack
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;