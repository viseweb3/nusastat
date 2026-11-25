# nusastat

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/viseweb3/nusastat/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/viseweb3/nusastat/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStat — Portal Statistik Nasional Indonesia. A national statistics site with real BPS figures:
population, GDP by sector, unemployment, inflation, and all 38 provinces in a searchable,
sortable table, plus an indicator explorer with charts and CSV download. Static files only —
HTML, CSS and vanilla JavaScript, no build step, no network requests, works on desktop and phone.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

To hand the entry in (what `main.ts` does for the grader):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Pages

- **Beranda** — headline indicators, GDP growth chart, densest provinces, latest releases
- **Ekonomi** — quarterly growth, GDP by sector, foreign trade
- **Penduduk** — population trend, age structure, where people live
- **Tenaga Kerja** — unemployment trend, formal vs informal work, wages
- **Harga** — inflation trend and CPI groups
- **Wilayah** — all 38 provinces: search, sort by any column
- **Jelajah Indikator** — pick any indicator and year range, line or bar chart, download CSV
- **Tentang** — data sources (BPS) and short methodology notes

## Data

All figures come from Badan Pusat Statistik (BPS — Statistics Indonesia), rounded for display,
year of reference 2024 unless stated otherwise. Design, text and name are original.

---

<sub>Entered on [make.fun](https://make.fun/?ref=axzcz4ep&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
