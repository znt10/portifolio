import Link from "next/link";
import type { Project } from "@/data/projects";

const linkClass =
  "font-semibold underline decoration-rule decoration-2 underline-offset-[6px] transition-colors hover:decoration-stamp";

export default function ProjectLinks({
  project,
  showDetail = false,
  className = "",
}: {
  project: Project;
  showDetail?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-x-7 gap-y-3 ${className}`}>
      {showDetail && (
        <Link href={`/projetos/${project.slug}`} className={linkClass}>
          Ver como foi feito
        </Link>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Abrir o site
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Código no GitHub
        </a>
      )}
      {!project.github && (
        <span className="text-sm text-fade">
          Código em repositório privado, mostro na entrevista
        </span>
      )}
    </div>
  );
}
