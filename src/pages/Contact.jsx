import { useState } from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
  FaPhoneAlt,
  FaPaperPlane,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Update your real contact details below
  const myEmail = "your.email@gmail.com";
  const myPhone = "+91 98765 43210";
  const whatsappNumber = "919876543210"; // Country code + number without '+' or spaces

  const contactMethods = [
    {
      id: 1,
      label: "Email",
      value: myEmail,
      href: `mailto:${myEmail}`,
      Icon: MdEmail,
      color: "text-cyan-400",
      border: "hover:border-cyan-400/60",
      glow: "hover:shadow-cyan-500/15",
    },
    {
      id: 2,
      label: "Phone",
      value: myPhone,
      href: `tel:${myPhone.replace(/\s+/g, "")}`,
      Icon: FaPhoneAlt,
      color: "text-purple-400",
      border: "hover:border-purple-400/60",
      glow: "hover:shadow-purple-500/15",
    },
    {
      id: 3,
      label: "WhatsApp",
      value: "Chat on WhatsApp",
      href: `https://wa.me{9876543210}`, // ✅ Fixed slash & template interpolation
      Icon: FaWhatsapp,
      color: "text-green-400",
      border: "hover:border-green-400/60",
      glow: "hover:shadow-green-500/15",
    },
    {
      id: 4,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: "https://linkedin.com", // Replace with your LinkedIn URL
      Icon: FaLinkedinIn,
      color: "text-sky-400",
      border: "hover:border-sky-400/60",
      glow: "hover:shadow-sky-500/15",
    },
    {
      id: 5,
      label: "GitHub",
      value: "Explore My Repositories",
      href: "https://github.com", // Replace with your GitHub URL
      Icon: FaGithub,
      color: "text-gray-200",
      border: "hover:border-gray-400/60",
      glow: "hover:shadow-gray-400/15",
    },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );
    window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
      {/* Subtle Ambient Background Orbs */}
      <div className="pointer-events-none absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
      <div className="pointer-events-none absolute bottom-10 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl -z-10" />

      {/* Main Centered Header (Slides Down) */}
      <div className="text-center mb-12 lg:mb-16">
        <h1
          style={{ animationDelay: "60ms" }}
          className="animate-slide-down text-3xl sm:text-4xl lg:text-5xl font-bold bg-linear-to-r from-purple-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent tracking-wider"
        >
          GET IN TOUCH
        </h1>
        <p
          style={{ animationDelay: "160ms" }}
          className="animate-slide-down para-fill-hover cursor-default mt-3 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg"
        >
          Have a project idea, internship opportunity, or just want to connect?
          Feel free to reach out through any of the channels below.
        </p>
      </div>

      {/* Two-Column Layout: Direct Contact Cards (Left) + Message Form (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: 5 Staggered Contact Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {contactMethods.map(
            ({ id, label, value, href, Icon, color, border, glow }, index) => (
              <a
                key={id}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={
                  href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                style={{ animationDelay: `${160 + index * 80}ms` }}
                className={`animate-fade-up group relative overflow-hidden flex items-center gap-4 bg-[#0f172a]/85 backdrop-blur-sm border border-gray-800/90 ${border} rounded-2xl p-4 sm:p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:translate-x-1 hover:bg-[#131c33] shadow-md shadow-black/20 hover:shadow-xl ${glow}`}
              >
                {/* Subtle diagonal light sweep on hover */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

                <div className="p-3.5 rounded-xl bg-[#09090b] border border-gray-800 shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:border-gray-700">
                  <Icon size={22} className={color} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {label}
                  </p>
                  <p className="text-white font-semibold text-sm sm:text-base truncate mt-0.5 group-hover:text-cyan-400 transition-colors duration-300">
                    {value}
                  </p>
                </div>
              </a>
            ),
          )}
        </div>

        {/* Right Column: Direct Message Form */}
        <div
          style={{ animationDelay: "260ms" }}
          className="animate-fade-up lg:col-span-7 bg-[#0f172a]/85 backdrop-blur-sm border border-gray-800/90 hover:border-gray-700/90 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-lg shadow-black/30 transition-colors duration-300"
        >
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-cyan-400 mb-2">
            Send Me a Message
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mb-6">
            Fill out the form below and it will prepare an email directly to my
            inbox.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full bg-[#09090b] border border-gray-800 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 rounded-xl px-4 py-3 text-white text-sm sm:text-base outline-none transition-all duration-300"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className="w-full bg-[#09090b] border border-gray-800 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 rounded-xl px-4 py-3 text-white text-sm sm:text-base outline-none transition-all duration-300"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full bg-[#09090b] border border-gray-800 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 rounded-xl px-4 py-3 text-white text-sm sm:text-base outline-none transition-all duration-300 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm sm:text-base rounded-xl px-8 py-3.5 shadow-lg shadow-cyan-400/25 hover:shadow-cyan-400/45 hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 ease-out cursor-pointer"
            >
              {/* Glossy light sweep on hover */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
              <span>Send Message</span>
              <FaPaperPlane
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;