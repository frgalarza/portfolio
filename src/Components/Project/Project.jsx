import ImageCarousel from './ImageCarrousel/ImageCarrousel';
import { FaGithub } from 'react-icons/fa';
import { ExternalLink } from 'lucide-react';

const Project = ({ project }) => {
  // Convierte el string "JavaScript, React.js..." en un array limpio de tags
  const techList = Array.isArray(project.tech)
    ? project.tech
    : project.tech.split(',').map((item) => item.trim());

  // Genera un slug estilo ruta API a partir del nombre del proyecto
  const endpointSlug = project.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return (
    <article className="group flex flex-col rounded-2xl bg-navy border border-slate-800 hover:border-sky-400/40 shadow-xl hover:shadow-sky-500/10 transition-all duration-300 overflow-hidden">
      {/* Barra superior estilo endpoint HTTP */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 font-mono text-xs">
        <div className="flex items-center gap-2 truncate">
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
            GET
          </span>
          <span className="text-slate-400 truncate">/projects/{endpointSlug}</span>
        </div>

        <a
          href={project.githubLink}
          rel="noreferrer"
          target="_blank"
          aria-label={`Repositorio de ${project.name}`}
          className="text-slate-400 hover:text-sky-400 transition ml-2 shrink-0"
        >
          <FaGithub size={17} />
        </a>
      </div>

      {/* Carrusel de imágenes */}
      <ImageCarousel images={project.images} altPrefix={project.name} />

      {/* Cuerpo de la tarjeta */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-6">
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-slate-50 group-hover:text-sky-400 transition-colors">
            {project.name}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="space-y-4">
          {/* Badges de tecnologías */}
          <div className="flex flex-wrap gap-2">
            {techList.map((tech, index) => (
              <span
                key={index}
                className="px-2.5 py-1 rounded-md bg-sky-500/10 border border-sky-400/20 text-sky-300 font-mono text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Footer con links */}
          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
            <a
              href={project.githubLink}
              rel="noreferrer"
              target="_blank"
              className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-slate-300 hover:text-sky-400 transition"
            >
              <FaGithub size={16} />
              <span>Ver repositorio</span>
              <ExternalLink size={13} className="opacity-70" />
            </a>

            {/* Si en el futuro agregás "demoLink" en projects.json, aparece solo */}
            {project.demoLink && (
              <a
                href={project.demoLink}
                rel="noreferrer"
                target="_blank"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-400 hover:text-sky-300 transition"
              >
                <span>Live Demo</span>
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default Project;