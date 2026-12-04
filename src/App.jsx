import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <BrowserRouter>
      {/* Full-screen dark canvas with zero horizontal overflow */}
      <div className="min-h-screen w-full bg-[#09090b] text-white overflow-x-hidden flex flex-col">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/project-details" element={<ProjectDetails />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <footer className="border-t border-gray-800/80 py-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Sourabh. Built with React & Tailwind CSS.
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;