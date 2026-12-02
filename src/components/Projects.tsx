import Link from "next/link";
import ProjectCarousel from "./ProjectCarousel";
import Section from "./SectionHeading";
import ProjectLinks from "./ProjectLinks";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <Section id="projetos" title="Projetos">
      <div className="space-y-20 md:space-y-28">
        {projects.map((project, i) => (
          <article key={project.slug} aria-labelledby={`p-${project.slug}`}>
            <div className="mb-6 max-w-[42rem]">
              <h3
                id={`p-${project.slug}`}
                className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl"
              >
                <Link
                  href={`/projetos/${project.slug}`}
                  className="transition-colors hover:text-stamp"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-4 text-lg leading-relaxed">{project.description}</p>
            </div>

            <ProjectCarousel
              media={project.media}
              title={project.title}
              priority={i === 0}
            />

            <p className="mt-5 max-w-[42rem] text-sm leading-relaxed text-fade">
              {project.tech.join(", ")}
            </p>

            <ProjectLinks project={project} showDetail className="mt-5" />
          </article>
        ))}
      </div>
    </Section>
  );
}
