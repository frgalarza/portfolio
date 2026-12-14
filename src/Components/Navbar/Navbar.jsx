import { useState } from 'react';
import { Terminal, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'inicio', href: 'banner' },
  { label: 'sobre-mi', href: 'about' },
  { label: 'proyectos', href: 'projects' },
  { label: 'stack', href: 'skills' },
  { label: 'contacto', href: 'contact' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navbar = document.querySelector('nav');
      const navbarHeight = navbar ? navbar.offsetHeight : 64;
      const targetOffset = targetElement.offsetTop - navbarHeight;

      window.scrollTo({
        top: targetOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-midnight/80 backdrop-blur-md border-b border-sky-400/15">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand estilo terminal */}
        <a
          href="#banner"
          onClick={(e) => handleScroll(e, 'banner')}
          className="flex items-center gap-2 font-mono text-sm md:text-base font-semibold text-slate-100 hover:text-sky-400 transition group"
        >
          <Terminal size={18} className="text-sky-400 group-hover:rotate-6 transition-transform" />
          <span>
            franco<span className="text-sky-400">@dev</span>:~$
          </span>
          <span className="w-2 h-4 bg-sky-400/80 animate-pulse inline-block" />
        </a>

        {/* Links Desktop */}
        <ul className="hidden md:flex items-center gap-8 font-mono text-sm">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={`#${link.href}`}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-slate-300 hover:text-sky-400 transition relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-sky-400 hover:after:w-full after:transition-all"
              >
                <span className="text-sky-400/70">./</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Badge de estado (guiño backend) + Botón Mobile */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-navy border border-sky-400/20 font-mono text-xs text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>status: 200 OK</span>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-sky-400 hover:bg-navy transition"
            aria-label="Abrir menú"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menú desplegable Mobile */}
      {menuOpen && (
        <div className="md:hidden bg-navy border-b border-sky-400/15 px-6 py-4">
          <ul className="flex flex-col gap-4 font-mono text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={`#${link.href}`}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="block text-slate-300 hover:text-sky-400 transition"
                >
                  <span className="text-sky-400/70">./</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;