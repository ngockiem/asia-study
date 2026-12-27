"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { NAV_ITEMS, SITE_INFO } from "@/lib/data/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 -mb-[72px] lg:-mb-[76px] h-[72px] lg:h-[76px] transition-all duration-300 ${
          scrolled
            ? "bg-primary/95 backdrop-blur-md border-b border-accent shadow-md"
            : "bg-gradient-to-b from-burgundy-deep/80 via-burgundy-deep/45 to-transparent"
        }`}
      >
        <div className="max-w-[1360px] mx-auto h-full px-gutter-md lg:px-gutter-xl flex items-center justify-between gap-4">
          <Link
            href="/"
            className="text-on-primary hover:text-sand transition-colors shrink-0"
            aria-label="AsiaEdu — Trang chủ"
          >
            <BrandLogo />
          </Link>

          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-label text-label-md transition-colors relative py-1 whitespace-nowrap ${
                    isActive
                      ? "text-sand"
                      : "text-on-primary/95 hover:text-sand"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-sand rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/dat-lich-tu-van"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-gutter-md lg:px-gutter-lg py-2.5 rounded-full bg-surface text-on-surface font-label text-label-sm lg:text-label-md hover:bg-sand transition-colors whitespace-nowrap shadow-sm"
            >
              <span>Đặt lịch tư vấn</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Mở menu điều hướng"
              aria-expanded={menuOpen}
              className="lg:hidden w-10 h-10 rounded-full border border-sand/40 bg-burgundy-deep/60 text-on-primary hover:bg-primary flex items-center justify-center transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[90] lg:hidden bg-black/60 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Menu di động AsiaEdu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-y-0 right-0 w-full max-w-sm bg-burgundy-deep text-on-primary shadow-2xl flex flex-col justify-between p-gutter-lg overflow-y-auto"
            >
              <div className="flex flex-col gap-gutter-lg">
                <div className="flex items-center justify-between pb-gutter-md border-b border-sand/25">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="text-on-primary"
                  >
                    <BrandLogo />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Đóng menu"
                    className="w-10 h-10 rounded-full border border-sand/35 text-on-primary hover:bg-white/10 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Menu di động" className="flex flex-col">
                  {NAV_ITEMS.map((item) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between py-4 border-b border-sand/20 transition-colors ${
                          isActive
                            ? "text-sand"
                            : "text-on-primary hover:text-sand"
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-headline text-title-lg text-sand/80 tabular-nums">
                            {item.num}
                          </span>
                          <span className="font-headline text-headline-md">
                            {item.label}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-sand/75" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-sand/25">
                <Link
                  href="/dat-lich-tu-van"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 w-full px-gutter-lg py-3.5 rounded-full bg-surface text-on-surface font-label text-label-md hover:bg-sand transition-colors"
                >
                  <span>Đặt lịch tư vấn miễn phí</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${SITE_INFO.hotline.replace(/\s+/g, "")}`}
                  className="flex items-center justify-center gap-2 font-label text-label-md text-sand"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Hotline: {SITE_INFO.hotline}</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
