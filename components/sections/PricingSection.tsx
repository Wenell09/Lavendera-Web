"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import {
  PRICING_HIGHLIGHTS,
  PRICING_PLANS,
  SUBSCRIPTION_STEPS,
} from "@/data/landing";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section
      id="harga"
      className="border-y border-[var(--border-subtle)] bg-[var(--surface-alt)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.45rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-[var(--text)] text-balance">
            Mulai gratis, scale up kapan saja.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[var(--text-muted)]">
            Setiap pendaftaran akun bisnis otomatis mendapatkan Free Trial
            paket PRO selama 14 hari tanpa perlu kartu kredit.
          </p>
        </Reveal>

        {/* 4 Value Highlights — editorial strip */}
        <dl className="mt-8 grid grid-cols-1 divide-y divide-[var(--border)] rounded-[16px] border border-[var(--border)] bg-[var(--surface)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PRICING_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.title}
              className={`px-5 py-4 ${
                idx < 2 ? "sm:border-b sm:border-[var(--border)] lg:border-b-0" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)] lg:border-l-0" : ""}`}
            >
              <dt className="text-[13.5px] font-bold text-[var(--text)]">
                {item.title}
              </dt>
              <dd className="mt-0.5 text-[12.5px] text-[var(--text-muted)]">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>

        {/* Billing Toggle */}
        <div className="mt-9 flex justify-center">
          <div
            role="group"
            aria-label="Pilih siklus tagihan"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[var(--shadow-sm)]"
          >
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              aria-pressed={billing === "monthly"}
              className={cn(
                "rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer",
                billing === "monthly"
                  ? "bg-[var(--primary)] text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              )}
            >
              Bulanan
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              aria-pressed={billing === "yearly"}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer",
                billing === "yearly"
                  ? "bg-[var(--primary)] text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              )}
            >
              <span>Tahunan</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10.5px] font-bold",
                  billing === "yearly"
                    ? "bg-white/20 text-white"
                    : "bg-[var(--lavender-soft)] text-[var(--lavender-deep)]"
                )}
              >
                Hemat 2 Bulan
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto mt-8 grid max-w-[500px] grid-cols-1 gap-5 lg:max-w-none lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const price =
              billing === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
            const period =
              billing === "monthly"
                ? plan.pricePeriodMonthly
                : plan.pricePeriodYearly;

            return (
              <div
                key={plan.id}
                className={cn(
                  "relative flex flex-col justify-between rounded-[22px] border bg-[var(--surface)] p-6 md:p-7",
                  plan.featured
                    ? "border-2 border-[var(--lavender)] shadow-[var(--shadow-md)]"
                    : "border-[var(--border)]"
                )}
              >
                <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[19px] font-extrabold tracking-[-0.02em] text-[var(--text)]">
                      {plan.name}
                    </h3>
                    <span className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-bold tracking-[0.04em] text-[var(--text-muted)]">
                      {plan.tier}
                    </span>
                  </div>
                  {plan.featured && (
                    <span className="inline-flex items-center rounded-full bg-[var(--lavender)] px-2.5 py-1 text-[11px] font-bold text-white">
                      Rekomendasi
                    </span>
                  )}
                </div>

                  <p className="mt-2 text-[14px] text-[var(--text-muted)]">
                    {plan.description}
                  </p>

                  <div
                    key={`${plan.id}-${billing}`}
                    className="swap-in mt-5 flex items-baseline gap-1.5"
                  >
                    <span className="mono text-[2rem] font-extrabold leading-none tracking-[-0.03em] text-[var(--text)]">
                      {price}
                    </span>
                    <span className="text-[13.5px] font-medium text-[var(--text-muted)]">
                      {period}
                    </span>
                  </div>

                  {/* Quotas */}
                  <div className="mt-5 grid grid-cols-2 gap-2 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-alt)] p-3">
                    {plan.quotas.map((q) => (
                      <div key={q.label}>
                        <span className="block text-[11px] text-[var(--text-faint)]">
                          {q.label}
                        </span>
                        <span className="mono text-[13px] font-semibold text-[var(--text)]">
                          {q.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <LinkButton
                    href="#cta"
                    variant={plan.featured ? "primary" : "outline"}
                    size="md"
                    className="mt-5 w-full"
                  >
                    {plan.cta}
                  </LinkButton>

                  <ul className="mt-6 space-y-2.5 border-t border-[var(--border-subtle)] pt-5 text-[13.5px]">
                    {plan.included.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[var(--text)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--emerald)]"
                          strokeWidth={2.3}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                    {plan.excluded.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[var(--text-faint)]"
                      >
                        <X
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-faint)]"
                          strokeWidth={2}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subscription Steps */}
        <ol className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {SUBSCRIPTION_STEPS.map((s) => (
            <li key={s.step} className="flex flex-col">
              <span className="mono text-[12px] font-bold text-[var(--primary)]">
                {s.step}
              </span>
              <h4 className="mt-2 text-[15px] font-bold text-[var(--text)]">
                {s.title}
              </h4>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[var(--text-muted)]">
                {s.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
