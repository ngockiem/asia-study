"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SmoothImage from "./SmoothImage";
import { STUDENT_STORIES } from "@/lib/data/site";

export default function StoriesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const story = STUDENT_STORIES[activeIndex];

  const handleSelect = (idx: number) => {
    setDirection(idx >= activeIndex ? "next" : "prev");
    setActiveIndex(idx);
  };

  const handleNext = () => {
    setDirection("next");
    setActiveIndex((prev) => (prev + 1) % STUDENT_STORIES.length);
  };

  const handlePrev = () => {
    setDirection("prev");
    setActiveIndex(
      (prev) => (prev - 1 + STUDENT_STORIES.length) % STUDENT_STORIES.length
    );
  };

  return (
    <div className="flex flex-col">
      {/* Overlapping Editorial Story Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 relative">
          <div className="relative pt-3 pl-3">
            <div
              className="absolute top-0 left-0 right-4 bottom-4 border border-outline-variant rounded-sm pointer-events-none"
              aria-hidden="true"
            />
            <div
              key={`img-${story.id}`}
              className={`relative overflow-hidden rounded-sm shadow-sm aspect-[4/5] bg-surface-container ${
                direction === "next" ? "story-curtain-next" : "story-curtain-prev"
              }`}
            >
              <SmoothImage
                src={story.image}
                alt={story.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-sm bg-surface/95 text-primary font-label text-label-sm uppercase tracking-wider shadow-sm">
                {story.location}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <blockquote className="relative z-10 lg:-ml-16 bg-burgundy-deep text-on-burgundy-deep p-gutter-lg lg:p-gutter-xl shadow-lg flex flex-col gap-gutter-md ticket-mask">
            <div className="flex items-center justify-between">
              <span
                className="font-headline text-display-lg text-sand leading-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <span className="font-label text-label-sm uppercase tracking-widest text-sand">
                {story.counter}
              </span>
            </div>

            <p className="font-headline italic text-headline-md lg:text-headline-lg text-on-burgundy-deep -mt-2">
              {story.quote}
            </p>

            <div className="pt-gutter-md border-t border-sand/30 flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex flex-col">
                <cite className="not-italic font-title text-title-lg text-on-burgundy-deep">
                  {story.author}
                </cite>
                <span className="font-body text-body-sm text-sand">
                  {story.program}
                </span>
              </div>
              <span className="font-label text-label-sm uppercase tracking-wider px-3 py-1 rounded-full border border-sand/50 text-sand">
                {story.badge}
              </span>
            </div>
          </blockquote>
        </div>
      </div>

      {/* Editorial Slide Controls Bar (Below) */}
      <div className="mt-gutter-xl pt-gutter-lg border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="tablist"
          aria-label="Chọn câu chuyện du học sinh"
        >
          {STUDENT_STORIES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(idx)}
                className={`px-4 py-2 rounded-full font-label text-label-sm uppercase tracking-wider transition-colors ${
                  isActive
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary hover:text-primary"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Câu chuyện trước"
            className="w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary hover:bg-primary hover:text-on-primary inline-flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Câu chuyện tiếp theo"
            className="w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary hover:bg-primary hover:text-on-primary inline-flex items-center justify-center transition-colors"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
