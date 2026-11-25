// NusaStat data: figures from Badan Pusat Statistik (BPS — Statistics Indonesia),
// rounded for display. Series cover 2015–2024; province figures are for 2024.
// All values are plain numbers in this file so every page, chart and table on the
// site reads from the same source of truth.
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Annual series: one value per year in YEARS.
export const SERIES = {
  gdpGrowth: { label: 'Pertumbuhan PDB', unit: '% per tahun', values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03] },
  inflation: { label: 'Inflasi (Des, y-on-y)', unit: '%', values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57] },
  unemployment: { label: 'Tingkat Pengangguran Terbuka', unit: '%', values: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.45, 4.91] },
  poverty: { label: 'Penduduk Miskin', unit: '%', values: [11.13, 10.86, 10.64, 9.82, 9.41, 10.19, 10.14, 9.57, 9.36, 8.57] },
  population: { label: 'Jumlah Penduduk', unit: 'juta jiwa', values: [255.59, 258.71, 261.89, 265.02, 268.07, 270.20, 272.25, 275.77, 278.70, 281.60] },
  hdi: { label: 'Indeks Pembangunan Manusia', unit: 'skor', values: [69.55, 70.18, 70.81, 71.39, 71.92, 71.94, 72.29, 73.37, 74.39, 75.02] },
  gdpNominal: { label: 'PDB Nominal', unit: 'Rp triliun', values: [11526, 12401, 13589, 14838, 15834, 15443, 16977, 19541, 20892, 22139] },
};

// Headline indicators for 2024, shown on the home page and in the ticker.
export const HEADLINES = [
  { label: 'Jumlah Penduduk', value: '281,60', unit: 'juta jiwa', sub: 'Sensus 2020: 270,20 juta · proyeksi 2024', delta: '+1,04% dari 2023', dir: 'up' },
  { label: 'PDB Nominal', value: '22.139', unit: 'Rp triliun', sub: 'PDB per kapita Rp78,6 juta (≈ US$4.960)', delta: 'Tumbuh 5,03%', dir: 'up' },
  { label: 'Pertumbuhan Ekonomi', value: '5,03', unit: '% (y-on-y)', sub: 'Triwulan IV-2024: 5,02% · tertinggi 2024: TW-I 5,11%', delta: 'Stabil di atas 5%', dir: 'up' },
  { label: 'Inflasi', value: '1,57', unit: '% (Des 2024, y-on-y)', sub: 'Dalam sasaran 2,5% ±1% · terendah sejak 2020', delta: 'Turun dari 2,61% (2023)', dir: 'down' },
  { label: 'Pengangguran Terbuka', value: '4,91', unit: '% (Agu 2024)', sub: 'Angkatan kerja 152,11 juta · bekerja 144,64 juta', delta: 'Turun dari 5,45% (2023)', dir: 'down' },
  { label: 'Penduduk Miskin', value: '8,57', unit: '% (Sep 2024)', sub: '24,06 juta jiwa · garis kemiskinan Rp595.242/kapita/bln', delta: 'Turun dari 9,36% (2023)', dir: 'down' },
];

// GDP by sector, share of GDP 2024 (%).
export const SECTORS = [
  { name: 'Industri Pengolahan', share: 18.67 },
  { name: 'Perdagangan Besar & Eceran', share: 12.85 },
  { name: 'Pertanian, Kehutanan & Perikanan', share: 11.90 },
  { name: 'Konstruksi', share: 9.85 },
  { name: 'Pertambangan & Penggalian', share: 9.45 },
  { name: 'Transportasi & Pergudangan', share: 6.10 },
  { name: 'Informasi & Komunikasi', share: 5.38 },
  { name: 'Jasa Keuangan & Asuransi', share: 4.32 },
  { name: 'Jasa Pendidikan', share: 3.26 },
  { name: 'Administrasi Pemerintahan', share: 2.90 },
  { name: 'Real Estat', share: 2.78 },
  { name: 'Akomodasi & Makan Minum', share: 2.62 },
  { name: 'Jasa Perusahaan', share: 2.02 },
  { name: 'Jasa Lainnya', share: 1.58 },
  { name: 'Jasa Kesehatan', share: 1.28 },
  { name: 'Listrik & Gas', share: 1.18 },
  { name: 'Air, Limbah & Daur Ulang', share: 0.08 },
];

// Quarterly GDP growth 2024 (% y-on-y).
export const QUARTERS_2024 = [
  { q: 'Triwulan I', value: 5.11 },
  { q: 'Triwulan II', value: 5.05 },
  { q: 'Triwulan III', value: 4.95 },
  { q: 'Triwulan IV', value: 5.02 },
];

// CPI groups, inflation Dec 2024 y-on-y (%).
export const CPI_GROUPS = [
  { name: 'Perawatan Pribadi & Jasa Lainnya', value: 2.85 },
  { name: 'Makanan, Minuman & Tembakau', value: 1.90 },
  { name: 'Pendidikan', value: 1.85 },
  { name: 'Penyediaan Makanan & Minuman/Restoran', value: 1.78 },
  { name: 'Kesehatan', value: 1.62 },
  { name: 'Pakaian & Alas Kaki', value: 1.20 },
  { name: 'Rekreasi, Olahraga & Budaya', value: 1.12 },
  { name: 'Perlengkapan Rumah Tangga', value: 1.02 },
  { name: 'Perumahan, Air, Listrik & Bahan Bakar', value: 0.88 },
  { name: 'Transportasi', value: 0.38 },
  { name: 'Informasi, Komunikasi & Jasa Keuangan', value: -0.92 },
];

// Age structure 2024 (% of population).
export const AGE_GROUPS = [
  { group: '0–14 tahun', share: 24.4 },
  { group: '15–64 tahun', share: 68.7 },
  { group: '65 tahun ke atas', share: 6.9 },
];

// Provinces, 2024: population (million), GRDP share of national GDP (%),
// open unemployment rate (%), poverty rate (%). Source: BPS, rounded.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, grdp: 13.99, unemp: 6.25, poor: 7.44 },
  { name: 'Jawa Timur', pop: 41.81, grdp: 14.55, unemp: 4.19, poor: 9.79 },
  { name: 'Jawa Tengah', pop: 37.89, grdp: 8.48, unemp: 4.37, poor: 9.99 },
  { name: 'Sumatera Utara', pop: 15.59, grdp: 5.23, unemp: 5.35, poor: 8.85 },
  { name: 'Banten', pop: 12.43, grdp: 3.71, unemp: 6.66, poor: 5.32 },
  { name: 'DKI Jakarta', pop: 10.56, grdp: 16.81, unemp: 6.03, poor: 3.58 },
  { name: 'Sulawesi Selatan', pop: 9.34, grdp: 3.24, unemp: 4.63, poor: 8.12 },
  { name: 'Lampung', pop: 9.18, grdp: 2.02, unemp: 4.02, poor: 10.83 },
  { name: 'Sumatera Selatan', pop: 8.84, grdp: 3.12, unemp: 4.24, poor: 11.49 },
  { name: 'Riau', pop: 6.94, grdp: 4.76, unemp: 3.91, poor: 6.58 },
  { name: 'Kalimantan Barat', pop: 5.80, grdp: 1.55, unemp: 4.22, poor: 6.88 },
  { name: 'Sumatera Barat', pop: 5.76, grdp: 1.72, unemp: 5.42, poor: 5.42 },
  { name: 'Nusa Tenggara Timur', pop: 5.66, grdp: 0.85, unemp: 3.43, poor: 19.01 },
  { name: 'Nusa Tenggara Barat', pop: 5.66, grdp: 1.05, unemp: 3.38, poor: 12.52 },
  { name: 'Aceh', pop: 5.55, grdp: 1.15, unemp: 5.21, poor: 14.56 },
  { name: 'Bali', pop: 4.34, grdp: 1.51, unemp: 2.00, poor: 4.02 },
  { name: 'Kalimantan Selatan', pop: 4.26, grdp: 1.62, unemp: 4.18, poor: 4.07 },
  { name: 'Kalimantan Timur', pop: 4.03, grdp: 5.14, unemp: 5.06, poor: 5.69 },
  { name: 'DI Yogyakarta', pop: 3.76, grdp: 0.78, unemp: 3.24, poor: 10.63 },
  { name: 'Jambi', pop: 3.68, grdp: 1.25, unemp: 4.29, poor: 7.37 },
  { name: 'Sulawesi Tengah', pop: 3.12, grdp: 1.18, unemp: 3.47, poor: 11.67 },
  { name: 'Sulawesi Tenggara', pop: 2.84, grdp: 1.09, unemp: 3.07, poor: 10.47 },
  { name: 'Kalimantan Tengah', pop: 2.83, grdp: 1.08, unemp: 3.71, poor: 5.32 },
  { name: 'Sulawesi Utara', pop: 2.74, grdp: 1.02, unemp: 6.12, poor: 7.19 },
  { name: 'Kepulauan Riau', pop: 2.26, grdp: 1.42, unemp: 6.81, poor: 4.97 },
  { name: 'Bengkulu', pop: 2.12, grdp: 0.48, unemp: 3.71, poor: 12.57 },
  { name: 'Maluku', pop: 1.97, grdp: 0.40, unemp: 5.89, poor: 15.46 },
  { name: 'Sulawesi Barat', pop: 1.55, grdp: 0.35, unemp: 3.18, poor: 10.48 },
  { name: 'Kep. Bangka Belitung', pop: 1.52, grdp: 0.58, unemp: 4.08, poor: 3.91 },
  { name: 'Papua Pegunungan', pop: 1.46, grdp: 0.18, unemp: 3.96, poor: 32.21 },
  { name: 'Maluku Utara', pop: 1.37, grdp: 0.38, unemp: 3.33, poor: 6.02 },
  { name: 'Papua Tengah', pop: 1.35, grdp: 0.62, unemp: 3.90, poor: 27.34 },
  { name: 'Papua Barat', pop: 1.25, grdp: 0.72, unemp: 5.82, poor: 19.92 },
  { name: 'Gorontalo', pop: 1.23, grdp: 0.30, unemp: 5.39, poor: 14.32 },
  { name: 'Papua', pop: 1.06, grdp: 1.35, unemp: 3.87, poor: 20.05 },
  { name: 'Kalimantan Utara', pop: 0.73, grdp: 0.44, unemp: 4.48, poor: 6.33 },
  { name: 'Papua Barat Daya', pop: 0.62, grdp: 0.28, unemp: 5.61, poor: 18.74 },
  { name: 'Papua Selatan', pop: 0.52, grdp: 0.22, unemp: 4.10, poor: 20.98 },
];

// Latest releases, shown on the home page.
export const RELEASES = [
  { date: 'Nov 2025', title: 'Pertumbuhan Ekonomi Triwulan III-2025 sebesar 5,04% (y-on-y)', tag: 'Ekonomi' },
  { date: 'Okt 2025', title: 'Inflasi Oktober 2025 sebesar 2,86% (y-on-y); inflasi inti 2,53%', tag: 'Harga' },
  { date: 'Sep 2025', title: 'Tingkat Pengangguran Terbuka Agustus 2025 sebesar 4,85%', tag: 'Tenaga Kerja' },
  { date: 'Agu 2025', title: 'Jumlah Penduduk Miskin Maret 2025 sebesar 8,32% (23,85 juta jiwa)', tag: 'Kemiskinan' },
  { date: 'Jul 2025', title: 'Indeks Pembangunan Manusia 2024 mencapai 75,02', tag: 'Pembangunan' },
  { date: 'Jun 2025', title: 'Neraca Perdagangan Mei 2025 surplus US$4,30 miliar', tag: 'Perdagangan' },
];

// Trade figures.
export const TRADE = {
  exports2024: 264.7, imports2024: 235.9, surplus2024: 28.8, currency: 'US$ miliar',
  topExports: [
    { name: 'Batu bara', value: 34.6 },
    { name: 'Minyak kelapa sawit (CPO)', value: 25.4 },
    { name: 'Besi & baja', value: 22.9 },
    { name: 'Nikel & barang daripadanya', value: 12.8 },
    { name: 'Karet & barang dari karet', value: 7.6 },
  ],
};

// Indicator catalogue for the explorer page.
export const INDICATORS = [
  { id: 'gdpGrowth', name: 'Pertumbuhan PDB', unit: '% per tahun', source: 'BPS — PDB' },
  { id: 'inflation', name: 'Inflasi (Desember, y-on-y)', unit: '%', source: 'BPS — IHK' },
  { id: 'unemployment', name: 'Tingkat Pengangguran Terbuka', unit: '%', source: 'BPS — Sakernas' },
  { id: 'poverty', name: 'Penduduk Miskin', unit: '%', source: 'BPS — Susenas' },
  { id: 'population', name: 'Jumlah Penduduk', unit: 'juta jiwa', source: 'BPS — Proyeksi Penduduk' },
  { id: 'hdi', name: 'Indeks Pembangunan Manusia', unit: 'skor', source: 'BPS — IPM' },
  { id: 'gdpNominal', name: 'PDB Nominal', unit: 'Rp triliun', source: 'BPS — PDB' },
];

export const SOURCE_NOTE = 'Sumber: Badan Pusat Statistik (BPS), bps.go.id. Angka dibulatkan; tahun acuan 2024 kecuali dinyatakan lain.';
