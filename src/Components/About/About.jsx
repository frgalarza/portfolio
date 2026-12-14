import { Code2, Server, Heart } from 'lucide-react';

const About = () => {
  return (
    <section
      id="about"
      className="relative py-20 px-6 bg-midnight border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Columna izquierda: Archivo franco.json estilo IDE */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="rounded-2xl bg-navy border border-sky-400/20 shadow-2xl overflow-hidden">
            {/* Barra superior del editor */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded border border-sky-400/20">
                <Code2 size={13} />
                <span>franco.json</span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">JSON</span>
            </div>

            {/* Contenido JSON con números de línea */}
            <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto bg-[#0d1424]">
              <div className="flex gap-4">
                <div className="select-none text-slate-600 text-right">
                  {Array.from({ length: 11 }, (_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>

                <pre className="text-slate-300">
                  <code>
                    <span className="text-slate-400">{'{'}</span>
                    {'\n  '}
                    <span className="text-sky-400">"nombre"</span>:{' '}
                    <span className="text-emerald-400">"Franco Galarza"</span>,
                    {'\n  '}
                    <span className="text-sky-400">"foco"</span>:{' '}
                    <span className="text-emerald-400">"Backend &amp; Full Stack"</span>,
                    {'\n  '}
                    <span className="text-sky-400">"carrera"</span>:{' '}
                    <span className="text-emerald-400">"Ingeniería en Sistemas"</span>,
                    {'\n  '}
                    <span className="text-sky-400">"combustible"</span>:{' '}
                    <span className="text-amber-300">"Mate amargo"</span>,
                    {'\n  '}
                    <span className="text-sky-400">"superpoder"</span>:{' '}
                    <span className="text-amber-300">"Leer stack traces a las 3 AM"</span>,
                    {'\n  '}
                    <span className="text-sky-400">"debilidad"</span>:{' '}
                    <span className="text-amber-300">"Centrar un div sin googlear"</span>,
                    {'\n  '}
                    <span className="text-sky-400">"cafeEnSangre"</span>:{' '}
                    <span className="text-purple-400">null</span>,
                    {'\n  '}
                    <span className="text-sky-400">"listoParaSumar"</span>:{' '}
                    <span className="text-purple-400">true</span>
                    {'\n'}
                    <span className="text-slate-400">{'}'}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Columna derecha: Historia y Objetivos */}
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-sky-400 text-sm">
              {'// 01. about_me'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
              Sobre Mí
            </h2>
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Soy <span className="text-sky-400 font-semibold">Desarrollador Full Stack</span>{' '}
            con fuerte inclinación al <span className="text-sky-400 font-semibold">Backend</span>{' '}
            y estudiante de Ingeniería en Sistemas. Desde chico supe que quería vivir de la
            tecnología, lo que me llevó a meterme de lleno en el desarrollo de software: un
            mundo donde siempre hay un problema nuevo para resolver (y algún bug escondido
            esperando que le pongas un <code className="text-sky-300 bg-navy px-1.5 py-0.5 rounded text-sm">console.log</code>).
          </p>

          {/* Subsección Objetivos en dos bloques */}
          <div className="pt-2 space-y-4">
            <h3 className="font-mono text-lg font-semibold text-slate-100 flex items-center gap-2">
              <span className="text-sky-400">#</span> Objetivos
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Objetivo Profesional */}
              <div className="p-5 rounded-xl bg-navy border border-slate-800 hover:border-sky-400/30 transition">
                <div className="flex items-center gap-2.5 text-sky-400 font-mono text-sm font-semibold mb-2">
                  <Server size={18} />
                  <span>Meta Profesional</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Especializarme en desarrollo backend, arquitecturas escalables y formar parte
                  de un equipo con buena onda donde pueda aportar valor y aprender todos los días.
                </p>
              </div>

              {/* Objetivo Personal */}
              <div className="p-5 rounded-xl bg-navy border border-slate-800 hover:border-sky-400/30 transition">
                <div className="flex items-center gap-2.5 text-sky-400 font-mono text-sm font-semibold mb-2">
                  <Heart size={18} />
                  <span>Meta Personal</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Vivir del desarrollo de software, construir mi propio proyecto de vida,
                  formar una familia y sustentarme haciendo todos los días lo que me apasiona.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;