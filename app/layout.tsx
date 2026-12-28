import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lavendera — Sistem Manajemen Laundry Modern & Multi-Outlet",
  description:
    "Kelola operasional laundry kiloan, satuan, status pesanan, pelanggan, diskon, hingga laporan keuangan multi-outlet dalam satu platform SaaS yang rapi dan terukur.",
  icons: {
    icon: "/images/lavendera-mark.png",
  },
  openGraph: {
    title: "Lavendera — Sistem Manajemen Laundry Modern & Multi-Outlet",
    description:
      "Kelola operasional laundry kiloan, satuan, status pesanan, pelanggan, diskon, hingga laporan keuangan multi-outlet dalam satu platform SaaS yang rapi dan terukur.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
