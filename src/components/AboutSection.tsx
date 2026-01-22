import { motion } from "motion/react";
import { MapPin, Code, Dumbbell } from "lucide-react";
import portraitImage from "figma:asset/d1c0f65d376675ce86eafff9089d3ae8dceeb932.png";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 px-4 bg-gradient-to-b from-[#050505] to-[#0a0a0a]"
    >
      <div className="max-w-7xl mx-auto">
        {/*  <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          About Me
        </motion.h2>*/}

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#2962FF] to-[#00E5FF] rounded-2xl blur-2xl opacity-20 transition duration-500" />

              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={portraitImage}
                  alt="Martin Dworak"
                  className="w-full aspect-[3/4] object-contain grayscale"
                  style={{
                    filter: 'grayscale(100%)'
                  }}
                />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#2962FF] to-[#00E5FF] rounded-full blur-3xl opacity-20" />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 order-1 lg:order-2"
          >
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              I'm Martin
            </h3>

            <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
              <p>
                I'm a{" "}
                <span className="text-white font-semibold">
                  UX/UI Designer
                </span>{" "}
                with{" "}
                <span className="text-[#00E5FF] font-semibold">
                  years of experience
                </span>{" "}
                creating digital products that users love and
                businesses trust.
              </p>

              <p>
                Based in{" "}
                <span className="inline-flex items-center gap-1 text-white">
                  <MapPin className="w-4 h-4" /> Austria
                </span>
                , I work with clients worldwide to transform
                complex problems into elegant, user-centered
                solutions.
              </p>

              <p>
                My{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#5B8DFF] font-bold">
                    background in Software Engineering
                  </span>
                  <span className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-[#2962FF]/30 to-[#00E5FF]/30 blur-sm" />
                </span>{" "}
                gives me a unique perspective on the
                intersection of design and development.
              </p>

              <p>
                When I'm not designing, you'll find me in the{" "}
                <span className="inline-flex items-center gap-1 text-white">
                  <Dumbbell className="w-4 h-4" />
                  Gym
                </span>
                , exploring new design trends, or tinkering with
                experimental side projects and creative coding.
              </p>
            </div>

            {/* Education Card */}
            <div className="pt-6">
              <div className="relative rounded-[2rem] bg-gradient-to-r from-[#0F0F0F] to-[#0a0a0a] border border-white/10 p-6 md:p-8 overflow-hidden group shadow-2xl">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')`,
                  }}
                ></div>
                <div className="absolute -left-20 -top-20 w-64 h-64 bg-[#2962FF]/20 rounded-full blur-[80px] pointer-events-none"></div>

                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 z-10">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 z-10">
                    <div>
                      <h4 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                        BSc Software Engineering
                      </h4>
                      <p className="text-[#5B8DFF] text-base font-medium mt-1">
                        University of Applied Sciences
                        Burgenland
                      </p>
                      <p className="text-gray-400 text-sm mt-1 max-w-md">
                        Bridging the technical gap between
                        design intent and production code.
                      </p>
                    </div>
                  </div>

                  <div className="hidden xl:block bg-black/50 border border-white/5 rounded-xl p-3 font-mono text-xs text-gray-500 backdrop-blur-sm z-10 shadow-inner flex-shrink-0">
                    <div className="flex gap-1.5 mb-2">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    </div>
                    <p>
                      <span className="text-[#2962FF]">
                        class
                      </span>{" "}
                      <span className="text-white">
                        Designer
                      </span>{" "}
                      <span className="text-[#2962FF]">
                        extends
                      </span>{" "}
                      <span className="text-white">
                        Engineer
                      </span>{" "}
                      {"{"}
                    </p>
                    <p className="pl-3 text-gray-400">
                      // Combining logic with aesthetics
                    </p>
                    <p className="pl-3">
                      <span className="text-purple-400">
                        constructor
                      </span>
                      () {"{"}
                    </p>
                    <p className="pl-6">super();</p>
                    <p className="pl-6">
                      this.focus ={" "}
                      <span className="text-green-400">
                        'User Experience'
                      </span>
                      ;
                    </p>
                    <p className="pl-3">{"}"}</p>
                    <p>{"}"}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}