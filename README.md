# Sistem Downtime Produksi

Andon digital dan sistem downtime untuk 45 line produksi (Area A: A1–A18, Area B: B1–B27). Aplikasi web statis: tanpa server, tanpa proses build.

## Fitur

| Tab | Fungsi |
|---|---|
| **Andon** | Tekan nama line, pilih issue (Material, Mesin, Tooling, Quality issue). Line merah dan timer downtime mulai. Pengawas menekan lagi saat tiba (waktu respon tercatat, line oranye), lalu menekan lagi saat selesai (timer berhenti, line hijau). |
| **Monitoring** | Daftar line yang Andon-nya menyala, lengkap dengan issue, status, durasi, waktu respon, dan log notifikasi. Filter per area dan issue. |
| **Dashboard** | DT % per area, issue, dan line. Tren DT vs OEE, korelasi dengan OEE dan output, Pareto issue, serta rata-rata waktu respon per issue. Periode: harian, 7 hari, bulanan, tahunan. |
| **Export Excel** | Unduh data downtime (.xlsx) per rentang tanggal, area, dan issue. Tiga sheet: Data Downtime, Ringkasan per Line, Ringkasan per Issue. |
| **SOP** | SOP downtime dalam format swimlane. |

Bunyi: buzzer keras saat Andon menunggu pengawas, pelan saat ditangani, berhenti saat selesai. Nada notifikasi ringan untuk setiap issue baru. Ada tombol untuk membisukan bunyi.

**Perhitungan DT %** = menit downtime ÷ (480 menit × jumlah line × jumlah hari). 480 menit = 8 jam kerja. Batas atas DT bisa diubah di Dashboard (bawaan 4% = 19,2 menit per 8 jam per line).

## Struktur

```
index.html
assets/
  css/style.css
  js/app.js
  img/logo-pcd.png
  img/logo-new-balance.png
.github/workflows/pages.yml   (deploy otomatis ke GitHub Pages)
```

## Cara upload ke GitHub

1. Buat repository baru di GitHub (misalnya `downtime-system`).
2. Upload semua isi folder ini. Lewat web: **Add file → Upload files**, seret semua file dan folder (termasuk folder `.github`). Lewat terminal:
   ```bash
   git init
   git add .
   git commit -m "Sistem downtime produksi"
   git branch -M main
   git remote add origin https://github.com/USERNAME/downtime-system.git
   git push -u origin main
   ```
3. Buka **Settings → Pages**, pada **Source** pilih **GitHub Actions**.
4. Tunggu proses di tab **Actions** selesai. Alamat situs: `https://USERNAME.github.io/downtime-system/`.

Alternatif tanpa Actions: pada **Source** pilih **Deploy from a branch**, branch `main`, folder `/ (root)`.

Untuk dicoba di komputer sendiri, cukup buka `index.html` di browser.

## Catatan penting

- **Data tersimpan di browser** (localStorage) pada tiap perangkat. Data belum dibagi antar tablet atau komputer, dan bunyi hanya keluar dari perangkat yang menekan Andon. Untuk pemakaian lintas perangkat, aplikasi perlu dihubungkan ke database atau backend.
- **Data riwayat adalah data contoh** (sekitar 400 hari, dibuat otomatis). Ganti dengan data asli sebelum dipakai untuk pelaporan. Fungsi pembuatannya ada di `assets/js/app.js` (`function seed()`).
- Browser baru mengizinkan suara setelah layar disentuh sekali.
- Export Excel memakai pustaka SheetJS dari CDN (cdnjs), jadi butuh koneksi internet saat halaman dibuka. Untuk jaringan pabrik tertutup, unduh `xlsx.full.min.js` ke folder `assets/js/` dan ubah tag `<script>` di `index.html`.
- Nama line, daftar issue, dan batas waktu ada di bagian atas `assets/js/app.js` (`LN`, `IS`).
- Repository ini belum menyertakan file lisensi. Tambahkan sesuai kebijakan perusahaan sebelum dipublikasikan.
