"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS } from "@/data/landing";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    document.documentElement.classList.add("theme-switching");
    setTheme(next);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.documentElement.classList.remove("theme-switching");
      });
    });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200",
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--nav-bg)] shadow-[var(--shadow-sm)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1160px] items-center justify-between px-5 md:px-8">
        <a href="#hero" className="flex items-center gap-2.5 shrink-0">
          <div className="relative h-9 w-9 overflow-hidden rounded-[11px] bg-white ring-1 ring-[var(--border)]">
            <Image
              src="/images/lavendera-mark.png"
              alt="Logo Lavendera"
              fill
              sizes="36px"
              className="object-cover"
              priority
            />
          </div>
          <div className="leading-none">
            <span className="block text-[15px] font-extrabold tracking-[-0.02em] text-[var(--text)]">
              Lavendera
            </span>
            <span className="mt-0.5 block text-[11px] font-medium text-[var(--text-faint)]">
              Laundry OS
            </span>
          </div>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-150",
                  isActive
                    ? "bg-[var(--primary-soft)] text-[var(--primary-deep)] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-subtle)]"
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Ubah ke mode terang"
                : "Ubah ke mode gelap"
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-[transform,color,border-color] duration-150 hover:border-[var(--primary)] hover:text-[var(--text)] active:scale-[0.94] cursor-pointer"
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.85} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.85} />
            )}
          </button>
          <LinkButton href="#harga" variant="ghost" size="sm">
            Lihat Paket
          </LinkButton>
          <LinkButton href="#cta" variant="primary" size="sm">
            Coba Gratis
          </LinkButton>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Ubah ke mode terang"
                : "Ubah ke mode gelap"
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] active:scale-[0.94] cursor-pointer"
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" strokeWidth={1.85} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.85} />
            )}
          </button>
          <button
            id="menuToggle"
            type="button"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobileNav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] active:scale-[0.94] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobileNav"
          className="border-b border-[var(--border)] bg-[var(--surface)] px-5 pb-5 pt-2 shadow-[var(--shadow-md)] lg:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-[12px] px-3.5 py-2.5 text-[14.5px] font-medium transition-colors",
                  activeId === link.id
                    ? "bg-[var(--primary-soft)] text-[var(--primary-deep)] font-semibold"
                    : "text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[var(--border-subtle)] pt-4">
            <LinkButton
              href="#harga"
              variant="outline"
              size="md"
              onClick={() => setMobileOpen(false)}
            >
              Lihat Paket
            </LinkButton>
            <LinkButton
              href="#cta"
              variant="primary"
              size="md"
              onClick={() => setMobileOpen(false)}
            >
              Coba Gratis
            </LinkButton>
          </div>
        </div>
      )}
    </header>
  );
}
