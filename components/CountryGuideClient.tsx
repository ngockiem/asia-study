"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  Globe,
  GraduationCap,
  Landmark,
  LayoutGrid,
} from "lucide-react";
import SmoothImage from "./SmoothImage";
import { COUNTRY_PROFILES, type CountryKey } from "@/lib/data/site";

type FilterValue = "all" | CountryKey;

const FILTER_TABS: {
  id: FilterValue;
  label: string;
  count: string;
  icon: "all" | CountryKey;
}[] = [
  { id: "all", label: "Tất cả", count: "(04)", icon: "all" },
  { id: "japan", label: "Nhật Bản", count: "", icon: "japan" },
  { id: "korea", label: "Hàn Quốc", count: "", icon: "korea" },
  { id: "china", label: "Trung Quốc", count: "", icon: "china" },
  { id: "taiwan", label: "Đài Loan", count: "", icon: "taiwan" },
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

export default function CountryGuideClient() {
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  useEffect(() => {
    const param = searchParams.get("country");
    if (
      param === "japan" ||
      param === "korea" ||
      param === "china" ||
      param === "taiwan"
    ) {
      setActiveFilter(param);
    }
  }, [searchParams]);

  const filteredCountries =
    activeFilter === "all"
      ? COUNTRY_PROFILES
      : COUNTRY_PROFILES.filter((item) => item.id === activeFilter);

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-outline-variant">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase tracking-widest text-primary">
            CHỌN ĐIỂM ĐẾN PHÙ HỢP
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            BỐN QUỐC GIA TRỌNG ĐIỂM.
          </h2>
          <p className="font-headline italic text-headline-md text-primary -mt-1">
            đặc trưng văn hóa, chi phí &amp; cơ hội việc làm thực tế
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Lọc quốc gia du học"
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
                  {tab.label}
                  {tab.count ? ` ${tab.count}` : ""}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xl">
        <AnimatePresence mode="popLayout">
          {filteredCountries.map((country) => (
            <motion.article
              key={country.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              id={`country-${country.id}`}
              className={`bg-surface-container-low rounded-sm p-gutter-lg lg:p-gutter-xl shadow-sm border ${
                country.featuredBorder
                  ? "border-primary/35"
                  : "border-outline-variant"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                  <div className="relative overflow-hidden rounded-sm aspect-[16/10] bg-surface-container">
                    <SmoothImage
                      src={country.imageTop}
                      alt={country.imageTopAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded-sm font-label text-label-sm uppercase tracking-wider shadow-sm ${
                        country.citiesTagTone === "sand"
                          ? "bg-sand text-on-sand"
                          : "bg-surface text-on-surface"
                      }`}
                    >
                      {country.citiesTag}
                    </span>
                  </div>

                  <div className="relative overflow-hidden rounded-sm aspect-[16/9] bg-surface-container">
                    <SmoothImage
                      src={country.imageBottom}
                      alt={country.imageBottomAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black/70 to-transparent flex items-end p-3"
                      aria-hidden="true"
                    >
                      <span className="font-label text-label-sm uppercase tracking-wider text-surface">
                        {country.lifeTag}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-gutter-lg h-full justify-between">
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline-variant">
                      <div className="flex flex-col gap-1">
                        <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                          ✦ HỒ SƠ ĐIỂM ĐẾN · {country.label.toUpperCase()}
                        </span>
                        <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                          {country.title}
                        </h3>
                      </div>
                      <span className="px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant font-label text-label-sm text-on-surface">
                        {country.livingBudgetSummary}
                      </span>
                    </div>

                    <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                      {country.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                      {country.metrics.map((metric) => (
                        <div
                          key={metric.eyebrow}
                          className="bg-surface rounded-sm border border-outline-variant p-gutter-md flex flex-col gap-1"
                        >
                          <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                            {metric.eyebrow}
                          </span>
                          <span className="font-title text-title-md text-on-surface leading-snug">
                            {metric.value}
                          </span>
                          <span className="font-body text-body-sm text-on-surface-variant">
                            {metric.note}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-primary/5 border-l-2 border-primary px-gutter-md py-3 rounded-r-sm">
                      <p className="font-body text-body-sm text-on-surface">
                        <strong className="font-semibold text-primary">
                          {country.visaHighlightTitle}{" "}
                        </strong>
                        {country.visaHighlightBody}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm border-t border-outline-variant">
                    <Link
                      href={`/danh-sach-truong?country=${country.id}`}
                      className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-accent transition-colors"
                    >
                      <span>{country.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/dat-lich-tu-van"
                      className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary border-b border-primary pb-0.5 hover:text-accent hover:border-accent transition-colors"
                    >
                      <span>Đánh giá hồ sơ miễn phí</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
