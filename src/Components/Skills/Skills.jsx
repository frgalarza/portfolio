import { Server, Layout, Terminal } from 'lucide-react';

const skillCategories = [
  {
    title: 'Backend & Bases de Datos',
    subtitle: 'Donde ocurre la verdadera magia',
    icon: Server,
    skills: [
      {
        name: 'Node.js',
        tag: 'Runtime',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
      },
      {
        name: 'NestJS',
        tag: 'Framework',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg',
      },
      {
        name: 'Java',
        tag: 'Backend / OOP',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
      },
      {
        name: 'Express',
        tag: 'Web Framework',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
        invert: true,
      },
      {
        name: 'PostgreSQL',
        tag: 'SQL Database',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
      },
      {
        name: 'Sequelize',
        tag: 'ORM',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sequelize/sequelize-original.svg',
      },
    ],
  },
  {
    title: 'Lenguajes & Frontend',
    subtitle: 'Para que la API no se vea en texto plano',
    icon: Layout,
    skills: [
      {
        name: 'TypeScript',
        tag: 'Typed JS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
      },
      {
        name: 'JavaScript',
        tag: 'ES6+',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
      },
      {
        name: 'React.js',
        tag: 'UI Library',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
      },
      {
        name: 'Next.js',
        tag: 'React Framework',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
        invert: true,
      },
      {
        name: 'Redux.js',
        tag: 'State',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg',
      },
      {
        name: 'Tailwind CSS',
        tag: 'Utility CSS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
      },
      {
        name: 'HTML5',
        tag: 'Markup',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
      },
      {
        name: 'CSS3',
        tag: 'Styles',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
      },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 px-6 bg-midnight border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Encabezado de sección */}
        <div className="space-y-2">
          <p className="font-mono text-sky-400 text-sm">
            {'// 03. tech_stack'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
            Stack &amp; Tecnologías
          </h2>
          <p className="text-slate-400 text-base max-w-2xl">
            Las herramientas con las que construyo proyectos todos los días (y
            cuya documentación juro que leo antes de tocar código).
          </p>
        </div>

        {/* Grilla de categorías */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {skillCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.title}
                className="rounded-2xl bg-navy border border-slate-800 hover:border-sky-400/30 p-6 sm:p-8 shadow-xl transition-colors"
              >
                {/* Header de la categoría */}
                <div className="flex items-start gap-3.5 pb-6 mb-6 border-b border-slate-800/80">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400">
                    <IconComponent size={22} />
                  </div>
                  <div>
                    <h3 className="font-mono text-lg font-semibold text-slate-100">
                      {category.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Lista de tecnologías */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-sky-400/40 hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <div className="w-10 h-10 rounded-lg bg-midnight/90 border border-slate-800 flex items-center justify-center p-2 shrink-0 group-hover:border-sky-400/30 transition">
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className={`w-full h-full object-contain ${
                            skill.invert ? 'invert' : ''
                          }`}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="font-mono text-sm font-semibold text-slate-100 group-hover:text-sky-400 transition-colors truncate">
                          {skill.name}
                        </p>
                        <span className="font-mono text-[11px] text-slate-400">
                          {skill.tag}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Nota estilo consola al pie */}
        <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-navy/60 border border-slate-800/80 font-mono text-xs sm:text-sm text-slate-400">
          <Terminal size={16} className="text-sky-400 shrink-0" />
          <span>
            <span className="text-sky-400">$</span> git commit -m{' '}
            <span className="text-emerald-400">
              "feat: siempre sumando nuevas tecnologías al stack"
            </span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Skills;