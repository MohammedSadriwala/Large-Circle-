import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const SideNav = () => {
  const [open, setOpen] = useState(false);

  const handleClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-md bg-card shadow-md active:scale-95 transition-transform"
        aria-label="Toggle menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-foreground/20 z-30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Nav */}
      <nav
        className={`fixed top-0 left-0 h-full z-40 bg-[#050508]/80 backdrop-blur-3xl border-r border-white/5 shadow-[20px_0_50px_rgba(0,0,0,0.5)] flex flex-col justify-center py-12 transition-transform duration-700 ease-out
          w-[var(--nav-width)]
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        <div className="flex flex-col h-full justify-center">
          <h2 className="font-serif text-3xl font-black tracking-tighter uppercase mb-24 px-8 text-white">
            Agency.
          </h2>
          <ul className="space-y-6 px-4">
            {navItems.map((item) => (
              <li key={item.href} className="group flex items-center gap-4 cursor-pointer" onClick={() => handleClick(item.href)}>
                <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 group-hover:shadow-[0_0_10px_rgba(0,255,128,1)] transition-all duration-500 scale-0 group-hover:scale-100"></div>
                <button
                  className="text-left text-xs font-light tracking-[0.3em] uppercase text-gray-500 group-hover:text-white transition-colors duration-500"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-[10px] uppercase tracking-wider text-gray-600 px-8">
          © 2026 Agency.
        </p>
      </nav>
    </>
  );
};

export default SideNav;
