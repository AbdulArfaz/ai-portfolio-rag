import { motion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  Stethoscope,
  Share2,
  CarFront,
  TrendingUp,
  FileText,
  Sparkles,
  Layers3,
} from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa";

const projects = [
  {
    id: "docslot",
    number: "01",
    name: "DocSlot",
    subtitle: "Doctor Appointment System",
    category: "FULL STACK",
    description:
      "A multi-role healthcare platform for patients, doctors and administrators to manage appointments through dedicated dashboards.",
    features: [
      "Multi-role dashboards and appointment management",
      "Access and refresh token authentication",
      "Cloudinary image uploads",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    live: "https://doctor-appointment-swart-one.vercel.app",
    github: "https://github.com/AbdulArfaz/Doctor-Appointment-Booking-System",
    icon: Stethoscope,
    accent: "#34D399",
    label: "Healthcare",
  },
  {
    id: "social",
    number: "02",
    name: "Social Media Automation",
    subtitle: "AI-Powered SaaS Platform",
    category: "AI-POWERED SAAS",
    description:
      "An AI-powered social media platform to generate content, connect social accounts and automate cross-platform publishing.",
    features: [
      "Gemini AI captions and marketing content",
      "Replicate AI image generation",
      "Automated scheduling with Zernio",
    ],
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Gemini",
      "Replicate",
      "Zernio",
    ],
    live: "https://social-media-automation-using-ai-bice.vercel.app",
    github: "https://github.com/AbdulArfaz/Social-Media-Automation-using-AI",
    icon: Share2,
    accent: "#A78BFA",
    label: "AI Automation",
  },
  {
    id: "firefly",
    number: "03",
    name: "Firefly",
    subtitle: "Car Rental Management",
    category: "FULL STACK",
    description:
      "A MERN-based car rental platform where users can discover vehicles, manage listings and handle bookings through secure dashboards.",
    features: [
      "Vehicle search and filtering",
      "Owner and user booking dashboards",
      "Cookie-based dual JWT authentication",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT", "ImageKit"],
    live: "https://car-rental-chi-livid.vercel.app",
    github: "https://github.com/AbdulArfaz/Car_Rental",
    icon: CarFront,
    accent: "#F59E0B",
    label: "Rental Platform",
  },
  {
    id: "youtube-rag",
    number: "04",
    name: "YouTube AI RAG",
    subtitle: "Agentic RAG Chatbot",
    category: "AI & RAG",
    description:
      "An Agentic RAG application that turns YouTube videos into interactive knowledge sources with context-aware answers from transcripts.",
    features: [
      "Automatic transcript extraction",
      "Semantic search with PostgreSQL pgvector",
      "LangGraph-powered AI agent",
    ],
    technologies: [
      "React",
      "LangChain.js",
      "LangGraph",
      "Gemini",
      "PostgreSQL",
    ],
    live: "https://rag-ai-chat-with-yt.vercel.app",
    github: "https://github.com/AbdulArfaz/youtube-rag-chatbot",
    icon: FaYoutube,
    accent: "#F87171",
    label: "Agentic RAG",
  },
  {
    id: "rankify",
    number: "05",
    name: "Rankify AI-SEO",
    subtitle: "AI SEO Analytics & Tracker",
    category: "AI & AUTOMATION",
    description:
      "An AI-powered SEO analytics platform that audits websites, monitors keyword rankings and generates actionable optimization reports.",
    features: [
      "Automated website SEO audits",
      "Gemini-powered SEO reports",
      "Keyword tracking with scheduled updates",
    ],
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Gemini",
      "Serper API",
      "Cron",
    ],
    live: "https://rankify-ai-seo.vercel.app",
    github: "https://github.com/AbdulArfaz/Rankify-AI-SEO",
    icon: TrendingUp,
    accent: "#60A5FA",
    label: "SEO Intelligence",
  },
  {
    id: "pdf-rag",
    number: "06",
    name: "PDF AI RAG",
    subtitle: "Document Intelligence Chatbot",
    category: "AI & RAG",
    description:
      "A document-based RAG application that lets users upload PDFs and ask context-aware questions using semantic retrieval and AI.",
    features: [
      "PDF extraction and intelligent chunking",
      "Local Xenova embedding pipeline",
      "Qdrant vector similarity search",
    ],
    technologies: [
      "React",
      "Node.js",
      "LangChain",
      "Xenova",
      "Qdrant",
      "Gemini",
    ],
    live: "https://pdf-rag-chatbot-wine.vercel.app/",
    github: "https://github.com/AbdulArfaz/pdf-rag-chatbot",
    icon: FileText,
    accent: "#C084FC",
    label: "Document RAG",
  },
];

const ProjectCard = ({ project, index }) => {
  const Icon = project.icon;
  const isYoutube = project.id === "youtube-rag";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -4 }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/8 bg-[#24282B] transition-colors duration-300 hover:border-white/20"
    >
      {/* Compact project header */}
      <div
        className="relative flex h-22.5 shrink-0 items-center justify-between overflow-hidden border-b border-white/[0.07] px-5"
        style={{
          background: `linear-gradient(110deg, ${project.accent}12, #292E31 65%)`,
        }}
      >
        <div className="relative z-10">
          <span className="text-[10px] font-semibold tracking-[0.18em] text-white/40">
            PROJECT / {project.number}
          </span>

          <div
            className="mt-2 inline-flex rounded-full border px-2.5 py-1 text-[9px] font-semibold tracking-wider"
            style={{
              color: project.accent,
              borderColor: `${project.accent}45`,
              background: `${project.accent}12`,
            }}
          >
            {project.label.toUpperCase()}
          </div>
        </div>

        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl border"
          style={{
            color: project.accent,
            borderColor: `${project.accent}35`,
            background: `${project.accent}12`,
          }}
        >
          {isYoutube ? (
            <FaYoutube size={23} />
          ) : (
            <Icon size={24} strokeWidth={1.7} />
          )}
        </div>
      </div>

      {/* Project information */}
      <div className="flex flex-1 flex-col p-5">
        <span className="text-[9px] font-bold tracking-[0.16em] text-white/40">
          {project.category}
        </span>

        <h3 className="mt-2 text-xl font-bold leading-tight tracking-tight text-white">
          {project.name}
        </h3>

        <p className="mt-1 text-xs font-medium text-gray-400">
          {project.subtitle}
        </p>

        <p className="mt-4 min-h-18 text-[13px] leading-6 text-gray-300">
          {project.description}
        </p>

        {/* Key features */}
        <div className="mt-4">
          <h4 className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/65">
            Key Highlights
          </h4>

          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs leading-5 text-gray-300"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: project.accent }}
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div className="mt-5">
          <div className="mb-2.5 flex items-center gap-2">
            <Layers3 size={13} className="text-white/45" />
            <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/65">
              Tech Stack
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded border border-white/8 bg-[#1D2124] px-2 py-1 text-[10px] font-medium text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-5 flex gap-2.5 border-t border-white/8 pt-5 mt-5.">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-white px-2 py-2.5 text-xs font-bold text-[#171A1C] transition-colors hover:bg-gray-200"
          >
            Live Demo
            <ExternalLink size={13} />
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-white/15 bg-[#1D2124] px-2 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/30 hover:bg-[#30363A]"
          >
            <FaGithub size={15} />
            GitHub
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#151719] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="pointer-events-none absolute -left-37.5 top-40 h-80 w-80 rounded-full bg-blue-500/4 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-20 -right-37.5 h-80 w-80 rounded-full bg-purple-500/4 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/6 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-orange-400">
            <Sparkles size={13} />
            MY WORK
          </span>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Featured{" "}
            <span className="bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
            A selection of full-stack applications and AI-powered solutions
            built to solve real-world problems.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-white/15" />
            <span className="text-[10px] font-semibold tracking-[0.2em] text-white/40">
              06 SELECTED PROJECTS
            </span>
            <span className="h-px w-8 bg-white/15" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
