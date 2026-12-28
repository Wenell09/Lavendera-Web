import {
  ADVANTAGE_CAPABILITIES,
  ADVANTAGE_POINTS,
} from "@/data/landing";
import { Reveal } from "@/components/ui/Reveal";

export function AdvantagesSection() {
  return (
    <section id="keunggulan" className="py-16 md:py-24">
      <div className="mx-auto grid max-w-[1160px] items-start gap-10 px-5 md:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3.2vw,2.45rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-[var(--text)] text-balance">
            Tinggalkan nota kertas, beralih ke sistem yang tenang.
          </h2>
          <p className="mt-3.5 max-w-[56ch] text-[16px] leading-[1.65] text-[var(--text-muted)]">
            Antarmuka bersih dengan dukungan mode terang dan gelap, dirancang
            nyaman dipakai seharian oleh kasir maupun pemilik bisnis.
          </p>

          <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {ADVANTAGE_POINTS.map((point) => (
              <div key={point.num} className="flex gap-4 py-5">
                <span className="mono mt-0.5 text-[13px] font-semibold text-[var(--primary)]">
                  {point.num}
                </span>
                <div>
                  <h3 className="text-[16px] font-bold tracking-[-0.015em] text-[var(--text)]">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[var(--text-muted)]">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal
          delay={0.08}
          className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-md)] md:p-8"
        >
          <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--surface-alt)] p-6">
            <p className="mono text-[clamp(2.5rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em] text-[var(--primary)]">
              100%
            </p>
            <p className="mt-2.5 text-[16px] font-bold text-[var(--text)]">
              Transaksi &amp; Kas Tercatat Rapi
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ADVANTAGE_CAPABILITIES.map((cap) => (
              <div
                key={cap.label}
                className="rounded-[14px] border border-[var(--border)] bg-[var(--surface-alt)]/60 p-4"
              >
                <p className="text-[13.5px] font-bold text-[var(--text)]">
                  {cap.label}
                </p>
                <p className="mt-1 text-[12.5px] leading-snug text-[var(--text-muted)]">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
