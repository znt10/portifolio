import Section from "./SectionHeading";

const groups = [
  {
    title: "Back-end",
    items: ["Python", "Django", "Django REST Framework", "Celery e Redis", "JWT em cookie HTTP-only", "Swagger / OpenAPI"],
  },
  {
    title: "Front-end",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "PWA"],
  },
  {
    title: "Dados",
    items: ["PostgreSQL, com Row Level Security", "MySQL", "MongoDB", "Modelagem relacional"],
  },
  {
    title: "Infra e rotina",
    items: ["Docker e Docker Compose", "VPS Linux com Coolify", "Vercel e Railway", "Git e GitHub", "Figma"],
  },
];

export default function Skills() {
  return (
    <Section id="tecnologias" title="Tecnologias">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="border-b border-rule pb-2 font-semibold">{group.title}</h3>
            <ul className="mt-3 space-y-1.5 leading-relaxed">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
