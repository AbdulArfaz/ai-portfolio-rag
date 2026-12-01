import { useState } from "react";
import { Menu, X, ArrowUpRight, Code2 } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="relative z-50 w-full px-5 pt-7 sm:px-8 lg:px-16">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-7">
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#a9bedc]/25 bg-[#a9bedc]/[0.08] transition-all duration-300 group-hover:border-[#a9bedc]/60 group-hover:bg-[#a9bedc]/15">
            <Code2 size={23} className="text-[#a9bedc]" />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Arfaz<span className="text-[#a9bedc]">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 lg:flex xl:gap-10">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative py-2 text-[16px] font-semibold tracking-wide text-gray-300 transition-colors duration-300 hover:text-white"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#a9bedc] shadow-[0_0_10px_rgba(169,190,220,0.7)] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-xl border border-[#a9bedc]/30 bg-[#a9bedc]/10 px-5 py-3.5 text-[15px] font-bold tracking-wide text-[#dce8f8] transition-all duration-300 hover:border-[#a9bedc]/60 hover:bg-[#a9bedc] hover:text-[#151719] lg:inline-flex"
        >
          Let's Talk
          <ArrowUpRight size={18} />
        </a>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-all hover:border-[#a9bedc]/50 hover:bg-white/10 lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="mt-4 rounded-2xl border border-white/10 bg-[#202426]/90 p-5 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3.5 text-base font-semibold tracking-wide text-gray-300 transition-all hover:bg-white/[0.07] hover:text-white"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#a9bedc]/30 bg-[#a9bedc]/10 px-5 py-4 font-bold text-[#dce8f8]"
            >
              Let's Talk <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
