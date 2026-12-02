import Section from "./SectionHeading";

const responsibilities = [
  "Construí e documentei endpoints REST em Django REST Framework, com autenticação JWT e Swagger.",
  "Movi operações demoradas para Celery e Redis, liberando a resposta da API.",
  "Conteinerizei os ambientes de desenvolvimento e produção com Docker Compose.",
  "Desenvolvi o fluxo de aprovação de eventos, com permissões por perfil e verificação de conflito de agenda.",
  "Integrei frontend e backend, com validações e regras de negócio, sob revisão de desenvolvedores sênior.",
];

export default function Experience() {
  return (
    <Section id="experiencia" title="Experiência">
      <article className="max-w-[42rem]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-xl font-semibold">Estagiário full stack, UNIFIP</h3>
          <p className="text-fade tabular-nums">mar a mai de 2026</p>
        </div>
        <p className="mt-1 text-fade">
          SIGEVI, o sistema de gestão de eventos do Centro Universitário de Patos
        </p>
        <ul className="mt-6 space-y-3 leading-relaxed">
          {responsibilities.map((item) => (
            <li key={item} className="relative pl-5">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[0.7em] h-[2px] w-2.5 bg-stamp"
              />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-fade">
          Django, REST, JWT, Docker, Celery, Redis, Swagger
        </p>
      </article>
    </Section>
  );
}
