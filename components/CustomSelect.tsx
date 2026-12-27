"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  sub: string;
}

interface CustomSelectProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}

export default function CustomSelect({
  id,
  label,
  icon,
  value,
  options,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={`flex flex-col gap-1.5 relative ${open ? "z-30" : "z-10"}`}
    >
      <span id={`${id}-label`} className="font-label text-label-md text-on-surface">
        {label}
      </span>
      <input type="hidden" id={id} name={id} value={value} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={`${id}-label`}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2.5 rounded-sm border bg-surface px-3.5 py-2.5 text-left transition-colors duration-state-change focus:outline-none focus:ring-1 focus:ring-primary ${
          open ? "border-primary ring-1 ring-primary" : "border-outline hover:border-primary"
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <span className="text-primary shrink-0" aria-hidden="true">
            {icon}
          </span>
          <span className="flex flex-col min-w-0">
            <span className="font-body text-body-md text-on-surface truncate">
              {selected.value}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant truncate">
              {selected.sub}
            </span>
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-on-surface-variant shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 top-full mt-1.5 rounded-sm border border-primary/30 bg-surface shadow-lg py-1.5 z-40"
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-surface-container ${
                    isSelected ? "bg-primary/5" : ""
                  }`}
                >
                  <span className="flex flex-col min-w-0">
                    <span className="font-body text-body-md text-on-surface">
                      {opt.value}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {opt.sub}
                    </span>
                  </span>
                  <Check
                    className={`w-4 h-4 text-primary shrink-0 transition-opacity ${
                      isSelected ? "opacity-100" : "opacity-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
