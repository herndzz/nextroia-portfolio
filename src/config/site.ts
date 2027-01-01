export const CONTACT_EMAIL = "contato@nextroia.com.br";

export const siteConfig = {
  name: "Nextroia",
  legalName: "NEXTROIA",
  domain: "nextroia.com.br",
  url: "https://nextroia.com.br",
  locale: "pt_BR",
  title: "Nextroia | Serviços de TI, Redes, Hardware e Soluções Digitais",
  description:
    "Suporte técnico, upgrades de hardware, redes estáveis, sites enxutos e automações sob demanda — para empresas, escritórios e uso pessoal.",
  ogImage: "/images/og-nextroia.jpg",
  logo: "/images/nextroia-logo.png",
  contact: {
    email: CONTACT_EMAIL,
    mailto: `mailto:${CONTACT_EMAIL}`,
  },
  links: {
    github: "https://github.com/herndzz",
    instagram: "https://www.instagram.com/nextroia/",
    instagramHandle: "@nextroia",
    udemyCourse:
      "https://www.udemy.com/course/informatica-para-rotinas-administrativas-e-aperfeicoamento/?referralCode=FD3C62555D002F9BAEF2",
  },
  navItems: [
    { label: "Serviços", href: "#servicos" },
    { label: "Casos", href: "#conteudos" },
    { label: "Curso", href: "#curso" },
    { label: "Sobre", href: "/sobre" },
  ],
  contactNavItem: { label: "Contato", href: "#contato" },
} as const;
