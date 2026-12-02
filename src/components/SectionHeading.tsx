interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

/**
 * Seção em duas colunas, como um livro-caixa: o título na margem
 * esquerda, o conteúdo à direita. No celular, o título vai em cima.
 */
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="mx-auto max-w-6xl border-t border-rule px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
        <h2
          id={`${id}-titulo`}
          className="text-2xl font-semibold tracking-[-0.01em] md:col-span-3 md:sticky md:top-24 md:self-start"
        >
          {title}
        </h2>
        <div className="min-w-0 md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
