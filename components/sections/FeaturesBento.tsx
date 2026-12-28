import {
  BarChart3,
  Building2,
  CreditCard,
  QrCode,
  Tag,
  Users,
} from "lucide-react";
import { REVENUE_BARS } from "@/data/landing";
import { Reveal } from "@/components/ui/Reveal";

const statusStrip = [
  { label: "Menunggu", dot: "var(--amber)", bg: "var(--amber-bg)", color: "var(--amber)" },
  { label: "Diproses", dot: "var(--blue)", bg: "var(--blue-bg)", color: "var(--blue)" },
  { label: "Selesai", dot: "var(--emerald)", bg: "var(--emerald-bg)", color: "var(--emerald)" },
  { label: "Diambil", dot: "var(--indigo)", bg: "var(--indigo-bg)", color: "var(--indigo)" },
];

const quarterCards = [
  {
    icon: Tag,
    title: "Katalog & Diskon",
    description:
      "Atur layanan kiloan, satuan, ekspres, dan kode promo otomatis tanpa hitung manual.",
    accent: "var(--primary)",
    bg: "var(--primary-soft)",
  },
  {
    icon: CreditCard,
    title: "Multi-Pembayaran",
    description:
      "Terima Tunai, QRIS, hingga Transfer Bank per outlet dengan rekonsiliasi rapi.",
    accent: "var(--lavender)",
    bg: "var(--lavender-soft)",
  },
  {
    icon: Building2,
    title: "Multi-Outlet & Role",
    description:
      "Pisahkan hak akses Admin pemilik dan Staff kasir sesuai cabang masing-masing.",
    accent: "var(--emerald)",
    bg: "var(--emerald-bg)",
  },
  {
    icon: Users,
    title: "Database Pelanggan",
    description:
      "Simpan riwayat order dan kontak pelanggan untuk repeat order yang lebih cepat.",
    accent: "var(--indigo)",
    bg: "var(--indigo-bg)",
  },
];

export function FeaturesBento() {
  return (
    <section id="fitur" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <Reveal className="max-w-[660px]">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.45rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-[var(--text)] text-balance">
            Dirancang untuk ritme kerja laundry modern.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[var(--text-muted)]">
            Semua modul kasir, produksi, hingga laporan keuangan terhubung
            dalam satu arsitektur yang cepat dan mudah dipelajari.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Wide */}
          <Reveal
            delay={0}
            className="flex flex-col justify-between rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] md:col-span-2"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--primary-soft)] text-[var(--primary-deep)]">
                  <BarChart3 className="h-5 w-5" strokeWidth={1.85} />
                </div>
                <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--primary-deep)]">
                  Analitik
                </span>
              </div>
              <h3 className="mt-4 text-[18.5px] font-bold tracking-[-0.02em] text-[var(--text)]">
                Dashboard &amp; Laporan Keuangan Real-Time
              </h3>
              <p className="mt-2 max-w-[52ch] text-[14.5px] leading-[1.6] text-[var(--text-muted)]">
                Pantau omset bruto, kas diterima, piutang pelanggan, dan
                performa tiap outlet dengan filter tanggal yang presisi.
              </p>
            </div>

            <div className="mt-6 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--surface-alt)] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[12px] font-semibold text-[var(--text-muted)]">
                  Omset Hari Ini
                </span>
                <span className="mono text-[16px] font-bold text-[var(--text)]">
                  Rp 2.480.000
                </span>
              </div>
              <div
                aria-label="Grafik omset 6 hari terakhir"
                className="mt-4 grid h-[88px] grid-cols-6 items-end gap-2.5"
              >
                {REVENUE_BARS.map((bar, idx) => (
                  <div
                    key={bar.label}
                    className="flex h-full flex-col items-center justify-end gap-1.5"
                  >
                    <div className="flex w-full flex-1 items-end">
                      <div
                        title={`${bar.label}: ${bar.amount}`}
                        style={{ height: `${bar.value}%` }}
                        className={
                          idx === 4
                            ? "w-full rounded-t-[6px] bg-[var(--primary)]"
                            : "w-full rounded-t-[6px] bg-[var(--primary-soft)] border border-[var(--border)]"
                        }
                      />
                    </div>
                    <span className="mono text-[10.5px] font-medium text-[var(--text-faint)]">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Card 2: Wide */}
          <Reveal
            delay={0.07}
            className="flex flex-col justify-between rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-sm)] md:col-span-2"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--lavender-soft)] text-[var(--lavender-deep)]">
                  <QrCode className="h-5 w-5" strokeWidth={1.85} />
                </div>
                <span className="rounded-full bg-[var(--lavender-soft)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--lavender-deep)]">
                  Operasional
                </span>
              </div>
              <h3 className="mt-4 text-[18.5px] font-bold tracking-[-0.02em] text-[var(--text)]">
                Pelacakan Status &amp; Public Self-Order
              </h3>
              <p className="mt-2 max-w-[52ch] text-[14.5px] leading-[1.6] text-[var(--text-muted)]">
                Pelanggan dapat memesan langsung melalui tautan outlet dan
                memantau progres cucian lewat token tracking tanpa perlu
                bertanya ke admin.
              </p>
            </div>

            <div className="mt-6 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--surface-alt)] p-4">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-[var(--text-muted)]">
                  Progres Token Publik
                </span>
                <span className="mono font-medium text-[var(--text-faint)]">
                  #TRK-8821
                </span>
              </div>
              <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {statusStrip.map((step) => (
                  <div
                    key={step.label}
                    className="flex items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2"
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: step.dot }}
                    />
                    <span className="text-[12px] font-semibold text-[var(--text)]">
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Cards 3–6: Compact architectural strip */}
          <div className="grid grid-cols-1 divide-y divide-[var(--border)] overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)] sm:grid-cols-2 sm:divide-y-0 lg:col-span-4 lg:grid-cols-4 lg:divide-x">
            {quarterCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`flex flex-col p-5 md:p-6 ${
                    idx < 2 ? "sm:border-b sm:border-[var(--border)] lg:border-b-0" : ""
                  } ${idx % 2 === 1 ? "sm:border-l sm:border-[var(--border)] lg:border-l-0" : ""}`}
                >
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-[10px]"
                    style={{ backgroundColor: card.bg, color: card.accent }}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                  </div>
                  <h3 className="mt-4 text-[16px] font-bold tracking-[-0.015em] text-[var(--text)]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--text-muted)]">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
