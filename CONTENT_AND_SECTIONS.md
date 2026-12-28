# Lavendera Landing Page — Content & Section Inventory (Verbatim)

> Complete standalone content reference extracted verbatim from `landing-page/index.html` and `landing-page/script.js` so this landing page can be migrated into a separate repository without needing the original HTML.

---

## 1. SEO Metadata & Navbar

- **Page Title**: `Lavendera — Sistem Manajemen Laundry Modern & Multi-Outlet`
- **Meta Description**: `Kelola operasional laundry kiloan, satuan, status pesanan, pelanggan, diskon, hingga laporan keuangan multi-outlet dalam satu platform SaaS yang rapi dan terukur.`
- **Brand**: `Lavendera` / `Laundry OS` (`assets/lavendera.jpeg`)
- **Nav Links**: `Fitur` (`#fitur`), `Alur Kerja` (`#alur`), `Keunggulan` (`#keunggulan`), `Harga` (`#harga`), `FAQ` (`#faq`)
- **Nav Actions**: Theme toggle, `Lihat Paket` (`#harga`), `Coba Gratis` (`#cta`)

---

## 2. Hero Section (`#hero`)

- **Eyebrow**: `Gratis Trial PRO 14 Hari — Tanpa Kartu Kredit`
- **Headline**: `Operasional laundry lebih rapi, cepat & terukur.`
- **Description**: `Satu platform untuk kasir kiloan & satuan, pelacakan status cucian real-time, self-order pelanggan, hingga laporan keuangan multi-outlet.`
- **CTAs**: `Mulai Trial Gratis` (`#cta`), `Bandingkan Paket` (`#harga`)
- **Meta Bullets**: `Kiloan & Satuan`, `Multi-Outlet & Staff`, `QRIS, VA & Tunai`

### Phone Mockup (`outletData`)
Header: `Lavendera` | `LIVE` | Greeting (`Selamat Pagi/Siang/Sore/Malam`) | `Admin Lavendera` | `ADMIN` | Date: `1–31 Des 2026`

| Outlet Key | Label | Sales | Cash | Orders | Active | Wait / Proc / Done / Pick / Cancel |
| --- | --- | --- | --- | --- | --- | --- |
| `all` | Semua Outlet | `Rp 18.450.000` | `Rp 16.920.000` | `342 Pesanan` | `28 Sedang Proses` | `6 / 14 / 8 / 311 / 3` |
| `pusat` | Outlet Pusat | `Rp 10.250.000` | `Rp 9.600.000` | `198 Pesanan` | `16 Sedang Proses` | `4 / 8 / 4 / 180 / 2` |
| `barat` | Outlet Barat | `Rp 8.200.000` | `Rp 7.320.000` | `144 Pesanan` | `12 Sedang Proses` | `2 / 6 / 4 / 131 / 1` |

---

## 3. Features Bento Grid (`#fitur`)

- **Kicker**: `Fitur Platform`
- **Heading**: `Dirancang untuk ritme kerja laundry modern.`
- **Subheading**: `Semua modul kasir, produksi, hingga laporan keuangan terhubung dalam satu arsitektur yang cepat dan mudah dipelajari.`

1. **Dashboard & Laporan Keuangan Real-Time** *(Wide, Tag: `Analitik`)*
   - `Pantau omset bruto, kas diterima, piutang pelanggan, dan performa tiap outlet dengan filter tanggal yang presisi.`
   - Mini preview: `Omset Hari Ini` — `Rp 2.480.000` + 6-bar chart.
2. **Pelacakan Status & Public Self-Order** *(Wide, Tag: `Operasional`)*
   - `Pelanggan dapat memesan langsung melalui tautan outlet dan memantau progres cucian lewat token tracking tanpa perlu bertanya ke admin.`
   - Status strip: `Menunggu -> Diproses -> Selesai -> Diambil`.
3. **Katalog & Diskon** *(Quarter)*
   - `Atur layanan kiloan, satuan, ekspres, dan kode promo otomatis tanpa hitung manual.`
4. **Multi-Pembayaran** *(Quarter)*
   - `Terima Tunai, QRIS, hingga Transfer Bank per outlet dengan rekonsiliasi rapi.`
5. **Multi-Outlet & Role** *(Quarter)*
   - `Pisahkan hak akses Admin pemilik dan Staff kasir sesuai cabang masing-masing.`
6. **Database Pelanggan** *(Quarter)*
   - `Simpan riwayat order dan kontak pelanggan untuk repeat order yang lebih cepat.`

---

## 4. Interactive Order Workflow (`#alur`)

- **Kicker**: `Alur Pesanan`
- **Heading**: `Transparan dari meja kasir hingga diambil.`
- **Subheading**: `Pilih tahap di bawah untuk melihat bagaimana setiap status menjaga ketertiban operasional outlet Anda.`
- **Ticket Preview**: `#INV-2026-084` | Pelanggan: `Rina Kusuma` | Layanan: `Cuci Komplit (4.5 kg)` | Outlet: `Cabang Kemang` | Total Tagihan: `Rp 36.000`

| Step | Tag (`color`) | Ticket Pill | Title | Description | Points |
| --- | --- | --- | --- | --- | --- |
| `01` | `MENUNGGU KONFIRMASI` (`amber`) | `Menunggu` | Input Pesanan Cepat di Meja Kasir | Kasir memilih pelanggan, menimbang kiloan atau memilih layanan satuan, lalu menerapkan kode diskon jika ada. Total tagihan terhitung otomatis tanpa kalkulator. | 1. Pilih layanan kiloan, satuan, atau ekspres<br>2. Otomatis hitung potongan diskon promo<br>3. Catat DP atau bayar lunas langsung di awal |
| `02` | `DIPROSES` (`blue`) | `Diproses` | Pantau Cucian yang Sedang Dikerjakan | Begitu dikonfirmasi, pesanan masuk ke antrean cuci & setrika. Staff dapat memperbarui status hanya dengan satu ketukan. | 1. Tim produksi tahu prioritas cucian ekspres vs reguler<br>2. Minimalkan risiko pakaian tertukar antar pelanggan<br>3. Terpantau langsung oleh pemilik dari dashboard |
| `03` | `SELESAI` (`emerald`) | `Selesai` | Cucian Rapi & Siap Diambil Pelanggan | Setelah selesai dikemas, status berubah menjadi Selesai. Kasir langsung tahu cucian mana saja yang siap diserahkan saat pelanggan datang. | 1. Cek sisa tagihan jika pelanggan baru bayar DP<br>2. Konfirmasi pembayaran tunai, QRIS, atau transfer<br>3. Daftar cucian siap ambil tersusun rapi |
| `04` | `DIAMBIL` (`indigo`) | `Diambil` | Pesanan Tuntas & Omset Masuk Laporan | Saat cucian diserahkan dan pembayaran lunas, transaksi otomatis tercatat ke laporan keuangan dan statistik penjualan outlet. | 1. Riwayat order tersimpan di profil pelanggan<br>2. Laporan kas diterima terhitung akurat per metode bayar<br>3. Siap diaudit kapan saja dengan filter tanggal |

---

## 5. Why Lavendera (`#keunggulan`)

- **Kicker**: `Mengapa Lavendera`
- **Heading**: `Tinggalkan nota kertas, beralih ke sistem yang tenang.`
- **Description**: `Antarmuka bersih dengan dukungan mode terang dan gelap, dirancang nyaman dipakai seharian oleh kasir maupun pemilik bisnis.`
- **Points**:
  - `01` **Cepat Dipelajari Kasir Baru**: `Alur input pesanan ringkas sehingga tim baru langsung produktif dalam hitungan menit.`
  - `02` **Tersinkronisasi Cloud Real-Time**: `Seluruh transaksi, pelanggan, dan laporan tersimpan aman dan bisa dipantau dari mana saja.`
  - `03` **Siap Tumbuh Multi-Cabang**: `Mulai dari 1 outlet rumahan hingga puluhan cabang dengan kontrol kuota & hak akses terpusat.`
- **Stat Showcase**: `100%` `Transaksi & Kas Tercatat Rapi`
  - `Multi-Platform`: `Android, iOS, Desktop & Web`
  - `Role Terpisah`: `Admin & Staff per Outlet`
  - `Light & Dark Mode`: `Nyaman di segala pencahayaan`
  - `Audit & Laporan`: `Filter tanggal & metode bayar`

---

## 6. Subscription & Pricing (`#harga`)

- **Kicker**: `Paket & Langganan`
- **Heading**: `Mulai gratis, scale up kapan saja.`
- **Subheading**: `Setiap pendaftaran akun bisnis otomatis mendapatkan Free Trial paket PRO selama 14 hari tanpa perlu kartu kredit.`
- **4 Value Highlights**:
  1. `Trial PRO 14 Hari` — `Aktif otomatis saat daftar`
  2. `Aktivasi Instan` — `QRIS, VA & e-Wallet Midtrans`
  3. `1 Paket per Tenant` — `Admin & Staff berbagi kuota`
  4. `Tanpa Kontrak` — `Batal perpanjangan kapan saja`
- **Billing Toggle**: `Bulanan` | `Tahunan` (Badge: `Hemat 2 Bulan`)

### Plans

1. **Starter (`FREE`)** — `Untuk laundry rintisan dengan 1 outlet.`
   - Price: `Rp 0` `/ selamanya` | CTA: `Mulai Gratis`
   - Quotas: Outlet `1`, Staff `2`, Layanan `15`, Order/Bulan `200`
   - Included: `Order Kasir & Manajemen Pelanggan`, `Pembayaran Tunai (Cash)`, `Public Order Tracking via Token`, `Dashboard Statistik (7 hari terakhir)`
   - Excluded: `QRIS & Transfer Bank Outlet`, `Diskon & Public Self-Order`, `Laporan Keuangan & Notifikasi`

2. **Business (`PRO` — `Rekomendasi`)** — `Untuk bisnis laundry yang sedang bertumbuh.`
   - Price: `Rp 99.000 / bulan` | `Rp 990.000 / tahun` | CTA: `Coba Trial PRO 14 Hari`
   - Quotas: Outlet `5`, Staff `15`, Layanan `Unlimited`, Order/Bulan `Unlimited`
   - Included: `Semua fitur paket FREE`, `Metode Pembayaran QRIS & Bank Transfer`, `Manajemen Diskon & Promo`, `Public Self-Order dari halaman outlet`, `Dashboard Penuh & Laporan Keuangan`, `Notifikasi WhatsApp / Email Otomatis`
   - Excluded: `Audit Logs Aktivitas Sistem`

3. **Multi-Cabang (`ENTERPRISE`)** — `Untuk jaringan laundry skala besar tanpa batas.`
   - Price: `Rp 249.000 / bulan` | `Rp 2.490.000 / tahun` | CTA: `Pilih Enterprise`
   - Quotas: Outlet `Unlimited`, Staff `Unlimited`, Layanan `Unlimited`, Order/Bulan `Unlimited`
   - Included: `Semua fitur paket PRO`, `Audit Logs aktivitas untuk kontrol keamanan`, `Skalabilitas outlet & staff tanpa batas`, `Riwayat invoice & manajemen langganan terpusat`

### Subscription Steps (`sub-steps`)
1. `01` **Daftar Akun Bisnis**: `Registrasi singkat & langsung aktif Free Trial PRO 14 hari.`
2. `02` **Jalankan Operasional**: `Undang staff, atur layanan, dan terima order kasir maupun self-order.`
3. `03` **Pilih Paket Fleksibel**: `Upgrade ke PRO atau ENTERPRISE bulanan/tahunan dari dashboard.`
4. `04` **Bayar & Aktif Otomatis**: `Bayar via QRIS, VA, atau e-Wallet, fitur premium aktif seketika.`

---

## 7. FAQ (`#faq`)

- **Kicker**: `FAQ` | **Heading**: `Pertanyaan yang sering diajukan.`

1. **Apa yang terjadi setelah masa Free Trial 14 hari berakhir?**
   `Jika Anda belum melakukan upgrade, akun akan otomatis turun ke paket FREE (Starter). Seluruh data transaksi, pelanggan, dan outlet yang sudah tersimpan tetap aman dan tidak terhapus.`
2. **Apakah biaya langganan dihitung per outlet atau per staff?**
   `Tidak. Langganan dihitung per akun bisnis (tenant). Seluruh Admin dan Staff yang terdaftar di bawah tenant berbagi kuota dan hak akses fitur sesuai paket yang dipilih.`
3. **Bagaimana jika saya membatalkan langganan di tengah periode?**
   `Anda dapat membatalkan perpanjangan kapan saja melalui menu Subscription. Fitur premium dari paket yang sudah dibayar tetap dapat digunakan hingga akhir periode tagihan berjalan.`
4. **Bagaimana jika kuota outlet, staff, atau order saya penuh?**
   `Sistem akan memberi informasi saat kuota mendekati atau mencapai batas, dan Anda bisa langsung melakukan upgrade ke paket yang lebih tinggi tanpa mengganggu data yang sudah ada.`
5. **Apakah Lavendera cocok untuk laundry kiloan dan satuan?**
   `Ya! Anda bisa membuat kategori layanan bebas sesuai kebutuhan usaha—baik kiloan (reguler, ekspres, setrika saja) maupun satuan (bedcover, jas, sepatu, karpet).`
6. **Metode pembayaran apa saja yang didukung?**
   `Untuk transaksi outlet, paket FREE mendukung pembayaran Tunai dan paket PRO ke atas mendukung QRIS serta Transfer Bank. Untuk pembayaran langganan Lavendera, tersedia QRIS, Virtual Account, dan e-Wallet via Midtrans.`

---

## 8. CTA Demo Form (`#cta`) & Footer

- **Pill**: `Mulai Sekarang`
- **Heading**: `Siap merapikan operasional laundry Anda?`
- **Description**: `Jadwalkan demo atau aktifkan akun Free Trial PRO 14 hari bersama tim Lavendera.`
- **Form Fields**: `#businessName` (`Nama Usaha Laundry Anda`), `#whatsappNumber` (`Nomor WhatsApp (cth: 0812...)`), Submit: `Jadwalkan Demo Gratis`
- **Feedback Message**: `Terima kasih! Permintaan demo untuk "${business}" telah dicatat. Tim Lavendera akan menghubungi ${wa} segera.`
- **Footer**: `Lavendera` — `Sistem Manajemen Laundry Modern & Multi-Outlet.` | Links: `Fitur`, `Alur Kerja`, `Keunggulan`, `Harga`, `FAQ` | `&copy; {year} Lavendera. Seluruh hak cipta dilindungi.`
