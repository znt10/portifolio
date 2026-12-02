import Section from "./SectionHeading";

const education = [
  {
    degree: "Análise e Desenvolvimento de Sistemas",
    institution: "UNIFIP, Centro Universitário de Patos",
    period: "2024 a 2026",
  },
  {
    degree: "Ensino médio",
    institution: "FERA Colégio e Curso, Patos",
    period: "2021 a 2023",
  },
];

export default function Education() {
  return (
    <Section id="formacao" title="Formação">
      <ul className="max-w-[42rem] divide-y divide-rule">
        {education.map((edu) => (
          <li
            key={edu.degree}
            className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 first:pt-0"
          >
            <div>
              <h3 className="font-semibold">{edu.degree}</h3>
              <p className="text-fade">{edu.institution}</p>
            </div>
            <p className="text-fade tabular-nums">{edu.period}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
