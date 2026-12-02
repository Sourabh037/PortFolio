import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#09090b]/90 backdrop-blur-md border-b border-gray-800/80">
      <nav className="max-w-5xl mx-auto px-4 sm:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-2xl font-bold text-purple-400 tracking-wide hover:text-purple-300 transition-colors"
        >
          MyPortfolio<span className="text-cyan-400">.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-4 text-base">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `inline-block box-border px-4 py-1.5 rounded-xl border transition-all duration-300 ease-out transform ${
                  isActive
                    ? "bg-cyan-400 text-black font-bold border-cyan-400 scale-105 shadow-md shadow-cyan-400/25"
                    : "border-transparent text-gray-300 font-medium hover:bg-cyan-400 hover:text-black hover:border-cyan-400 hover:scale-105 hover:shadow-md hover:shadow-cyan-400/20"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          className="md:hidden text-gray-300 hover:text-cyan-400 p-2 rounded-lg bg-[#0f172a] border border-gray-800 transition-colors cursor-pointer"
        >
          {menuOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0f172a] border-b border-gray-800 px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `box-border px-4 py-2 rounded-xl border transition-all duration-300 ease-out transform text-lg ${
                  isActive
                    ? "bg-cyan-400 text-black font-bold border-cyan-400 scale-[1.02]"
                    : "border-transparent text-gray-300 font-medium hover:bg-cyan-400 hover:text-black hover:border-cyan-400 hover:scale-[1.02]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;