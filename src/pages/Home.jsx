import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { HiDownload } from "react-icons/hi";

const Home = () => {
  const socialLinks = [
    {
      name: "LinkedIn",
      Icon: FaLinkedinIn,
      href: "https://www.linkedin.com/in/sourabh-bhandari-b71b78299", 
    },
    {
      name: "GitHub",
      Icon: FaGithub,
      href: "https://github.com/Sourabh037", 
    },
    {
      name: "Email",
      Icon: MdEmail ,
      href: "bhandarisourabh2003@gmail.com",
    },
  ];

  return (
    <section className="relative overflow-hidden max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 min-h-[calc(100vh-80px)] py-12 flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-20">
      {/* Subtle Ambient Background Spotlight */}
      <div className="pointer-events-none absolute top-1/4 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
      <div className="pointer-events-none absolute bottom-10 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl -z-10" />

      {/* Left Column: Staggered Entrance Intro, Socials & CV Button */}
      <div className="flex-1 text-center md:text-left">
        <h3
          style={{ animationDelay: "80ms" }}
          className="animate-fade-up text-gray-300 font-semibold text-xl sm:text-2xl lg:text-3xl"
        >
          Hello, It's Me
        </h3>

        <h1
          style={{ animationDelay: "180ms" }}
          className="animate-fade-up text-white font-bold text-4xl sm:text-5xl lg:text-6xl mt-2 tracking-wide"
        >
          Sourabh
        </h1>

        <div
          style={{ animationDelay: "280ms" }}
          className="animate-fade-up flex flex-wrap justify-center md:justify-start items-center gap-2 mt-3"
        >
          <h3 className="text-white font-bold text-xl sm:text-2xl lg:text-3xl">
            And I'm a
          </h3>
          <span className="bg-linear-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent font-bold text-xl sm:text-2xl lg:text-3xl">
            Frontend Developer
          </span>
        </div>

        <p
          style={{ animationDelay: "380ms" }}
          className="animate-fade-up text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mt-6 max-w-xl mx-auto md:mx-0"
        >
          Passionate about building clean, responsive, and interactive web
          applications using React and Tailwind CSS. Continuously exploring
          backend systems and creative game scripting to turn ideas into
          functional digital experiences.
        </p>

        {/* Social Media Circle Icons */}
        <div
          style={{ animationDelay: "480ms" }}
          className="animate-fade-up flex justify-center md:justify-start items-center gap-5 lg:gap-6 mt-8"
        >
          {socialLinks.map(({ name, Icon, href }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="group w-11 h-11 lg:w-12 lg:h-12 flex items-center justify-center rounded-full border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black hover:-translate-y-1 hover:scale-110 hover:shadow-lg hover:shadow-cyan-400/40 active:scale-95 transition-all duration-300 ease-out"
            >
              <Icon
                size={22}
                className="transition-transform duration-300 group-hover:rotate-6"
              />
            </a>
          ))}
        </div>

        {/* Download CV Button with Sheen Sweep */}
        <div
          style={{ animationDelay: "580ms" }}
          className="animate-fade-up mt-8 lg:mt-10"
        >
          <a
            href="/resume.pdf"
            download
            className="group relative overflow-hidden inline-flex items-center gap-2.5 bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-base lg:text-lg rounded-full px-8 lg:px-10 py-3 lg:py-3.5 shadow-lg shadow-cyan-400/30 hover:shadow-cyan-400/50 hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 ease-out"
          >
            {/* Light sweep across button on hover */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
            <span>Download CV</span>
            <HiDownload
              size={22}
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
        </div>
      </div>

      {/* Right Column: Floating Glowing Rounded Hexagon + Pop-Out Image */}
      <div
        style={{ animationDelay: "250ms" }}
        className="animate-fade-up shrink-0 lg:scale-115 xl:scale-125 lg:mr-8"
      >
        <div className="animate-float-slow relative flex justify-center items-end w-80 h-96 transition-transform duration-500 hover:scale-[1.03]">
          {/* Glowing Rounded Cyan Hexagon Background */}
          <svg
            viewBox="0 0 320 352"
            className="animate-glow-pulse w-80 h-88 text-cyan-400"
          >
            <polygon
              points="160,16 304,96 304,256 160,336 16,256 16,96"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="28"
              strokeLinejoin="round"
            />
          </svg>

          {/* Portrait Image Popping Out Above (Untouched ClipPath) */}
          <img
            src="/your-photo.png"
            alt="Sourabh"
            className="absolute bottom-0 w-76 h-104 object-cover object-top pointer-events-none"
            style={{
              clipPath:
                "path('M 0,0 L 304,0 L 304,322 Q 296,336 280,345 L 174,404 Q 160,412 146,404 L 40,345 Q 24,336 16,322 L 0,322 Z')",
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Home;