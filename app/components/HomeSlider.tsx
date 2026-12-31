"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

type Slide = {
  src: string;
  alt: string;
  href: string;
};

const AUTOPLAY_MS = 6500;

const slides: Slide[] = [
  {
    src: "/images/banner-redes.webp",
    alt: "Infraestrutura de TI e Redes — suporte, manutenção e organização para empresas",
    href: "#servicos",
  },
  {
    src: "/images/banner-hardware.webp",
    alt: "Suporte, manutenção e hardware — montagem de PCs e infraestrutura para empresas e uso pessoal",
    href: "#servicos",
  },
  {
    src: "/images/banner-sites.webp",
    alt: "Sites institucionais, soluções em TI sob demanda, automação e integração de APIs",
    href: "#projetos",
  },
  {
    src: "/images/banner-curso.webp",
    alt: "Curso Informática para Rotinas Administrativas na Udemy: planilhas, nuvem e IA no dia a dia",
    href: "#curso",
  },
];

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

export default function HomeSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const goTo = (index: number) => setCurrent(index);
  const goPrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Destaques da Nextroia"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#22262C]">
        <div className="relative aspect-video">
          {slides.map((slide, index) => {
            const isActive = index === current;

            return (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
                  isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
                }`}
                aria-hidden={!isActive}
              >
                <Link
                  href={slide.href}
                  tabIndex={isActive ? 0 : -1}
                  className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E88E5]"
                  aria-label={slide.alt}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    priority={index === 0}
                    className="object-cover"
                    sizes="(min-width: 1152px) 1088px, 100vw"
                  />
                </Link>
              </div>
            );
          })}

          <button
            type="button"
            onClick={goPrev}
            aria-label="Banner anterior"
            className="absolute left-2 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#181A1D]/65 text-[#F2F4F7] backdrop-blur-sm transition hover:border-[#1E88E5] hover:bg-[#181A1D]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] sm:left-3 sm:h-9 sm:w-9"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Próximo banner"
            className="absolute right-2 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#181A1D]/65 text-[#F2F4F7] backdrop-blur-sm transition hover:border-[#1E88E5] hover:bg-[#181A1D]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] sm:right-3 sm:h-9 sm:w-9"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2" role="group" aria-label="Selecionar banner">
        {slides.map((slide, index) => {
          const isActive = index === current;
          return (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ir para banner ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181A1D] ${
                isActive ? "w-8 bg-[#1E88E5]" : "w-2.5 bg-[#1E88E5]/35 hover:bg-[#3B9DF2]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
