import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";

export function HeroSection() {
  const [canvasMousePosition, setCanvasMousePosition] =
    useState({ x: 0, y: 0 });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] px-4 py-20">
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `linear-gradient(#2962FF 1px, transparent 1px), linear-gradient(90deg, #2962FF 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl mb-8 tracking-tight leading-[1.1] text-white font-bold"
          >
            I{" "}
            <span className="bg-gradient-to-r from-[#2962FF] to-[#00E5FF] bg-clip-text text-transparent">
              design
            </span>{" "}
            products that
            <br /> deliver{" "}
            <span className="bg-gradient-to-r from-[#2962FF] to-[#00E5FF] bg-clip-text text-transparent">
              results
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            Bridging the gap between user needs and business
            goals. I craft digital experiences that are
            beautiful, intuitive, and drive measurable results.
          </motion.p>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            size="lg"
            onClick={() => scrollToSection("selected-work")}
            className="bg-[#2962FF] hover:bg-[#1e4dd8] text-white px-8 py-6 text-lg shadow-lg shadow-[#2962FF]/50 hover:shadow-[#2962FF]/70 transition-all rounded-full"
          >
            View Case Studies
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("about")}
            className="border-2 border-gray-700 hover:border-[#2962FF] text-white px-8 py-6 text-lg bg-transparent hover:bg-[#2962FF]/10 rounded-full"
          >
            About Me
          </Button>
        </motion.div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </section>
  );
}