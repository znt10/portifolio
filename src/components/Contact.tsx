import Section from "./SectionHeading";

const linkClass =
  "font-semibold underline decoration-rule decoration-2 underline-offset-[6px] transition-colors hover:decoration-stamp";

export default function Contact() {
  return (
    <Section id="contato" title="Contato">
      <p className="max-w-[36rem] text-lg leading-relaxed">
        Tem uma vaga de júnior ou quer ver algum desses sistemas rodando?
        Me chame por e-mail ou WhatsApp.
      </p>
      <a
        href="mailto:joseneto970807@gmail.com"
        className="mt-8 inline-block break-all text-[clamp(1.5rem,4.2vw,2.75rem)] font-extrabold tracking-[-0.025em] underline decoration-stamp decoration-[3px] underline-offset-[10px] transition-colors hover:text-stamp"
      >
        joseneto970807@gmail.com
      </a>
      <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
        <a
          href="https://wa.me/5583982217869"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          WhatsApp (83) 98221-7869
        </a>
        <a
          href="https://www.linkedin.com/in/jose-cicero-neto/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/znt10"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          GitHub
        </a>
        <a href="/curriculo.pdf" download className={linkClass}>
          Currículo em PDF
        </a>
      </div>
      <p className="mt-8 text-fade">São Mamede, Paraíba. Aberto a remoto ou mudança.</p>
    </Section>
  );
}
