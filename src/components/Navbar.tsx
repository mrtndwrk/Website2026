import React, { useState } from "react";
import { Send, Menu, X } from "lucide-react";
import faviconImage from "figma:asset/246de1f315a2839114c0f799193152dec4109eda.png";

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Work", href: "#work" },
    { label: "Approach", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
  ];

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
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
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="hover:text-white transition-colors"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Contact Button */}
        <button 
          onClick={scrollToContact}
          className="hidden lg:flex bg-[#2962FF] hover:bg-[#2962FF]/90 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all shadow-[0_0_15px_rgba(41,98,255,0.4)] hover:shadow-[0_0_25px_rgba(41,98,255,0.6)] items-center gap-2"
        >
          <span>Contact</span>
          <Send className="h-4 w-4" />
        </button>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors"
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
                className="px-6 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all"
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