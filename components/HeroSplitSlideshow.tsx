"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SmoothImage from "./SmoothImage";
import HeroPetals from "./HeroPetals";

export interface HeroSlideImage {
  src: string;
  alt: string;
}

interface HeroSplitSlideshowProps {
  eyebrow: string;
  title: string;
  italicSubtitle: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  slides: HeroSlideImage[];
  minHeightClass?: string;
}

export default function HeroSplitSlideshow({
  eyebrow,
  title,
  italicSubtitle,
  description,
  primaryCta,
  secondaryCta,
  slides,
  minHeightClass = "min-h-[580px] lg:min-h-[680px]",
}: HeroSplitSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedIndices, setLoadedIndices] = useState<number[]>(() =>
    slides.length > 1 ? [0, 1] : [0]
  );

  useEffect(() => {
    if (slides.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const preload = (activeIndex + 1) % slides.length;
    setLoadedIndices((curr) => {
      if (curr.includes(activeIndex) && curr.includes(preload)) return curr;
      const next = new Set(curr);
      next.add(activeIndex);
      next.add(preload);
      return Array.from(next);
    });
  }, [activeIndex, slides.length]);

  const activeSlide = slides[activeIndex] ?? slides[0];

  return (
    <section
      className={`relative overflow-hidden bg-primary text-on-primary ${minHeightClass} pt-24 lg:pt-28 flex items-center border-b border-sand/20`}
    >
      {/* Layer 1: 40% Left — Deep Burgundy + 2 Detailed 2D Gold/Ivory Illustrations */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-[calc(40%+50px)] z-0 pointer-events-none select-none overflow-hidden flex flex-col bg-primary">
        <div className="relative w-full h-1/2 overflow-hidden">
          <SmoothImage
            src="/images/shared_hero_2d_university_gatehouse_top_3x.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-center opacity-50 scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-burgundy-deep/30 via-transparent to-primary/80"
            aria-hidden="true"
          />
        </div>
        <div className="relative w-full h-1/2 overflow-hidden">
          <SmoothImage
            src="/images/shared_hero_2d_scroll_compass_bottom_3x.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-center opacity-50 scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/45 via-transparent to-primary/80"
            aria-hidden="true"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-burgundy-deep/90 via-primary/85 to-primary/50"
          aria-hidden="true"
        />
      </div>

      {/* Layer 2: 60% Right — Automatic 3s Editorial Slideshow */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[calc(60%-50px)] overflow-hidden z-10 border-l border-sand/45 pointer-events-none select-none bg-burgundy-deep">
        {slides.map((slide, idx) =>
          loadedIndices.includes(idx) ? (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === activeIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <SmoothImage
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="60vw"
                className="object-cover object-center scale-[1.03]"
              />
            </div>
          ) : null
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20"
          aria-hidden="true"
        />
      </div>

      {/* Falling Petals Layer */}
      <HeroPetals compact viewBox="0 0 1440 660" />

      {/* Foreground Content */}
      <div className="relative z-30 w-full max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl py-section-md lg:py-section-lg flex flex-col gap-gutter-lg">
        <div className="w-full lg:w-[37%] flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-wider text-sand hover:text-on-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Trang chủ</span>
            </Link>
            <span className="text-sand/50" aria-hidden="true">
              ·
            </span>
            <span className="font-label text-label-sm uppercase tracking-widest text-sand">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary font-semibold tracking-tight">
            {title}
          </h1>
          <p className="font-headline italic text-headline-md text-sand -mt-1">
            {italicSubtitle}
          </p>
          <p className="font-body text-body-lg text-on-primary/95 max-w-prose">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-surface text-on-surface font-label text-label-lg transition-colors duration-state-change hover:bg-sand"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href={secondaryCta.href}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full border border-sand/60 text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-black/25"
            >
              <span>{secondaryCta.label}</span>
            </Link>
          </div>
        </div>

        {/* Mobile preview banner (clean, bottom caption only ~30%) */}
        {activeSlide && (
          <div className="lg:hidden relative rounded-sm overflow-hidden aspect-[16/9] border border-sand/35 shadow-lg">
            {slides.map((slide, idx) =>
              loadedIndices.includes(idx) ? (
                <div
                  key={slide.src}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <SmoothImage
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
              ) : null
            )}
            <div
              className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-black/75 to-transparent flex items-end p-3"
              aria-hidden="true"
            >
              <span className="font-label text-label-sm text-surface/95 truncate">
                {activeSlide.alt}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
