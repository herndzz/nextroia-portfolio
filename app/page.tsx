import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Briefcase,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  GraduationCap,
  Headset,
  Instagram,
  Mail,
  Network,
  Workflow,
} from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { posts } from "@/src/data/posts";
import { services } from "@/src/data/services";
import { tipCategories, tips } from "@/src/data/tips";
import CopyEmailButton from "./components/CopyEmailButton";
import HomeSlider from "./components/HomeSlider";
import Navbar from "./components/Navbar";
import PostsGallery from "./components/PostsGallery";
import TipsSection from "./components/TipsSection";

const serviceHighlights = [
  {
    title: "Suporte técnico e manutenção",
    description:
      "Atendimento preventivo e corretivo para manter estações, sistemas e rotinas de trabalho estáveis, reduzindo paradas inesperadas.",
    points: ["Preventiva e corretiva", "Diagnóstico remoto e presencial", "Apoio para empresas e uso pessoal"],
    Icon: Headset,
  },
  {
    title: "Hardware e desempenho",
    description:
      "Diagnósticos técnicos, upgrades de SSD e memória, montagem de PCs, limpeza interna e formatação com proteção de dados.",
    points: ["Diagnósticos e upgrades", "Montagem de PCs", "Limpeza e formatação"],
    Icon: Cpu,
  },
  {
    title: "Redes e conectividade",
    description:
      "Cabeamento estruturado, organização de racks, configuração de Wi-Fi e ajustes de rede para conexões estáveis no escritório.",
    points: ["Cabeamento estruturado", "Organização de racks", "Wi-Fi e conectividade"],
    Icon: Network,
  },
];

const techStacks = [
  "Node.js",
  "Python",
  "React.js",
  "PostgreSQL",
  "Docker",
  "n8n",
  "Git / GitHub",
  "Linux",
  "MikroTik",
];

const experienceItems = [
  {
    period: "2025 – Atual",
    role: "Especialista de Suporte Técnico N2 e Infraestrutura de Redes.",
  },
  {
    period: "2022 – Atual",
    role: "Técnico em Informática e Fundador da Nextroia (suporte, hardware, redes, sites/soluções de TI e automação).",
  },
  {
    period: "2025 (abr–jul)",
    role: "Monitoria em Algoritmos e Estruturas de Dados.",
  },
];

const educationItems = [
  {
    period: "2024 – 2027 (previsão de conclusão)",
    course: "Bacharelado em Sistemas de Informação — Universidade do Estado de Minas Gerais (UEMG).",
  },
  {
    period: "Concluído em dez/2023",
    course: "Técnico em Informática e Redes — Centro Educacional de Manhuaçu.",
  },
];

const certificateItems = [
  "AWS Cloud Practitioner (Amazon Web Services)",
  "BCOP — Boas Práticas Operacionais para Sistemas Autônomos (NIC.br / Ceptro.br)",
  "CCNA: Introduction to Networks (Cisco Networking Academy)",
  "Network Defense (Cisco Networking Academy)",
  "Bancos de Dados Relacionais — PostgreSQL, MySQL, Bash e Docker (freeCodeCamp)",
  "Fundamentos de Engenharia de Dados (Data Science Academy)",
];

const courseHighlights = [
  "Planilhas para controle e produtividade",
  "Ferramentas em nuvem e organização de arquivos",
  "Canva e IA aplicada ao dia a dia",
  "Boas práticas de segurança digital",
];

export default function HomePage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    email: siteConfig.contact.email,
    sameAs: [siteConfig.links.github, siteConfig.links.instagram],
    areaServed: ["Brasil"],
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.shortDescription,
      },
    })),
  };

  return (
    <div id="top" className="min-h-screen bg-[#181A1D] text-[#F2F4F7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <Navbar />

      <main id="conteudo-principal" className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-10">
        {/* 2. Hero / Slider */}
        <section aria-label="Destaques principais">
          <HomeSlider />
        </section>

        {/* 3. Serviços de TI, Redes e Hardware */}
        <section id="servicos" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
              Serviços
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F4F7] sm:text-4xl">
              Serviços de TI, Redes e Hardware
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
              Foco em empresas e escritórios que precisam de operação estável e suporte claro, mantendo
              uma porta de entrada simples e acessível também para clientes finais.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {serviceHighlights.map(({ title, description, points, Icon }) => (
              <article
                key={title}
                className="flex flex-col rounded-2xl border border-white/10 bg-[#22262C] p-6 transition hover:border-[#1E88E5]/55"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E88E5]/25 bg-[#1E88E5]/10">
                    <Icon className="h-5 w-5 text-[#1E88E5]" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="mt-5 text-lg font-semibold text-[#F2F4F7]">{title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9AA4B2]">{description}</p>
                <ul className="mt-auto space-y-1.5 pt-5 text-xs text-[#9AA4B2]">
                  {points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1E88E5]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E88E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
            >
              Falar por e-mail
            </a>
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#22262C] px-4 py-2.5 text-sm font-medium text-[#F2F4F7] transition hover:border-[#1E88E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              Ver detalhes das frentes
            </Link>
          </div>
        </section>

        {/* 4. Sites, Soluções & GitHub */}
        <section id="projetos" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="rounded-2xl border border-white/10 bg-[#22262C] p-6 sm:p-8 lg:p-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
                Portfólio &amp; Desenvolvimento
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl">
                Sites, Soluções &amp; GitHub
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
                Prioridade em sites institucionais rápidos e soluções em TI sob demanda, seguidos por
                automações de processos e integrações com APIs para reduzir trabalho manual.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="rounded-xl border border-white/10 bg-[#181A1D] p-5">
                <div className="flex items-center gap-3">
                  <Code2 className="h-5 w-5 text-[#1E88E5]" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-[#F2F4F7]">
                    Sites institucionais e soluções sob demanda
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">
                  Páginas enxutas, responsivas e fáceis de manter para organizar serviços, portfólio e
                  contato direto — sem dependência exclusiva de redes sociais.
                </p>
              </article>

              <article className="rounded-xl border border-white/10 bg-[#181A1D] p-5">
                <div className="flex items-center gap-3">
                  <Workflow className="h-5 w-5 text-[#1E88E5]" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-[#F2F4F7]">
                    Automações e integrações com APIs
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">
                  Fluxos automatizados, integração entre ferramentas e scripts práticos para rotinas de
                  escritório e infraestrutura.
                </p>
              </article>
            </div>

            <div className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias utilizadas quando pertinente">
              {techStacks.map((stack) => (
                <span
                  key={stack}
                  className="rounded-full border border-white/10 bg-[#181A1D] px-3 py-1 text-xs font-medium text-[#9AA4B2]"
                >
                  {stack}
                </span>
              ))}
            </div>

            <div className="mt-7">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1E88E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Ver projetos no GitHub
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 5. Conteúdos & Casos */}
        <section id="conteudos" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
                Diagnósticos &amp; Publicações
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl">
                Conteúdos &amp; Casos Reais
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
                Clique em qualquer card para abrir o resumo completo e navegar pelos slides.
              </p>
            </div>

            <a
              href={siteConfig.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/15 bg-[#22262C] px-3.5 py-2 text-xs font-medium text-[#F2F4F7] transition hover:border-[#1E88E5] hover:text-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              {siteConfig.links.instagramHandle}
            </a>
          </div>

          <PostsGallery items={posts} />
        </section>

        {/* 6. Dicas & Boas Práticas */}
        <section id="dicas" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
              Guia Rápido
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl">
              Dicas &amp; Boas Práticas
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
              Orientações diretas e sem tecniquês para empresas, equipes de escritório e uso doméstico
              evitarem paradas e riscos comuns.
            </p>
          </div>

          <TipsSection items={tips} categories={tipCategories} />
        </section>

        {/* 7. Curso Udemy */}
        <section id="curso" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="rounded-2xl border border-[#1E88E5]/30 bg-[#22262C] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
                  Educação · Udemy
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl">
                  Informática para Rotinas Administrativas e Aperfeiçoamento
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
                  Cerca de 5 horas de conteúdo prático voltado para o dia a dia de escritórios e uso
                  pessoal, reunindo planilhas, nuvem, Canva, IA aplicada e segurança digital de forma
                  direta.
                </p>
                <a
                  href={siteConfig.links.udemyCourse}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1E88E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
                >
                  Acessar curso na Udemy
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <ul className="space-y-2.5">
                {courseHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#181A1D] px-4 py-3 text-sm text-[#F2F4F7]"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#1E88E5]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Sobre Mim */}
        <section id="sobre" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
              Trajetória
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl">
              Sobre Mim
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
              Histórico profissional, formação acadêmica e certificados para oportunidades, parcerias e
              vagas na área de infraestrutura, suporte e soluções em TI.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-[#22262C] p-6">
              <div className="flex items-center gap-2.5">
                <Briefcase className="h-5 w-5 text-[#1E88E5]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F2F4F7]">Experiência</h3>
              </div>
              <ul className="mt-5 space-y-4 text-sm">
                {experienceItems.map((item) => (
                  <li key={item.period} className="border-l-2 border-[#1E88E5]/50 pl-3.5">
                    <p className="font-medium text-[#F2F4F7]">{item.period}</p>
                    <p className="mt-1 leading-relaxed text-[#9AA4B2]">{item.role}</p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#22262C] p-6">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-[#1E88E5]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F2F4F7]">Formação</h3>
              </div>
              <ul className="mt-5 space-y-4 text-sm">
                {educationItems.map((item) => (
                  <li key={item.period} className="border-l-2 border-[#1E88E5]/50 pl-3.5">
                    <p className="font-medium text-[#F2F4F7]">{item.period}</p>
                    <p className="mt-1 leading-relaxed text-[#9AA4B2]">{item.course}</p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#22262C] p-6">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#1E88E5]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F2F4F7]">Certificados</h3>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#9AA4B2]">
                {certificateItems.map((certificate) => (
                  <li key={certificate} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E88E5]"
                      aria-hidden="true"
                    />
                    <span>{certificate}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        {/* 9. Contato por E-mail */}
        <section id="contato" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="rounded-2xl border border-white/10 bg-[#22262C] p-6 sm:p-8 lg:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
                Contato
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl">
                Contato por E-mail
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
                Canal direto para propostas de serviço, suporte técnico, projetos sob demanda e
                oportunidades profissionais.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.contact.mailto}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1E88E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
              <CopyEmailButton email={siteConfig.contact.email} />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#181A1D]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3">
            <Link
              href="#top"
              aria-label={`${siteConfig.name} — voltar ao topo`}
              className="inline-flex h-10 w-[136px] items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#262626] px-2 transition hover:border-[#1E88E5]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <Image
                src={siteConfig.logo}
                alt="Logo da Nextroia"
                width={150}
                height={150}
                className="h-auto w-full object-contain"
              />
            </Link>
            <p className="text-xs text-[#9AA4B2]">
              Nextroia — Serviços de TI, redes, hardware e soluções digitais.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={siteConfig.contact.mailto}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#22262C] px-3.5 py-2 text-xs font-medium text-[#F2F4F7] transition hover:border-[#1E88E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <Mail className="h-3.5 w-3.5 text-[#3B9DF2]" aria-hidden="true" />
              {siteConfig.contact.email}
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub da Nextroia"
              className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-[#22262C] p-2 text-[#F2F4F7] transition hover:border-[#1E88E5] hover:text-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${siteConfig.links.instagramHandle}`}
              className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-[#22262C] p-2 text-[#F2F4F7] transition hover:border-[#1E88E5] hover:text-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
