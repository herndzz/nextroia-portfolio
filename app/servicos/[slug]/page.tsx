import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceBySlug, services } from "../../lib/services";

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
    title: `${service.title} | Nextroia`,
    description: `${service.shortDescription} Atendimento para empresas e escritórios no Brasil, com suporte para clientes finais quando necessário.`,
    alternates: {
      canonical: `/servicos/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Nextroia`,
      description: service.shortDescription,
      url: `/servicos/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/nextroia";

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
      name: "NEXTROIA",
      email: "nextroia@outlook.com",
      areaServed: ["Brasil"],
    },
    areaServed: ["Brasil"],
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href="/servicos" className="text-sm text-[#9AA4B2] transition hover:text-[#F2F4F7]">
        Voltar para serviços
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-[#F2F4F7] sm:text-4xl">{service.title}</h1>
      <p className="mt-4 text-sm leading-relaxed text-[#9AA4B2] sm:text-base">{service.fullDescription}</p>

      {service.slug === "sites-solucoes-ti" ? (
        <p className="mt-3 text-sm text-[#9AA4B2]">
          Esta frente complementa o foco principal da Nextroia em suporte técnico, hardware e redes para empresas e
          escritórios.
        </p>
      ) : null}

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#22262C] p-6">
        <h2 className="text-xl font-semibold text-[#F2F4F7]">Entregas desta frente</h2>
        <ul className="mt-4 space-y-2 text-sm text-[#9AA4B2]">
          {service.points.map((point) => (
            <li key={point} className="rounded-lg border border-white/10 bg-[#181A1D] px-3 py-2">
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="mailto:nextroia@outlook.com"
          className="rounded-lg bg-[#1E88E5] px-4 py-2 text-sm font-semibold text-[#F2F4F7] transition hover:bg-[#3B9DF2]"
        >
          Solicitar atendimento
        </a>
        <a
          href="https://github.com/herndzz"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-4 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
        >
          Ver referências no GitHub
        </a>
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-[#1E88E5] bg-[#1E88E5]/15 px-4 py-2 text-sm font-medium text-[#F2F4F7] transition hover:border-[#3B9DF2] hover:bg-[#3B9DF2]/20"
        >
          Instagram
        </a>
      </div>
    </main>
  );
}
