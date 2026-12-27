"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SmoothImage from "./SmoothImage";

interface GalleryPhoto {
  src: string;
  alt: string;
}

interface UniversityLightboxProps {
  universityName: string;
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function UniversityLightbox({
  universityName,
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: UniversityLightboxProps) {
  useEffect(() => {
    if (currentIndex === null) return;
    window.__lenis?.stop();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((currentIndex + 1) % photos.length);
      if (e.key === "ArrowLeft")
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", handleKey);
    };
  }, [currentIndex, photos.length, onClose, onNavigate]);

  const activePhoto = currentIndex !== null ? photos[currentIndex] : null;

  return (
    <AnimatePresence>
      {currentIndex !== null && activePhoto && (
        <motion.div
          role="dialog"
          aria-modal="true"
          data-lenis-prevent
          aria-label={`Hình ảnh ${universityName}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-burgundy-deep border border-sand/30 rounded-sm overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-sand/20 text-on-primary">
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm uppercase tracking-wider text-sand truncate">
                  {universityName}
                </span>
                <span className="font-body text-body-sm text-on-primary/90 truncate">
                  {activePhoto.alt}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-label text-label-sm text-sand tabular-nums">
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng ảnh"
                  className="w-9 h-9 rounded-full border border-sand/35 text-on-primary hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] bg-black">
              <SmoothImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
              <button
                type="button"
                aria-label="Ảnh trước"
                onClick={() =>
                  onNavigate((currentIndex - 1 + photos.length) % photos.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 border border-sand/40 text-on-primary hover:bg-primary flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Ảnh tiếp theo"
                onClick={() => onNavigate((currentIndex + 1) % photos.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 border border-sand/40 text-on-primary hover:bg-primary flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
