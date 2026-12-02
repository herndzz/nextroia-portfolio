import Image from "next/image";
import { Instagram, Mail, Network, ServerCog, Wrench } from "lucide-react";
import HomeSlider from "./components/HomeSlider";
import CopyEmailButton from "./components/CopyEmailButton";
import InstagramEmbeds from "./components/InstagramEmbeds";
import { services } from "./lib/services";

const serviceHighlights = [
  {
    title: "Suporte técnico e manutenção",
    description:
      "Atendimento preventivo e corretivo para manter estações, sistemas e rede com alta disponibilidade.",
    points: ["Suporte técnico recorrente", "Manutenção preventiva", "Corretivas por prioridade"],
    Icon: Network,
  },
  {
    title: "Hardware e diagnósticos",
    description:
      "Montagem de PCs, upgrades, limpeza, formatação e análise técnica para ganho de desempenho e estabilidade.",
    points: ["Montagem e upgrades", "Limpeza e formatação", "Diagnósticos técnicos"],
    Icon: Wrench,
  },
  {
    title: "Redes e conectividade",
    description:
      "Cabeamento estruturado, organização de racks, Wi-Fi e conectividade para ambientes de escritório e operação.",
    points: ["Cabeamento estruturado", "Organização de racks", "Wi-Fi e conectividade"],
    Icon: ServerCog,
  },
];

const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/nextroia";
const taplinkUrl = "https://taplink.cc/nextroia";

export default function Page() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "NEXTROIA",
    description:
      "Serviços de TI, suporte técnico, hardware, redes, sites estáticos e automações para empresas e escritórios.",
    url: "https://nextroia.com",
    email: "nextroia@outlook.com",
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
    <main className="min-h-screen bg-[#181A1D] text-[#F2F4F7] selection:bg-[#1E88E5]/35">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#181A1D]/90 backdrop-blur">
        <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="inline-flex items-center gap-3">
            <Image
              src="/images/nextroia-logo.png"
              alt="Logo da Nextroia"
              width={156}
              height={42}
              className="h-9 w-auto object-contain"
              priority
            />
          </a>

          <ul className="hidden items-center gap-6 text-sm text-[#9AA4B2] md:flex">
            <li>
              <a href="#servicos" className="transition hover:text-[#F2F4F7]">
                Serviços
              </a>
            </li>
            <li>
              <a href="#projetos" className="transition hover:text-[#F2F4F7]">
                Projetos
              </a>
            </li>
            <li>
              <a href="#curso" className="transition hover:text-[#F2F4F7]">
                Curso
              </a>
            </li>
            <li>
              <a href="#sobre" className="transition hover:text-[#F2F4F7]">
                Sobre
              </a>
            </li>
            <li>
              <a href="#contato" className="transition hover:text-[#F2F4F7]">
                Contato
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={taplinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Taplink da Nextroia"
              className="inline-flex items-center rounded-lg border border-[#1E88E5] bg-[#1E88E5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2C95EA]"
            >
              Acessar Taplink
            </a>
            <a
              href="mailto:nextroia@outlook.com"
              className="hidden items-center gap-2 rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-3 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20 sm:inline-flex"
            >
              <Mail className="h-4 w-4" />
              nextroia@outlook.com
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Nextroia"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#181A1D] p-2 text-[#F2F4F7] transition hover:border-[#1E88E5]"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </nav>
      </header>

      <section id="top" className="mx-auto w-full max-w-6xl px-4 pb-8 pt-8 sm:px-6 lg:px-8 lg:pt-10">
        <HomeSlider />
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-2 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#1E88E5]/35 bg-[#1E88E5]/10 p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9CCEFF]">Links</p>
          <h2 className="mt-2 text-xl font-bold sm:text-2xl">Tudo em um só lugar: Taplink da Nextroia</h2>
          <p className="mt-2 max-w-3xl text-sm text-[#9AA4B2] sm:text-base">
            Acesse contatos, redes e conteúdos rápidos no formato Linktree.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={taplinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg bg-[#1E88E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2C95EA]"
            >
              Abrir Taplink
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-white/15 bg-[#181A1D] px-4 py-2.5 text-sm font-medium text-[#F2F4F7] transition hover:border-[#1E88E5]"
            >
              Ver Instagram
            </a>
          </div>
        </div>
      </section>

      <section id="servicos" className="mx-auto mt-8 w-full max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-br from-[#1F2329]/70 to-[#1B1E23]/65 px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Serviços de TI, Redes e Hardware</h1>
        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
          Foco principal em empresas e escritórios, com atendimento simples e acessível também para clientes finais.
          Atuação objetiva para manter operações estáveis, reduzir paradas e acelerar entregas técnicas.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {serviceHighlights.map((service) => {
            const Icon = service.Icon;
            return (
              <article
                key={service.title}
                className="rounded-2xl border border-white/10 bg-[#22262C] p-5 transition hover:border-[#1E88E5]/60"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold">{service.title}</h3>
                  <Icon className="h-5 w-5 text-[#1E88E5]" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">{service.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <span
                      key={point}
                      className="rounded-full border border-white/10 bg-[#181A1D] px-3 py-1 text-xs text-[#9AA4B2]"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="projetos" className="mx-auto mt-8 w-full max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-br from-[#20252C]/70 to-[#1A1D22]/65 px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-[#22262C]/90 p-6 sm:p-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Sites, Soluções e GitHub</h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
            Priorizamos sites estáticos e soluções em TI sob demanda, seguidos por automações de processos e
            integrações com APIs. Entregas objetivas para operações reais com stacks como Node.js, Python, React.js,
            PostgreSQL, Docker, n8n, Git/GitHub, Linux e MikroTik quando pertinente.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <article className="rounded-xl border border-white/10 bg-[#181A1D] p-4">
              <h3 className="text-sm font-semibold text-[#F2F4F7] sm:text-base">O que já foi construído</h3>
              <p className="mt-2 text-sm text-[#9AA4B2]">
                Sites estáticos responsivos, páginas de captação, melhorias de performance, ajustes de UX e
                manutenção técnica contínua.
              </p>
            </article>
            <article className="rounded-xl border border-white/10 bg-[#181A1D] p-4">
              <h3 className="text-sm font-semibold text-[#F2F4F7] sm:text-base">Soluções sob demanda</h3>
              <p className="mt-2 text-sm text-[#9AA4B2]">
                Automações internas, padronização de fluxos, integrações com APIs e suporte para reduzir tarefas
                repetitivas no dia a dia.
              </p>
            </article>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://github.com/herndzz"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-4 py-2 text-sm font-medium transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
            >
              Ver projetos no GitHub
            </a>
          </div>
        </div>
      </section>

      <section id="instagram" className="mx-auto mt-8 w-full max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-br from-[#21262D]/70 to-[#1B1F25]/65 px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-[#22262C]/90 p-6 sm:p-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Posts do Instagram</h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
            Conteúdos recentes da Nextroia para acompanhar dicas, serviços e atualizações.
          </p>
          <InstagramEmbeds />
        </div>
      </section>

      <section id="curso" className="mx-auto mt-8 w-full max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-br from-[#1F242A]/70 to-[#1B1F24]/65 px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-[#22262C]/90 p-6 sm:p-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Curso Udemy</h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
            Destaque para o curso <strong>Informática para Rotinas Administrativas e Aperfeiçoamento</strong> com
            aplicação prática em planilhas, ferramentas em nuvem, Canva, IA e segurança no dia a dia.
          </p>
          <a
            href="https://www.udemy.com/course/informatica-para-rotinas-administrativas-e-aperfeicoamento/?referralCode=FD3C62555D002F9BAEF2"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-lg bg-[#1E88E5] px-4 py-2 text-sm font-semibold text-[#F2F4F7] transition hover:bg-[#3B9DF2]"
          >
            Acessar curso na Udemy
          </a>
        </div>
      </section>

      <section id="sobre" className="mx-auto mt-8 w-full max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-br from-[#20252C]/70 to-[#1C2026]/65 px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-[#22262C]/90 p-6 sm:p-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Sobre Mim</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <article className="rounded-xl border border-white/10 bg-[#181A1D] p-4">
              <h3 className="text-base font-semibold">Experiência</h3>
              <ul className="mt-3 space-y-3 text-sm text-[#9AA4B2]">
                <li>
                  <p className="font-medium text-[#F2F4F7]">2025 - Atual</p>
                  <p>Suporte Técnico N2</p>
                </li>
                <li>
                  <p className="font-medium text-[#F2F4F7]">2022 - Atual</p>
                  <p>
                    Técnico em Informática e Fundador da Nextroia.
                  </p>
                </li>
                <li>
                  <p className="font-medium text-[#F2F4F7]">2025 (abr-jul)</p>
                  <p>Monitoria na Disciplina de Algoritmos (UEMG).</p>
                </li>
              </ul>
            </article>

            <article className="rounded-xl border border-white/10 bg-[#181A1D] p-4">
              <h3 className="text-base font-semibold">Formação</h3>
              <ul className="mt-3 space-y-3 text-sm text-[#9AA4B2]">
                <li>
                  <p className="font-medium text-[#F2F4F7]">2024 - 2027</p>
                  <p>
                    Bacharelado em Sistemas de Informação - Universidade do Estado de Minas Gerais (UEMG) | 2024 -
                    2027.
                  </p>
                </li>
                <li>
                  <p className="font-medium text-[#F2F4F7]">Concluído em dez/2023</p>
                  <p>Técnico em Informática - Centro Educacional de Manhuaçu | Concluído em dez/2023.</p>
                </li>
              </ul>
            </article>

            <article className="rounded-xl border border-white/10 bg-[#181A1D] p-4">
              <h3 className="text-base font-semibold">Certificados</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#9AA4B2]">
                <li>AWS Cloud Practitioner (DataCamp)</li>
                <li>BCOP - Boas Práticas Operacionais para Sistemas Autônomos (NIC.br / Ceptro.br)</li>
                <li>CCNA: Introduction to Networks (Cisco Networking Academy)</li>
                <li>Network Defense (Cisco Networking Academy)</li>
                <li>Bancos de Dados Relacionais (freeCodeCamp)</li>
                <li>Fundamentos de Engenharia de Dados (Data Science Academy)</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="contato" className="mx-auto mt-8 w-full max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-br from-[#21262D]/70 to-[#1C2026]/65 px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-[#22262C]/90 p-6 sm:p-8">
          <h2 className="text-2xl font-bold sm:text-3xl">Contato por E-mail</h2>
          <p className="mt-3 text-sm text-[#9AA4B2] sm:text-base">
            Canal direto para propostas, suporte e novos projetos.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="mailto:nextroia@outlook.com"
              className="inline-flex items-center gap-2 rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-4 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
            >
              <Mail className="h-4 w-4" />
              nextroia@outlook.com
            </a>
            <a
              href={taplinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg bg-[#1E88E5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2C95EA]"
            >
              Taplink
            </a>
            <CopyEmailButton email="nextroia@outlook.com" />
          </div>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-6xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#22262C] p-6 sm:flex-row sm:items-center sm:p-8">
          <Image
            src="/images/nextroia-logo.png"
            alt="Logo da Nextroia"
            width={176}
            height={48}
            className="h-10 w-auto object-contain"
          />
          <p className="text-sm text-[#9AA4B2]">Nextroia - Serviços de TI, redes, hardware e soluções digitais.</p>
          <div className="flex items-center gap-2">
            <a
              href="mailto:nextroia@outlook.com"
              className="inline-flex items-center rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-4 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
            >
              nextroia@outlook.com
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Nextroia"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#181A1D] p-2 text-[#F2F4F7] transition hover:border-[#1E88E5]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={taplinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Taplink da Nextroia"
              className="inline-flex items-center rounded-lg bg-[#1E88E5] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#2C95EA]"
            >
              Taplink
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
