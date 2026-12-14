import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { Terminal, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy/70 border-t border-slate-800/80 text-slate-400 px-6 py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Fila superior: Marca, frase divertida y redes */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-base font-semibold text-slate-100">
              <Terminal size={18} className="text-sky-400" />
              <span>
                franco<span className="text-sky-400">@dev</span>:~$
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              Hecho con React, Tailwind, mucho mate y 0 warnings en consola{' '}
              <span className="font-mono text-sky-400/90">(guiño, guiño)</span>.
            </p>
          </div>

          {/* Redes sociales */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/frgalarza"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-lg bg-midnight border border-slate-800 hover:border-sky-400 text-slate-300 hover:text-sky-400 transition"
            >
              <FaGithub size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/franco-galarza-917923268/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-lg bg-midnight border border-slate-800 hover:border-sky-400 text-slate-300 hover:text-sky-400 transition"
            >
              <FaLinkedinIn size={19} />
            </a>

            <a
              href="https://instagram.com/franco_galarza3"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2.5 rounded-lg bg-midnight border border-slate-800 hover:border-sky-400 text-slate-300 hover:text-sky-400 transition"
            >
              <FaInstagram size={19} />
            </a>
          </div>
        </div>

        {/* Fila inferior: Copyright, email y volver arriba */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Franco Galarza. Todos los derechos reservados.</p>

          <a
            href="mailto:francig4444@gmail.com"
            className="text-slate-400 hover:text-sky-400 transition"
          >
            francig4444@gmail.com
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-sky-400 transition"
          >
            <span>cd ~</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;