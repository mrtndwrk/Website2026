import React, { useState, useEffect } from "react";
import { Send, Menu, X } from "lucide-react";
import faviconImage from "../assets/favicon-black.png";

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navLinks = [
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "hero",
        "work",
        "process",
        "about",
        "experience",
        "contact",
      ];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll(); // Initial check
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.querySelector("#contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const isLinkActive = (href: string) => {
    const sectionId = href.replace("#", "");
    return activeSection === sectionId;
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[700px]">
      <div className="relative rounded-full border border-white/10 bg-[#151515]/70 backdrop-blur-xl shadow-2xl shadow-black/50 px-2 py-2 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 pl-4">
          <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center p-1.5">
            <img
              src={faviconImage}
              alt="Martin Dworak Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-2 text-sm font-medium text-gray-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className={`relative px-4 py-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2962FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] active:scale-95 ${
                isLinkActive(link.href)
                  ? "text-white bg-[#2962FF]/20 shadow-lg shadow-[#2962FF]/30 border border-[#2962FF]/30"
                  : "hover:text-white hover:bg-white/5 hover:backdrop-blur-sm hover:shadow-lg hover:shadow-[#00E5FF]/20 active:bg-white/10 active:shadow-[#2962FF]/30"
              }`}
              href={link.href}
            >
              <span className="relative z-10">{link.label}</span>
            </a>
          ))}
        </div>

        {/* Desktop Contact Button */}
        <button
          onClick={scrollToContact}
          className="hidden lg:flex border border-gray-700/50 hover:border-[#00E5FF]/50 text-gray-300 hover:text-white text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 items-center gap-2 hover:bg-[#00E5FF]/10 hover:shadow-lg hover:shadow-[#00E5FF]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] active:scale-95 active:bg-[#00E5FF]/20 backdrop-blur-sm"
        >
          <span>Contact</span>
          <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2962FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] active:scale-95 active:bg-white/10 transition-all duration-300"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 mt-2 rounded-3xl border border-white/10 bg-[#151515]/95 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden">
          <div className="flex flex-col py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className={`px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2962FF] active:scale-[0.98] ${
                  isLinkActive(link.href)
                    ? "text-white bg-[#2962FF]/20 border-l-2 border-[#2962FF] shadow-[inset_0_0_20px_rgba(41,98,255,0.15)]"
                    : "text-gray-300 hover:text-white hover:bg-white/5 hover:shadow-[inset_0_0_15px_rgba(0,229,255,0.1)] active:bg-white/10"
                }`}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={scrollToContact}
              className="mx-4 mt-4 bg-[#2962FF] hover:bg-[#2962FF]/90 text-white text-sm font-bold px-5 py-3 rounded-full transition-all shadow-[0_0_15px_rgba(41,98,255,0.4)] hover:shadow-[0_0_25px_rgba(41,98,255,0.6)] flex items-center justify-center gap-2"
            >
              <span>Contact</span>
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
