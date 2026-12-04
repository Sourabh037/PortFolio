import { FaReact, FaPython, FaJsSquare, FaHtml5 } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { TbSql } from "react-icons/tb";
import { BiLogoPostgresql, BiLogoCPlusPlus } from "react-icons/bi";
import { SiLua } from "react-icons/si";

const skillsData = [
  // CURRENTLY BUILDING WITH
  {
    id: 1,
    category: "building",
    name: "React",
    sublabel: "Frontend UI",
    Icon: FaReact,
    color: "text-cyan-400",
    hoverBorder: "hover:border-cyan-400/60",
    glow: "hover:shadow-cyan-500/15",
  },
  {
    id: 2,
    category: "building",
    name: "JavaScript",
    sublabel: "ES6+ & Logic",
    Icon: FaJsSquare,
    color: "text-yellow-400",
    hoverBorder: "hover:border-yellow-400/60",
    glow: "hover:shadow-yellow-500/15",
  },
  {
    id: 3,
    category: "building",
    name: "Tailwind CSS",
    sublabel: "Responsive Styling",
    Icon: RiTailwindCssFill,
    color: "text-sky-400",
    hoverBorder: "hover:border-sky-400/60",
    glow: "hover:shadow-sky-500/15",
  },
  {
    id: 4,
    category: "building",
    name: "HTML5",
    sublabel: "Semantic Markup",
    Icon: FaHtml5,
    color: "text-orange-500",
    hoverBorder: "hover:border-orange-500/60",
    glow: "hover:shadow-orange-500/15",
  },

  // CURRENTLY LEARNING
  {
    id: 5,
    category: "learning",
    name: "Python",
    sublabel: "Backend & Scripting",
    Icon: FaPython,
    color: "text-yellow-300",
    hoverBorder: "hover:border-yellow-300/60",
    glow: "hover:shadow-yellow-400/15",
  },
  {
    id: 6,
    category: "learning",
    name: "SQL",
    sublabel: "Database Queries",
    Icon: TbSql,
    color: "text-emerald-400",
    hoverBorder: "hover:border-emerald-400/60",
    glow: "hover:shadow-emerald-500/15",
  },
  {
    id: 7,
    category: "learning",
    name: "PostgreSQL",
    sublabel: "Relational DB",
    Icon: BiLogoPostgresql,
    color: "text-blue-400",
    hoverBorder: "hover:border-blue-400/60",
    glow: "hover:shadow-blue-500/15",
  },

  // CREATIVE & SIDE EXPLORATIONS
  {
    id: 8,
    category: "creative",
    name: "Luau (Lua)",
    sublabel: "Roblox Game Dev",
    Icon: SiLua,
    color: "text-indigo-400",
    hoverBorder: "hover:border-indigo-400/60",
    glow: "hover:shadow-indigo-500/15",
  },
  {
    id: 9,
    category: "creative",
    name: "C++",
    sublabel: "Systems & Logic",
    Icon: BiLogoCPlusPlus,
    color: "text-blue-500",
    hoverBorder: "hover:border-blue-500/60",
    glow: "hover:shadow-blue-600/15",
  },
];

const SkillCard = ({ skill, index }) => {
  const { Icon, name, sublabel, color, hoverBorder, glow } = skill;

  return (
    <div
      style={{ animationDelay: `${160 + index * 80}ms` }}
      className={`animate-fade-up group relative overflow-hidden flex flex-col items-center justify-center p-5 sm:p-6 lg:p-8 w-full bg-[#0f172a]/85 backdrop-blur-sm border border-gray-800/90 ${hoverBorder} rounded-2xl transition-all duration-300 ease-out hover:-translate-y-2 hover:bg-[#131c33] shadow-lg shadow-black/30 hover:shadow-xl ${glow}`}
    >
      {/* Subtle diagonal light sweep on hover */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

      {/* Icon with smooth scale & float */}
      <div className="relative flex items-center justify-center">
        <Icon
          size={64}
          className={`${color} transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-0.5 drop-shadow-sm`}
        />
      </div>

      <h3 className="mt-4 text-base sm:text-lg lg:text-xl font-semibold text-white tracking-wide text-center transition-colors duration-300 group-hover:text-cyan-200">
        {name}
      </h3>
      <span className="mt-1 text-xs sm:text-sm text-gray-400 text-center transition-colors duration-300 group-hover:text-gray-300">
        {sublabel}
      </span>
    </div>
  );
};

const SkillSection = ({ title, subtitle, skills }) => (
  <div className="mb-14 lg:mb-16">
    <div className="flex items-center gap-4 mb-6 lg:mb-8">
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-cyan-400 tracking-wide">
        {title}
      </h2>
      <div className="flex-1 h-px bg-linear-to-r from-cyan-500/40 via-gray-800 to-transparent" />
    </div>
    {subtitle && (
      <p className="text-gray-400 text-sm sm:text-base mb-6 -mt-3">
        {subtitle}
      </p>
    )}
    {/* 2 cols mobile, 3 cols small tablet, 4 cols laptop, 5 cols big monitor */}
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
      {skills.map((skill, index) => (
        <SkillCard key={skill.id} skill={skill} index={index} />
      ))}
    </div>
  </div>
);

const Skills = () => {
  const building = skillsData.filter((s) => s.category === "building");
  const learning = skillsData.filter((s) => s.category === "learning");
  const creative = skillsData.filter((s) => s.category === "creative");

  return (
    <section className="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
      {/* Subtle Ambient Background Orbs */}
      <div className="pointer-events-none absolute top-20 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl -z-10" />
      <div className="pointer-events-none absolute bottom-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl -z-10" />

      {/* Main Centered Header */}
      <div className="text-center mb-12 lg:mb-16">
        <h1
          style={{ animationDelay: "60ms" }}
          className="animate-slide-down text-3xl sm:text-4xl lg:text-5xl font-bold bg-linear-to-r from-purple-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent tracking-wider"
        >
          SKILLS & TECH STACK
        </h1>
        <p
          style={{ animationDelay: "160ms" }}
          className="animate-slide-down para-fill-hover cursor-default mt-3 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg"
        >
          Technologies I use to build responsive web applications, alongside the
          backend tools and creative languages I am actively exploring.
        </p>
      </div>

      {/* Category Sections */}
      <SkillSection title="CURRENTLY BUILDING WITH" skills={building} />

      <SkillSection title="CURRENTLY LEARNING" skills={learning} />

      <SkillSection title="CREATIVE & SIDE EXPLORATIONS" skills={creative} />
    </section>
  );
};

export default Skills;