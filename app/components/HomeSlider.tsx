"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

type Slide = {
  src: string;
  alt: string;
  href: string;
  external?: boolean;
};

const AUTOPLAY_MS = 6500;

const slides: Slide[] = [
  {
    src: "/images/banner-curso.webp",
    alt: "Curso Informática para Rotinas Administrativas na Udemy",
    href: "https://www.udemy.com/course/informatica-para-rotinas-administrativas-e-aperfeicoamento/?referralCode=FD3C62555D002F9BAEF2",
    external: true,
  },
  {
    src: "/images/banner-redes.webp",
    alt: "Infraestrutura de TI e Redes - Nextroia",
    href: "#servicos",
  },
  {
    src: "/images/banner-hardware.webp",
    alt: "Suporte, Manutenção e Hardware - Nextroia",
    href: "#servicos",
  },
  {
    src: "/images/banner-sites.webp",
    alt: "Sites estáticos, Soluções em TI e Automação - Nextroia",
    href: "#projetos",
  },
];

export default function HomeSlider() {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [hovered]);

  const goTo = (index: number) => setCurrent(index);
  const goPrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <section
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Banners da Nextroia"
    >
      <div className="relative overflow-hidden rounded-2xl border border-[#1E88E5]/30 bg-[#22262C]">
        <div className="relative aspect-video">
          {slides.map((slide, index) => {
            const isActive = index === current;

            const slideImage = (
              <>
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  priority={index === 0}
                  className="object-cover"
                  sizes="(min-width: 1024px) 960px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </>
            );

            return (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-700 ${isActive ? "opacity-100" : "pointer-events-none opacity-0"}`}
                aria-hidden={!isActive}
              >
                {slide.external ? (
                  <a href={slide.href} target="_blank" rel="noopener noreferrer" className="block h-full w-full" aria-label={slide.alt}>
                    {slideImage}
                  </a>
                ) : (
                  <Link href={slide.href} className="block h-full w-full" aria-label={slide.alt}>
                    {slideImage}
                  </Link>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={goPrev}
            aria-label="Banner anterior"
            className="absolute left-3 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/35 p-2 text-[#F2F4F7] transition hover:border-[#1E88E5] hover:bg-black/50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Próximo banner"
            className="absolute right-3 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/35 p-2 text-[#F2F4F7] transition hover:border-[#1E88E5] hover:bg-black/50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Ir para banner ${index + 1}`}
            className={`h-2.5 rounded-full transition-all ${index === current ? "w-8 bg-[#1E88E5]" : "w-2.5 bg-[#1E88E5]/40 hover:bg-[#3B9DF2]"}`}
          />
        ))}
      </div>
    </section>
  );
}
