import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  Github,
  Headset,
  Instagram,
  Mail,
  Network,
  Workflow,
} from "lucide-react";
import { CONTACT_EMAIL, siteConfig } from "@/src/config/site";
import { homePosts } from "@/src/data/posts";
import { services } from "@/src/data/services";
import CopyEmailButton from "./components/CopyEmailButton";
import Navbar from "./components/Navbar";
import PostsGallery from "./components/PostsGallery";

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
  {
    title: "Sites e automações sob demanda",
    description:
      "Sites institucionais rápidos para organizar sua presença digital além das redes sociais e automações simples para reduzir tarefas manuais.",
    points: ["Sites institucionais rápidos", "Presença digital organizada", "Automações de rotinas"],
    Icon: Workflow,
  },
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
    email: CONTACT_EMAIL,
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

      <main id="conteudo-principal" className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        {/* Hero estático */}
        <section
          aria-label="Apresentação da Nextroia"
          className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-12"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
              TI, Redes e Soluções Digitais
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F2F4F7] sm:text-4xl lg:text-[2.75rem]">
              Tecnologia organizada e funcionando sem dor de cabeça.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
              Suporte técnico, upgrades de hardware, redes estáveis, sites enxutos e automações sob
              demanda — para empresas, escritórios e uso pessoal.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#contato"
                className="inline-flex items-center rounded-lg bg-[#1E88E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
              >
                Entrar em contato
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center rounded-lg border border-white/15 bg-[#22262C] px-5 py-2.5 text-sm font-medium text-[#F2F4F7] transition hover:border-[#1E88E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
              >
                Ver serviços
              </a>
            </div>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#22262C]">
            <Image
              src="/images/banner-redes.webp"
              alt="Infraestrutura de TI e redes organizadas da Nextroia"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 544px, 100vw"
            />
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
              Serviços
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl">
              O que a Nextroia resolve
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
              Soluções práticas e diretas para manter a operação de empresas e escritórios estável,
              com atendimento simples e acessível também para uso pessoal.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {serviceHighlights.map(({ title, description, points, Icon }) => (
              <article
                key={title}
                className="flex flex-col rounded-2xl border border-white/10 bg-[#22262C] p-6 transition hover:border-[#1E88E5]/55"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E88E5]/25 bg-[#1E88E5]/10">
                  <Icon className="h-5 w-5 text-[#1E88E5]" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[#F2F4F7]">{title}</h3>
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

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contato"
              className="inline-flex items-center rounded-lg bg-[#1E88E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
            >
              Solicitar atendimento
            </a>
            <Link
              href="/servicos"
              className="inline-flex items-center rounded-lg border border-white/15 bg-[#22262C] px-4 py-2.5 text-sm font-medium text-[#F2F4F7] transition hover:border-[#1E88E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              Ver detalhes
            </Link>
          </div>
        </section>

        {/* Conteúdos & Casos Reais (3 cards) */}
        <section id="conteudos" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
                Diagnósticos &amp; Casos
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

          <PostsGallery items={homePosts} />
        </section>

        {/* Curso na Udemy */}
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

        {/* Quem está por trás */}
        <section id="sobre" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#22262C] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
                Quem está por trás
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl">
                Atendimento direto com quem entende da parte técnica
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
                A Nextroia é conduzida por Hernandes Vinícius — profissional de Suporte N2 e
                Infraestrutura de Redes, Técnico em Informática e graduando em Sistemas de Informação
                (UEMG). Diagnóstico claro, linguagem acessível e foco no que realmente resolve.
              </p>
            </div>

            <Link
              href="/sobre"
              className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-medium text-[#3B9DF2] transition hover:text-[#F2F4F7] focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <span>Ver trajetória técnica, certificados e GitHub</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="scroll-mt-24 pt-16 sm:pt-20">
          <div className="rounded-2xl border border-white/10 bg-[#22262C] p-6 sm:p-8 lg:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#3B9DF2]">
                Contato
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F2F4F7] sm:text-3xl">
                Vamos conversar?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
                Envie uma mensagem por e-mail ou pelo Direct do Instagram contando o que precisa —
                seja para sua empresa ou uso pessoal.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1E88E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>

              <CopyEmailButton email={CONTACT_EMAIL} />

              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#181A1D] px-4 py-2.5 text-sm font-medium text-[#F2F4F7] transition hover:border-[#1E88E5] hover:text-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                Direct no {siteConfig.links.instagramHandle}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] bg-[#181A1D]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3">
            <Link
              href="#top"
              aria-label={`${siteConfig.name} — voltar ao topo`}
              className="inline-flex w-fit items-center transition opacity-95 hover:opacity-100 focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <Image
                src={siteConfig.logo}
                alt="Logo da Nextroia"
                width={150}
                height={46}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-[#9AA4B2]">
              Nextroia — Serviços de TI, redes, hardware e soluções digitais.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#22262C] px-3.5 py-2 text-xs font-medium text-[#F2F4F7] transition hover:border-[#1E88E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <Mail className="h-3.5 w-3.5 text-[#3B9DF2]" aria-hidden="true" />
              {CONTACT_EMAIL}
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
