import type { Metadata } from "next";
import Link from "next/link";
import { services } from "../lib/services";

export const metadata: Metadata = {
  title: "Serviços de TI e Soluções Digitais",
  description:
    "Conheça as frentes da Nextroia com foco principal em suporte, hardware e redes, além de sites, soluções em TI e curso prático.",
  alternates: {
    canonical: "/servicos",
  },
};

export default function ServicesIndexPage() {
  const focoPrincipal = services.filter((service) => service.slug === "suporte-manutencao-redes");
  const frenteDigital = services.filter((service) => service.slug === "sites-solucoes-ti");
  const apoioCurso = services.filter((service) => service.slug === "educacao-curso");

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#F2F4F7] sm:text-4xl">Frentes de Serviço da Nextroia</h1>
      <p className="mt-4 max-w-3xl text-sm text-[#9AA4B2] sm:text-base">
        Atendimento com foco principal em empresas e escritórios, mantendo formato simples e acessível para clientes
        finais quando necessário.
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#F2F4F7]">Foco Principal: TI, Redes e Hardware</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {focoPrincipal.map((service) => (
            <article key={service.slug} className="rounded-2xl border border-white/10 bg-[#22262C] p-5">
              <h3 className="text-lg font-semibold text-[#F2F4F7]">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">{service.shortDescription}</p>
              <Link
                href={`/servicos/${service.slug}`}
                className="mt-4 inline-flex rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-3 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
              >
                Ver detalhes
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#F2F4F7]">Segunda Frente: Sites e Soluções em TI</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {frenteDigital.map((service) => (
            <article key={service.slug} className="rounded-2xl border border-white/10 bg-[#22262C] p-5">
              <h3 className="text-lg font-semibold text-[#F2F4F7]">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">{service.shortDescription}</p>
              <Link
                href={`/servicos/${service.slug}`}
                className="mt-4 inline-flex rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-3 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
              >
                Ver detalhes
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-[#F2F4F7]">Apoio: Formação e Curso</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {apoioCurso.map((service) => (
            <article key={service.slug} className="rounded-2xl border border-white/10 bg-[#22262C] p-5">
              <h3 className="text-lg font-semibold text-[#F2F4F7]">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9AA4B2]">{service.shortDescription}</p>
              <a
                href="https://www.udemy.com/course/informatica-para-rotinas-administrativas-e-aperfeicoamento/?referralCode=FD3C62555D002F9BAEF2"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-3 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
              >
                Acessar curso
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
