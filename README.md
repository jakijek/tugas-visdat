# SalesVision Dashboard

Dashboard visualisasi data penjualan toko online untuk proyek perkuliahan Visualisasi Data pertemuan ke-14. SalesVision menyajikan ringkasan interaktif dari dataset **simulasi** penjualan selama Januari–Desember 2025. Angka dan nama produk di aplikasi ini bukan data penjualan perusahaan nyata.

## Tujuan proyek

Menerapkan prinsip visualisasi data melalui grafik yang mudah dibaca, metrik yang dihitung dari dataset, filter interaktif, serta tampilan dashboard yang responsif.

## Fitur utama

- Empat KPI yang dihitung dari data: total pendapatan, transaksi, unit terjual, dan rata-rata nilai transaksi.
- Filter kuartal dan kategori yang memperbarui KPI, grafik, tabel, dan insight tanpa memuat ulang halaman.
- Pencarian produk dan pengurutan tabel berdasarkan pendapatan atau jumlah terjual.
- Insight otomatis untuk produk terlaris, kategori dominan, bulan berpendapatan tertinggi, dan rata-rata pendapatan bulanan.
- Export CSV untuk data yang sesuai dengan filter aktif.
- Light mode dan dark mode dengan preferensi tema tersimpan di `localStorage`.
- Navigasi yang dapat dibuka dan ditutup di perangkat seluler.
- Tampilan untuk desktop, tablet, dan smartphone; tabel tetap dapat digulir secara horizontal pada layar sempit.
- Seluruh data merupakan simulasi untuk keperluan pembelajaran.

## Teknologi

- HTML5 semantik
- CSS3 (Grid, Flexbox, custom properties, dan media queries)
- JavaScript Vanilla (ES6+, `fetch`, dan `async`/`await`)
- [Chart.js 4.4.9](https://www.chartjs.org/) melalui CDN
- Dataset lokal JSON

Chart.js dimuat dari CDN sehingga koneksi internet diperlukan untuk menampilkan grafik. Dashboard selain grafik menggunakan aset lokal dan tidak membutuhkan API key, backend, database, atau layanan berbayar.

## Dataset

`data.json` berisi 72 baris data simulasi, enam produk untuk setiap bulan pada tahun 2025. Atribut setiap baris:

| Atribut | Keterangan |
| --- | --- |
| `id` | ID unik baris data |
| `month` | Nomor bulan, 1–12 |
| `year` | Tahun data, 2025 |
| `product` | Kaos, Sepatu, Headset, Power Bank, Botol Minum, atau Tas |
| `category` | Fashion, Elektronik, atau Lifestyle |
| `price` | Harga satuan simulasi dalam rupiah |
| `units` | Jumlah unit terjual |
| `orders` | Jumlah transaksi untuk produk dan bulan tersebut |

Pendapatan dihitung sebagai `price × units`. Nilai `orders` merupakan jumlah transaksi simulasi dan digunakan untuk KPI transaksi serta rata-rata nilai transaksi (`total pendapatan ÷ total transaksi`). Pola penjualan bervariasi dan secara umum meningkat menjelang akhir tahun.

## Grafik

- **Line chart** menampilkan pendapatan bulanan Januari–Desember, dengan label bulan, titik data, tooltip rupiah, dan animasi ringan. Ketika kuartal dipilih, grafik menampilkan tiga bulan kuartal tersebut.
- **Bar chart** membandingkan jumlah unit terjual untuk setiap produk; tooltip menunjukkan jumlah unit.
- **Pie chart** memperlihatkan proporsi unit terjual untuk kategori Fashion, Elektronik, dan Lifestyle. Legenda dan tooltip menampilkan jumlah unit serta persentasenya.

## Struktur proyek

```text
.
├── index.html       # Struktur halaman dashboard
├── style.css        # Tampilan, tema, dan responsivitas
├── script.js        # Logika filter, visualisasi, tabel, insight, dan export
├── data.json        # Dataset penjualan simulasi (72 baris)
├── screenshots/
│   ├── dashboard-desktop.png
│   └── dashboard-mobile.png
├── README.md        # Dokumentasi proyek
├── vercel.json      # Konfigurasi hosting situs statis Vercel
└── .gitignore       # File lokal yang tidak perlu diunggah
```

`style (1).css` adalah stylesheet lama dari berkas awal workspace dan tidak lagi digunakan oleh halaman dashboard.

## Menjalankan secara lokal

Pastikan Python 3 tersedia, lalu dari direktori proyek jalankan:

```bash
python -m http.server 8000
```

Buka <http://localhost:8000>. Jalankan melalui server HTTP, bukan membuka `index.html` sebagai `file://`, karena browser membatasi `fetch()` untuk dataset pada mode tersebut. Hentikan server dengan `Ctrl+C`.

## Mengunggah source code ke GitHub

Buat repository kosong di GitHub, lalu jalankan perintah berikut di direktori proyek (ganti `<URL-REPOSITORY>` dengan URL repository milik Anda):

```bash
git init
git add index.html style.css script.js data.json README.md vercel.json .gitignore
git commit -m "Build SalesVision dashboard"
git branch -M main
git remote add origin <URL-REPOSITORY>
git push -u origin main
```

Pastikan repository tidak berisi kredensial atau file konfigurasi sensitif sebelum diunggah.

## Deployment ke Vercel

1. Unggah proyek ke repository GitHub atau impor direktori proyek ke Vercel.
2. Pilih **Other** sebagai framework preset jika Vercel meminta pilihan.
3. Biarkan **Build Command** kosong dan **Output Directory** sebagai root proyek (`.`).
4. Deploy sebagai situs statis; tidak perlu menambahkan environment variable atau API key.
5. Setelah deployment selesai, salin URL yang diberikan Vercel ke bagian tautan di bawah.

Konfigurasi [vercel.json](./vercel.json) hanya menetapkan format konfigurasi; build tidak diperlukan.

## Screenshot dashboard

Dashboard pada desktop (1440 px):

![Screenshot dashboard SalesVision pada desktop](./screenshots/dashboard-desktop.png)

Dashboard pada smartphone (390 px):

![Screenshot dashboard SalesVision pada smartphone](./screenshots/dashboard-mobile.png)

## Tautan proyek

- Repository GitHub: [jakijek/tugas-visdat](https://github.com/jakijek/tugas-visdat)
- Deployment Vercel: [tugas-visdat-6kt2.vercel.app](https://tugas-visdat-6kt2.vercel.app)

## Identitas mahasiswa

- Nama: **[Muhammad Zaki Fauzan]**
- NIM: **[231110084]**
