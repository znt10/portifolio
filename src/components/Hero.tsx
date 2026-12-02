import Image from "next/image";
import { projects, videoCount } from "@/data/projects";

const totalVideos = projects.reduce((n, p) => n + videoCount(p), 0);

function Line({
  item,
  value,
  marked = false,
}: {
  item: string;
  value: string;
  marked?: boolean;
}) {
  return (
    <div className="flex items-end">
      <span>{item}</span>
      <span className="leader" aria-hidden="true" />
      <span className={`text-right ${marked ? "marker" : ""}`}>{value}</span>
    </div>
  );
}

function Cut() {
  return (
    <div
      aria-hidden="true"
      className="my-3 border-t border-dashed border-ink/35"
    />
  );
}

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-28 sm:px-8 md:pt-36 lg:grid-cols-12 lg:gap-10 lg:pb-28">
      <div className="lg:col-span-7">
        <Image
          src="/foto.jpg"
          alt="Foto de José Cicero"
          width={88}
          height={88}
          priority
          className="mb-8 h-[88px] w-[88px] rounded-[3px] object-cover grayscale-[35%]"
        />
        <h1 className="text-[clamp(3rem,8.4vw,6.75rem)] font-extrabold leading-[0.88] tracking-[-0.035em]">
          José Cicero
          <span className="block text-fade">Da Silva Neto</span>
        </h1>
        <p className="mt-8 max-w-[34rem] text-lg leading-relaxed sm:text-xl">
          Desenvolvedor full stack júnior. Faço sistemas para o comércio que
          ainda roda no papel: agenda de barbearia, fechamento de caixa e RH de
          loja. Django no back, Next.js no front, do banco ao deploy.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href="#projetos"
            className="rounded-[3px] bg-stamp px-6 py-3.5 font-semibold text-slip transition-colors hover:bg-stamp-deep"
          >
            Ver os projetos
          </a>
          <a
            href="/curriculo.pdf"
            download
            className="font-semibold underline decoration-rule decoration-2 underline-offset-[6px] transition-colors hover:decoration-stamp"
          >
            Baixar currículo (PDF)
          </a>
          <a
            href="#contato"
            className="font-semibold underline decoration-rule decoration-2 underline-offset-[6px] transition-colors hover:decoration-stamp"
          >
            Falar comigo
          </a>
        </div>
      </div>

      {/* O comprovante: o resumo da carreira impresso como um fechamento de caixa */}
      <div className="relative mx-auto w-full max-w-[22rem] lg:col-span-5 lg:mr-0">
        <figure
          aria-label="Resumo em forma de comprovante de fechamento de caixa"
          className="slip relative rotate-[1.5deg] px-6 py-8 font-mono text-[13px] leading-[1.75] text-ink shadow-[0_30px_50px_-30px_rgba(27,31,29,.5)]"
        >
          <div className="text-center">
            <p className="font-medium tracking-[0.12em]">FECHAMENTO DE CAIXA</p>
            <p>José Cicero Da Silva Neto</p>
            <p className="text-fade">dev full stack júnior</p>
            <p className="text-fade">São Mamede, PB</p>
          </div>
          <Cut />
          <p className="font-medium">SISTEMAS</p>
          {projects.map((p) => (
            <Line key={p.slug} item={p.title} value={p.short} />
          ))}
          <Cut />
          <Line item="FechaCaixa em uso" value="3 empresas" marked />
          <Line item="Marcai em uso" value="1 barbearia" marked />
          <Line item="Crachá em uso" value="1 empresa" marked />
          <Line item="Estágio full stack" value="UNIFIP" />
          <Line item="Vídeos de produto" value={String(totalVideos)} />
          <Cut />
          <div className="flex items-baseline justify-between font-medium">
            <span>DISPONÍVEL</span>
            <span className="marker">remoto ou mudança</span>
          </div>
          <div aria-hidden="true" className="mt-3 border-t-[3px] border-double border-ink/50" />
          <p className="mt-3 text-center text-fade">obrigado pela visita</p>
        </figure>
        <span
          aria-hidden="true"
          className="stamp pointer-events-none absolute bottom-2 right-1 rounded-[6px] font-mono border-[3px] border-stamp px-3 py-1 text-[22px] font-medium tracking-[0.14em] text-stamp mix-blend-multiply outline outline-1 outline-offset-2 outline-stamp"
        >
          CONFERIDO
        </span>
      </div>
    </section>
  );
}
