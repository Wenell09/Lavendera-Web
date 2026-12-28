import Image from "next/image";
import { NAV_LINKS } from "@/data/landing";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface-alt)]">
      <div className="mx-auto max-w-[1160px] px-5 py-12 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[12px] bg-white ring-1 ring-[var(--border)]">
              <Image
                src="/images/lavendera-mark.png"
                alt="Logo Lavendera"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[15px] font-extrabold tracking-[-0.02em] text-[var(--text)]">
                Lavendera
              </p>
              <p className="mt-1 max-w-[320px] text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                Sistem Manajemen Laundry Modern &amp; Multi-Outlet.
              </p>
            </div>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-[13.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--primary-deep)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-[12.5px] text-[var(--text-faint)] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Lavendera. Seluruh hak cipta dilindungi.</p>
          <p>Dirancang untuk ritme operasional laundry di Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
