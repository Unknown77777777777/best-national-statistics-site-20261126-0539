# NusaData — Potret Angka Negeri

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Unknown77777777777/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Unknown77777777777/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Situs statistik nasional Indonesia: populasi, ekonomi, ketenagakerjaan, kesehatan, dan pendidikan — semua angka nyata dari BPS, World Bank, dan UN, dengan sumber dan tahun tercantum di tiap indikator.

## Isi

- **Beranda** — hero, 4 kartu KPI, mini-chart tren PDB 2015–2024, kartu jelajahi, strip pembaruan terakhir.
- **Populasi** — KPI, line chart jumlah penduduk, bar chart laju pertumbuhan, tabel penduduk pertengahan tahun.
- **Ekonomi** — KPI, line chart PDB, bar chart pertumbuhan, dropdown tahun 2015–2024 dengan kartu detail tahun, tabel PDB per kapita.
- **Ketenagakerjaan** — KPI, tombol pengalih TPT / angkatan kerja / bekerja, bar chart penduduk bekerja.
- **Kesehatan & Pendidikan** — KPI IPM dan komponennya, grouped bar chart 2020 vs 2024.
- **Sumber** — daftar lengkap penerbit, publikasi, dan tahun, plus catatan metode.

## Teknologi

Situs statis tanpa build dan tanpa jaringan: HTML + CSS + ES module JavaScript, grafik digambar sendiri di Canvas (tanpa library). Buka `app/index.html` lewat server statis apa pun, mis. `python3 -m http.server` dari folder `app/`.

## Penyerahan

`main.ts` (Node 22+) menyalin `app/` dan `screenshots/` ke `MAKEFUN_OUTPUT_DIR` lalu membangun `dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`.

## Lisensi

MIT — lihat `LICENSE`.
