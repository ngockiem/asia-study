"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export interface FaqEntry {
  num?: string;
  eyebrow?: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqEntry[];
  numbered?: boolean;
}

export default function FaqAccordion({ items, numbered = false }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-gutter-sm">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <article
            key={item.question}
            className={`bg-surface-container-low rounded-sm border transition-colors duration-state-change ${
              isOpen
                ? "border-primary/40 shadow-sm"
                : "border-outline-variant hover:border-primary/40"
            } ${numbered ? "px-gutter-lg" : ""}`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className={`w-full flex items-center justify-between gap-gutter-md text-left ${
                numbered ? "py-gutter-md" : "px-gutter-lg py-gutter-md"
              }`}
            >
              {numbered ? (
                <div className="flex items-start gap-gutter-md">
                  <span className="font-headline text-title-lg text-accent tabular-nums leading-7 shrink-0">
                    {item.num}
                  </span>
                  <div className="flex flex-col gap-1">
                    {item.eyebrow && (
                      <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                        {item.eyebrow}
                      </span>
                    )}
                    <span className="font-title text-title-lg text-on-surface">
                      {item.question}
                    </span>
                  </div>
                </div>
              ) : (
                <span className="font-title text-title-md text-on-surface">
                  {item.question}
                </span>
              )}

              {numbered ? (
                <span className="w-8 h-8 rounded-full border border-outline-variant bg-surface flex items-center justify-center shrink-0">
                  <ChevronDown
                    className={`w-4 h-4 text-primary transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>
              ) : (
                <ChevronDown
                  className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              )}
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className={
                      numbered
                        ? "pb-gutter-md pl-8 font-body text-body-md text-on-surface-variant max-w-prose"
                        : "px-gutter-lg pb-gutter-md pt-gutter-sm border-t border-outline-variant font-body text-body-sm text-on-surface-variant"
                    }
                  >
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
