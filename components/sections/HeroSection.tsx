"use client";

import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { PhoneMockup } from "@/components/sections/PhoneMockup";

const heroBullets = [
  "Kiloan & Satuan",
  "Multi-Outlet & Staff",
  "QRIS, VA & Tunai",
];

const ease = [0.2, 0, 0, 1] as const;

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-[112px] pb-16 md:pt-[132px] md:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] opacity-70"
        style={{
          background:
            "radial-gradient(60% 55% at 72% 22%, var(--primary-soft), transparent 70%), radial-gradient(45% 45% at 20% 18%, var(--lavender-soft), transparent 70%)",
        }}
      />

      <div className="mx-auto grid max-w-[1160px] items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        <div className="mx-auto max-w-[600px] lg:mx-0">
          <motion.div
            initial={{ opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0, ease }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12.5px] font-semibold text-[var(--primary-deep)]">
              <span className="live-dot h-2 w-2 rounded-full bg-[var(--primary)]" />
              Gratis Trial PRO 14 Hari — Tanpa Kartu Kredit
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.04, ease }}
            className="mt-5 text-[clamp(2.15rem,4.4vw,3.45rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[var(--text)] text-balance"
          >
            Operasional laundry lebih rapi, cepat &amp; terukur.
          </motion.h1>

          <motion.p
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.08, ease }}
            className="mt-5 max-w-[54ch] text-[16.5px] leading-[1.65] text-[var(--text-muted)] md:text-[17.5px]"
          >
            Satu platform untuk kasir kiloan &amp; satuan, pelacakan status
            cucian real-time, self-order pelanggan, hingga laporan keuangan
            multi-outlet.
          </motion.p>

          <motion.div
            initial={{ opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.12, ease }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <LinkButton href="#cta" variant="primary" size="lg">
              <span>Mulai Trial Gratis</span>
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
            <LinkButton href="#harga" variant="outline" size="lg">
              Bandingkan Paket
            </LinkButton>
          </motion.div>

          <motion.ul
            initial={{ opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.16, ease }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13.5px] font-medium text-[var(--text-muted)]"
          >
            {heroBullets.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[var(--primary)]"
                  strokeWidth={2}
                />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.08, ease }}
        >
          <PhoneMockup />
        </motion.div>
      </div>
    </section>
  );
}
