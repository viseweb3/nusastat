# NusaStat — Portal Statistik Nasional Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/viseweb3/nusastat/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/viseweb3/nusastat/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStat menyusun indikator utama Indonesia — pertumbuhan ekonomi, inflasi,
ketenagakerjaan, kemiskinan, dan data 38 provinsi — dari publikasi resmi Badan
Pusat Statistik (BPS), dalam satu situs statis yang berjalan luring di desktop
maupun ponsel.

## Isi situs

- **Beranda** — kartu indikator utama (penduduk, PDB, inflasi, pengangguran,
  kemiskinan, IPM), grafik pertumbuhan ekonomi, dan daftar rilis terbaru.
- **Ekonomi** — inflasi tahunan (alih garis/batang), inflasi bulanan 2025
  (batang deflasi merah di bawah garis nol), struktur PDB, dan tabel tahunan.
- **Tenaga Kerja** — TPT dan upah minimum provinsi 2019–2025 dari Sakernas.
- **Sosial** — kemiskinan, rasio gini, dan IPM.
- **Provinsi** — tabel 38 provinsi yang bisa dicari, diurutkan per kolom, dan
  diklik untuk melihat rincian versus angka nasional.
- **Tentang** — metodologi, definisi istilah, sumber, dan batasan data.

## Menjalankan

```sh
node serve.ts        # lalu buka http://localhost:8080
```

Tidak ada langkah build dan tidak ada permintaan jaringan: seluruh angka
tersimpan di `app/data.js`, grafik digambar di canvas oleh `app/charts.js`.

## Menyerahkan (harness)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori keluaran dan menulis
`dossier.json` dengan `vendor/makefun-frontend.ts` (disalin dari kit tanpa diubah).

## Sumber data

BPS — Berita Resmi Statistik, *Statistik Indonesia*, Sakernas, Susenas, dan PDB
Indonesia Triwulanan. Angka 2025 memakai rilis terbaru per November 2025.
NusaStat bukan situs resmi pemerintah.

## Lisensi

MIT — lihat `LICENSE`.
