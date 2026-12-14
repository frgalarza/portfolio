import foto from './img/foto-perfil.png';
import { Terminal, Download, Coffee } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

const Banner = () => {
  return (
    <header
      id="banner"
      className="relative min-h-[calc(100vh-4rem)] bg-midnight text-slate-100 flex items-center overflow-hidden px-6 py-16 md:py-24"
    >
      {/* Fondo sutil estilo grilla técnica + resplandor azul */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Columna izquierda: Presentación y CTAs */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          {/* Badge superior */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy border border-sky-400/25 font-mono text-xs sm:text-sm text-sky-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>HTTP 200 OK • Listo para sumar a tu equipo</span>
          </div>

          {/* Títulos con estética de consola */}
          <div className="space-y-3">
            <p className="font-mono text-sky-400 text-sm sm:text-base flex items-center justify-center lg:justify-start gap-2">
              <Terminal size={18} />
              <span>$ whoami</span>
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-50">
              Hola, soy{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
                Franco
              </span>
            </h1>

            <h2 className="font-mono text-lg sm:text-2xl text-slate-300 font-medium">
              <span className="text-sky-400">&gt;</span> Backend &amp; Full Stack Developer
            </h2>
          </div>

          {/* Descripción con personalidad y humor */}
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Estudiante de Ingeniería en Sistemas y fanático de diseñar APIs sólidas,
            optimizar consultas y resolver bugs que yo mismo creé hace cinco minutos.
            Me tomo muy en serio el código limpio, las buenas arquitecturas y el mate;
            el resto lo charlamos con humor.
          </p>

          {/* Botones de acción */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
            <a
              href="https://drive.google.com/uc?export=download&id=1lkPDE9n0nxhXS2WeXAc84b9XBDBCd3OQ"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-semibold text-sm sm:text-base transition-all duration-200 shadow-lg shadow-sky-500/20 hover:-translate-y-0.5"
            >
              <Download size={18} />
              <span>GET /cv.pdf</span>
            </a>

            <a
              href="https://github.com/frgalarza"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub de Franco Galarza"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-navy border border-slate-700/80 hover:border-sky-400 text-slate-200 hover:text-sky-400 font-mono text-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              <FaGithub size={20} />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/franco-galarza-917923268/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn de Franco Galarza"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-navy border border-slate-700/80 hover:border-sky-400 text-slate-200 hover:text-sky-400 font-mono text-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              <FaLinkedinIn size={20} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Columna derecha: Foto enmarcada como ventana de editor */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative group max-w-xs sm:max-w-sm w-full">
            {/* Resplandor detrás de la tarjeta */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-sky-500/25 via-blue-600/20 to-indigo-500/25 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />

            {/* Tarjeta estilo ventana IDE */}
            <div className="relative rounded-2xl bg-navy border border-sky-400/20 shadow-2xl overflow-hidden">
              {/* Barra superior de ventana */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">
                  franco.profile.png
                </span>
                <span className="w-8" />
              </div>

              {/* Contenedor con fondo degradado azul para integrar el recorte PNG */}
              <div className="relative bg-gradient-to-b from-slate-900 via-[#0f1c34] to-sky-950/50 pt-6 px-4 flex justify-center">
                <img
                  src={foto}
                  alt="Franco Galarza"
                  className="w-64 sm:w-72 h-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>

              {/* Pie de ventana con detalle dev */}
              <div className="px-4 py-2.5 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between font-mono text-xs text-slate-400">
                <span className="text-sky-400">UTF-8</span>
                <span className="flex items-center gap-1.5">
                  <Coffee size={14} className="text-amber-400" />
                  <span>powered by mate</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Banner;