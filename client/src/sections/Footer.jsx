import { motion } from "motion/react";
import {
  ArrowUpRight,
  ArrowUp,
  Heart,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#111416] px-5 pt-16 sm:px-8 lg:px-16">

  
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-blue-500/8 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

   
        <div className="grid gap-12 border-b border-white/8 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <a
              href="#home"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-400/30 bg-linear-to-br from-orange-400/20 to-orange-600/5 text-xl font-extrabold text-orange-400">
                AA.
              </span>

              <span className="text-xl font-extrabold tracking-tight text-white">
                Abdul Arfaz
              </span>
            </a>

            <h3 className="mt-7 max-w-sm text-2xl font-extrabold leading-snug text-white">
              Building digital experiences with{" "}
              <span className="text-orange-400">
                code & AI.
              </span>
            </h3>

            <p className="mt-4 max-w-sm text-sm font-medium leading-7 text-gray-400">
              Full Stack MERN Developer focused on creating
              modern web applications and AI-powered solutions.
            </p>

          
            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://github.com/AbdulArfaz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/4 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/40 hover:bg-orange-400/10 hover:text-orange-400"
              >
                <FaGithub size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/abdul-arfaz-36344a255/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/4 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-400/10 hover:text-blue-400"
              >
                <FaLinkedin size={19} />
              </a>
            </div>
          </motion.div>

     
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="mb-7 text-sm font-extrabold uppercase tracking-[0.2em] text-white">
              Navigation
            </h4>

            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-orange-400"
                  >
                    {link.label}

                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

      
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="mb-7 text-sm font-extrabold uppercase tracking-[0.2em] text-white">
              What I Do
            </h4>

            <ul className="space-y-4">
              {[
                "Full Stack Development",
                "MERN Applications",
                "AI Integration",
                "RAG Systems",
                "Generative AI",
              ].map((item) => (
                <li
                  key={item}
                  className="text-sm font-medium text-gray-400 transition-colors hover:text-blue-400"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

   
        <div className="flex flex-col items-center justify-between gap-5 py-7 sm:flex-row">

          <p className="text-center text-xs font-medium text-gray-500 sm:text-left">
            © {new Date().getFullYear()} Abdul Arfaz. All rights reserved.
          </p>


          <a
            href="#home"
            aria-label="Back to top"
            className="group flex items-center gap-2 text-xs font-bold text-gray-400 transition-colors hover:text-orange-400"
          >
            Back to top

            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/4 transition-all group-hover:border-orange-400/30 group-hover:bg-orange-400/10">
              <ArrowUp
                size={15}
                className="transition-transform group-hover:-translate-y-1"
              />
            </span>
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;