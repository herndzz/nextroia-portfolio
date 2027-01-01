"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/src/config/site";

type NavbarProps = {
  isSubpage?: boolean;
};

export default function Navbar({ isSubpage = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const homeHref = isSubpage ? "/" : "#top";
  const resolveHref = (href: string) => (isSubpage && href.startsWith("#") ? `/${href}` : href);

  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#1E88E5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-white"
      >
        Pular para o conteúdo principal
      </a>

      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#181A1D]/95 backdrop-blur">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        >
          <Link
            href={homeHref}
            aria-label={`${siteConfig.name} — voltar ao início`}
            onClick={() => setMenuOpen(false)}
            className="inline-flex shrink-0 items-center transition opacity-95 hover:opacity-100 focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
          >
            <Image
              src={siteConfig.logo}
              alt="Logo da Nextroia"
              width={150}
              height={46}
              className="h-8 w-auto object-contain sm:h-9"
              priority
            />
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <ul className="flex items-center gap-6 text-sm font-medium text-[#9AA4B2]">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={resolveHref(item.href)}
                    className="transition hover:text-[#F2F4F7] focus:outline-none focus-visible:rounded focus-visible:text-[#F2F4F7] focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href={resolveHref(siteConfig.contactNavItem.href)}
              className="inline-flex items-center rounded-lg bg-[#1E88E5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
            >
              {siteConfig.contactNavItem.label}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#22262C] text-[#F2F4F7] transition hover:border-[#1E88E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </nav>

        {menuOpen ? (
          <div id="mobile-nav" className="border-t border-white/[0.08] bg-[#181A1D] md:hidden">
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={resolveHref(item.href)}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#9AA4B2] transition hover:bg-[#22262C] hover:text-[#F2F4F7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href={resolveHref(siteConfig.contactNavItem.href)}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg bg-[#1E88E5] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
                >
                  {siteConfig.contactNavItem.label}
                </Link>
              </li>
            </ul>
          </div>
        ) : null}
      </header>
    </>
  );
}
