"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/landing";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="mx-auto max-w-[820px] px-5 md:px-8">
        <Reveal className="text-center">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.45rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-[var(--text)] text-balance">
            Pertanyaan yang sering diajukan.
          </h2>
        </Reveal>

        <div className="mt-9 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;

            return (
              <div
                key={item.question}
                className={cn(
                  "rounded-[16px] border bg-[var(--surface)] transition-colors duration-150",
                  isOpen
                    ? "border-[var(--primary)] shadow-[var(--shadow-sm)]"
                    : "border-[var(--border)]"
                )}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15.5px] font-bold tracking-[-0.01em] text-[var(--text)] cursor-pointer md:px-6"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200",
                        isOpen && "rotate-180 text-[var(--primary)]"
                      )}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[14.5px] leading-[1.65] text-[var(--text-muted)] md:px-6">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
