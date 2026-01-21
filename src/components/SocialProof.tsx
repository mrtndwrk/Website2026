import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Martin took our messy legacy dashboard and turned it into a mobile app our users actually enjoy using.",
    author: "Sarah Mitchell",
    role: "Product Director, TechCorp",
  },
  {
    id: 2,
    quote: "His ability to simplify complex data structures while maintaining functionality is unmatched. A true complexity specialist.",
    author: "James Chen",
    role: "CTO, DataFlow Systems",
  },
  {
    id: 3,
    quote: "Working with Martin was a game-changer. He doesn't just design—he solves problems with design.",
    author: "Emma Rodriguez",
    role: "Head of UX, FinanceHub",
  },
];

export function SocialProof() {
  return (
    <section className="py-24 px-4 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          Trusted by Industry Leaders
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#2962FF]/20 to-[#00E5FF]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 h-full hover:border-[#2962FF]/50 transition-all duration-300">
                <Quote className="w-10 h-10 text-[#2962FF] mb-4" />
                
                <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                
                <div className="border-t border-gray-800 pt-4">
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
