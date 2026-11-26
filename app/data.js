// NusaStat — data statistik nasional Indonesia.
// Angka tahunan disusun dari publikasi Badan Pusat Statistik (BPS) dan rilis resmi
// terkait; angka 2025 adalah angka terbaru yang tersedia per November 2025 dan
// diberi label sumbernya di tiap halaman. Nilai provinsi per 2024, dibulatkan.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];

export const SERIES = {
  penduduk: {
    label: 'Jumlah penduduk',
    unit: 'juta jiwa',
    values: { 2019: 266.9, 2020: 270.2, 2021: 272.7, 2022: 275.8, 2023: 278.7, 2024: 281.6, 2025: 284.4 },
    note: 'Hasil Sensus Penduduk 2020 dan proyeksi penduduk; 2025 proyeksi.',
  },
  pdb: {
    label: 'Pertumbuhan ekonomi (PDB)',
    unit: '% (y-on-y)',
    values: { 2019: 5.02, 2020: -2.07, 2021: 3.70, 2022: 5.31, 2023: 5.05, 2024: 5.03, 2025: 5.04 },
    note: 'Laju pertumbuhan PDB harga konstan 2010; 2025 memakai triwulan III.',
  },
  pdbPerKapita: {
    label: 'PDB per kapita',
    unit: 'Rp juta',
    values: { 2019: 59.3, 2020: 57.3, 2021: 62.2, 2022: 71.0, 2023: 75.0, 2024: 78.6, 2025: 80.4 },
    note: 'Atas dasar harga berlaku; 2025 perkiraan.',
  },
  inflasi: {
    label: 'Inflasi (IHK, Desember)',
    unit: '% (y-on-y)',
    values: { 2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57, 2025: 2.72 },
    note: 'Inflasi tahunan per Desember; 2025 memakai November (data Desember belum rilis).',
  },
  tpt: {
    label: 'Tingkat pengangguran terbuka (TPT)',
    unit: '%',
    values: { 2019: 5.01, 2020: 4.94, 2021: 6.26, 2022: 5.86, 2023: 5.45, 2024: 4.82, 2025: 4.76 },
    note: 'Survei Angkatan Kerja Nasional (Sakernas) Februari tiap tahun.',
  },
  kemiskinan: {
    label: 'Tingkat kemiskinan',
    unit: '% penduduk',
    values: { 2019: 9.41, 2020: 9.78, 2021: 10.14, 2022: 9.54, 2023: 9.36, 2024: 9.03, 2025: 8.57 },
    note: 'Susenas Maret tiap tahun; garis kemiskinan dihitung dari kebutuhan dasar.',
  },
  gini: {
    label: 'Rasio gini',
    unit: '0–1',
    values: { 2019: 0.380, 2020: 0.381, 2021: 0.381, 2022: 0.381, 2023: 0.379, 2024: 0.379, 2025: 0.375 },
    note: 'Susenas Maret; 0 berarti pemerataan sempurna, 1 ketimpangan sempurna.',
  },
  ipm: {
    label: 'Indeks Pembangunan Manusia (IPM)',
    unit: 'skala 0–100',
    values: { 2019: 71.92, 2020: 71.94, 2021: 72.29, 2022: 72.91, 2023: 73.55, 2024: 75.02, 2025: null },
    note: 'Kesehatan, pendidikan, dan standar hidup layak; 2025 belum dirilis.',
  },
  ekspor: {
    label: 'Nilai ekspor',
    unit: 'US$ miliar',
    values: { 2019: 167.7, 2020: 163.2, 2021: 231.6, 2022: 291.9, 2023: 258.8, 2024: 264.7, 2025: 246.9 },
    note: 'Ekspor migas dan nonmigas; 2025 memakai Januari–Oktober.',
  },
  upah: {
    label: 'Upah minimum provinsi (rata-rata)',
    unit: 'Rp ribu/bulan',
    values: { 2019: 2440, 2020: 2650, 2021: 2700, 2022: 2810, 2023: 3030, 2024: 3220, 2025: 3430 },
    note: 'Rata-rata UMP 38 provinsi; tiap provinsi menetapkan sendiri.',
  },
};

// Inflasi bulanan 2025 (IHK, month-to-month, %). Nilai negatif = deflasi.
export const CPI_MONTHLY_2025 = [
  { bulan: 'Jan', nilai: -0.76 },
  { bulan: 'Feb', nilai: -0.48 },
  { bulan: 'Mar', nilai: 1.65 },
  { bulan: 'Apr', nilai: 0.22 },
  { bulan: 'Mei', nilai: -0.37 },
  { bulan: 'Jun', nilai: -0.19 },
  { bulan: 'Jul', nilai: 0.30 },
  { bulan: 'Agu', nilai: 0.34 },
  { bulan: 'Sep', nilai: -0.06 },
  { bulan: 'Okt', nilai: 0.28 },
  { bulan: 'Nov', nilai: 0.08 },
];

// Komponen PDB menurut lapangan usaha, 2024 (% terhadap PDB).
export const PDB_SEKTOR = [
  { sektor: 'Industri pengolahan', share: 18.7 },
  { sektor: 'Perdagangan', share: 13.0 },
  { sektor: 'Pertanian, kehutanan, perikanan', share: 12.5 },
  { sektor: 'Pertambangan', share: 10.1 },
  { sektor: 'Konstruksi', share: 9.9 },
  { sektor: 'Transportasi & pergudangan', share: 6.0 },
  { sektor: 'Informasi & komunikasi', share: 4.2 },
  { sektor: 'Jasa keuangan', share: 4.1 },
  { sektor: 'Lainnya', share: 21.5 },
];

// 38 provinsi: penduduk 2024 (juta), kemiskinan %, TPT %, PDRB per kapita (Rp juta).
export const PROVINSI = [
  { nama: 'Aceh', penduduk: 5.6, miskin: 14.6, tpt: 5.4, pdrb: 45 },
  { nama: 'Sumatera Utara', penduduk: 15.6, miskin: 8.2, tpt: 5.3, pdrb: 62 },
  { nama: 'Sumatera Barat', penduduk: 5.9, miskin: 5.9, tpt: 5.3, pdrb: 55 },
  { nama: 'Riau', penduduk: 6.9, miskin: 6.7, tpt: 4.1, pdrb: 150 },
  { nama: 'Jambi', penduduk: 3.7, miskin: 7.1, tpt: 3.6, pdrb: 70 },
  { nama: 'Sumatera Selatan', penduduk: 9.0, miskin: 10.8, tpt: 3.9, pdrb: 65 },
  { nama: 'Bengkulu', penduduk: 2.1, miskin: 12.9, tpt: 3.6, pdrb: 45 },
  { nama: 'Lampung', penduduk: 9.4, miskin: 10.7, tpt: 3.8, pdrb: 48 },
  { nama: 'Kep. Bangka Belitung', penduduk: 1.5, miskin: 4.3, tpt: 3.9, pdrb: 65 },
  { nama: 'Kepulauan Riau', penduduk: 2.2, miskin: 5.3, tpt: 5.7, pdrb: 180 },
  { nama: 'DKI Jakarta', penduduk: 10.7, miskin: 4.1, tpt: 6.2, pdrb: 320 },
  { nama: 'Jawa Barat', penduduk: 50.3, miskin: 7.5, tpt: 6.8, pdrb: 52 },
  { nama: 'Jawa Tengah', penduduk: 37.9, miskin: 10.5, tpt: 4.2, pdrb: 45 },
  { nama: 'DI Yogyakarta', penduduk: 3.8, miskin: 10.8, tpt: 3.4, pdrb: 48 },
  { nama: 'Jawa Timur', penduduk: 41.8, miskin: 10.4, tpt: 4.2, pdrb: 65 },
  { nama: 'Banten', penduduk: 12.4, miskin: 5.8, tpt: 6.7, pdrb: 68 },
  { nama: 'Bali', penduduk: 4.4, miskin: 3.9, tpt: 2.4, pdrb: 70 },
  { nama: 'Nusa Tenggara Barat', penduduk: 5.6, miskin: 12.7, tpt: 2.7, pdrb: 35 },
  { nama: 'Nusa Tenggara Timur', penduduk: 5.7, miskin: 18.0, tpt: 3.0, pdrb: 25 },
  { nama: 'Kalimantan Barat', penduduk: 5.8, miskin: 6.7, tpt: 4.1, pdrb: 45 },
  { nama: 'Kalimantan Tengah', penduduk: 2.8, miskin: 5.1, tpt: 3.6, pdrb: 75 },
  { nama: 'Kalimantan Selatan', penduduk: 4.3, miskin: 4.0, tpt: 3.9, pdrb: 65 },
  { nama: 'Kalimantan Timur', penduduk: 4.0, miskin: 5.9, tpt: 5.2, pdrb: 240 },
  { nama: 'Kalimantan Utara', penduduk: 0.7, miskin: 6.4, tpt: 4.4, pdrb: 150 },
  { nama: 'Sulawesi Utara', penduduk: 2.7, miskin: 7.2, tpt: 5.6, pdrb: 60 },
  { nama: 'Sulawesi Tengah', penduduk: 3.1, miskin: 11.5, tpt: 3.0, pdrb: 70 },
  { nama: 'Sulawesi Selatan', penduduk: 9.4, miskin: 8.6, tpt: 4.4, pdrb: 66 },
  { nama: 'Sulawesi Tenggara', penduduk: 2.8, miskin: 11.0, tpt: 3.0, pdrb: 60 },
  { nama: 'Gorontalo', penduduk: 1.3, miskin: 14.3, tpt: 2.9, pdrb: 40 },
  { nama: 'Sulawesi Barat', penduduk: 1.6, miskin: 11.1, tpt: 2.5, pdrb: 40 },
  { nama: 'Maluku', penduduk: 2.0, miskin: 15.2, tpt: 6.2, pdrb: 35 },
  { nama: 'Maluku Utara', penduduk: 1.4, miskin: 6.2, tpt: 3.4, pdrb: 60 },
  { nama: 'Papua Barat', penduduk: 1.2, miskin: 20.0, tpt: 4.0, pdrb: 90 },
  { nama: 'Papua Barat Daya', penduduk: 0.6, miskin: 18.0, tpt: 4.0, pdrb: 90 },
  { nama: 'Papua', penduduk: 1.1, miskin: 25.5, tpt: 3.0, pdrb: 70 },
  { nama: 'Papua Selatan', penduduk: 0.5, miskin: 19.0, tpt: 3.5, pdrb: 50 },
  { nama: 'Papua Tengah', penduduk: 1.4, miskin: 27.0, tpt: 3.5, pdrb: 60 },
  { nama: 'Papua Pegunungan', penduduk: 1.5, miskin: 32.0, tpt: 2.5, pdrb: 25 },
];

export const RILIS = [
  { tanggal: '05 Nov 2025', judul: 'Pertumbuhan ekonomi triwulan III-2025 sebesar 5,04%', tautan: '#/ekonomi' },
  { tanggal: '03 Nov 2025', judul: 'Inflasi Oktober 2025: IHK naik 0,28% (m-to-m), inflasi tahunan 2,72%', tautan: '#/ekonomi' },
  { tanggal: '15 Okt 2025', judul: 'Tingkat kemiskinan Maret 2025 turun menjadi 8,57%', tautan: '#/sosial' },
  { tanggal: '07 Mei 2025', judul: 'TPT Februari 2025 sebesar 4,76%, terendah sejak 2019', tautan: '#/tenaga-kerja' },
  { tanggal: '05 Mei 2025', judul: 'PDB triwulan I-2025 tumbuh 4,87% (y-on-y)', tautan: '#/ekonomi' },
  { tanggal: '15 Jan 2025', judul: 'IPM 2024 mencapai 75,02 — kategori tinggi', tautan: '#/sosial' },
];
