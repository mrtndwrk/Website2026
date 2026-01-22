import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
} from "lucide-react";
import { useState } from "react";

interface Page {
  title: string;
  description: string;
  image: string;
}

interface Project {
  id: number;
  title: string;
  tag: string;
  pages: Page[];
}

interface PortfolioEntryProps {
  project: Project;
  onClose: () => void;
}

export function PortfolioEntry({
  project,
  onClose,
}: PortfolioEntryProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const handleNextPage = () => {
    if (currentPage < project.pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full bg-[#0f0f0f] border border-[#242424] overflow-hidden"
      style={{ borderRadius: '32px' }}
    >
      {/* Header */}
      <div className="border-b border-[#242424] bg-[#141414] rounded-t-[32px]">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-6 text-sm uppercase tracking-wider font-medium"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to all Projects
          </button>

          <div className="flex items-start justify-between gap-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white flex-1">
              {project.title}
            </h1>
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 backdrop-blur-xl bg-white/25 border border-white/40 rounded-full text-sm font-semibold text-white shadow-lg">
                {project.tag}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content with fixed layout */}
      <div
        className="max-w-6xl mx-auto px-6 md:px-12 py-16 flex flex-col"
        style={{ minHeight: "700px" }}
      >
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 gap-12 items-start"
            >
              {/* Text Content */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[#2962FF] text-[#2962FF] font-bold">
                    {currentPage + 1}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    {project.pages[currentPage].title}
                  </h2>
                </div>

                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-line">
                    {project.pages[currentPage].description}
                  </p>
                </div>
              </div>

              {/* Image */}
              <div>
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-cyan-200 to-blue-200 p-6">
                  <img
                    src={project.pages[currentPage].image}
                    alt={project.pages[currentPage].title}
                    className="w-full h-auto object-cover rounded-lg shadow-2xl"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation - Fixed Position */}
        <div className="flex items-center justify-center gap-4 pt-16 pb-8">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 0}
            className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
              currentPage === 0
                ? "border-white/10 text-gray-600 cursor-not-allowed"
                : "border-white/30 text-white hover:border-[#2962FF] hover:text-[#2962FF]"
            }`}
            aria-label="Previous page"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Page Indicators */}
          <div className="flex items-center gap-2">
            {project.pages.map((_, index) => (
              <div
                key={index}
                className={`transition-all ${
                  index === currentPage
                    ? "w-16 h-1 bg-[#2962FF] rounded-full"
                    : "w-8 h-1 bg-white/20 rounded-full"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNextPage}
            disabled={currentPage === project.pages.length - 1}
            className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${
              currentPage === project.pages.length - 1
                ? "border-white/10 text-gray-600 cursor-not-allowed"
                : "border-white/30 text-white hover:border-[#2962FF] hover:text-[#2962FF]"
            }`}
            aria-label="Next page"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}