"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SmoothImage from "./SmoothImage";
import HeroPetals from "./HeroPetals";
import { HOME_HERO_SLIDES } from "@/lib/data/site";

export default function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const slide = HOME_HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (isHovered) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HOME_HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isHovered, activeIndex]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  return (
    <section
      id="hero-stage"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setIsHovered(false);
        setParallax({ x: 0, y: 0 });
      }}
      style={{ backgroundColor: slide.bgColor }}
      className="relative overflow-hidden bg-primary text-on-primary min-h-[700px] lg:h-[780px] pt-24 lg:pt-24 flex items-center transition-colors duration-700"
    >
      {/* Layer 1: 60% Left — Dynamic Country Color + 2D Gold Line-Art Illustration */}
      <div
        id="hero-backdrop-panel"
        style={{ backgroundColor: slide.bgColor }}
        className="absolute inset-y-0 left-0 w-full lg:w-[60%] z-0 pointer-events-none select-none overflow-hidden transition-all duration-700 ease-state-change"
        aria-hidden="true"
      >
        <div
          key={`lineart-${slide.id}`}
          className="relative w-full h-full hero-lineart-animate"
          style={{
            transform: `translate3d(${parallax.x * -10}px, ${parallax.y * -8}px, 0) scale(1.22)`,
          }}
        >
          <SmoothImage
            src={slide.lineArt}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-center opacity-35"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/35" />
      </div>

      {/* Layer 2: 40% Right — Dynamic Country Campus/Landmark Photo + Clean 60/40 Seam */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[40%] overflow-hidden z-10 border-l border-sand/45 pointer-events-none select-none transition-transform duration-state-change ease-state-change bg-burgundy-deep">
        <div
          key={`photo-${slide.id}`}
          className="relative w-full h-full hero-photo-animate"
          style={{
            transform: `translate3d(${parallax.x * 12}px, ${parallax.y * 8}px, 0) scale(1.05)`,
          }}
        >
          <SmoothImage
            src={slide.photo}
            alt={slide.photoAlt}
            fill
            priority
            sizes="40vw"
            className="object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/35"
          aria-hidden="true"
        />
      </div>

      {/* Falling Petals Layer */}
      <HeroPetals colors={slide.petals} />

      {/* Layer 3: Foreground Student Cutout Centered on 60/40 Seam */}
      <div
        className="hidden lg:flex items-end justify-center absolute -bottom-[21%] left-[60%] -translate-x-[56%] h-[112%] w-[520px] xl:w-[580px] z-20 pointer-events-none select-none"
        aria-hidden="true"
      >
        <div
          className="relative h-full w-full flex items-end transition-transform duration-state-change ease-state-change"
          style={{
            transform: `translate3d(${parallax.x * 18}px, ${parallax.y * 6}px, 0)`,
          }}
        >
          <SmoothImage
            src="/images/fadb317e7fa08bb7b9d6e61ae52115ac_photoro_1391c3_1.png"
            alt="Nữ du học sinh châu Á thanh lịch cầm sổ tay"
            fill
            priority
            sizes="580px"
            className="object-contain object-bottom drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Foreground Editorial Content Container */}
      <div className="relative z-30 w-full max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl py-section-md lg:py-gutter-xl h-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-xl">
        {/* Left 39%: Oversized Editorial Typography */}
        <div className="w-full lg:w-[39%] flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md items-start">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-widest text-on-primary">
                HÀNH TRÌNH BẮT ĐẦU TẠI ĐÂY
              </span>
              <span className="px-2.5 py-0.5 rounded-full border border-sand/50 bg-black/25 font-label text-label-sm uppercase tracking-wider text-on-primary">
                {slide.pill}
              </span>
            </div>

            <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary font-semibold tracking-tight">
              Mở ra thế giới.
              <br />
              Kiến tạo tương lai.
            </h1>

            <p className="font-body text-body-lg text-on-primary opacity-95 max-w-[420px]">
              Khám phá những cơ hội học tập tại châu Á với lộ trình phù hợp, sự
              chuẩn bị vững chắc và người đồng hành đáng tin cậy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#destinations"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3.5 rounded-full bg-surface text-on-surface font-label text-label-lg transition-colors duration-state-change hover:bg-sand"
            >
              <span>Khám phá điểm đến</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/dat-lich-tu-van"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3.5 rounded-full border border-sand/75 text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-black/25"
            >
              <span>Đăng ký tư vấn</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Mobile-only Layered Student Visual */}
        <div className="lg:hidden relative rounded-md overflow-hidden min-h-[340px] flex items-end justify-center bg-burgundy-deep">
          <SmoothImage
            src={slide.photo}
            alt={slide.photoAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover transition-opacity duration-500"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/25"
            aria-hidden="true"
          />
          <div className="relative z-10 w-[116%] max-w-[480px] aspect-[3/4] -mb-[22%] pointer-events-none select-none">
            <SmoothImage
              src="/images/fadb317e7fa08bb7b9d6e61ae52115ac_photoro_1391c3_1.png"
              alt="Nữ du học sinh châu Á thanh lịch cầm sổ tay"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        {/* Far Right (bottom-right): 3-Thumbnail Visual Slide Switcher */}
        <div className="w-full lg:w-auto lg:ml-auto lg:self-end shrink-0">
          <div
            className="flex items-center justify-center lg:justify-end gap-2.5"
            role="tablist"
            aria-label="Chuyển bối cảnh quốc gia"
          >
            {HOME_HERO_SLIDES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative w-20 h-24 sm:w-24 sm:h-28 rounded-md overflow-hidden border-2 shrink-0 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface ${
                    isActive
                      ? "border-surface shadow-lg scale-[1.03]"
                      : "border-sand/40 opacity-80 hover:opacity-100"
                  }`}
                >
                  <SmoothImage
                    src={item.photo}
                    alt={item.label}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-1.5 inset-x-1.5 text-left font-label text-label-sm text-on-primary leading-tight">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
