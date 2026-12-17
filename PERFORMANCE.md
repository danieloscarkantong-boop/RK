# Web Performance Report — Rumah Keyboard (`RK-V2`)

**Assignment:** Day 40 — Web Performance in Front End  
**Repository:** `https://github.com/danieloscarkantong-boop/RK`  
**Live URL:** `https://rk-8uye.netlify.app/`  
**Date:** December 17, 2026

---

## 1. Kondisi Awal (Baseline)

- **Route yang Diuji:** `/` (HomePage: `Hero`, `Catalog`, `Information`)
- **Aksi Pengguna:** Initial page load hingga seluruh katalog dan produk _New Arrival_ selesai dimuat.
- **Commit Awal:** `a5fba24` (`Update README.md`)
- **Versi Browser:** Chromium Version `159.0.8154.58` (Official Build) snap (`x86_64`)
- **Mode Build:** Production build (Vite + Netlify)
- **Profil Perangkat & Pengaturan Audit:**
  - Chrome DevTools Lighthouse — Mode **Navigation**
  - Device: **Desktop**
  - Categories: **Performance**, **Accessibility**, **SEO**
  - Browser Context: Incognito Window (tanpa ekstensi)

### Bukti Audit Awal

- <img width="575" height="678" alt="Screenshot From 2026-12-17 10-11-24 (Edited)" src="https://github.com/user-attachments/assets/635060b6-fa3f-4471-b260-399a451ceba8" />


---

## 2. Analisis Masalah & Penyebab

Berdasarkan hasil audit Lighthouse **Desktop** awal, seluruh metrik kecepatan sebenarnya sudah sangat baik (**FCP `0.5 s`**, **LCP `0.5 s`**, **TBT `0 ms`**, **Speed Index `0.5 s`**), tetapi skor **Performance** tertahan di angka **75–76** akibat **Cumulative Layout Shift (CLS) sebesar `0.870`** (batas ideal `< 0.1`).

Dari panel **Layout shift culprits** di Lighthouse, ditemukan bahwa hampir seluruh pergeseran tata letak berasal dari:

- Elemen **`<main>`** (`0.865` dari total `0.870`).
- Pemicu minor lainnya: `div#root` (`0.003`), `span.text-brand-600` saat _web font_ `fonts.gstatic.com` selesai dimuat (`0.001`), dan `iframe#nl-badge-frame` / badge Netlify (`0.001`).

### Akar Masalah di Kode

1. **Perubahan tinggi drastis saat _loading_ (`Hero.jsx` & `Catalog.jsx`):**
   - Saat `isLoading` bernilai `true` dan data dari MockAPI belum tiba, baik `Hero.jsx` maupun `Catalog.jsx` mengembalikan `<p>LOADING...</p>` (atau `null`).
   - Begitu data selesai di-_fetch_, tinggi elemen `<main>` melonjak drastis dari satu baris teks menjadi blok _hero_ dan _grid katalog_ penuh, mendorong konten di bawahnya.
2. **Broken Image pada produk unggulan (`LEOBOG HI75 PRO wired`):**
   - Gambar produk pada kartu _NEW ARRIVAL_ gagal dimuat karena URL aset rusak dan belum memiliki _fallback image_ ataupun penanganan `onError`.
3. **Kesalahan kecil pada meta tag SEO (`index.html`):**
   - Typo pada `content="ondex, follow"` (seharusnya `index, follow`), format Markdown link pada `<link rel="canonical">`, serta belum adanya `<meta name="description">`.

---

## 3. Implementasi Perbaikan

- **Commit SEO Sebelumnya:** `7c90900` (`assignment Day 40(feat: apply SEO meta tags, robots.txt & sitemap.xml)`)
- **Commit Akhir (CLS & Fallback):** `[Isi hash commit terbaru setelah push perubahan Hero.jsx & Catalog.jsx]`
- **File yang Diubah:**
  - `RK-V2/src/components/Hero.jsx`
  - `RK-V2/src/components/Catalog.jsx`
  - `RK-V2/index.html`
  - `RK-V2/public/robots.txt` & `RK-V2/public/sitemap.xml`

### Ringkasan Perubahan

1. **Menjaga tinggi minimum (_layout reservation_) di `Hero.jsx` dan `Catalog.jsx`:**
   - Menambahkan `min-h-[460px]` pada container utama `Hero`, `min-h-[420px]` pada kartu produk _NEW ARRIVAL_, serta `min-h-[120px]` pada blok teks detail produk agar tinggi `<main>` tidak melompat saat data masuk.
   - Menjaga wrapper `Catalog.jsx` tetap ter-render saat _loading_ (`min-h-[600px]`) agar posisi elemen di bawahnya stabil.
2. **Menambahkan _inline SVG fallback image_ & handler `onError`:**
   - Menggunakan `FALLBACK_IMAGE` berbasis _data URI SVG_ untuk menghindari ikon _broken image_ dan _network request_ tambahan saat URL gambar MockAPI gagal dimuat.
   - Menambahkan `e.currentTarget.onerror = null` untuk mencegah _infinite error loop_.
3. **Perbaikan SEO (`index.html`, `robots.txt`, `sitemap.xml`):**
   - Memperbaiki typo menjadi `content="index, follow"`, `Keyboards` pada `<title>`, dan URL polos pada `<link rel="canonical" href="https://rk-8uye.netlify.app/" />`.
   - Menambahkan `<meta name="description">`, `robots.txt` (`Allow: /`, `Disallow: /admin`), dan `sitemap.xml`.

---

## 4. Perbandingan Hasil (Before vs After)

### Tabel Pengukuran 6 Run (Mode Desktop)

| Metrik  | `before-1` | `before-2` | `before-3` | Median Awal | `after-1` | `after-2` | `after-3` | Median Akhir | Selisih |
| :------ | :--------: | :--------: | :--------: | :---------: | :-------: | :-------: | :-------: | :----------: | :-----: |
| **LCP** |  `0.5 s`   |  `0.5 s`   |  `0.5 s`   |   `0.5 s`   |  `0.8 s`  |  `0.8 s`  |  `0.8 s`  |   `0.8 s`    | `0.3 s` |
| **CLS** |  `0.870`   |  `0.870`   |  `0.870`   |   `0.870`   |  `0.02`   |  `0.02`   |  `0.02`   |    `0.02`    | `0.868` |
| **TBT** |   `0 ms`   |   `0 ms`   |   `0 ms`   |   `0 ms`    |  `0 ms`   |  `0 ms`   |  `0 ms`   |    `0 ms`    | `0 ms`  |

### Ringkasan Skor Lighthouse (Live Deployment)

- **Before (Desktop):** Performance `75–76`, Accessibility `91`, Best Practices `100`, SEO `77`
- **After (Desktop):** Performance **`99`**, Accessibility **`91`**, Best Practices **`100`**, SEO **`92`**
- **After (Mobile):** Performance **`100`**, Accessibility **`91`**, Best Practices **`100`**, SEO **`92`**

### Bukti Audit Akhir (`after-1` s.d. `after-3`)

- <img width="955" height="1032" alt="Screenshot From 2026-12-17 10-57-34" src="https://github.com/user-attachments/assets/32c43ecd-16c8-4087-91ec-4954e63d30fd" />


---

## 5. Pemeriksaan Fungsi, Aksesibilitas, dan SEO

1. **Alur Pengguna Utama:**
   - **Aksi:** Memilih kategori produk di katalog, mengetik kata kunci pencarian, mengganti produk unggulan (`01`, `02`, `03`) di Hero, dan menekan tombol `+ CART`.
   - **Hasil Aktual:** Semua filter, pencarian, pergantian produk _New Arrival_, dan penambahan keranjang tetap berfungsi normal. Produk yang URL gambarnya rusak kini menampilkan _placeholder_ `RUMAH KEYBOARD` dengan rapi.
2. **Pemeriksaan Aksesibilitas (`91`):**
   - Tombol kategori dilengkapi atribut `aria-pressed` dan semua gambar memiliki atribut `alt` yang deskriptif.
3. **Pemeriksaan SEO (`92`):**
   - `<title>`, `<meta name="description">`, `<meta name="robots" content="index, follow">`, serta `<link rel="canonical">` sudah valid dan terindeks.
   - File `https://rk-8uye.netlify.app/robots.txt` dan `https://rk-8uye.netlify.app/sitemap.xml` dapat diakses langsung tanpa ter-redirect.

---

## 6. Kesimpulan & Langkah Reproduksi

### Kesimpulan

Perbaikan utama dengan menahan dimensi tinggi container (`min-height`) pada `Hero.jsx` dan `Catalog.jsx` serta memasang _fallback image_ berbasis _inline SVG_ terbukti menghilangkan lonjakan tata letak di elemen `<main>`. Skor Performance Desktop naik signifikan dari **75–76** menjadi **99** (dan **100** di Mobile), sementara SEO naik dari **77** menjadi **92**.

### Tradeoff / Catatan Variasi

- Selama data gambar produk di backend MockAPI belum diperbarui dengan URL yang valid, kartu produk tetap menampilkan _fallback SVG_ (`RUMAH KEYBOARD`).
- Perbedaan tipis antar-run (`99` vs `100`) merupakan variasi normal dari simulasi _throttling_ jaringan dan _web font_ di Lighthouse.

### Langkah Reproduksi

1. Clone repository dan masuk ke direktori frontend:
   ```bash
   git clone https://github.com/danieloscarkantong-boop/RK.git
   cd RK/RK-V2
   npm install
   ```
2. Jalankan build dan preview lokal (atau buka URL live `https://rk-8uye.netlify.app/`):
   ```bash
   npm run build
   npm run preview
   ```
3. Buka URL di Chromium **Incognito**, masuk ke **DevTools → Lighthouse**, pilih mode **Navigation**, device **Desktop**, lalu centang **Performance**, **Accessibility**, dan **SEO**.
