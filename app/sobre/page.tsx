import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Mail,
  Network,
} from "lucide-react";
import { CONTACT_EMAIL, siteConfig } from "@/src/config/site";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: {
    absolute: "Hernandes Vinícius — Sobre & Trajetória Técnica | Nextroia",
  },
  description:
    "Trajetória profissional em Suporte N2, Infraestrutura de Redes, formação em Sistemas de Informação, certificados e projetos no GitHub.",
  alternates: {
    canonical: "/sobre",
  },
  openGraph: {
    title: "Hernandes Vinícius — Sobre & Trajetória Técnica | Nextroia",
    description:
      "Trajetória profissional em Suporte N2, Infraestrutura de Redes, formação em Sistemas de Informação, certificados e projetos no GitHub.",
    url: "/sobre",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Hernandes Vinícius — Trajetória Técnica | Nextroia",
      },
    ],
  },
};

const experienceItems = [
  {
    period: "2025 – Atual",
    role: "Especialista de Suporte Técnico N2 e Infraestrutura de Redes.",
  },
  {
    period: "2022 – Atual",
    role: "Técnico em Informática e criador da Nextroia (suporte, hardware, redes, sites/soluções de TI e automação).",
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

const practiceAreas = [
  {
    title: "Infraestrutura, Redes & Troubleshooting",
    description:
      "Linux, MikroTik, cabeamento estruturado, organização de ambientes e diagnóstico avançado para manter operações estáveis.",
    Icon: Network,
  },
  {
    title: "Desenvolvimento & Automação",
    description:
      "APIs, sites em Next.js/React, PostgreSQL, Docker e fluxos no n8n para integrar ferramentas e reduzir tarefas manuais.",
    Icon: Code2,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#181A1D] text-[#F2F4F7]">
      <Navbar isSubpage />

      <main
        id="conteudo-principal"
        className="mx-auto w-full max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-16"
      >
        {/* 1. Cabeçalho de Perfil */}
        <section aria-label="Perfil profissional" className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
            Trajetória Técnica
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F4F7] sm:text-4xl lg:text-[2.75rem]">
            Hernandes Vinícius
          </h1>
          <p className="mt-3 text-base font-medium leading-relaxed text-[#F2F4F7]/90 sm:text-lg">
            Especialista em Suporte Técnico N2 e Infraestrutura de Redes · Graduando em Sistemas de
            Informação (UEMG).
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
            Atuo profissionalmente com suporte técnico N2 e infraestrutura de redes, unindo
            diagnóstico prático e documentação clara. Mantendo a Nextroia como projeto autoral e
            laboratório prático, aplico infraestrutura, automação, desenvolvimento web e ensino em
            problemas reais.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E88E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#22262C] px-5 py-2.5 text-sm font-medium text-[#F2F4F7] transition hover:border-[#1E88E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </section>

        {/* 2. Trajetória (3 colunas) */}
        <section aria-label="Trajetória profissional e acadêmica" className="mt-14 grid gap-5 lg:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-[#22262C] p-6">
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-[#1E88E5]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#F2F4F7]">Experiência</h2>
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
              <h2 className="text-base font-semibold text-[#F2F4F7]">Formação</h2>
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
              <h2 className="text-base font-semibold text-[#F2F4F7]">Certificados</h2>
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
        </section>

        {/* 3. Stack & Áreas de Atuação Técnica */}
        <section
          aria-labelledby="stack-titulo"
          className="mt-10 rounded-2xl border border-white/10 bg-[#22262C] p-6 sm:p-8 lg:p-10"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
              Stack &amp; Atuação
            </p>
            <h2
              id="stack-titulo"
              className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl"
            >
              Stack &amp; Áreas de Atuação Técnica
            </h2>
          </div>

          <ul
            aria-label="Principais tecnologias e ferramentas"
            className="mt-6 flex flex-wrap gap-2"
          >
            {techStacks.map((stack) => (
              <li
                key={stack}
                className="rounded-full border border-white/10 bg-[#181A1D] px-3.5 py-1.5 text-xs font-medium text-[#F2F4F7]"
              >
                {stack}
              </li>
            ))}
          </ul>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {practiceAreas.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="rounded-xl border border-white/10 bg-[#181A1D] p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1E88E5]/25 bg-[#1E88E5]/10">
                    <Icon className="h-4 w-4 text-[#1E88E5]" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-[#F2F4F7]">{title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">{description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Retorno */}
        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#9AA4B2] transition hover:text-[#F2F4F7] focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar para a página inicial da Nextroia
          </Link>
        </div>
      </main>

      <Footer isSubpage />
    </div>
  );
}
