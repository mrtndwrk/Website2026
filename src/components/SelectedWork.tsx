import { motion } from "motion/react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Enterprise Dashboard Redesign",
    tag: "Complex Data",
    description:
      "Transformed a data-heavy analytics platform into an intuitive decision-making tool.",
    metric: "WCAG AAA Compliant",
    image:
      "https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRlcnByaXNlJTIwZGFzaGJvYXJkJTIwc2NyZWVufGVufDF8fHx8MTc2ODY3NDg1MHww&ixlib=rb-4.1.0&q=80&w=1080",
    gridClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    title: "FinTech Mobile App",
    tag: "Accessibility",
    description:
      "Built an inclusive banking experience for users of all abilities.",
    metric: "WCAG AA Compliant",
    image:
      "https://images.unsplash.com/photo-1681826291722-70bd7e9e6fc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBiYW5raW5nJTIwYXBwfGVufDF8fHx8MTc2ODYyMDg3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: 3,
    title: "SaaS Design System",
    tag: "Scalability",
    description:
      "Created a comprehensive design system for rapid product development.",
    metric: "150+ Components",
    image:
      "https://images.unsplash.com/photo-1756576357697-13dfc5fff61c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY4Njc0ODUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: 4,
    title: "Healthcare Portal",
    tag: "Complex Systems",
    description:
      "Simplified patient data management for healthcare providers.",
    metric: "HIPAA Compliant",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gridClass: "md:col-span-2 md:row-span-1",
  },
];

export function SelectedWork() {
  const [hoveredId, setHoveredId] = useState<number | null>(
    null,
  );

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
            Due to NDAs, full case studies cannot be published
            publicly.{" "}
          <br></br>
            Please contact me directly to learn more about my
            professional work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${project.gridClass} relative group overflow-hidden rounded-2xl cursor-pointer`}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
              </div>

              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2962FF]/0 to-[#00E5FF]/0 group-hover:from-[#2962FF]/20 group-hover:to-[#00E5FF]/20 transition-all duration-500" />

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
                {/* Tag */}
                <motion.div
                  initial={false}
                  animate={{
                    y: hoveredId === project.id ? -10 : 0,
                    opacity: hoveredId === project.id ? 1 : 0.8,
                  }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex items-center gap-2 mb-4"
                >
                  <span className="px-3 py-1 bg-[#2962FF]/20 border border-[#2962FF]/50 rounded-full text-xs font-mono text-[#00E5FF]">
                    {project.tag}
                  </span>
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {project.title}
                </h3>

                {/* Description */}
                <motion.p
                  initial={false}
                  animate={{
                    opacity: hoveredId === project.id ? 1 : 0,
                    y: hoveredId === project.id ? 0 : 10,
                  }}
                  transition={{ duration: 0.3 }}
                  className="text-gray-300 mb-4"
                >
                  {project.description}
                </motion.p>

                {/* Metric */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: hoveredId === project.id ? 1 : 0.7,
                    x: hoveredId === project.id ? 0 : -10,
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-2 text-[#00E5FF]"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-mono text-sm">
                    {project.metric}
                  </span>
                  {hoveredId === project.id && (
                    <ArrowRight className="w-5 h-5 ml-2 animate-pulse" />
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}