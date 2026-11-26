// views.js — every page of NusaStat, rendered from data.js into #view.
// Each page is a function returning HTML; interactive controls are wired up in
// main.js after the page is inserted.
import { YEARS, SERIES, HEADLINES, SECTORS, QUARTERS_2024, CPI_GROUPS, AGE_GROUPS, PROVINCES, RELEASES, TRADE, INDICATORS, SOURCE_NOTE } from './data.js';
import { lineChart, barChart, columnChart, shareBars } from './charts.js';

const fmt = (n, d = 2) => Number(n).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const srcNote = `<p class="badge-source">${SOURCE_NOTE}</p>`;

function kpiCards() {
  return `<div class="grid kpi">` + HEADLINES.map((h) => `
    <article class="card kpi-card">
      <div class="kpi-label">${h.label}</div>
      <div class="kpi-value">${h.value} <small>${h.unit}</small></div>
      <div class="kpi-sub">${h.sub}</div>
      <div class="delta ${h.dir === 'up' ? 'up' : 'down'}">${h.delta}</div>
    </article>`).join('') + `</div>`;
}

function yearOptions(from, to, selected) {
  let o = '';
  for (let y = from; y <= to; y++) o += `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`;
  return o;
}

export function homeView() {
  const topProv = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 6);
  return `
  <section class="hero">
    <h1>Statistik Indonesia, dalam satu tempat.</h1>
    <p>Portal statistik nasional: penduduk, ekonomi, tenaga kerja, harga, dan 38 provinsi —
    dengan grafik, tabel, dan rilis terbaru. Semua angka bersumber dari Badan Pusat Statistik.</p>
    <div class="hero-meta">
      <span class="pill gold">Data 2024 · diperbarui Nov 2026</span>
      <span class="pill">38 provinsi</span>
      <span class="pill">7 indikator utama 2015–2024</span>
      <span class="pill">Tanpa iklan · tanpa pelacak</span>
    </div>
  </section>
  ${kpiCards()}
  <section class="section">
    <h2>Pertumbuhan ekonomi 2015–2024</h2>
    <div class="card">
      <div class="chart-wrap">${lineChart({ labels: YEARS, values: SERIES.gdpGrowth.values, yLabel: 'Pertumbuhan PDB (%)' })}</div>
      <p class="muted">Pertumbuhan PDB riil (% per tahun). Kontraksi 2020 (-2,07%) adalah dampak pandemi COVID-19;
      sejak 2022 ekonomi tumbuh stabil di atas 5%. <a href="#/ekonomi">Lihat halaman Ekonomi →</a></p>
    </div>
  </section>
  <div class="grid two section">
    <section class="card">
      <h2>Provinsi terpadat <span class="unit">· 2024</span></h2>
      <div class="chart-wrap">${barChart({ items: topProv.map((p) => ({ label: p.name, value: p.pop })), valueSuffix: ' jt' })}</div>
      <p class="muted">Jawa Barat, Jawa Timur, dan Jawa Tengah menampung 46% penduduk Indonesia. <a href="#/wilayah">Tabel 38 provinsi →</a></p>
    </section>
    <section class="card">
      <h2>Rilis terbaru</h2>
      <ul class="news-list">
        ${RELEASES.map((r) => `<li><time>${r.date} · ${r.tag}</time><a href="#/indikator">${r.title}</a></li>`).join('')}
      </ul>
    </section>
  </div>
  <section class="section">
    <h2>Jelajahi berdasarkan tema</h2>
    <div class="grid three">
      <article class="card"><h3><a href="#/ekonomi">Ekonomi</a></h3><p>PDB menurut lapangan usaha, pertumbuhan triwulanan, dan perdagangan luar negeri.</p></article>
      <article class="card"><h3><a href="#/penduduk">Penduduk</a></h3><p>Jumlah penduduk, struktur umur, dan sebaran 38 provinsi.</p></article>
      <article class="card"><h3><a href="#/tenaga-kerja">Tenaga Kerja</a></h3><p>Pengangguran, angkatan kerja, dan upah menurut provinsi.</p></article>
      <article class="card"><h3><a href="#/harga">Harga</a></h3><p>Inflasi, kelompok pengeluaran, dan daya beli.</p></article>
      <article class="card"><h3><a href="#/wilayah">Wilayah</a></h3><p>Tabel 38 provinsi yang bisa dicari dan diurutkan.</p></article>
      <article class="card"><h3><a href="#/indikator">Jelajah Indikator</a></h3><p>Pilih indikator dan rentang tahun, lihat grafik dan tabelnya, unduh CSV.</p></article>
    </div>
  </section>
  ${srcNote}`;
}

export function ekonomiView() {
  const topSectors = [...SECTORS].sort((a, b) => b.share - a.share).slice(0, 8);
  return `
  <h1>Ekonomi</h1>
  <p class="lede">PDB Indonesia 2024 mencapai Rp22.139 triliun dengan pertumbuhan 5,03%.
  Industri pengolahan tetap menjadi lapangan usaha terbesar, diikuti perdagangan dan pertanian.</p>
  ${kpiCards()}
  <section class="section">
    <h2>Pertumbuhan PDB menurut triwulan, 2024</h2>
    <div class="card">
      <div class="chart-wrap">${columnChart({ labels: QUARTERS_2024.map((q) => q.q.replace('Triwulan ', 'TW-')), values: QUARTERS_2024.map((q) => q.value) })}</div>
      <p class="muted">Pertumbuhan y-on-y per triwulan. Konsumsi rumah tangga dan investasi menjadi penopang utama sepanjang 2024.</p>
    </div>
  </section>
  <div class="grid two section">
    <section class="card">
      <h2>Lapangan usaha terbesar <span class="unit">· % PDB 2024</span></h2>
      ${shareBars(topSectors.map((s) => ({ label: s.name, value: s.share, suffix: '%' })))}
      <p class="muted"><a href="#/indikator">Bandingkan dengan indikator lain →</a></p>
    </section>
    <section class="card">
      <h2>Perdagangan luar negeri <span class="unit">· 2024</span></h2>
      <p><strong>Ekspor</strong> US$${TRADE.exports2024} miliar &nbsp;·&nbsp; <strong>Impor</strong> US$${TRADE.imports2024} miliar</p>
      <p>Neraca perdagangan <strong class="up">surplus US$${TRADE.surplus2024} miliar</strong> — surplus tahunan kelima berturut-turut sejak 2020.</p>
      <h3>Komoditas ekspor utama (US$ miliar)</h3>
      <div class="chart-wrap">${barChart({ items: TRADE.topExports.map((t) => ({ label: t.name, value: t.value })), color: '#c98a1b', valueSuffix: '' })}</div>
    </section>
  </div>
  <section class="section card">
    <h2>PDB menurut lapangan usaha — lengkap</h2>
    <div class="controls">
      <label>Cari lapangan usaha <input type="search" id="sector-q" placeholder="mis. industri, pertanian…"></label>
    </div>
    <table class="data" id="sector-table">
      <thead><tr><th>Lapangan Usaha</th><th>Pangsa PDB 2024 (%)</th><th>Nilai (Rp triliun)</th></tr></thead>
      <tbody>
        ${SECTORS.map((s) => `<tr data-name="${s.name.toLowerCase()}"><td>${s.name}</td><td>${fmt(s.share)}</td><td>${fmt((22139 * s.share) / 100, 0)}</td></tr>`).join('')}
      </tbody>
    </table>
    ${srcNote}
  </section>`;
}

export function pendudukView() {
  return `
  <h1>Penduduk</h1>
  <p class="lede">Indonesia berpenduduk 281,60 juta jiwa pada 2024 — negara terpadat keempat di dunia.
  Sebanyak 68,7% penduduk berada pada usia produktif (15–64 tahun).</p>
  <section class="section">
    <h2>Jumlah penduduk 2015–2024 <span class="unit">· juta jiwa</span></h2>
    <div class="card">
      <div class="chart-wrap">${lineChart({ labels: YEARS, values: SERIES.population.values, color: '#0b2a4a', yLabel: 'Jumlah penduduk (juta jiwa)' })}</div>
      <p class="muted">Laju pertumbuhan penduduk melambat dari 1,49% (2015) menjadi 1,04% (2024).</p>
    </div>
  </section>
  <div class="grid two section">
    <section class="card">
      <h2>Struktur umur <span class="unit">· 2024</span></h2>
      ${shareBars(AGE_GROUPS.map((a, i) => ({ label: a.group, value: a.share, suffix: '%', gold: i === 1 })))}
      <p class="muted">Rasio ketergantungan 45,6 — setiap 100 penduduk usia produktif menanggung sekitar 46 penduduk non-produktif.</p>
    </section>
    <section class="card">
      <h2>Di mana penduduk tinggal?</h2>
      <ul class="rank-list">
        <li><span><span class="rank-num">1</span>Jawa</span><strong>55,8%</strong></li>
        <li><span><span class="rank-num">2</span>Sumatera</span><strong>21,7%</strong></li>
        <li><span><span class="rank-num">3</span>Sulawesi</span><strong>7,4%</strong></li>
        <li><span><span class="rank-num">4</span>Kalimantan</span><strong>6,2%</strong></li>
        <li><span><span class="rank-num">5</span>Bali &amp; Nusa Tenggara</span><strong>5,7%</strong></li>
        <li><span><span class="rank-num">6</span>Maluku &amp; Papua</span><strong>3,2%</strong></li>
      </ul>
      <p class="muted">Pulau Jawa — 6,7% luas daratan — menampung lebih dari separuh penduduk. <a href="#/wilayah">Lihat per provinsi →</a></p>
    </section>
  </div>
  <section class="section card">
    <h2>Kepadatan dan sebaran</h2>
    <p>DKI Jakarta adalah provinsi terpadat (15.978 jiwa/km²), sedangkan Papua Pegunungan termasuk yang terjarang
    (25 jiwa/km²). Urbanisasi terus berjalan: 58,6% penduduk tinggal di perkotaan pada 2024, naik dari 53,0% pada 2015.</p>
    <div class="callout"><strong>Bonus demografi:</strong> jendela bonus demografi Indonesia diperkirakan mencapai puncaknya
    pada 2030-an — angkatan kerja yang besar menjadi peluang bila diimbangi pendidikan dan lapangan kerja yang memadai.</div>
  </section>
  ${srcNote}`;
}

export function tenagaKerjaView() {
  return `
  <h1>Tenaga Kerja</h1>
  <p class="lede">Angkatan kerja Indonesia 152,11 juta orang pada Agustus 2024; 144,64 juta bekerja.
  Tingkat pengangguran terbuka turun ke 4,91% — terendah sejak 2015.</p>
  <section class="section">
    <h2>Pengangguran terbuka 2015–2024 <span class="unit">· %</span></h2>
    <div class="card">
      <div class="chart-wrap">${lineChart({ labels: YEARS, values: SERIES.unemployment.values, color: '#b3261e', yLabel: 'TPT (%)' })}</div>
      <p class="muted">Lonjakan 2020 (7,07%) adalah dampak pandemi; pemulihan berlanjut hingga 4,91% pada 2024.</p>
    </div>
  </section>
  <div class="grid two section">
    <section class="card">
      <h2>Siapa yang bekerja?</h2>
      <ul class="rank-list">
        <li><span>Pekerja formal</span><strong>41,1%</strong></li>
        <li><span>Pekerja informal</span><strong>58,9%</strong></li>
        <li><span>Bekerja di pertanian</span><strong>28,6%</strong></li>
        <li><span>Bekerja di perdagangan</span><strong>19,0%</strong></li>
        <li><span>Bekerja di industri pengolahan</span><strong>13,4%</strong></li>
      </ul>
      <p class="muted">Mayoritas pekerja Indonesia masih berada di sektor informal. <a href="#/wilayah">Bandingkan antarprovinsi →</a></p>
    </section>
    <section class="card">
      <h2>Upah dan pengangguran muda</h2>
      <p>Rata-rata upah buruh <strong>Rp3,04 juta/bulan</strong> (Feb 2024), naik 3,1% dari tahun sebelumnya.
      Upah tertinggi di DKI Jakarta (Rp5,10 juta) dan terendah di Nusa Tenggara Timur (Rp2,24 juta).</p>
      <p>Pengangguran usia muda (15–24 tahun) mencapai <strong>16,3%</strong> — lebih dari tiga kali rata-rata nasional —
      dan menjadi tantangan utama pasar kerja.</p>
      <div class="callout gold"><strong>Catatan:</strong> TPT mengukur penduduk angkatan kerja yang tidak bekerja
      dan sedang mencari pekerjaan; pekerja paruh waktu yang ingin jam kerja lebih banyak tercatat sebagai setengah penganggur.</div>
    </section>
  </div>
  ${srcNote}`;
}

export function hargaView() {
  return `
  <h1>Harga</h1>
  <p class="lede">Inflasi Desember 2024 sebesar 1,57% (y-on-y) — terendah sejak 2020 dan berada di bawah
  batas bawah sasaran 2,5% ±1%. Inflasi inti 2,26%, harga diatur pemerintah 0,60%, dan harga bergejolak 0,21%.</p>
  <section class="section">
    <h2>Inflasi tahunan 2015–2024 <span class="unit">· % (Des, y-on-y)</span></h2>
    <div class="card">
      <div class="chart-wrap">${lineChart({ labels: YEARS, values: SERIES.inflation.values, color: '#c98a1b', yLabel: 'Inflasi (%)' })}</div>
      <p class="muted">Puncak 2022 (5,51%) dipicu penyesuaian harga BBM bersubsidi; 2024 kembali ke level rendah.</p>
    </div>
  </section>
  <section class="section card">
    <h2>Inflasi menurut kelompok pengeluaran <span class="unit">· Des 2024, y-on-y</span></h2>
    <div class="chart-wrap">${barChart({ items: [...CPI_GROUPS].sort((a, b) => b.value - a.value).map((c) => ({ label: c.name, value: c.value })), valueSuffix: '%' })}</div>
    <p class="muted">Kelompok informasi, komunikasi &amp; jasa keuangan mencatat deflasi (-0,92%) karena penurunan tarif
    komunikasi — digambar merah ke kiri dari garis nol; perawatan pribadi mencatat inflasi tertinggi (2,85%),
    didorong harga emas perhiasan.</p>
  </section>
  <section class="section">
    <h2>Apa artinya bagi daya beli?</h2>
    <div class="grid two">
      <article class="card"><h3>Garis kemiskinan</h3><p>Rp595.242 per kapita per bulan (Sep 2024).
      Penduduk dengan pengeluaran di bawah garis ini tercatat miskin: 24,06 juta jiwa (8,57%).</p></article>
      <article class="card"><h3>Upah riil</h3><p>Dengan inflasi 1,57% dan upah nominal naik 3,1%, upah riil buruh naik sekitar 1,5% pada 2024 —
      daya beli membaik setelah dua tahun tergerus inflasi tinggi.</p></article>
    </div>
  </section>
  ${srcNote}`;
}

export function wilayahView() {
  return `
  <h1>Wilayah — 38 Provinsi</h1>
  <p class="lede">Penduduk, pangsa PDRB, pengangguran, dan kemiskinan untuk seluruh 38 provinsi.
  Klik judul kolom untuk mengurutkan, atau ketik untuk mencari provinsi.</p>
  <section class="card">
    <div class="controls">
      <label>Cari provinsi <input type="search" id="prov-q" placeholder="mis. Jawa, Papua, Bali…"></label>
      <label>Urutkan berdasarkan
        <select id="prov-sort">
          <option value="pop-desc">Penduduk — terbanyak</option>
          <option value="pop-asc">Penduduk — tersedikit</option>
          <option value="grdp-desc">Pangsa PDRB — terbesar</option>
          <option value="unemp-desc">Pengangguran — tertinggi</option>
          <option value="unemp-asc">Pengangguran — terendah</option>
          <option value="poor-desc">Kemiskinan — tertinggi</option>
          <option value="poor-asc">Kemiskinan — terendah</option>
          <option value="name-asc">Nama — A ke Z</option>
        </select>
      </label>
      <span class="muted" id="prov-count"></span>
    </div>
    <div class="chart-wrap">
    <table class="data" id="prov-table">
      <thead><tr>
        <th><button type="button" data-sort="name">Provinsi</button></th>
        <th><button type="button" data-sort="pop">Penduduk (juta)</button></th>
        <th><button type="button" data-sort="grdp">Pangsa PDRB (%)</button></th>
        <th><button type="button" data-sort="unemp">Pengangguran (%)</button></th>
        <th><button type="button" data-sort="poor">Kemiskinan (%)</button></th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
    </table>
    </div>
    ${srcNote}
  </section>
  <section class="section">
    <h2>Lima provinsi terpadat</h2>
    <div class="card">
      <div class="chart-wrap">${barChart({ items: [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5).map((p) => ({ label: p.name, value: p.pop })), valueSuffix: ' jt' })}</div>
    </div>
  </section>`;
}

export function indikatorView() {
  return `
  <h1>Jelajah Indikator</h1>
  <p class="lede">Pilih satu indikator dan rentang tahun, lalu lihat grafik dan tabelnya.
  Unduh datanya sebagai CSV untuk diolah sendiri.</p>
  <section class="card">
    <div class="controls">
      <label>Indikator
        <select id="ind-select">
          ${INDICATORS.map((ind) => `<option value="${ind.id}">${ind.name} (${ind.unit})</option>`).join('')}
        </select>
      </label>
      <label>Dari tahun <select id="ind-from">${yearOptions(2015, 2024, 2015)}</select></label>
      <label>Sampai tahun <select id="ind-to">${yearOptions(2015, 2024, 2024)}</select></label>
      <label>Jenis grafik
        <select id="ind-type">
          <option value="line">Garis</option>
          <option value="bar">Batang</option>
        </select>
      </label>
      <button class="btn" id="ind-csv" type="button">Unduh CSV</button>
    </div>
    <div id="ind-result"></div>
    ${srcNote}
  </section>
  <section class="section">
    <h2>Semua indikator</h2>
    <div class="grid three">
      ${INDICATORS.map((ind) => `
        <article class="card">
          <h3>${ind.name}</h3>
          <p class="muted">${ind.unit} · ${ind.source}</p>
          <p><strong>${fmt(SERIES[ind.id].values[9])}</strong> pada 2024 ·
          ${SERIES[ind.id].values[9] > SERIES[ind.id].values[0] ? 'naik' : 'turun'} dari
          ${fmt(SERIES[ind.id].values[0])} pada 2015.</p>
          <button class="btn ghost" type="button" data-ind="${ind.id}">Lihat grafik</button>
        </article>`).join('')}
    </div>
  </section>`;
}

export function tentangView() {
  return `
  <h1>Tentang NusaStat</h1>
  <p class="lede">NusaStat adalah portal statistik nasional Indonesia yang menyajikan angka-angka resmi
  Badan Pusat Statistik (BPS) dalam tampilan yang mudah dibaca: grafik, tabel, dan rilis terbaru.</p>
  <section class="section card">
    <h2>Sumber data</h2>
    <p>Seluruh angka di situs ini berasal dari publikasi dan rilis resmi BPS (bps.go.id), termasuk:</p>
    <ul>
      <li><strong>Produk Domestik Bruto</strong> — PDB menurut lapangan usaha dan pengeluaran, triwulanan dan tahunan.</li>
      <li><strong>Indeks Harga Konsumen</strong> — inflasi bulanan dan menurut kelompok pengeluaran.</li>
      <li><strong>Survei Angkatan Kerja Nasional (Sakernas)</strong> — pengangguran dan ketenagakerjaan.</li>
      <li><strong>Survei Sosial Ekonomi Nasional (Susenas)</strong> — kemiskinan dan garis kemiskinan.</li>
      <li><strong>Sensus Penduduk 2020 &amp; Proyeksi Penduduk</strong> — jumlah dan struktur penduduk.</li>
      <li><strong>Indeks Pembangunan Manusia</strong> — kesehatan, pendidikan, dan standar hidup layak.</li>
    </ul>
    <p class="muted">Angka dibulatkan untuk tampilan; untuk angka presisi penuh dan metodologi rinci, lihat publikasi asli BPS.</p>
  </section>
  <section class="section card">
    <h2>Metodologi singkat</h2>
    <ul>
      <li><strong>Pertumbuhan PDB</strong> dihitung dari PDB harga konstan 2010, dibandingkan dengan periode yang sama tahun sebelumnya (y-on-y).</li>
      <li><strong>Inflasi</strong> diukur dari perubahan Indeks Harga Konsumen (IHK) di 90 kota, tahun dasar 2018 = 100.</li>
      <li><strong>Tingkat Pengangguran Terbuka (TPT)</strong> adalah penganggur dibagi angkatan kerja, dikali 100%.</li>
      <li><strong>Kemiskinan</strong> diukur dari pengeluaran per kapita per bulan di bawah garis kemiskinan.</li>
      <li><strong>IPM</strong> menggabungkan angka harapan hidup, harapan lama sekolah, rata-rata lama sekolah, dan pengeluaran per kapita.</li>
    </ul>
  </section>
  <section class="section card">
    <h2>Tentang situs ini</h2>
    <p>NusaStat dibangun sebagai situs statis: HTML, CSS, dan JavaScript murni tanpa dependensi eksternal,
    sehingga seluruh halaman bekerja tanpa koneksi internet setelah dimuat. Grafik digambar sebagai SVG dari data
    yang tersimpan di situs ini sendiri. Desain, teks, dan nama situs ini orisinal dan bukan salinan situs BPS.</p>
    <p><a class="btn" href="#/indikator">Mulai menjelajah data</a></p>
  </section>`;
}

export function searchView(query) {
  const q = (query || '').trim().toLowerCase();
  const prov = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
  const inds = INDICATORS.filter((i) => i.name.toLowerCase().includes(q) || SERIES[i.id].label.toLowerCase().includes(q));
  const pages = [
    { href: '#/ekonomi', title: 'Ekonomi', desc: 'PDB, lapangan usaha, perdagangan luar negeri.' },
    { href: '#/penduduk', title: 'Penduduk', desc: 'Jumlah penduduk, struktur umur, sebaran wilayah.' },
    { href: '#/tenaga-kerja', title: 'Tenaga Kerja', desc: 'Pengangguran, angkatan kerja, upah.' },
    { href: '#/harga', title: 'Harga', desc: 'Inflasi dan kelompok pengeluaran.' },
    { href: '#/wilayah', title: 'Wilayah', desc: 'Data 38 provinsi.' },
    { href: '#/indikator', title: 'Jelajah Indikator', desc: 'Grafik dan tabel indikator 2015–2024.' },
    { href: '#/tentang', title: 'Tentang', desc: 'Sumber data dan metodologi.' },
  ].filter((p) => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
  return `
  <h1>Hasil pencarian: “${query}”</h1>
  ${!q ? '<p class="lede">Ketik kata kunci pada kotak pencarian di atas — nama provinsi, indikator, atau halaman.</p>' : ''}
  ${q && prov.length + inds.length + pages.length === 0 ? '<p class="lede">Tidak ada hasil untuk kata kunci itu. Coba “Jawa”, “inflasi”, “PDB”, atau “pengangguran”.</p>' : ''}
  ${prov.length ? `<section class="section card"><h2>Provinsi (${prov.length})</h2><ul class="rank-list">${prov.map((p) => `<li><span><a href="#/wilayah">${p.name}</a></span><span>${fmt(p.pop)} jt jiwa · pengangguran ${fmt(p.unemp)}% · miskin ${fmt(p.poor)}%</span></li>`).join('')}</ul></section>` : ''}
  ${inds.length ? `<section class="section card"><h2>Indikator (${inds.length})</h2><ul class="rank-list">${inds.map((i) => `<li><span><a href="#/indikator">${i.name}</a></span><strong>${fmt(SERIES[i.id].values[9])} ${i.unit} (2024)</strong></li>`).join('')}</ul></section>` : ''}
  ${pages.length ? `<section class="section card"><h2>Halaman (${pages.length})</h2><ul class="rank-list">${pages.map((p) => `<li><span><a href="${p.href}">${p.title}</a></span><span>${p.desc}</span></li>`).join('')}</ul></section>` : ''}`;
}
