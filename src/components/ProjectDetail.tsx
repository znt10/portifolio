import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ProjectCarousel from "./ProjectCarousel";
import ProjectLinks from "./ProjectLinks";
import { projects, type Project } from "@/data/projects";

export default function ProjectDetail({ project }: { project: Project }) {
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-28 sm:px-8 md:pt-32">
        <Link
          href="/#projetos"
          className="text-fade underline decoration-rule underline-offset-4 transition-colors hover:text-ink"
        >
          Voltar aos projetos
        </Link>

        <header className="mt-8 max-w-[46rem]">
          <h1 className="text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.035em]">
            {project.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed">{project.overview}</p>
          <ProjectLinks project={project} className="mt-7" />
        </header>

        <div className="mt-12">
          <ProjectCarousel
            media={project.media}
            title={project.title}
            itemWidth="w-[min(72vw,280px)]"
            priority
          />
        </div>

        <section aria-labelledby="como-funciona" className="mt-20 grid gap-8 md:grid-cols-12 md:gap-10">
          <h2
            id="como-funciona"
            className="text-2xl font-semibold tracking-[-0.01em] md:col-span-3"
          >
            Como funciona por dentro
          </h2>
          <div className="space-y-10 md:col-span-9">
            {project.architecture.map((section) => (
              <div key={section.heading} className="max-w-[42rem]">
                <h3 className="text-xl font-semibold">{section.heading}</h3>
                <p className="mt-2 text-lg leading-relaxed">{section.body}</p>
              </div>
            ))}
            <p className="max-w-[42rem] border-t border-rule pt-6 text-fade">
              {project.tech.join(", ")}
            </p>
          </div>
        </section>

        <nav
          aria-label="Outros projetos"
          className="mt-20 grid gap-8 border-t border-rule pt-10 md:grid-cols-12 md:gap-10"
        >
          <h2 className="text-2xl font-semibold md:col-span-3">Outros projetos</h2>
          <ul className="flex flex-wrap gap-x-10 gap-y-4 md:col-span-9">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/projetos/${p.slug}`}
                  className="text-3xl font-extrabold tracking-[-0.03em] transition-colors hover:text-stamp"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </>
  );
}
