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
  Instagram,
  Mail,
  Workflow,
} from "lucide-react";
import { CONTACT_EMAIL, siteConfig } from "@/src/config/site";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Trajetória técnica, experiência, formação acadêmica, certificados e projetos no GitHub de Hernandes Vinícius — fundador da Nextroia.",
  alternates: {
    canonical: "/sobre",
  },
  openGraph: {
    title: "Sobre | Nextroia",
    description:
      "Trajetória técnica, experiência, formação acadêmica, certificados e projetos no GitHub de Hernandes Vinícius — fundador da Nextroia.",
    url: "/sobre",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Nextroia — Trajetória técnica, certificados e projetos",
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

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#181A1D] text-[#F2F4F7]">
      <Navbar isSubpage />

      <main id="conteudo-principal" className="mx-auto w-full max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#9AA4B2] transition hover:text-[#F2F4F7] focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar para a página inicial
        </Link>

        <header className="mt-5 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
            Trajetória
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F2F4F7] sm:text-4xl">
            Trajetória técnica, certificados e projetos
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
            A Nextroia é conduzida por Hernandes Vinícius — profissional de Suporte Técnico N2 e
            Infraestrutura de Redes, Técnico em Informática e graduando em Sistemas de Informação
            (UEMG). Abaixo estão o histórico profissional, a formação acadêmica, os certificados e as
            tecnologias usadas em projetos sob demanda.
          </p>
        </header>

        {/* Experiência, Formação e Certificados */}
        <section aria-label="Currículo e formação" className="mt-10 grid gap-5 lg:grid-cols-3">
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

        {/* Sites, Automações & GitHub */}
        <section id="projetos" className="mt-10 rounded-2xl border border-white/10 bg-[#22262C] p-6 sm:p-8 lg:p-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
              Portfólio &amp; Desenvolvimento
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl">
              Sites, Automações &amp; GitHub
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
        </section>

        {/* CTA discreto */}
        <section className="mt-10 rounded-2xl border border-white/10 bg-[#22262C] p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-[#F2F4F7]">
            Quer conversar sobre suporte, projetos ou oportunidades?
          </h2>
          <p className="mt-2 text-sm text-[#9AA4B2]">
            Fale diretamente por e-mail ou pelo Direct do Instagram.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E88E5] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
            <a
              href={siteConfig.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#181A1D] px-4 py-2.5 text-sm font-medium text-[#F2F4F7] transition hover:border-[#1E88E5] hover:text-[#3B9DF2]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Direct no {siteConfig.links.instagramHandle}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
