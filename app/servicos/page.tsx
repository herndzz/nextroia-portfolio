import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { services } from "@/src/data/services";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Serviços de TI e Soluções Digitais",
  description:
    "Conheça as frentes da Nextroia com foco em suporte, hardware e redes, além de sites institucionais, soluções em TI e curso prático.",
  alternates: {
    canonical: "/servicos",
  },
  openGraph: {
    title: "Serviços de TI e Soluções Digitais | Nextroia",
    description:
      "Conheça as frentes da Nextroia com foco em suporte, hardware e redes, além de sites institucionais, soluções em TI e curso prático.",
    url: "/servicos",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Nextroia — Serviços de TI e Soluções Digitais",
      },
    ],
  },
};

export default function ServicesIndexPage() {
  const focoPrincipal = services.filter((service) => service.slug === "suporte-manutencao-redes");
  const frenteDigital = services.filter((service) => service.slug === "sites-solucoes-ti");
  const apoioCurso = services.filter((service) => service.slug === "educacao-curso");

  return (
    <div className="min-h-screen bg-[#181A1D] text-[#F2F4F7]">
      <Navbar isSubpage />

      <main id="conteudo-principal" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#9AA4B2] transition hover:text-[#F2F4F7] focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar para a página inicial
        </Link>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#F2F4F7] sm:text-4xl">
          Frentes de Serviço da Nextroia
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
          Atendimento com foco principal em empresas e escritórios, mantendo formato simples e acessível
          também para clientes finais.
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-[#F2F4F7]">
            Foco Principal: TI, Redes e Hardware
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {focoPrincipal.map((service) => (
              <article
                key={service.slug}
                className="rounded-2xl border border-white/10 bg-[#22262C] p-6"
              >
                <h3 className="text-lg font-semibold text-[#F2F4F7]">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">
                  {service.shortDescription}
                </p>
                <Link
                  href={`/servicos/${service.slug}`}
                  className="mt-5 inline-flex rounded-lg bg-[#1E88E5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#3B9DF2]"
                >
                  Ver detalhes
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-[#F2F4F7]">
            Segunda Frente: Sites e Soluções em TI
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {frenteDigital.map((service) => (
              <article
                key={service.slug}
                className="rounded-2xl border border-white/10 bg-[#22262C] p-6"
              >
                <h3 className="text-lg font-semibold text-[#F2F4F7]">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">
                  {service.shortDescription}
                </p>
                <Link
                  href={`/servicos/${service.slug}`}
                  className="mt-5 inline-flex rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-4 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
                >
                  Ver detalhes
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-[#F2F4F7]">Apoio: Educação e Curso</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {apoioCurso.map((service) => (
              <article
                key={service.slug}
                className="rounded-2xl border border-white/10 bg-[#22262C] p-6"
              >
                <h3 className="text-lg font-semibold text-[#F2F4F7]">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">
                  {service.shortDescription}
                </p>
                <a
                  href={siteConfig.links.udemyCourse}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-4 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
                >
                  Acessar curso na Udemy
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
