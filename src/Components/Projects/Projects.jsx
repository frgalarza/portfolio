import Project from '../Project/Project';
import { FaGithub } from 'react-icons/fa';

const Projects = ({ projects }) => {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-midnight border-t border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Encabezado de sección */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-sky-400 text-sm">
              {'// 02. projects'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
              Mis Proyectos
            </h2>
            <p className="text-slate-400 text-base max-w-2xl">
              Algunos de los sistemas y aplicaciones que fui construyendo (donde
              sobrevivieron más líneas de código que bugs en producción).
            </p>
          </div>

          <a
            href="https://github.com/frgalarza"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-lg bg-navy border border-slate-700/80 hover:border-sky-400 text-slate-300 hover:text-sky-400 font-mono text-xs sm:text-sm transition"
          >
            <FaGithub size={16} />
            <span>Más en GitHub →</span>
          </a>
        </div>

        {/* Grilla de proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Project key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;