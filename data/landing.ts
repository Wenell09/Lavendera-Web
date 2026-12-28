export type NavLink = {
  label: string;
  href: string;
  id: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Fitur", href: "#fitur", id: "fitur" },
  { label: "Alur Kerja", href: "#alur", id: "alur" },
  { label: "Keunggulan", href: "#keunggulan", id: "keunggulan" },
  { label: "Harga", href: "#harga", id: "harga" },
  { label: "FAQ", href: "#faq", id: "faq" },
];

export type OutletKey = "all" | "pusat" | "barat";

export type OutletStat = {
  key: OutletKey;
  label: string;
  sales: string;
  cash: string;
  orders: string;
  active: string;
  statuses: {
    wait: number;
    proc: number;
    done: number;
    pick: number;
    cancel: number;
  };
};

export const OUTLET_DATA: OutletStat[] = [
  {
    key: "all",
    label: "Semua Outlet",
    sales: "Rp 18.450.000",
    cash: "Rp 16.920.000",
    orders: "342 Pesanan",
    active: "28 Sedang Proses",
    statuses: { wait: 6, proc: 14, done: 8, pick: 311, cancel: 3 },
  },
  {
    key: "pusat",
    label: "Outlet Pusat",
    sales: "Rp 10.250.000",
    cash: "Rp 9.600.000",
    orders: "198 Pesanan",
    active: "16 Sedang Proses",
    statuses: { wait: 4, proc: 8, done: 4, pick: 180, cancel: 2 },
  },
  {
    key: "barat",
    label: "Outlet Barat",
    sales: "Rp 8.200.000",
    cash: "Rp 7.320.000",
    orders: "144 Pesanan",
    active: "12 Sedang Proses",
    statuses: { wait: 2, proc: 6, done: 4, pick: 131, cancel: 1 },
  },
];

export type WorkflowColor = "amber" | "blue" | "emerald" | "indigo";

export type WorkflowStep = {
  step: string;
  tag: string;
  color: WorkflowColor;
  pill: string;
  title: string;
  description: string;
  points: string[];
};

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    tag: "MENUNGGU KONFIRMASI",
    color: "amber",
    pill: "Menunggu",
    title: "Input Pesanan Cepat di Meja Kasir",
    description:
      "Kasir memilih pelanggan, menimbang kiloan atau memilih layanan satuan, lalu menerapkan kode diskon jika ada. Total tagihan terhitung otomatis tanpa kalkulator.",
    points: [
      "Pilih layanan kiloan, satuan, atau ekspres",
      "Otomatis hitung potongan diskon promo",
      "Catat DP atau bayar lunas langsung di awal",
    ],
  },
  {
    step: "02",
    tag: "DIPROSES",
    color: "blue",
    pill: "Diproses",
    title: "Pantau Cucian yang Sedang Dikerjakan",
    description:
      "Begitu dikonfirmasi, pesanan masuk ke antrean cuci & setrika. Staff dapat memperbarui status hanya dengan satu ketukan.",
    points: [
      "Tim produksi tahu prioritas cucian ekspres vs reguler",
      "Minimalkan risiko pakaian tertukar antar pelanggan",
      "Terpantau langsung oleh pemilik dari dashboard",
    ],
  },
  {
    step: "03",
    tag: "SELESAI",
    color: "emerald",
    pill: "Selesai",
    title: "Cucian Rapi & Siap Diambil Pelanggan",
    description:
      "Setelah selesai dikemas, status berubah menjadi Selesai. Kasir langsung tahu cucian mana saja yang siap diserahkan saat pelanggan datang.",
    points: [
      "Cek sisa tagihan jika pelanggan baru bayar DP",
      "Konfirmasi pembayaran tunai, QRIS, atau transfer",
      "Daftar cucian siap ambil tersusun rapi",
    ],
  },
  {
    step: "04",
    tag: "DIAMBIL",
    color: "indigo",
    pill: "Diambil",
    title: "Pesanan Tuntas & Omset Masuk Laporan",
    description:
      "Saat cucian diserahkan dan pembayaran lunas, transaksi otomatis tercatat ke laporan keuangan dan statistik penjualan outlet.",
    points: [
      "Riwayat order tersimpan di profil pelanggan",
      "Laporan kas diterima terhitung akurat per metode bayar",
      "Siap diaudit kapan saja dengan filter tanggal",
    ],
  },
];

export const REVENUE_BARS = [
  { label: "Sen", value: 48, amount: "Rp 1.620.000" },
  { label: "Sel", value: 64, amount: "Rp 2.040.000" },
  { label: "Rab", value: 56, amount: "Rp 1.810.000" },
  { label: "Kam", value: 78, amount: "Rp 2.290.000" },
  { label: "Jum", value: 92, amount: "Rp 2.480.000" },
  { label: "Sab", value: 72, amount: "Rp 2.150.000" },
];

export type AdvantagePoint = {
  num: string;
  title: string;
  description: string;
};

export const ADVANTAGE_POINTS: AdvantagePoint[] = [
  {
    num: "01",
    title: "Cepat Dipelajari Kasir Baru",
    description:
      "Alur input pesanan ringkas sehingga tim baru langsung produktif dalam hitungan menit.",
  },
  {
    num: "02",
    title: "Tersinkronisasi Cloud Real-Time",
    description:
      "Seluruh transaksi, pelanggan, dan laporan tersimpan aman dan bisa dipantau dari mana saja.",
  },
  {
    num: "03",
    title: "Siap Tumbuh Multi-Cabang",
    description:
      "Mulai dari 1 outlet rumahan hingga puluhan cabang dengan kontrol kuota & hak akses terpusat.",
  },
];

export const ADVANTAGE_CAPABILITIES = [
  { label: "Multi-Platform", detail: "Android, iOS, Desktop & Web" },
  { label: "Role Terpisah", detail: "Admin & Staff per Outlet" },
  { label: "Light & Dark Mode", detail: "Nyaman di segala pencahayaan" },
  { label: "Audit & Laporan", detail: "Filter tanggal & metode bayar" },
];

export const PRICING_HIGHLIGHTS = [
  { title: "Trial PRO 14 Hari", detail: "Aktif otomatis saat daftar" },
  { title: "Aktivasi Instan", detail: "QRIS, VA & e-Wallet Midtrans" },
  { title: "1 Paket per Tenant", detail: "Admin & Staff berbagi kuota" },
  { title: "Tanpa Kontrak", detail: "Batal perpanjangan kapan saja" },
];

export type PricingPlan = {
  id: string;
  name: string;
  tier: string;
  description: string;
  featured?: boolean;
  monthlyPrice: string;
  yearlyPrice: string;
  pricePeriodMonthly: string;
  pricePeriodYearly: string;
  cta: string;
  quotas: Array<{ label: string; value: string }>;
  included: string[];
  excluded: string[];
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tier: "FREE",
    description: "Untuk laundry rintisan dengan 1 outlet.",
    monthlyPrice: "Rp 0",
    yearlyPrice: "Rp 0",
    pricePeriodMonthly: "/ selamanya",
    pricePeriodYearly: "/ selamanya",
    cta: "Mulai Gratis",
    quotas: [
      { label: "Outlet", value: "1" },
      { label: "Staff", value: "2" },
      { label: "Layanan", value: "15" },
      { label: "Order/Bulan", value: "200" },
    ],
    included: [
      "Order Kasir & Manajemen Pelanggan",
      "Pembayaran Tunai (Cash)",
      "Public Order Tracking via Token",
      "Dashboard Statistik (7 hari terakhir)",
    ],
    excluded: [
      "QRIS & Transfer Bank Outlet",
      "Diskon & Public Self-Order",
      "Laporan Keuangan & Notifikasi",
    ],
  },
  {
    id: "business",
    name: "Business",
    tier: "PRO",
    featured: true,
    description: "Untuk bisnis laundry yang sedang bertumbuh.",
    monthlyPrice: "Rp 99.000",
    yearlyPrice: "Rp 990.000",
    pricePeriodMonthly: "/ bulan",
    pricePeriodYearly: "/ tahun",
    cta: "Coba Trial PRO 14 Hari",
    quotas: [
      { label: "Outlet", value: "5" },
      { label: "Staff", value: "15" },
      { label: "Layanan", value: "Unlimited" },
      { label: "Order/Bulan", value: "Unlimited" },
    ],
    included: [
      "Semua fitur paket FREE",
      "Metode Pembayaran QRIS & Bank Transfer",
      "Manajemen Diskon & Promo",
      "Public Self-Order dari halaman outlet",
      "Dashboard Penuh & Laporan Keuangan",
      "Notifikasi WhatsApp / Email Otomatis",
    ],
    excluded: ["Audit Logs Aktivitas Sistem"],
  },
  {
    id: "enterprise",
    name: "Multi-Cabang",
    tier: "ENTERPRISE",
    description: "Untuk jaringan laundry skala besar tanpa batas.",
    monthlyPrice: "Rp 249.000",
    yearlyPrice: "Rp 2.490.000",
    pricePeriodMonthly: "/ bulan",
    pricePeriodYearly: "/ tahun",
    cta: "Pilih Enterprise",
    quotas: [
      { label: "Outlet", value: "Unlimited" },
      { label: "Staff", value: "Unlimited" },
      { label: "Layanan", value: "Unlimited" },
      { label: "Order/Bulan", value: "Unlimited" },
    ],
    included: [
      "Semua fitur paket PRO",
      "Audit Logs aktivitas untuk kontrol keamanan",
      "Skalabilitas outlet & staff tanpa batas",
      "Riwayat invoice & manajemen langganan terpusat",
    ],
    excluded: [],
  },
];

export const SUBSCRIPTION_STEPS = [
  {
    step: "01",
    title: "Daftar Akun Bisnis",
    description: "Registrasi singkat & langsung aktif Free Trial PRO 14 hari.",
  },
  {
    step: "02",
    title: "Jalankan Operasional",
    description: "Undang staff, atur layanan, dan terima order kasir maupun self-order.",
  },
  {
    step: "03",
    title: "Pilih Paket Fleksibel",
    description: "Upgrade ke PRO atau ENTERPRISE bulanan/tahunan dari dashboard.",
  },
  {
    step: "04",
    title: "Bayar & Aktif Otomatis",
    description: "Bayar via QRIS, VA, atau e-Wallet, fitur premium aktif seketika.",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa yang terjadi setelah masa Free Trial 14 hari berakhir?",
    answer:
      "Jika Anda belum melakukan upgrade, akun akan otomatis turun ke paket FREE (Starter). Seluruh data transaksi, pelanggan, dan outlet yang sudah tersimpan tetap aman dan tidak terhapus.",
  },
  {
    question: "Apakah biaya langganan dihitung per outlet atau per staff?",
    answer:
      "Tidak. Langganan dihitung per akun bisnis (tenant). Seluruh Admin dan Staff yang terdaftar di bawah tenant berbagi kuota dan hak akses fitur sesuai paket yang dipilih.",
  },
  {
    question: "Bagaimana jika saya membatalkan langganan di tengah periode?",
    answer:
      "Anda dapat membatalkan perpanjangan kapan saja melalui menu Subscription. Fitur premium dari paket yang sudah dibayar tetap dapat digunakan hingga akhir periode tagihan berjalan.",
  },
  {
    question: "Bagaimana jika kuota outlet, staff, atau order saya penuh?",
    answer:
      "Sistem akan memberi informasi saat kuota mendekati atau mencapai batas, dan Anda bisa langsung melakukan upgrade ke paket yang lebih tinggi tanpa mengganggu data yang sudah ada.",
  },
  {
    question: "Apakah Lavendera cocok untuk laundry kiloan dan satuan?",
    answer:
      "Ya! Anda bisa membuat kategori layanan bebas sesuai kebutuhan usaha—baik kiloan (reguler, ekspres, setrika saja) maupun satuan (bedcover, jas, sepatu, karpet).",
  },
  {
    question: "Metode pembayaran apa saja yang didukung?",
    answer:
      "Untuk transaksi outlet, paket FREE mendukung pembayaran Tunai dan paket PRO ke atas mendukung QRIS serta Transfer Bank. Untuk pembayaran langganan Lavendera, tersedia QRIS, Virtual Account, dan e-Wallet via Midtrans.",
  },
];
