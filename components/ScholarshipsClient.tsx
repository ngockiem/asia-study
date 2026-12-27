"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  Calendar,
  Globe,
  GraduationCap,
  Landmark,
  LayoutGrid,
} from "lucide-react";
import SmoothImage from "./SmoothImage";
import { SCHOLARSHIPS, type CountryKey } from "@/lib/data/site";

type FilterValue = "all" | CountryKey;

const FILTER_TABS: {
  id: FilterValue;
  label: string;
  count: string;
  icon: "all" | CountryKey;
}[] = [
  { id: "all", label: "Tất cả", count: "(08)", icon: "all" },
  { id: "japan", label: "Nhật Bản", count: "(02)", icon: "japan" },
  { id: "korea", label: "Hàn Quốc", count: "(02)", icon: "korea" },
  { id: "china", label: "Trung Quốc", count: "(02)", icon: "china" },
  { id: "taiwan", label: "Đài Loan", count: "(02)", icon: "taiwan" },
];

function FilterIcon({ icon, active }: { icon: "all" | CountryKey; active: boolean }) {
  const cls = `w-4 h-4 shrink-0 ${active ? "text-sand" : "text-primary"}`;
  switch (icon) {
    case "all":
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case "japan":
      return <Landmark className={cls} aria-hidden="true" />;
    case "korea":
      return <Building2 className={cls} aria-hidden="true" />;
    case "china":
      return <GraduationCap className={cls} aria-hidden="true" />;
    case "taiwan":
      return <Globe className={cls} aria-hidden="true" />;
  }
}

export default function ScholarshipsClient() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filteredScholarships =
    activeFilter === "all"
      ? SCHOLARSHIPS
      : SCHOLARSHIPS.filter((item) => item.country === activeFilter);

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-outline-variant">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase tracking-widest text-primary">
            CHƯƠNG TRÌNH TÀI TRỢ 2026
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            CÁC SUẤT HỌC BỔNG TRỌNG ĐIỂM.
          </h2>
          <p className="font-headline italic text-headline-md text-primary -mt-1">
            từ học bổng Chính phủ toàn phần đến ưu đãi trực tiếp từ trường
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Lọc học bổng theo quốc gia"
          className="flex flex-wrap items-center gap-gutter-sm"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex items-center gap-1.5 px-gutter-md py-2.5 rounded-full font-label text-label-md transition-colors duration-state-change border ${
                  isActive
                    ? "bg-primary text-on-primary border-primary shadow-sm"
                    : "bg-surface-container-low text-on-surface border-outline-variant hover:border-primary hover:text-primary"
                }`}
              >
                <FilterIcon icon={tab.icon} active={isActive} />
                <span>
                  {tab.label} {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <AnimatePresence mode="popLayout">
          {filteredScholarships.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`bg-surface-container-low rounded-sm overflow-hidden shadow-sm border flex flex-col ${
                item.featured ? "border-primary/40" : "border-outline-variant"
              }`}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-surface-container">
                <SmoothImage
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25"
                  aria-hidden="true"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-surface/95 text-on-surface font-label text-label-sm uppercase tracking-wider shadow-sm">
                  {item.tag}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-burgundy-deep/90 text-on-primary font-label text-label-sm">
                  <Calendar className="w-3.5 h-3.5 text-sand" aria-hidden="true" />
                  <span>{item.deadline}</span>
                </span>
              </div>

              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {item.title}
                  </h3>
                  <div className="bg-primary/5 border-l-2 border-primary px-3 py-2 rounded-r-sm">
                    <span className="font-title text-title-md text-primary">
                      {item.value}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.description}
                  </p>
                  <ul className="flex flex-col gap-1.5 pt-1">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 font-body text-body-sm text-on-surface"
                      >
                        <span
                          className="text-accent leading-none mt-1 shrink-0"
                          aria-hidden="true"
                        >
                          ✦
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-outline-variant">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {item.level}
                  </span>
                  <Link
                    href="/dat-lich-tu-van"
                    className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-accent transition-colors"
                  >
                    <span>Đánh giá hồ sơ</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
