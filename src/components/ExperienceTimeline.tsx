import { motion, useScroll, useTransform } from "motion/react";
import {
  Briefcase,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    id: 1,
    type: "work",
    title: "UX/UI Designer",
    organization: "CAD+T GmbH",
    period: "Since 04/2025",
    bullets: [
      "Led the design of a cross-platform B2B SaaS mobile app (iOS/Android), defining the core architecture and interaction patterns from scratch.",
      "Achieved an 80% reduction in customer support tickets by identifying pain points and optimizing the UX, significantly lowering operational costs.",
      "Designed a feature rich web configurator for the carpentry/joinery industry, enabling 95% of users to draft and configure products without prior onboarding.",
      "Orchestrated the full product design lifecycle, from initial stakeholder discovery and user research to high-fidelity prototyping and final developer handover.",
      "Mentored and upskilled a junior designer, conducting design reviews and fostering a culture of best practices and accessibility awareness.",
      "Facilitated cross-functional collaboration between Product Owners, Developers, and Stakeholders to translate complex (technical) requirements into intuitive user interfaces.",
    ],
  },
  {
    id: 2,
    type: "work",
    title: "UX/UI Designer & Frontend Developer",
    organization: "EBCONT Communication GmbH",
    period: "10/2024 - 01/2025",
    bullets: [
      "Created a low-fidelity component library from scratch in Figma to streamline design workflows",
      "Expanded and maintained a scalable design system in Figma for consistency across products",
      "Ensured accessibility and usability by applying WCAG guidelines and UX best practices",
      "Designed wireframes for a large-scale project replacing an outdated tool",
      "Developed high-fidelity screen designs and interactive prototypes for B2B Web Application",
      "Led the redesign of an existing tool, implementing it with HTML, CSS, and JavaScript, and deploying it on our server",
    ],
  },
  {
    id: 3,
    type: "work",
    title: "UX Architect & Frontend Developer",
    organization: "Erste Digital GmbH",
    period: "09/2023 - 08/2024",
    bullets: [
      "Improved a major internal tool by developing new features and enhancements in Angular",
      "Built reusable HTML/SASS components based on our Sketch design system",
      "Planned and facilitated research workshops to gather user insights",
      "Designed wireframes and high-fidelity screen designs for B2B applications",
      "Expanded and maintained our design system for consistency across applications",
      "Conducted usability testing to validate design decisions and improve user experience",
    ],
  },
  {
    id: 4,
    type: "work",
    title: "Customer Support Engineer",
    organization: "New Work SE",
    period: "11/2022 - 08/2023",
    bullets: [
      "Designed and Developed templates using HTML, CSS, and PHP for B2B SAAS clients",
      "Resolved diverse technical issues faced by customers with efficient problem-solving",
      "Optimized and streamlined the customer support workflow for better efficiency",
      "Increased customer satisfaction through high-quality support and effective issue resolution",
    ],
  },
];

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"],
  });

  const lineHeight = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "100%"],
  );

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-24 px-4 bg-[#050505]"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-20"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
              Experience
            </h2>
            <p className="text-gray-400">
              A timeline of my professional journey.
            </p>
          </div>
          <a
            className="flex items-center gap-2 text-white border-b border-white/20 pb-1 hover:border-[#2962FF] transition-colors"
            href="https://www.linkedin.com/in/martin-dworak/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect on LinkedIn{" "}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gray-800 -translate-x-1/2">
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-[#2962FF] via-[#00E5FF] to-[#2962FF]"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Experience Items */}
          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => {
              const isWork = exp.type === "work";
              const Icon = isWork ? Briefcase : GraduationCap;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  className="relative pl-16 md:pl-24"
                >
                  {/* Icon */}
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="absolute left-4 md:left-8 -translate-x-1/2"
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        isWork
                          ? "bg-gradient-to-br from-[#2962FF] to-[#00E5FF]"
                          : "bg-gradient-to-br from-[#00E5FF] to-[#2962FF]"
                      } shadow-lg shadow-[#2962FF]/50`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Glowing Ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-[#00E5FF]"
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.3,
                      }}
                    />
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    {/* Header with Title and Period */}
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 md:gap-4">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                          {exp.title}
                        </h3>
                        <p className="text-gray-400 text-base">
                          {exp.organization}
                        </p>
                      </div>
                      <span className="px-4 py-1.5 bg-[#1a1a1a] border border-gray-800 rounded-full text-xs text-gray-200 font-mono whitespace-nowrap w-fit">
                        {exp.period}
                      </span>
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-3 mt-6">
                      {exp.bullets.map(
                        (bullet, bulletIndex) => (
                          <li
                            key={bulletIndex}
                            className="text-sm md:text-base text-gray-300 leading-relaxed flex gap-3"
                          >
                            <span className="text-gray-500 flex-shrink-0">
                              •
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ),
                      )}
                    </ul>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}