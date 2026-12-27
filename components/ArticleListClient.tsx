"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, RotateCcw, Search, X } from "lucide-react";
import SmoothImage from "./SmoothImage";
import {
  ARTICLES,
  type ArticleFilterCategory,
} from "@/lib/data/articles";

type CategoryTab = "all" | ArticleFilterCategory;

const CATEGORY_TABS: { id: CategoryTab; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "scholarship", label: "Học bổng" },
  { id: "visa", label: "Visa" },
  { id: "life", label: "Đời sống" },
  { id: "university", label: "Chọn trường" },
];

export default function ArticleListClient() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryTab>("all");

  const listArticles = useMemo(() => ARTICLES.slice(1), []);

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return listArticles.filter((article) => {
      const matchCat =
        activeCategory === "all" || article.filterCategory === activeCategory;
      if (!matchCat) return false;
      if (!normalized) return true;
      const haystack =
        `${article.title} ${article.excerpt} ${article.categoryLabel} ${article.searchKeywords}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [listArticles, activeCategory, query]);

  const handleReset = () => {
    setQuery("");
    setActiveCategory("all");
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md pb-gutter-lg border-b border-outline-variant">
        <div
          role="tablist"
          aria-label="Lọc bài viết theo chủ đề"
          className="flex flex-wrap items-center gap-gutter-sm"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change border ${
                  isActive
                    ? "bg-primary text-on-primary border-primary shadow-sm"
                    : "bg-surface-container-low text-on-surface border-outline-variant hover:border-primary hover:text-primary"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="article-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm học bổng, visa, quốc gia..."
            aria-label="Tìm kiếm bài viết"
            className="w-full rounded-full border border-outline-variant bg-surface-container-low pl-10 pr-9 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 -mt-3">
        <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
          Hiển thị {filteredArticles.length} / {listArticles.length} bài viết chuyên sâu
        </span>
        {(query || activeCategory !== "all") && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-primary hover:text-accent transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Đặt lại bộ lọc</span>
          </button>
        )}
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          <AnimatePresence mode="popLayout">
            {filteredArticles.map((article) => (
              <motion.article
                key={article.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-surface-container-low rounded-sm border border-outline-variant overflow-hidden shadow-sm hover:border-primary/45 transition-colors flex flex-col"
              >
                <Link
                  href={`/thong-tin/${article.slug}`}
                  className="flex flex-col h-full"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-container">
                    <SmoothImage
                      src={article.cover}
                      alt={article.coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 32vw"
                      className="object-cover transition-transform duration-surface-enter group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-surface/95 text-on-surface font-label text-label-sm uppercase tracking-wider shadow-sm">
                      {article.badgeShort}
                    </span>
                  </div>

                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm text-primary uppercase tracking-wider truncate">
                          {article.categoryLabel}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                          {article.date}
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-md text-on-surface group-hover:text-primary transition-colors leading-snug pt-1">
                        {article.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    <span className="pt-gutter-sm border-t border-outline-variant inline-flex items-center gap-1.5 font-label text-label-md text-primary group-hover:text-accent transition-colors">
                      <span>Đọc chi tiết</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="bg-surface-container-low rounded-sm border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <p className="font-headline text-headline-md text-on-surface">
            Không tìm thấy bài viết phù hợp
          </p>
          <p className="font-body text-body-sm text-on-surface-variant max-w-md">
            Hãy thử từ khóa khác như MEXT, GKS, CSC, visa Hàn Quốc hoặc đặt lại
            bộ lọc để xem toàn bộ cẩm nang du học.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-accent transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Xem tất cả bài viết</span>
          </button>
        </div>
      )}
    </div>
  );
}
