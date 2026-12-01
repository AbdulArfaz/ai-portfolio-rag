import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Sparkles,
  BrainCircuit,
  Code2,
  Layers3,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import profileImage from "../assets/profile.jpeg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#151719] px-6 pb-24 pt-18 text-white sm:px-10 lg:px-16"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-500/[0.07] blur-[130px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-purple-500/[0.06] blur-[120px]" />

      {/* Charcoal Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
      linear-gradient(to right, #737373 1px, transparent 1px),
      linear-gradient(to bottom, #737373 1px, transparent 1px)
    `,
          backgroundSize: "55px 55px",
          maskImage: "linear-gradient(to bottom, black, transparent 90%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-20 md:grid-cols-2 lg:gap-24">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          {/* Availability Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-gray-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Opportunities
          </div>

          <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-[#9bb6d8]">
            <Sparkles size={16} />
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
            ABDUL
            <br />
            <span className="text-[#a9bedc]">ARFAZ.</span>
          </h1>

          <h2 className="mt-8 text-xl font-semibold text-gray-200 sm:text-2xl">
            Full Stack MERN Developer
          </h2>

          <p className="mt-4 text-lg italic text-[#a9bedc]">
            Building intelligent digital experiences.
          </p>

          <p className="mt-5 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
            I build modern web applications and AI-powered solutions using the
            MERN stack. Passionate about Generative AI, RAG systems, and
            creating useful digital products.
          </p>

          {/* Location */}
          <div className="mt-6 flex items-center gap-2 text-sm text-gray-400">
            <MapPin size={17} className="text-[#9bb6d8]" />
            India
          </div>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-xl bg-[#e8edf5] px-6 py-4 font-semibold text-[#111318] transition-all duration-300 hover:-translate-y-1 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a9bedc] active:translate-y-0"
            >
              Explore Projects
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-xl border border-white/15 px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a9bedc] active:translate-y-0"
            >
              Contact Me
              <ArrowUpRight size={19} />
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex items-center gap-4">
            <a
              href="https://github.com/AbdulArfaz"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-gray-300 transition-all hover:bg-white hover:text-black"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/abdul-arfaz-36344a255/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-gray-300 transition-all hover:bg-[#0A66C2] hover:text-white"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </motion.div>

        {/* RIGHT PROFILE AND 3D OBJECTS */}
        <div className="relative mx-auto w-full max-w-[390px] [perspective:1200px] md:ml-auto">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            whileHover={{
              rotateY: 4,
              rotateX: -3,
              scale: 1.02,
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative z-10"
          >
            <div className="absolute -inset-3 rounded-3xl border border-white/10" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#222629] shadow-2xl">
              <img
                src={profileImage}
                alt="Abdul Arfaz - Full Stack MERN Developer"
                className="h-full w-full object-cover object-top"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#151719]/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6">
                <p className="text-sm text-gray-300">Developer Portfolio</p>
                <p className="mt-1 text-xl font-bold text-white">
                  Building the Future.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 3D OBJECT 1 - MERN */}
          <motion.div
            animate={{
              x: [0, -12, 5, 0],
              y: [0, -18, 8, 0],
              rotateX: [0, 12, -8, 0],
              rotateY: [0, -18, 12, 0],
              rotateZ: [0, -5, 5, 0],
              borderColor: ["#60a5fa", "#a78bfa", "#34d399", "#60a5fa"],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="absolute -left-7 top-[12%] z-20 hidden rounded-xl border bg-[#222629]/95 px-3 py-2.5 shadow-2xl backdrop-blur-xl sm:block"
          >
            <div className="flex items-center gap-2.5">
              <Code2 size={19} className="text-blue-400" />
              <div>
                <p className="text-xs font-bold text-white">MERN Stack</p>
                <p className="text-[10px] text-gray-400">Full Stack</p>
              </div>
            </div>
          </motion.div>

          {/* 3D OBJECT 2 - AI */}
          <motion.div
            animate={{
              x: [0, 12, -5, 0],
              y: [0, 15, -10, 0],
              rotateX: [0, -12, 8, 0],
              rotateY: [0, 18, -12, 0],
              rotateZ: [0, 6, -5, 0],
              borderColor: ["#a78bfa", "#34d399", "#60a5fa", "#a78bfa"],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="absolute -right-6 top-[42%] z-20 hidden rounded-xl border bg-[#222629]/95 px-3 py-2.5 shadow-2xl backdrop-blur-xl sm:block"
          >
            <div className="flex items-center gap-2.5">
              <BrainCircuit size={19} className="text-purple-400" />
              <div>
                <p className="text-xs font-bold text-white">Generative AI</p>
                <p className="text-[10px] text-gray-400">RAG Systems</p>
              </div>
            </div>
          </motion.div>

          {/* 3D OBJECT 3 - WEB APPS */}
          <motion.div
            animate={{
              x: [0, -8, 10, 0],
              y: [0, 12, -16, 0],
              rotateX: [0, 10, -10, 0],
              rotateY: [0, -12, 15, 0],
              rotateZ: [0, 5, -5, 0],
              borderColor: ["#34d399", "#60a5fa", "#a78bfa", "#34d399"],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="absolute -bottom-5 left-[25%] z-20 hidden rounded-xl border bg-[#222629]/95 px-3 py-2.5 shadow-2xl backdrop-blur-xl sm:block"
          >
            <div className="flex items-center gap-2.5">
              <Layers3 size={19} className="text-emerald-400" />
              <div>
                <p className="text-xs font-bold text-white">Web Apps</p>
                <p className="text-[10px] text-gray-400">Modern Solutions</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="relative mx-auto mt-24 flex w-fit items-center gap-3 text-xs uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-white"
      >
        Scroll to explore
        <ArrowDown size={15} className="animate-bounce" />
      </a>
    </section>
  );
};

export default Hero;
