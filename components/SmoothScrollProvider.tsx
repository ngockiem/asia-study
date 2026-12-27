"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      syncTouch: false,
      autoResize: true,
    });

    window.__lenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      if (href.startsWith("#")) {
        const el = document.querySelector<HTMLElement>(href);
        if (el) {
          event.preventDefault();
          lenis.scrollTo(el, { offset: -76, duration: 1.1 });
        }
        return;
      }

      if (href.startsWith("/") && href.includes("#")) {
        const [rawPath, hash] = href.split("#");
        const normalizedPath = rawPath || "/";
        if (normalizedPath === window.location.pathname && hash) {
          const el = document.getElementById(hash);
          if (el) {
            event.preventDefault();
            lenis.scrollTo(el, { offset: -76, duration: 1.1 });
          }
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  useEffect(() => {
    const lenis = window.__lenis;
    const hash = window.location.hash;

    if (hash) {
      const target = document.querySelector<HTMLElement>(hash);
      if (target) {
        const timer = window.setTimeout(() => {
          if (lenis) {
            lenis.scrollTo(target, { offset: -76, duration: 1.0 });
          } else {
            target.scrollIntoView({ behavior: "smooth" });
          }
        }, 80);
        return () => window.clearTimeout(timer);
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [pathname]);

  return <>{children}</>;
}
