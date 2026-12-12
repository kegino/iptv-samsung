import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        const indexLabel = String(i + 1).padStart(2, "0");

        return (
          <div
            key={item.q}
            className={cn(
              "rounded-xl overflow-hidden transition-all duration-200",
              isOpen
                ? "metal-card border-sky-400/45 shadow-[0_0_28px_-14px_rgba(56,189,248,0.45)]"
                : "metal-card hover:border-sky-400/30",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-sky-400/5"
            >
              <span className="flex items-start gap-3.5">
                <span
                  className={cn(
                    "mt-0.5 font-display text-xs font-bold tracking-widest",
                    isOpen ? "text-accent" : "text-slate-500",
                  )}
                >
                  {indexLabel}
                </span>
                <span className="font-display text-base font-semibold text-foreground sm:text-lg">
                  {item.q}
                </span>
              </span>
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-md border transition-all",
                  isOpen
                    ? "border-accent/40 bg-accent/15 text-accent"
                    : "border-sky-400/15 bg-[#080F1E] text-slate-400",
                )}
              >
                <ChevronDown
                  className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </span>
            </button>

            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-sky-400/10 px-5 pb-5 pt-4 pl-14 text-sm leading-relaxed text-slate-300 sm:text-base"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
