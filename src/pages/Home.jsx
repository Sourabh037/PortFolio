import { FaGithub } from "react-icons/fa";
import { IoMailOpenOutline } from "react-icons/io5";

const Home = () => {
  return (
    <div className="mx-15 flex items-center justify-between">
      {/* Left Column */}
      <div>
        <h3 className="text-white font-bold text-2xl py-2">Hello, It's Me</h3>
        <h1 className="text-white font-bold text-4xl">Sourabh</h1>
        <div className="flex py-2">
          <h3 className="text-white font-bold text-2xl pr-2 ">And I'm a</h3>
          <h1 className="text-cyan-400 font-bold text-2xl">
            Frontend Developer
          </h1>
        </div>
        <p className="text-white py-8 max-w-120 pb-15">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum
          quibusdam voluptatum quidem esse iure corrupti quis quasi repudiandae
          alias officia deserunt repellendus ut molestias nulla blanditiis, quos
          nostrum, rerum culpa.
        </p>
        <div className="flex gap-6">
          <button>
            <h2 className="text-cyan-400 font-bold text-xl border-2 border-cyan-400 py-1 px-2 rounded-full">
              in
            </h2>
          </button>
          <button>
            <h2 className="text-cyan-400 font-bold text-xl border-2 border-cyan-400 py-2 px-2 rounded-full">
              <FaGithub size={25} />
            </h2>
          </button>
          <button>
            <h2 className="text-cyan-400 font-bold text-xl border-2 border-cyan-400 py-2 px-2 rounded-full">
              <IoMailOpenOutline size={25} />
            </h2>
          </button>
          
        </div>
        <button className="mt-10 shadow-md shadow-cyan-300 rounded-full">
          <h1 className="text-black bg-cyan-400 font-bold box-border border-2 rounded-full py-2 px-8">
            Download CV
          </h1>
        </button>
      </div>
      {/* Right Column: Rounded Hexagon + Pop-Out Image */}
      <div className="relative flex justify-center items-end w-80 h-96">
        {/* Glowing Rounded Cyan Hexagon Background (Bottom Two Sides Shadow Only) */}
        <svg
          viewBox="0 0 320 352"
          className="w-80 h-88 text-cyan-400 drop-shadow-[0_18px_22px_#22d3ee]"
        >
          <polygon
            points="160,16 304,96 304,256 160,336 16,256 16,96"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="28"
            strokeLinejoin="round"
          />
        </svg>

        {/* Portrait Image Popping Out Above */}
        <img
          src="/your-photo.png"
          alt="Sourabh"
          className="absolute bottom-0 w-76 h-104 object-cover object-top pointer-events-none"
          style={{
            /* Matches the rounded bottom tip of the hexagon while keeping the top open */
            clipPath:
              "path('M 0,0 L 304,0 L 304,322 Q 296,336 280,345 L 174,404 Q 160,412 146,404 L 40,345 Q 24,336 16,322 L 0,322 Z')",
          }}
        />
      </div>
    </div>
  );
};

export default Home;