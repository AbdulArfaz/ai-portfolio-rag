import { motion } from "motion/react";
import {
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  ArrowUpRight,
  Sparkles,
  BrainCircuit,
} from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "MCA Graduate",
      subtitle: "Cotton University",
      detail: "BSc IT · B. Barooah College",
      iconColor: "text-emerald-300",
      iconBg: "border-emerald-400/20 bg-emerald-400/[0.09]",
      gradient: "from-emerald-900/40 via-emerald-950/15 to-[#202426]",
      hover: "hover:border-emerald-400/30",
      arrowHover: "group-hover:text-emerald-300",
    },
    {
      icon: Code2,
      title: "Full Stack Developer",
      subtitle: "MERN Stack Development",
      detail: "React · Node.js · Express · MongoDB",
      iconColor: "text-blue-300",
      iconBg: "border-blue-400/20 bg-blue-400/[0.09]",
      gradient: "from-blue-900/40 via-blue-950/15 to-[#202426]",
      hover: "hover:border-blue-400/30",
      arrowHover: "group-hover:text-blue-300",
    },
    {
      icon: BrainCircuit,
      title: "AI Integration",
      subtitle: "Generative AI & RAG Systems",
      detail: "LangChain · Vector Databases · Gemini",
      iconColor: "text-purple-300",
      iconBg: "border-purple-400/20 bg-purple-400/[0.09]",
      gradient: "from-purple-900/40 via-purple-950/15 to-[#202426]",
      hover: "hover:border-purple-400/30",
      arrowHover: "group-hover:text-purple-300",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#151719] px-6 pt-12 pb-24 text-white sm:px-10 lg:px-16"
    >
 
      <div className="pointer-events-none absolute -left-40 top-20 h-87.5 w-87.5 rounded-full bg-blue-500/5 blur-[120px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #737373 1px, transparent 1px),
            linear-gradient(to bottom, #737373 1px, transparent 1px)
          `,
          backgroundSize: "55px 55px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-[#a9bedc]">
            <Sparkles size={16} />
            Get To Know Me
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            About <span className="text-[#a9bedc]">Me.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            A little introduction about my journey, background,
            and passion for building technology.
          </p>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
  
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-5 inline-flex rounded-full border border-[#a9bedc]/20 bg-[#a9bedc]/[0.07] px-4 py-2 text-sm font-medium text-[#c4d4eb]">
              Full Stack MERN Developer
            </span>

            <h3 className="text-2xl font-bold leading-snug sm:text-3xl">
              Turning ideas into
              <span className="text-[#a9bedc]">
                {" "}meaningful digital experiences.
              </span>
            </h3>

            <div className="mt-7 space-y-5 text-base leading-8 text-gray-400">
              <p>
                I'm Abdul Arfaz, a Full Stack Developer with a
                Master of Computer Applications (MCA) degree
                from Cotton University and a Bachelor's degree
                in Information Technology from B. Barooah College.
              </p>

              <p>
                I enjoy building modern web applications using
                the MERN stack and exploring how Artificial
                Intelligence can make digital products smarter
                and more useful.
              </p>

              <p>
                My interests include Generative AI, Retrieval
                Augmented Generation (RAG), AI-powered SaaS
                applications, and developing practical solutions
                to real-world problems.
              </p>

              <p>
                I believe in continuous learning, writing
                maintainable code, and turning concepts into
                working applications.
              </p>
            </div>

            <a
              href="#projects"
              className="group mt-9 inline-flex items-center gap-3 font-semibold text-[#c4d4eb] transition-colors hover:text-white"
            >
              Explore My Work
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-4"
          >
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  whileHover={{ x: 6, scale: 1.015 }}
                  transition={{ duration: 0.25 }}
                  className={`group flex items-center gap-5 rounded-2xl border border-white/9 bg-linear-to-br ${item.gradient} ${item.hover} p-5 transition-colors duration-300 sm:p-6`}
                >
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border ${item.iconBg}`}
                  >
                    <Icon size={25} className={item.iconColor} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-lg font-bold text-white">
                      {item.title}
                    </p>

                    <p className="mt-1 text-sm text-gray-300">
                      {item.subtitle}
                    </p>

                    {item.detail && (
                      <p className="mt-1 text-xs leading-5 text-gray-500">
                        {item.detail}
                      </p>
                    )}
                  </div>

                  <ArrowUpRight
                    size={19}
                    className={`ml-auto shrink-0 text-gray-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 ${item.arrowHover}`}
                  />
                </motion.div>
              );
            })}

  
            <motion.div
              whileHover={{ x: 6, scale: 1.015 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-white/9 bg-linear-to-br from-gray-700/40 via-gray-800/20 to-[#202426] p-6 transition-colors duration-300 hover:border-gray-400/30"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-300">
                  Professional Experience
                </p>

                <BriefcaseBusiness
                  size={20}
                  className="text-gray-300"
                />
              </div>

              <h4 className="mt-5 text-xl font-bold">
                AMTRON
              </h4>

              <p className="mt-2 text-sm text-gray-400">
                Industrial Training Intern
              </p>

              <p className="mt-4 text-sm text-gray-500">
                January 2025 — June 2025
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;