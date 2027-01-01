import { siteConfig } from "@/src/config/site";

export type PostSlide = {
  src: string;
  alt: string;
  caption?: string;
};

export type PostDetailItem = {
  label: string;
  text: string;
};

export type PostItem = {
  id: string;
  title: string;
  category: string;
  featured?: boolean;
  summary: string;
  details?: PostDetailItem[];
  slides: PostSlide[];
  cta?: {
    label: string;
    href: string;
  };
};

export const posts: PostItem[] = [
  {
    id: "caso-asus-zenbook-alcool",
    title: "Caso Real — ASUS ZenBook: Álcool no notebook, queimou ou travou?",
    category: "Caso Real · Hardware",
    featured: true,
    summary:
      "Notebook chegou sem touchpad e sem áudio após limpeza com álcool ligado. Com diagnóstico técnico fora do Windows e análise do barramento I2C/ACPI, o equipamento foi recuperado sem formatar, sem perder arquivos e sem troca de peça.",
    details: [
      {
        label: "Suspeita inicial",
        text: "Limpeza com pano e álcool com o notebook ligado, deixando touchpad e áudio inoperantes.",
      },
      {
        label: "Prova fora do Windows",
        text: "Teste direto na BIOS e no WinRE comprovou que o touchpad respondia normalmente — hardware 100% íntegro.",
      },
      {
        label: "Investigação no PowerShell",
        text: "O barramento I2C/ACPI da placa respondia, mas sem nenhum dispositivo filho reconhecido na ponta.",
      },
      {
        label: "Solução segura",
        text: "Checagem prévia do BitLocker (para proteger os dados), limpeza de drivers conflitantes, atualização de BIOS/firmware ASUS e atualização para o Windows 11 26H2 sem formatar e sem perder arquivos — gerando economia real sem troca de peça desnecessária.",
      },
    ],
    slides: [
      {
        src: "/images/posts/caso-asus-zenbook-alcool/01-capa.webp",
        alt: "Capa do caso real ASUS ZenBook: Álcool no notebook, queimou ou travou?",
        caption: "Capa — Suspeita inicial após limpeza com álcool",
      },
      {
        src: "/images/posts/caso-asus-zenbook-alcool/02-hardware-integro.webp",
        alt: "Gerenciador de dispositivos e evidência de que o hardware do ASUS ZenBook estava 100% íntegro",
        caption: "Hardware 100% íntegro — comunicação travada no Windows 11",
      },
      {
        src: "/images/posts/caso-asus-zenbook-alcool/03-diagnostico-barramento-i2c.webp",
        alt: "Diagnóstico no barramento I2C e ACPI mostrando ausência do dispositivo filho na ponta",
        caption: "Diagnóstico no barramento I2C/ACPI",
      },
      {
        src: "/images/posts/caso-asus-zenbook-alcool/04-resolvido-sem-formatar.webp",
        alt: "Tela de atualizações com firmware ASUS e Windows 11 26H2 concluindo a recuperação sem formatar",
        caption: "Resolvido sem formatar — BitLocker verificado e firmware atualizado",
      },
    ],
  },
  {
    id: "pc-lento-upgrade-vs-maquina-nova",
    title: "PC lento nem sempre precisa ser trocado",
    category: "Hardware & Upgrade",
    summary:
      "Antes de comprar máquina nova, avaliar gargalo de hardware (SSD, memória, limpeza e otimização) devolve fôlego para trabalho em escritórios e uso pessoal.",
    slides: [
      {
        src: "/images/posts/pc-lento-upgrade-vs-maquina-nova.webp",
        alt: "Arte sobre upgrade de SSD, memória RAM e otimização antes de trocar o computador",
      },
    ],
  },
  {
    id: "internet-instavel-escritorio-wifi-rack",
    title: "Internet instável no escritório trava a equipe inteira",
    category: "Redes & Infraestrutura",
    summary:
      "Nem sempre a culpa é do plano de internet — cabeamento estruturado, organização de racks e Wi-Fi bem dimensionado reduzem quedas e facilitam o suporte.",
    slides: [
      {
        src: "/images/posts/internet-instavel-escritorio-wifi-rack.webp",
        alt: "Rack de rede organizado ilustrando como cabeamento estruturado e Wi-Fi bem dimensionado estabilizam o escritório",
      },
    ],
  },
  {
    id: "empresa-depende-so-do-instagram",
    title: "Sua empresa depende só do Instagram?",
    category: "Sites & Soluções",
    summary:
      "Rede social é vitrine alugada sujeita a algoritmo e bloqueios; um site institucional enxuto, rápido e responsivo organiza serviços, portfólio e contato com credibilidade no Google.",
    slides: [
      {
        src: "/images/posts/empresa-depende-so-do-instagram/01-capa-instagram.webp",
        alt: "Capa do carrossel: Sua empresa depende só do Instagram?",
        caption: "Sua empresa depende só do Instagram?",
      },
      {
        src: "/images/posts/empresa-depende-so-do-instagram/02-vitrine-alugada.webp",
        alt: "Slide explicando que o Instagram é uma vitrine alugada com alcance variável",
        caption: "Instagram é vitrine alugada",
      },
      {
        src: "/images/posts/empresa-depende-so-do-instagram/03-site-institucional.webp",
        alt: "Slide sobre como um site institucional organiza serviços, portfólio e contato com credibilidade no Google",
        caption: "Credibilidade e organização no Google",
      },
      {
        src: "/images/posts/empresa-depende-so-do-instagram/04-site-enxuto-e-rapido.webp",
        alt: "Slide mostrando que um site enxuto, rápido e responsivo já resolve a presença digital",
        caption: "Site enxuto, rápido e responsivo",
      },
    ],
  },
  {
    id: "curso-udemy-rotinas-administrativas",
    title: "Curso aprovado na Udemy: Informática para Rotinas Administrativas",
    category: "Educação · Udemy",
    summary:
      "~5h práticas voltadas para escritório e dia a dia: planilhas, ferramentas em nuvem, Canva, IA aplicada e segurança digital.",
    slides: [
      {
        src: "/images/posts/curso-udemy-rotinas-administrativas.webp",
        alt: "Arte de lançamento do curso Informática para Rotinas Administrativas e Aperfeiçoamento aprovado na Udemy",
      },
    ],
    cta: {
      label: "Acessar curso na Udemy",
      href: siteConfig.links.udemyCourse,
    },
  },
  {
    id: "habitos-planilha-e-nuvem",
    title: "Hábitos de planilha e nuvem que salvam horas na semana",
    category: "Produtividade · Curso",
    summary:
      "Boas práticas de organização de arquivos, trabalho em nuvem e planilhas aplicadas à rotina administrativa (conteúdo ligado ao curso na Udemy).",
    slides: [
      {
        src: "/images/posts/habitos-planilha-e-nuvem/01-planilhas-e-nuvem.webp",
        alt: "Capa do carrossel: hábitos de planilha e nuvem que salvam horas na semana",
        caption: "Do básico ao organizado",
      },
      {
        src: "/images/posts/habitos-planilha-e-nuvem/02-organize-antes-de-preencher.webp",
        alt: "Slide recomendando definir colunas claras antes de preencher planilhas",
        caption: "Organize antes de preencher",
      },
      {
        src: "/images/posts/habitos-planilha-e-nuvem/03-sincronizacao-automatica.webp",
        alt: "Slide orientando ativar sincronização automática na nuvem",
        caption: "Ative a sincronização automática",
      },
      {
        src: "/images/posts/habitos-planilha-e-nuvem/04-modelos-e-formulas.webp",
        alt: "Slide sobre usar modelos e fórmulas para automatizar tarefas repetidas",
        caption: "Use modelos e fórmulas",
      },
      {
        src: "/images/posts/habitos-planilha-e-nuvem/05-nomes-e-pastas.webp",
        alt: "Slide sobre padronizar nomes de arquivos e pastas na nuvem",
        caption: "Padronize nomes e pastas",
      },
      {
        src: "/images/posts/habitos-planilha-e-nuvem/06-mais-organizacao.webp",
        alt: "Slide de fechamento: mais organização e menos retrabalho durante a semana",
        caption: "Mais organização, menos retrabalho",
      },
    ],
    cta: {
      label: "Ver curso completo na Udemy",
      href: siteConfig.links.udemyCourse,
    },
  },
];

const HOME_POST_IDS = [
  "caso-asus-zenbook-alcool",
  "pc-lento-upgrade-vs-maquina-nova",
  "internet-instavel-escritorio-wifi-rack",
] as const;

export const homePosts: PostItem[] = HOME_POST_IDS.map((id) =>
  posts.find((post) => post.id === id)
).filter((post): post is PostItem => Boolean(post));
