export type ServiceEntry = {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  points: string[];
};

export const services: ServiceEntry[] = [
  {
    slug: "suporte-manutencao-redes",
    title: "Suporte, Manutenção e Redes",
    shortDescription:
      "Manutenção preventiva e corretiva, upgrades, montagem de PCs, cabeamento estruturado e suporte técnico para operações estáveis.",
    fullDescription:
      "A frente de suporte e infraestrutura cobre desde ajustes em ambientes existentes até padronização de rede e hardware. O objetivo é reduzir indisponibilidade e aumentar a confiabilidade no dia a dia de empresas, escritórios e clientes finais.",
    points: [
      "Suporte técnico e manutenção preventiva/corretiva",
      "Diagnósticos, upgrades, montagem de PCs, limpeza e formatação",
      "Cabeamento estruturado e organização de racks",
      "Configuração de Wi-Fi e conectividade estável",
    ],
  },
  {
    slug: "sites-solucoes-ti",
    title: "Sites e Soluções em TI",
    shortDescription:
      "Sites institucionais enxutos e soluções em TI sob demanda, seguidos por automações de processos e integrações com APIs.",
    fullDescription:
      "A prioridade desta frente é entregar presença digital rápida e responsiva com sites institucionais claros, seguida por automações e integrações com APIs para eliminar tarefas repetitivas.",
    points: [
      "Sites institucionais rápidos e responsivos",
      "Soluções em TI sob demanda",
      "Automação de processos internos",
      "Integração com APIs e sistemas existentes",
    ],
  },
  {
    slug: "educacao-curso",
    title: "Educação / Curso",
    shortDescription:
      "Curso prático Informática para Rotinas Administrativas na Udemy cobrindo planilhas, nuvem, Canva, IA aplicada e segurança digital.",
    fullDescription:
      "Treinamento prático com cerca de 5 horas para profissionais, equipes administrativas e uso pessoal ganharem velocidade nas rotinas diárias com boas práticas de organização e segurança.",
    points: [
      "Planilhas para controle e produtividade",
      "Ferramentas em nuvem e organização de arquivos",
      "Canva e IA aplicada ao dia a dia",
      "Boas práticas de segurança digital",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
