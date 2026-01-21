import { motion, useScroll, useTransform } from 'motion/react';
import { Search, Layers, PenTool, Sparkles, CheckSquare } from 'lucide-react';
import { useRef } from 'react';

const processSteps = [
  {
    id: 1,
    title: 'Deconstruct',
    description: 'Research & auditing the complex problem',
    icon: Search,
  },
  {
    id: 2,
    title: 'Structure',
    description: 'Information Architecture & User Flows',
    icon: Layers,
  },
  {
    id: 3,
    title: 'Sketching',
    description: 'Wireframing & Ideation',
    icon: PenTool,
  },
  {
    id: 4,
    title: 'Refine',
    description: 'UI Design & Prototyping',
    icon: Sparkles,
  },
  {
    id: 5,
    title: 'Verify',
    description: 'Accessibility testing & Usability validation',
    icon: CheckSquare,
  },
];

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  return (
    <section id="process" ref={containerRef} className="py-24 px-4 bg-[#050505] relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            How I Simplify Complexity
          </h2>
          <p className="text-xl text-gray-400">
            A systematic approach to solving complex design challenges
          </p>
        </motion.div>

        <div className="relative">
          {/* Animated Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-800">
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-[#2962FF] to-[#00E5FF]"
              style={{
                height: useTransform(scrollYProgress, [0, 1], ['0%', '100%']),
              }}
            />
          </div>

          {/* Process Steps */}
          <div className="space-y-16">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative flex items-start gap-8 group"
                >
                  {/* Icon Circle */}
                  <motion.div
                    whileInView={{ scale: [1, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                    className="relative z-10 flex-shrink-0"
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2962FF] to-[#00E5FF] flex items-center justify-center shadow-lg shadow-[#2962FF]/50">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Pulsing Ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-[#00E5FF]"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                    />
                  </motion.div>

                  {/* Content Card */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-[#2962FF]/50 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-sm text-[#00E5FF]">
                        Step {step.id}
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-r from-[#2962FF]/50 to-transparent" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-400">
                      {step.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Circuit Connection Lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
            style={{ zIndex: 0 }}
          >
            {processSteps.map((_, index) => {
              if (index === processSteps.length - 1) return null;
              const y1 = (index * 200) + 100;
              const y2 = ((index + 1) * 200) + 100;
              return (
                <motion.path
                  key={index}
                  d={`M 32 ${y1} Q 100 ${(y1 + y2) / 2}, 32 ${y2}`}
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                />
              );
            })}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2962FF" />
                <stop offset="100%" stopColor="#00E5FF" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  );
}