"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { WORKFLOW_STEPS, type WorkflowColor } from "@/data/landing";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const colorVars: Record<WorkflowColor, { text: string; bg: string }> = {
  amber: { text: "var(--amber)", bg: "var(--amber-bg)" },
  blue: { text: "var(--blue)", bg: "var(--blue-bg)" },
  emerald: { text: "var(--emerald)", bg: "var(--emerald-bg)" },
  indigo: { text: "var(--indigo)", bg: "var(--indigo-bg)" },
};

export function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = WORKFLOW_STEPS[activeIndex] ?? WORKFLOW_STEPS[0];
  const palette = colorVars[current.color];

  return (
    <section
      id="alur"
      className="border-y border-[var(--border-subtle)] bg-[var(--surface-alt)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <Reveal className="max-w-[660px]">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.45rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-[var(--text)] text-balance">
            Transparan dari meja kasir hingga diambil.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[var(--text-muted)]">
            Pilih tahap di bawah untuk melihat bagaimana setiap status menjaga
            ketertiban operasional outlet Anda.
          </p>
        </Reveal>

        {/* Step Tabs */}
        <div
          role="tablist"
          aria-label="Tahap alur pesanan"
          className="mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {WORKFLOW_STEPS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const c = colorVars[item.color];
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="workflow-panel"
                id={`workflow-tab-${item.step}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "flex flex-col items-start rounded-[16px] border p-4 text-left transition-[border-color,background-color,box-shadow,transform] duration-150 active:scale-[0.98] cursor-pointer",
                  isSelected
                    ? "border-[var(--primary)] bg-[var(--surface)] shadow-[var(--shadow-sm)]"
                    : "border-[var(--border)] bg-[var(--surface)]/70 hover:bg-[var(--surface)] hover:border-[var(--text-faint)]"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="mono text-[12px] font-semibold text-[var(--text-faint)]">
                    {item.step}
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 text-[10.5px] font-bold"
                    style={{ backgroundColor: c.bg, color: c.text }}
                  >
                    {item.pill}
                  </span>
                </div>
              <span className="mt-4 flex flex-col gap-1">
                <span className="text-[13.5px] font-bold leading-snug text-[var(--text)]">
                  {item.title}
                </span>
              </span>
              </button>
            );
          })}
        </div>

        {/* Panel + Live Ticket Preview */}
        <div
          id="workflow-panel"
          role="tabpanel"
          aria-labelledby={`workflow-tab-${current.step}`}
          className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div
            key={current.step}
            className="swap-in rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] md:p-8"
          >
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.04em]"
              style={{ backgroundColor: palette.bg, color: palette.text }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: palette.text }}
              />
              {current.tag}
            </span>

            <h3 className="mt-4 text-[22px] font-extrabold tracking-[-0.025em] text-[var(--text)]">
              {current.title}
            </h3>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.65] text-[var(--text-muted)]">
              {current.description}
            </p>

            <ul className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-5">
              {current.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-[14.5px] text-[var(--text)]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary-deep)]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.3} />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ticket Preview */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] md:p-7">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div>
                <span className="text-[11px] font-medium text-[var(--text-faint)]">
                  Pratinjau Nota Aktif
                </span>
                <p className="mono mt-0.5 text-[15px] font-semibold text-[var(--text)]">
                  #INV-2026-084
                </p>
              </div>
              <span
                key={`pill-${current.step}`}
                className="swap-in rounded-full px-3 py-1 text-[12px] font-bold"
                style={{ backgroundColor: palette.bg, color: palette.text }}
              >
                {current.pill}
              </span>
            </div>

            <dl className="mt-5 space-y-3.5 text-[14px]">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--text-muted)]">Pelanggan</dt>
                <dd className="font-semibold text-[var(--text)]">Rina Kusuma</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--text-muted)]">Layanan</dt>
                <dd className="font-semibold text-[var(--text)]">
                  Cuci Komplit (4.5 kg)
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[var(--text-muted)]">Outlet</dt>
                <dd className="font-semibold text-[var(--text)]">
                  Cabang Kemang
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-dashed border-[var(--border)] pt-3.5">
                <dt className="font-semibold text-[var(--text)]">
                  Total Tagihan
                </dt>
                <dd className="mono text-[16px] font-bold text-[var(--primary-deep)]">
                  Rp 36.000
                </dd>
              </div>
            </dl>

            <div className="mt-6 grid grid-cols-4 gap-1.5">
              {WORKFLOW_STEPS.map((s, idx) => {
                const c = colorVars[s.color];
                const reached = idx <= activeIndex;
                return (
                  <div key={s.step} className="space-y-1.5">
                    <div
                      className="h-1.5 w-full rounded-full transition-colors duration-200"
                      style={{
                        backgroundColor: reached
                          ? c.text
                          : "var(--surface-subtle)",
                      }}
                    />
                    <span className="block text-center text-[10.5px] font-medium text-[var(--text-faint)]">
                      {s.pill}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
