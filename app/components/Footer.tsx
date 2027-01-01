import Image from "next/image";
import Link from "next/link";
import { Github, Instagram, Mail } from "lucide-react";
import { CONTACT_EMAIL, siteConfig } from "@/src/config/site";

type FooterProps = {
  isSubpage?: boolean;
};

export default function Footer({ isSubpage = false }: FooterProps) {
  const logoHref = isSubpage ? "/" : "#top";

  return (
    <footer className="border-t border-white/[0.08] bg-[#181A1D]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3">
          <Link
            href={logoHref}
            aria-label={`${siteConfig.name} — voltar ao início`}
            className="inline-flex w-fit items-center opacity-95 transition hover:opacity-100 focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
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
  );
}
