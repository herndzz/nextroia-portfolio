import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Mail } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { getServiceBySlug, services } from "@/src/data/services";
import Navbar from "../../components/Navbar";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Serviço não encontrado",
    };
  }

  return {
    title: service.title,
    description: `${service.shortDescription} Atendimento para empresas e escritórios, com suporte acessível também para clientes finais.`,
    alternates: {
      canonical: `/servicos/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Nextroia`,
      description: service.shortDescription,
      url: `/servicos/${service.slug}`,
      type: "website",
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: `${service.title} — Nextroia`,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    name: service.title,
    description: service.fullDescription,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.legalName,
      url: siteConfig.url,
      email: siteConfig.contact.email,
      areaServed: ["Brasil"],
    },
    areaServed: ["Brasil"],
  };

  return (
    <div className="min-h-screen bg-[#181A1D] text-[#F2F4F7]">
      <Navbar isSubpage />

      <main id="conteudo-principal" className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Link
          href="/servicos"
          className="inline-flex items-center gap-2 text-sm text-[#9AA4B2] transition hover:text-[#F2F4F7] focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar para serviços
        </Link>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#F2F4F7] sm:text-4xl">
          {service.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">
          {service.fullDescription}
        </p>

        {service.slug === "sites-solucoes-ti" ? (
          <p className="mt-3 text-sm text-[#9AA4B2]">
            Esta frente complementa o foco principal da Nextroia em suporte técnico, hardware e redes
            para empresas e escritórios.
          </p>
        ) : null}

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#22262C] p-6">
          <h2 className="text-xl font-semibold text-[#F2F4F7]">Entregas desta frente</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#9AA4B2]">
            {service.points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#181A1D] px-4 py-3 text-[#F2F4F7]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E88E5]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={siteConfig.contact.mailto}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1E88E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Solicitar atendimento
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#22262C] px-4 py-2.5 text-sm font-medium text-[#F2F4F7] transition hover:border-[#1E88E5]"
          >
            Ver referências no GitHub
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#22262C] px-4 py-2.5 text-sm font-medium text-[#F2F4F7] transition hover:border-[#1E88E5]"
          >
            Instagram
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </main>
    </div>
  );
}
