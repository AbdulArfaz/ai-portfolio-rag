import { motion } from "motion/react";
import {
  Code2,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  Sparkles,
} from "lucide-react";

const topTech = [
  {
    name: "JavaScript",
    color: "text-yellow-300",
    border: "border-yellow-400/30",
    bg: "bg-yellow-400/10",
  },
  {
    name: "React",
    color: "text-cyan-300",
    border: "border-cyan-400/30",
    bg: "bg-cyan-400/10",
  },
  {
    name: "Node.js",
    color: "text-green-300",
    border: "border-green-400/30",
    bg: "bg-green-400/10",
  },
  {
    name: "Express.js",
    color: "text-gray-200",
    border: "border-gray-400/30",
    bg: "bg-gray-400/10",
  },
  {
    name: "JWT",
    color: "text-amber-300",
    border: "border-amber-400/30",
    bg: "bg-amber-400/10",
  },
  {
    name: "bcrypt",
    color: "text-rose-300",
    border: "border-rose-400/30",
    bg: "bg-rose-400/10",
  },
  {
    name: "API",
    color: "text-indigo-300",
    border: "border-indigo-400/30",
    bg: "bg-indigo-400/10",
  },
  {
    name: "Git",
    color: "text-orange-300",
    border: "border-orange-400/30",
    bg: "bg-orange-400/10",
  },
  {
    name: "npm",
    color: "text-red-300",
    border: "border-red-400/30",
    bg: "bg-red-400/10",
  },
];

const bottomTech = [
  {
    name: "Gemini",
    color: "text-blue-300",
    border: "border-blue-400/30",
    bg: "bg-blue-400/10",
  },
  {
    name: "ChatGPT",
    color: "text-emerald-300",
    border: "border-emerald-400/30",
    bg: "bg-emerald-400/10",
  },
  {
    name: "Llama",
    color: "text-sky-300",
    border: "border-sky-400/30",
    bg: "bg-sky-400/10",
  },
  {
    name: "Claude",
    color: "text-orange-300",
    border: "border-orange-400/30",
    bg: "bg-orange-400/10",
  },
  {
    name: "MongoDB",
    color: "text-green-300",
    border: "border-green-400/30",
    bg: "bg-green-400/10",
  },
  {
    name: "Mongoose",
    color: "text-red-300",
    border: "border-red-400/30",
    bg: "bg-red-400/10",
  },
  {
    name: "PostgreSQL",
    color: "text-sky-300",
    border: "border-sky-400/30",
    bg: "bg-sky-400/10",
  },
  {
    name: "Vector DB",
    color: "text-violet-300",
    border: "border-violet-400/30",
    bg: "bg-violet-400/10",
  },
  {
    name: "LangChain",
    color: "text-lime-300",
    border: "border-lime-400/30",
    bg: "bg-lime-400/10",
  },
  {
    name: "RAG",
    color: "text-fuchsia-300",
    border: "border-fuchsia-400/30",
    bg: "bg-fuchsia-400/10",
  },
];

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    description:
      "Building responsive and interactive user interfaces.",
    skills: [
      "JavaScript",
      "React.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
    color: "from-blue-500/20",
  },
  {
    title: "Backend Development",
    icon: Server,
    description:
      "Developing scalable APIs and secure server-side applications.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Cron Jobs",
      "bcrypt",
    ],
    color: "from-green-500/20",
  },
  {
    title: "Database & Storage",
    icon: Database,
    description:
      "Managing application data and vector-based retrieval systems.",
    skills: [
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "pgvector",
      "Qdrant",
    ],
    color: "from-purple-500/20",
  },
  {
    title: "AI & RAG Development",
    icon: BrainCircuit,
    description:
      "Integrating LLMs and building AI-powered applications.",
    skills: [
      "LangChain.js",
      "LangGraph",
      "Gemini API",
      "Xenova",
      "RAG",
      "Embeddings",
    ],
    color: "from-orange-500/20",
  },
  {
    title: "Tools & Deployment",
    icon: Wrench,
    description:
      "Development workflows, testing and deployment.",
    skills: [
      "Git",
      "GitHub",
      "npm",
      "Postman",
      "VS Code",
      "Vercel",
      "Render",
    ],
    color: "from-cyan-500/20",
  },
];

// Individual animated technology bubble
function FloatingTablet({ tech, index }) {
  return (
    <motion.div
      className="flex min-h-19ms-center justify-center"
      animate={{
        y: [0, -12, 7, 0],
        rotateX: [0, 7, -5, 0],
        rotateY: [0, -8, 6, 0],
        rotateZ: [0, 2, -2, 0],
      }}
      transition={{
        duration: 5 + (index % 5) * 1.4,
        delay: index * 0.25,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div
        className={`rounded-xl border ${tech.border} ${tech.bg} px-4 py-2.5 shadow-[0_8px_25px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all duration-300 hover:scale-110`}
      >
        <span
          className={`whitespace-nowrap text-xs font-semibold tracking-wide sm:text-sm ${tech.color}`}
        >
          {tech.name}
        </span>
      </div>
    </motion.div>
  );
}


function FloatingZone({ technologies, className = "" }) {
  return (
    <div
      className={`relative z-10 grid grid-cols-2 items-center gap-x-2 gap-y-2 sm:grid-cols-4 sm:gap-x-5 ${className}`}
    >
      {technologies.map((tech, index) => (
        <FloatingTablet
          key={tech.name}
          tech={tech}
          index={index}
        />
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#151719] px-5 py-20 sm:px-8 lg:px-16"
    >
   
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[10%] top-[15%] h-72 w-72 rounded-full bg-blue-500/6 blur-[120px]" />

        <div className="absolute bottom-[10%] right-[10%] h-72 w-72 rounded-full bg-purple-500/6 blur-[120px]" />

        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/2.5 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/6 px-4 py-2 text-xs font-medium tracking-wider text-orange-300">
            <Sparkles size={14} />
            MY TECH STACK
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Skills &{" "}
            <span className="text-orange-400">
              Technologies
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Technologies and tools I use to build full-stack
            applications, intelligent systems and AI-powered
            digital experiences.
          </p>
        </motion.div>

        
        <FloatingZone
          technologies={topTech}
          className="mb-8 mt-8"
        />


        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-linear-to-br ${group.color} to-[#202427] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/15er:shadow-[0_15px_45px_rgba(0,0,0,0.25)]`}
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl border border-white/8 bg-white/5 p-3 text-orange-300">
                    <Icon size={21} />
                  </div>

                  <h3 className="text-base font-semibold text-white">
                    {group.title}
                  </h3>
                </div>

                <p className="mb-6 min-h-11 text-sm leading-6 text-gray-400">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.07] bg-[#191d20]/80 px-3 py-2 text-xs font-medium text-gray-300 transition-colors duration-200 hover:border-orange-400/30 hover:text-orange-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <FloatingZone
          technologies={bottomTech}
          className="mt-10"
        />

      </div>
    </section>
  );
}