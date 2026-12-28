"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, ChevronDown, Store, TrendingUp, Wallet } from "lucide-react";
import { OUTLET_DATA, type OutletKey } from "@/data/landing";
import { cn, getGreeting } from "@/lib/utils";

export function PhoneMockup() {
  const [selectedOutlet, setSelectedOutlet] = useState<OutletKey>("all");
  const [greeting, setGreeting] = useState("Selamat Pagi");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setGreeting(getGreeting(new Date().getHours()));
  }, []);

  const current =
    OUTLET_DATA.find((o) => o.key === selectedOutlet) ?? OUTLET_DATA[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 8).toFixed(2)),
      ry: Number((px * 8).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const statusItems = [
    {
      label: "Menunggu",
      count: current.statuses.wait,
      color: "var(--amber)",
      bg: "var(--amber-bg)",
    },
    {
      label: "Diproses",
      count: current.statuses.proc,
      color: "var(--blue)",
      bg: "var(--blue-bg)",
    },
    {
      label: "Selesai",
      count: current.statuses.done,
      color: "var(--emerald)",
      bg: "var(--emerald-bg)",
    },
    {
      label: "Diambil",
      count: current.statuses.pick,
      color: "var(--indigo)",
      bg: "var(--indigo-bg)",
    },
    {
      label: "Batal",
      count: current.statuses.cancel,
      color: "var(--red)",
      bg: "var(--red-bg)",
    },
  ];

  return (
    <div
      className="relative mx-auto w-full max-w-[360px]"
      style={{ perspective: "1100px" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        ref={frameRef}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 220ms cubic-bezier(0.2, 0, 0, 1)",
        }}
        className="relative rounded-[38px] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow-device)]"
      >
        <div className="overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg)]">
          {/* Top App Bar */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-[13.5px] font-extrabold tracking-[-0.02em] text-[var(--text)]">
                Lavendera
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--emerald-bg)] px-2 py-0.5 text-[10px] font-bold tracking-[0.04em] text-[var(--emerald)]">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
                LIVE
              </span>
            </div>
            <span className="rounded-md bg-[var(--lavender-soft)] px-2 py-0.5 text-[10px] font-bold tracking-[0.04em] text-[var(--lavender-deep)]">
              ADMIN
            </span>
          </div>

          {/* Greeting & Date */}
          <div className="px-4 pt-3.5 pb-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium text-[var(--text-faint)]">
                  {greeting},
                </p>
                <p className="text-[14px] font-bold tracking-[-0.01em] text-[var(--text)]">
                  Admin Lavendera
                </p>
              </div>
              <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[10.5px] font-medium text-[var(--text-muted)]">
                <Calendar className="h-3 w-3 text-[var(--primary)]" />
                <span>1–31 Des 2026</span>
              </div>
            </div>

            {/* Outlet Switcher */}
            <div className="mt-3">
              <label htmlFor="outletSwitcher" className="sr-only">
                Pilih Outlet
              </label>
              <div className="relative">
                <Store className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--primary)]" />
                <select
                  id="outletSwitcher"
                  value={selectedOutlet}
                  onChange={(e) => setSelectedOutlet(e.target.value as OutletKey)}
                  className="w-full appearance-none rounded-[12px] border border-[var(--border)] bg-[var(--surface)] py-2 pl-8 pr-8 text-[12px] font-semibold text-[var(--text)] transition-colors hover:border-[var(--primary)] cursor-pointer"
                >
                  {OUTLET_DATA.map((outlet) => (
                    <option key={outlet.key} value={outlet.key}>
                      {outlet.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-faint)]" />
              </div>
            </div>
          </div>

          {/* KPI Cards */}
          <div key={current.key} className="swap-in space-y-2.5 px-4 pb-4">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-medium text-[var(--text-muted)]">
                    Omset Bruto
                  </span>
                  <TrendingUp className="h-3.5 w-3.5 text-[var(--primary)]" />
                </div>
                <p className="mono mt-1.5 text-[13.5px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {current.sales}
                </p>
                <p className="mt-1 text-[10.5px] font-medium text-[var(--primary-deep)]">
                  {current.orders}
                </p>
              </div>

              <div className="rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-medium text-[var(--text-muted)]">
                    Kas Diterima
                  </span>
                  <Wallet className="h-3.5 w-3.5 text-[var(--lavender)]" />
                </div>
                <p className="mono mt-1.5 text-[13.5px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                  {current.cash}
                </p>
                <p className="mt-1 text-[10.5px] font-medium text-[var(--lavender-deep)]">
                  {current.active}
                </p>
              </div>
            </div>

            {/* Status Breakdown */}
            <div className="rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[var(--text)]">
                  Ringkasan Status Cucian
                </span>
                <span className="text-[10px] font-medium text-[var(--text-faint)]">
                  Real-time
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                {statusItems.map((item) => (
                  <div
                    key={item.label}
                    className={cn(
                      "flex flex-col items-center rounded-[10px] px-1 py-2 text-center"
                    )}
                    style={{ backgroundColor: item.bg }}
                  >
                    <span
                      className="mono text-[13px] font-semibold leading-none"
                      style={{ color: item.color }}
                    >
                      {item.count}
                    </span>
                    <span className="mt-1 text-[9.5px] font-semibold text-[var(--text-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
