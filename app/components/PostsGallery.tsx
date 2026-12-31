"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink, Instagram, Layers, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/src/config/site";
import type { PostItem } from "@/src/data/posts";

type PostsGalleryProps = {
  items: PostItem[];
};

export default function PostsGallery({ items }: PostsGalleryProps) {
  const [activePost, setActivePost] = useState<PostItem | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const closeModal = useCallback(() => {
    setActivePost(null);
    const trigger = triggerRef.current;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const openPost = (post: PostItem, buttonEl: HTMLButtonElement) => {
    triggerRef.current = buttonEl;
    setSlideIndex(0);
    setActivePost(post);
  };

  useEffect(() => {
    if (!activePost) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeModal();
        return;
      }

      if (!activePost || activePost.slides.length <= 1) {
        return;
      }

      if (event.key === "ArrowLeft") {
        setSlideIndex((prev) => (prev - 1 + activePost.slides.length) % activePost.slides.length);
      } else if (event.key === "ArrowRight") {
        setSlideIndex((prev) => (prev + 1) % activePost.slides.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePost, closeModal]);

  const activeSlides = activePost?.slides ?? [];
  const currentSlide = activeSlides[slideIndex];
  const hasMultipleSlides = activeSlides.length > 1;

  const goPrevSlide = () => {
    if (!hasMultipleSlides) return;
    setSlideIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  const goNextSlide = () => {
    if (!hasMultipleSlides) return;
    setSlideIndex((prev) => (prev + 1) % activeSlides.length);
  };

  return (
    <>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((post) => {
          const cover = post.slides[0];
          const slideCount = post.slides.length;

          return (
            <button
              key={post.id}
              type="button"
              onClick={(event) => openPost(post, event.currentTarget)}
              className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-[#22262C] text-left transition hover:-translate-y-0.5 hover:border-[#1E88E5]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] ${
                post.featured ? "border-[#1E88E5]/45" : "border-white/10"
              }`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#181A1D]">
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  fill
                  loading="lazy"
                  className="object-cover transition duration-500 motion-reduce:transition-none group-hover:scale-[1.02]"
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 46vw, 100vw"
                />

                <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 bg-gradient-to-b from-black/65 via-black/20 to-transparent p-3">
                  <span className="rounded-full border border-white/15 bg-[#181A1D]/85 px-2.5 py-1 text-[11px] font-medium text-[#F2F4F7] backdrop-blur-sm">
                    {post.category}
                  </span>

                  {slideCount > 1 ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-[#181A1D]/85 px-2.5 py-1 text-[11px] font-medium text-[#F2F4F7] backdrop-blur-sm">
                      <Layers className="h-3 w-3 text-[#3B9DF2]" aria-hidden="true" />
                      {slideCount} slides
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold leading-snug text-[#F2F4F7] transition group-hover:text-[#3B9DF2]">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#9AA4B2]">
                  {post.summary}
                </p>
                <span className="mt-auto pt-4 text-xs font-medium text-[#3B9DF2]">
                  {post.featured
                    ? "Ver caso completo →"
                    : slideCount > 1
                      ? "Ver slides e resumo →"
                      : "Ver detalhes →"}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {activePost && currentSlide ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`post-modal-title-${activePost.id}`}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#22262C] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeModal}
              aria-label="Fechar"
              className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#181A1D]/85 text-[#F2F4F7] transition hover:border-[#1E88E5] hover:bg-[#181A1D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="flex flex-col bg-[#181A1D] p-4 sm:p-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/10 bg-[#181A1D]">
                  <Image
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    fill
                    className="object-contain"
                    sizes="(min-width: 1024px) 420px, 92vw"
                  />

                  {hasMultipleSlides ? (
                    <>
                      <button
                        type="button"
                        onClick={goPrevSlide}
                        aria-label="Slide anterior"
                        className="absolute left-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#181A1D]/80 text-[#F2F4F7] transition hover:border-[#1E88E5] hover:bg-[#181A1D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={goNextSlide}
                        aria-label="Próximo slide"
                        className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#181A1D]/80 text-[#F2F4F7] transition hover:border-[#1E88E5] hover:bg-[#181A1D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  ) : null}
                </div>

                {hasMultipleSlides ? (
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#9AA4B2]" aria-live="polite">
                      Slide {slideIndex + 1} / {activeSlides.length}
                    </span>
                    <div className="flex items-center gap-1.5" role="group" aria-label="Selecionar slide">
                      {activeSlides.map((slide, index) => (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setSlideIndex(index)}
                          aria-label={`Ir para slide ${index + 1}`}
                          aria-current={index === slideIndex ? "true" : undefined}
                          className={`h-2 rounded-full transition-all motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5] ${
                            index === slideIndex
                              ? "w-6 bg-[#1E88E5]"
                              : "w-2 bg-[#1E88E5]/35 hover:bg-[#3B9DF2]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ) : null}

                {currentSlide.caption ? (
                  <p className="mt-2 text-xs leading-relaxed text-[#9AA4B2]">{currentSlide.caption}</p>
                ) : null}
              </div>

              <div className="flex flex-col p-6 sm:p-7">
                <span className="w-fit rounded-full border border-[#1E88E5]/35 bg-[#1E88E5]/10 px-3 py-1 text-xs font-medium text-[#3B9DF2]">
                  {activePost.category}
                </span>

                <h3
                  id={`post-modal-title-${activePost.id}`}
                  className="mt-4 pr-8 text-xl font-bold leading-snug text-[#F2F4F7] sm:text-2xl"
                >
                  {activePost.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#9AA4B2] sm:text-[15px]">
                  {activePost.summary}
                </p>

                {activePost.details && activePost.details.length > 0 ? (
                  <ul className="mt-5 space-y-3">
                    {activePost.details.map((detail) => (
                      <li
                        key={detail.label}
                        className="rounded-xl border border-white/10 bg-[#181A1D] p-3.5 text-sm leading-relaxed"
                      >
                        <strong className="block font-semibold text-[#F2F4F7]">
                          {detail.label}
                        </strong>
                        <span className="mt-1 block text-[#9AA4B2]">{detail.text}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                  {activePost.cta ? (
                    <a
                      href={activePost.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1E88E5] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9DF2]"
                    >
                      {activePost.cta.label}
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}

                  <a
                    href={siteConfig.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#181A1D] px-4 py-2.5 text-sm font-medium text-[#F2F4F7] transition hover:border-[#1E88E5] hover:text-[#3B9DF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E88E5]"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    Ver {siteConfig.links.instagramHandle} no Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
