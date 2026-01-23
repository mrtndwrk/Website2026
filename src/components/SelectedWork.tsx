import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useState, useRef, useEffect, Fragment } from "react";
import { PortfolioEntry } from "./PortfolioEntry";
import lifeCoachWebsiteImage from "../assets/life-coach-website.png";
import lifeCoachPage1 from "../assets/life-coach-p1.png";
import lifeCoachPage2 from "../assets/life-coach-p2.png";
import lifeCoachPage3 from "../assets/life-coach-p3.png";
import articleConfiguratorImage from "../assets/article-configurator.png";
import productionCockpitImage from "../assets/production-cockpit.png";

const projects = [
  {
    id: 1,
    title: "Life Coach Website",
    tag: "B2C Website",
    description: "Designed and crafted a personal Website for a Life Coach",
    metric: "WCAG AAA Compliant",
    image: lifeCoachWebsiteImage,
    gridClass: "md:col-span-2 md:row-span-2",
    pages: [
      {
        title: "Crafting a Digital Safe Space",
        description:
          "The core challenge of this project was to translate the delicate, human-centric nature of life coaching into a digital environment. The goal was to build a platform for a life and social coach that felt less like a clinical directory and more like a warm invitation. Every design choice centered on creating a personal connection, ensuring that potential clients felt heard and supported from their very first click. By balancing approachable aesthetics with clear pathways for information, the site serves as both an educational resource about the coaching process and a seamless gateway for those ready to seek support.",
        image: lifeCoachPage1,
      },
      {
        title: "Mapping the User Journey",
        description:
          "Great design begins with a shared vision. Working closely with Karolina, the process started by distilling her extensive content and core values into a logical information architecture. We prioritized the user’s mental state, asking: What does someone in need of guidance look for first? Together, we mapped out a structure that answered fundamental questions - explaining the role of a coach and the specifics of her services - before moving into the wireframing phase. This collaborative blueprint ensured that the final layout was not only beautiful but also intuitive, placing essential information and contact options exactly where a user would naturally expect to find them.",
        image: lifeCoachPage2,
      },
      {
        title: "Empowerment Through Design",
        description:
          "The final phase saw the transition from low-fidelity wireframes to a fully responsive, polished product. To ensure the website could grow alongside Karolina’s practice, I built the site using Elementor. This choice was strategic: it provided the high-end, custom visual feel required for a professional brand while granting the client total autonomy. By delivering a system that is easy to update and maintain, the project achieved a dual success - a sophisticated entry point for new clients and a flexible tool that empowers the business owner to manage her own digital presence without technical barriers. You can visit the live website at karolinapuskas.at",
        image: lifeCoachPage3,
      },
    ],
  },
  {
    id: 2,
    title: "ERP Mobile App",
    tag: "B2B SaaS",
    description:
      "Built an inclusive banking experience for users of all abilities.",
    metric: "WCAG AA Compliant",
    image:
      "https://images.unsplash.com/photo-1681826291722-70bd7e9e6fc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBiYW5raW5nJTIwYXBwfGVufDF8fHx8MTc2ODYyMDg3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    gridClass: "md:col-span-1 md:row-span-1",
    pages: [
      {
        title: "Accessibility-First Approach",
        description:
          "Designed a mobile banking app that serves users with visual, motor, and cognitive disabilities. The app needed to meet WCAG AA standards while maintaining a modern, intuitive interface.\n\nCore principles:\n• Screen reader optimization for blind users\n• Large touch targets for motor impairments\n• Clear language for cognitive accessibility\n• High contrast mode and font scaling",
        image:
          "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      },
      {
        title: "Inclusive Design Process",
        description:
          "Worked with accessibility consultants and users with disabilities throughout the design process. Conducted usability testing with screen readers, voice control, and switch access.\n\nKey insights:\n• Simple, linear navigation patterns work best\n• Voice commands must be concise and predictable\n• Error prevention is more important than error recovery\n• Biometric authentication improves accessibility",
        image:
          "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      },
      {
        title: "Results & Recognition",
        description:
          "The app launched with zero accessibility violations and received industry recognition. It became a benchmark for inclusive financial technology.\n\nAchievements:\n• WCAG AA compliant at launch\n• Featured in Axe-Con 2024 as accessibility exemplar\n• 4.8 star rating with 50K+ downloads\n• 95% task completion rate for users with disabilities",
        image:
          "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      },
    ],
  },
  {
    id: 3,
    title: "Article Configurator",
    tag: "B2B SaaS",
    description: "Custom article configuration tool for enterprise workflows.",
    metric: "Efficiency Increase",
    image: articleConfiguratorImage,
    gridClass: "md:col-span-1 md:row-span-1",
    pages: [
      {
        title: "System Architecture",
        description:
          "Built a scalable design system to unify design and development across 8 product teams. The system needed to support multiple brands while maintaining consistency.\n\nFoundation includes:\n• Atomic design methodology\n• Design tokens for theming\n• Comprehensive component library\n• Accessibility built-in by default",
        image:
          "https://images.unsplash.com/photo-1558655146-d09347e92766?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      },
      {
        title: "Implementation & Adoption",
        description:
          "Collaborated with engineering to build React components with Storybook documentation. Conducted training sessions and created adoption playbooks for product teams.\n\nSuccess metrics:\n• 150+ production-ready components\n• 8 product teams fully migrated\n• 60% reduction in design-to-dev handoff time\n• Consistent UI across all products",
        image:
          "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      },
    ],
  },
  {
    id: 4,
    title: "Production Cockpit for Joiners",
    tag: "B2B SaaS",
    description:
      "Digital transformation of traditional joinery production lines.",
    metric: "IoT Integrated",
    image: productionCockpitImage,
    gridClass: "md:col-span-2 md:row-span-1",
    pages: [
      {
        title: "Healthcare Complexity",
        description:
          "Redesigned a patient management system used by 200+ healthcare providers. The existing system had poor information architecture and created safety risks due to data entry errors.\n\nChallenges:\n• Complex workflows with regulatory requirements\n• High-stakes environment with zero tolerance for errors\n• HIPAA compliance mandatory\n• Users range from tech-savvy to tech-averse",
        image:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      },
      {
        title: "User-Centered Redesign",
        description:
          "Spent 3 months shadowing doctors and nurses to understand clinical workflows. Simplified navigation, improved data entry patterns, and added smart validation to prevent errors.\n\nKey improvements:\n• Streamlined patient lookup with fuzzy search\n• Contextual navigation based on clinical workflow\n• Inline validation to prevent data entry errors\n• Mobile-responsive for bedside use",
        image:
          "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      },
      {
        title: "Clinical Impact",
        description:
          "The redesigned portal reduced medical errors and improved provider satisfaction. It's now used across 15 healthcare facilities.\n\nOutcomes:\n• 71% reduction in data entry errors\n• 40% faster patient chart access\n• 88% provider satisfaction (up from 52%)\n• Zero HIPAA compliance violations",
        image:
          "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
      },
    ],
  },
];

export function SelectedWork() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    null,
  );
  const entryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedProjectId !== null && entryRef.current) {
      setTimeout(() => {
        entryRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  }, [selectedProjectId]);

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  const handleClose = () => {
    setSelectedProjectId(null);
  };

  const handleProjectClick = (id: number) => {
    if (id === 1) {
      setSelectedProjectId(id);
    }
  };

  return (
    <section id="work" className="py-24 px-4 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Selected Work
          </h2>
          <p className="text-xl text-gray-400">
            Transforming complexity into clarity
          </p>
          <p className="text-sm text-gray-500 mt-4 max-w-2xl mx-auto">
            Due to NDAs, full case studies cannot be published publicly.{" "}
            <br></br>
            Please contact me directly to learn more about my professional work.
          </p>
        </motion.div>

        {selectedProject ? (
          <PortfolioEntry project={selectedProject} onClose={handleClose} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`${project.gridClass} relative overflow-hidden rounded-2xl ${
                  project.id === 1
                    ? "group cursor-pointer"
                    : "cursor-default grayscale opacity-50"
                }`}
                onMouseEnter={() =>
                  project.id === 1 && setHoveredId(project.id)
                }
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleProjectClick(project.id)}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gray-900/40" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
                </div>

                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#2962FF]/0 to-[#00E5FF]/0 group-hover:from-[#2962FF]/20 group-hover:to-[#00E5FF]/20 transition-all duration-500" />

                {/* Content */}
                <div className="relative h-full flex flex-col justify-between p-6 md:p-8">
                  {/* Tag at top */}
                  <motion.div
                    initial={false}
                    animate={{
                      y: hoveredId === project.id ? -5 : 0,
                      opacity: hoveredId === project.id ? 1 : 0.9,
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-wrap items-center gap-3 self-start"
                  >
                    <span className="px-4 py-2 backdrop-blur-xl bg-white/25 border border-white/40 rounded-full text-sm font-semibold text-white shadow-lg">
                      {project.tag}
                    </span>
                    {project.id !== 1 && (
                      <span className="px-4 py-2 backdrop-blur-md bg-black/40 border border-white/10 rounded-full text-[10px] uppercase tracking-widest font-bold text-gray-300 shadow-lg">
                        NDA Restricted
                      </span>
                    )}
                  </motion.div>

                  {/* Bottom section: Title + Description */}
                  <div>
                    {/* Title */}
                    <motion.h3
                      initial={false}
                      animate={{
                        y: hoveredId === project.id ? -20 : 0,
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3"
                    >
                      {project.title}
                      {hoveredId === project.id && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ArrowRight className="w-6 h-6 text-[#00E5FF]" />
                        </motion.span>
                      )}
                    </motion.h3>

                    {/* Description - appears on hover */}
                    <motion.p
                      initial={false}
                      animate={{
                        opacity: hoveredId === project.id ? 1 : 0,
                        y: hoveredId === project.id ? 0 : 20,
                        height: hoveredId === project.id ? "auto" : 0,
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="text-gray-300 mt-3 overflow-hidden"
                    >
                      {project.description}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
