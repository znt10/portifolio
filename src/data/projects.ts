export interface ProjectArchitectureSection {
  heading: string;
  body: string;
}

export type ProjectMedia =
  | {
      kind: "image";
      src: string;
      caption: string;
      /** largura e altura reais do arquivo, para o next/image */
      width: number;
      height: number;
    }
  | {
      kind: "video";
      src: string;
      poster: string;
      caption: string;
      /** duração em segundos */
      seconds: number;
    };

export interface Project {
  slug: string;
  title: string;
  /** o que o sistema faz, em poucas palavras, para o comprovante do topo */
  short: string;
  description: string;
  tech: string[];
  live?: string;
  github?: string;
  media: ProjectMedia[];
  overview: string;
  architecture: ProjectArchitectureSection[];
}

export const projects: Project[] = [
  {
    slug: "marcai",
    title: "Marcai",
    short: "agenda",
    description:
      "Agenda online para barbearias, já em uso por uma barbearia. Cada casa tem o próprio endereço, e o cliente marca sozinho pelo celular e recebe a confirmação no WhatsApp.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Django",
      "Celery",
      "PostgreSQL (RLS)",
      "Redis",
      "Docker",
    ],
    live: "https://teste.usemarcai.online",
    github: "https://github.com/znt10/Marcai",
    media: [
      {
        kind: "video",
        src: "/projects/marcai/videos/cliente.mp4",
        poster: "/projects/marcai/videos/cliente.jpg",
        caption: "O cliente escolhe barbeiro, serviço e horário pelo celular",
        seconds: 54,
      },
      {
        kind: "video",
        src: "/projects/marcai/videos/barbearia.mp4",
        poster: "/projects/marcai/videos/barbearia.jpg",
        caption: "A barbearia ganha um link e para de marcar horário pelo zap",
        seconds: 48,
      },
      {
        kind: "video",
        src: "/projects/marcai/videos/barbeiro.mp4",
        poster: "/projects/marcai/videos/barbeiro.jpg",
        caption: "O dia do barbeiro, horário por horário",
        seconds: 56,
      },
    ],
    overview:
      "Agenda para barbearias de bairro, já em uso por uma barbearia, servida como SaaS multi-tenant: cada casa entra no ar no próprio subdomínio, com vitrine pública, agenda por barbeiro e confirmação automática no WhatsApp do cliente.",
    architecture: [
      {
        heading: "Uma barbearia por subdomínio",
        body: "Cada casa é um tenant servido no próprio endereço. O isolamento não fica só na tela: é aplicado no Postgres com Row Level Security, então uma consulta que escape do filtro da aplicação ainda não alcança os dados de outra barbearia.",
      },
      {
        heading: "Front e back em processos separados",
        body: "Next.js 16 (App Router) cuida da vitrine pública e do painel; a API em Django + DRF cuida das regras. Os dois falam com o mesmo Postgres, mas só o backend cria e migra o schema — o contrato entre eles é HTTP, não o banco.",
      },
      {
        heading: "WhatsApp e tarefas assíncronas",
        body: "As mensagens saem pela Evolution API, orquestradas por Celery (worker e beat) com Redis como broker: confirmação na hora da marcação, lembrete entre 50 e 60 minutos antes do horário — uma vez só — e healthcheck da sessão do WhatsApp.",
      },
      {
        heading: "Papéis e sessão",
        body: "Plataforma, dono e barbeiro enxergam recortes diferentes, e a fronteira é aplicada na API, não no componente. A sessão é um JWT assinado com PyJWT do lado do Django e verificado com jose do lado do Next, com as senhas em argon2id — os dois lados leem o hash um do outro sem combinar nada.",
      },
    ],
  },
  {
    slug: "fechacaixa",
    title: "FechaCaixa",
    short: "caixa",
    description:
      "Fechamento de caixa para redes de lojas, em uso por três empresas. O celular da loja lança o turno sem login e a gerência confere, corrige e acompanha tudo pelo painel.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS 4",
      "Django REST Framework",
      "MySQL",
      "Docker",
    ],
    live: "https://fechacaixa.io",
    github: "https://github.com/znt10/FechaCaixa",
    media: [
      {
        kind: "video",
        src: "/projects/fechacaixa/videos/maior.mp4",
        poster: "/projects/fechacaixa/videos/maior.jpg",
        caption: "Por que eu criei o FechaCaixa para a loja da minha família",
        seconds: 61,
      },
      {
        kind: "video",
        src: "/projects/fechacaixa/videos/comprovantes.mp4",
        poster: "/projects/fechacaixa/videos/comprovantes.jpg",
        caption: "Gasto sem nota: o sistema lê o comprovante e lança sozinho",
        seconds: 31,
      },
      {
        kind: "video",
        src: "/projects/fechacaixa/videos/custos-fixos.mp4",
        poster: "/projects/fechacaixa/videos/custos-fixos.jpg",
        caption: "Aluguel, luz e internet: o que falta pagar no mês",
        seconds: 45,
      },
      {
        kind: "video",
        src: "/projects/fechacaixa/videos/empresa.mp4",
        poster: "/projects/fechacaixa/videos/empresa.jpg",
        caption: "Lojas, perguntas e equipe montadas em um minuto",
        seconds: 60,
      },
      {
        kind: "video",
        src: "/projects/fechacaixa/videos/instalar.mp4",
        poster: "/projects/fechacaixa/videos/instalar.jpg",
        caption: "Instalando o FechaCaixa no celular da loja",
        seconds: 52,
      },
    ],
    overview:
      "Sistema de fechamento de caixa para empresas com várias lojas, usado hoje por três empresas. Resolve o problema em duas metades propositalmente diferentes: um formulário de balcão, rápido e sem login, e um painel de gestão com conferência, saídas, gráficos e notas fiscais.",
    architecture: [
      {
        heading: "Duas metades, um só sistema",
        body: "O formulário roda no celular da loja e não tem login: o aparelho digita uma vez o código de acesso da empresa e dali em diante só lança o caixa do turno, instalável como PWA. O painel é da gerência e tem login. Separar os dois evita pedir senha a quem está com a máquina na mão.",
      },
      {
        heading: "Sessão em cookie HTTP-only",
        body: "A autenticação usa JWT guardado em cookie HTTP-only definido pelo backend — o token nunca vai no corpo da resposta nem passa pelo JavaScript. A empresa do aparelho vem sempre do cookie, nunca de um parâmetro na URL, que era justamente o que permitia ler as lojas de outra empresa.",
      },
      {
        heading: "Dados do servidor no cliente",
        body: "TanStack Query com persistência cuida do cache e da sincronia dos dados do servidor, e o Zustand guarda só o estado local de sessão. A divisão mantém o painel utilizável em conexão ruim de loja, sem duplicar o estado do servidor num store global.",
      },
      {
        heading: "Notas fiscais e relatórios",
        body: "Os XMLs das compras sobem em lote e viram gastos classificados por loja e categoria. A API em Django REST sobre MySQL exporta o período em planilha e PDF, e o ambiente inteiro sobe por Docker Compose, que aplica migrations, cria os grupos de acesso e o admin no boot.",
      },
    ],
  },
  {
    slug: "cracha",
    title: "Crachá",
    short: "RH",
    description:
      "Sistema de RH para empresas com várias lojas, já em uso por uma empresa. Substitui a planilha de 23 abas: avisa antes de vencer experiência, férias e exame médico, e guarda a ficha de cada funcionário num lugar só.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Django REST Framework",
      "MySQL",
      "Celery",
      "Docker",
    ],
    media: [
      {
        kind: "video",
        src: "/projects/cracha/videos/teaser.mp4",
        poster: "/projects/cracha/videos/teaser.jpg",
        caption: "Da planilha bagunçada ao painel: o Crachá em 30 segundos",
        seconds: 29,
      },
      {
        kind: "image",
        src: "/projects/cracha/inicio.webp",
        caption: "Painel do RH: equipe, admissões, aniversariantes e avisos",
        width: 585,
        height: 1040,
      },
      {
        kind: "image",
        src: "/projects/cracha/ferias.webp",
        caption: "Férias: quem tem período vencido ou vencendo aparece primeiro",
        width: 585,
        height: 1040,
      },
      {
        kind: "image",
        src: "/projects/cracha/asos.webp",
        caption: "ASO: exames vencidos, vencendo em 30 dias e em dia",
        width: 585,
        height: 1040,
      },
      {
        kind: "image",
        src: "/projects/cracha/ficha.webp",
        caption: "Ficha do colaborador, com tempo de empresa e contrato",
        width: 585,
        height: 1040,
      },
      {
        kind: "image",
        src: "/projects/cracha/colaboradores.webp",
        caption: "Lista de colaboradores com filtro por loja, cargo e situação",
        width: 585,
        height: 1040,
      },
    ],
    overview:
      "RH para quem ainda controla a equipe numa planilha, já em uso por uma empresa: lojas, cargos, contrato de experiência, férias, exame médico (ASO), uniformes e desligamentos, com os prazos calculados pelo sistema em vez de digitados.",
    architecture: [
      {
        heading: "Os prazos são calculados, não digitados",
        body: "Experiência de 45 + 45 dias, férias com 12 meses para gozar, ASO renovado a cada 12 meses, aviso prévio e prazo de pagamento do desligamento: tudo sai das datas da ficha. O painel só lista o que já venceu ou vai vencer, com antecedência diferente para cada regra.",
      },
      {
        heading: "Uma empresa não vê a outra",
        body: "Cada empresa cliente é uma conta, e todo modelo novo herda um mixin de escopo: quem lê vê só a própria conta, e quem cria nunca escolhe a conta pelo corpo da requisição — ela vem do login. Assim, cadastrar na minha empresa não vira cadastrar na do vizinho.",
      },
      {
        heading: "Desligar nunca apaga",
        body: "O funcionário desligado sai das listas e dos avisos, mas fica no arquivo com todo o histórico: férias, exames, uniformes que faltam devolver. CPF e dados bancários aparecem mascarados para quem não é do RH.",
      },
      {
        heading: "Base reaproveitada e testada",
        body: "Login com JWT em cookie HTTP-only, cargos, limite por IP, recuperação de senha, Docker e deploy no Coolify vêm de uma base que eu extraí do FechaCaixa e do Unistock, já testada em produção. O Crachá só precisou escrever a regra de RH.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function videoCount(project: Project) {
  return project.media.filter((m) => m.kind === "video").length;
}
