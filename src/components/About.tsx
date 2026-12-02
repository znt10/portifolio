import Section from "./SectionHeading";

export default function About() {
  return (
    <Section id="sobre" title="Sobre">
      <div className="max-w-[40rem] space-y-5 text-lg leading-relaxed">
        <p>
          Sou formado em Análise e Desenvolvimento de Sistemas pela UNIFIP, em
          Patos. Comecei fazendo sistema para a loja da minha família: o
          FechaCaixa nasceu do monte de papel que sobrava no fim de cada turno, e
          hoje três empresas fecham o caixa com ele.
        </p>
        <p>
          Gosto de problema de balcão: quem usa está com pressa, com o celular na
          mão e sem paciência para senha. Por isso cuido tanto da regra no
          backend quanto da tela que a pessoa vê, e faço eu mesmo os vídeos que
          explicam cada sistema.
        </p>
        <p>
          Procuro uma vaga de desenvolvedor júnior, remota ou com mudança, para
          trabalhar em produto web com gente mais experiente revisando meu
          código.
        </p>
      </div>
    </Section>
  );
}
