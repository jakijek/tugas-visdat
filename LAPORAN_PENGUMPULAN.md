# Laporan Akhir Pengumpulan Tugas

**Proyek:** SalesVision Dashboard — Dashboard Visualisasi Data Penjualan Toko Online
**Periode data:** Januari–Desember 2025 (simulasi)
**Tanggal pemeriksaan:** 14 Desember 2026

## Ringkasan

Aplikasi dashboard statis telah dibuat dan berjalan secara lokal. Data yang digunakan adalah data simulasi, bukan data penjualan perusahaan nyata.

## Implementasi

- HTML, CSS, JavaScript Vanilla, dan Chart.js 4.4.9.
- 72 record dataset JSON dengan enam produk per bulan dan atribut yang disyaratkan.
- Empat KPI, grafik line/bar/pie, filter kuartal dan kategori, tabel dengan pencarian/pengurutan, insight, ekspor CSV, dan tema Light/Dark.
- Tampilan responsif dan navigasi seluler.
- README dokumentasi proyek, konfigurasi Vercel static, `.gitignore`, dan screenshot desktop/mobile.

## Pengujian yang dilakukan

- `node --check script.js`: lulus.
- Dataset JSON: 72 record, 12 bulan, ID unik, dan format/angka tervalidasi.
- Konfigurasi `vercel.json`: JSON valid dengan konfigurasi minimal static site.
- Server lokal: halaman dan `data.json` merespons HTTP 200.
- Browser: chart `line`, `bar`, dan `pie` ter-render; KPI sesuai total dataset.
- Browser: filter kuartal/kategori, pencarian, pengurutan, reset, ekspor CSV terfilter, dan tema tersimpan telah diuji.
- Responsivitas pada 1440 px, 768 px, dan 390 px: tidak ditemukan horizontal overflow halaman; ukuran grafik mengikuti kontainer.
- Browser console: tidak ditemukan error.
- Pemindaian pola kredensial terbatas pada source, dataset, dokumentasi, dan konfigurasi proyek yang aman dibaca: tidak ditemukan pola kredensial yang jelas. File `.env` dan konfigurasi 9Router tidak dibuka.

## Status GitHub dan Vercel

- Repository Git lokal telah dibuat dan branch `main` dipush ke [github.com/jakijek/tugas-visdat](https://github.com/jakijek/tugas-visdat).
- Commit publik: `c779c33231568718939254125b5eb4366c95e330` (`Finalize SalesVision dashboard`); branch remote terverifikasi dan README publik merespons HTTP 200.
- `.gitignore`, source aplikasi, dokumentasi, laporan, dan screenshot disertakan. `PROMPT.MD` serta stylesheet lama tidak diunggah karena bukan bagian runtime aplikasi.
- Proyek `tugas-visdat-6kt2` diimpor dari repository GitHub dan berhasil dideploy sebagai static site.
- URL publik: [https://tugas-visdat-6kt2.vercel.app](https://tugas-visdat-6kt2.vercel.app); halaman, `data.json`, dan `script.js` merespons HTTP 200.
- Browser pada deployment publik mengonfirmasi chart line/bar/pie, KPI dan tabel termuat, filter kuartal/kategori, pencarian, sorting, tema/localStorage, ekspor CSV, serta navigasi seluler berfungsi.
- Tidak ada kredensial atau API key aplikasi yang diperlukan; konfigurasi 9Router tidak diakses.

## Menjalankan aplikasi

Di direktori proyek, jalankan:

```bash
python -m http.server 8000
```

Kemudian buka <http://localhost:8000>.

## Screenshot

- Desktop: [screenshots/dashboard-desktop.png](./screenshots/dashboard-desktop.png)
- Smartphone: [screenshots/dashboard-mobile.png](./screenshots/dashboard-mobile.png)
