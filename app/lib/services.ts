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
      "Manutenção preventiva e corretiva, upgrades, montagem de hardware, cabeamento estruturado e suporte técnico para operações estáveis.",
    fullDescription:
      "A frente de suporte e infraestrutura cobre desde ajuste de ambiente existente até padronização de rede e hardware. O objetivo é reduzir indisponibilidade e aumentar confiabilidade no dia a dia de empresas e escritórios.",
    points: [
      "Manutenção preventiva e corretiva",
      "Upgrades e montagem de PCs",
      "Cabeamento estruturado e organização de racks",
      "Configuração de Wi-Fi corporativo e suporte técnico",
    ],
  },
  {
    slug: "sites-solucoes-ti",
    title: "Sites e Soluções em TI",
    shortDescription:
      "Sites estáticos e soluções em TI sob demanda, com automações de processos e integrações com APIs.",
    fullDescription:
      "A prioridade desta frente é construir presença digital confiável com sites estáticos modernos, seguida de soluções sob demanda para automatizar rotinas e integrar sistemas com foco em produtividade.",
    points: [
      "Desenvolvimento de sites estáticos",
      "Soluções em TI sob demanda",
      "Automação de processos internos",
      "Integração com APIs e sistemas existentes",
    ],
  },
  {
    slug: "educacao-curso",
    title: "Educação / Curso",
    shortDescription:
      "Curso prático Informática para Rotinas Administrativas na Udemy cobrindo planilhas, nuvem, Canva, IA e segurança digital.",
    fullDescription:
      "Treinamento aplicado para profissionais e equipes que precisam ganhar velocidade em rotinas administrativas com ferramentas digitais atuais e boas práticas de segurança.",
    points: [
      "Planilhas para controle e produtividade",
      "Ferramentas em nuvem para colaboração",
      "Canva e IA no contexto profissional",
      "Boas práticas de segurança digital",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
