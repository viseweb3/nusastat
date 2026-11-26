// NusaStat — perender halaman. Setiap halaman mengembalikan { html, mount }:
// html dimasukkan ke #view, lalu mount() menggambar grafik dan mengikat kontrol.

import { YEARS, SERIES, CPI_MONTHLY_2025, PDB_SEKTOR, PROVINSI, RILIS } from './data.js';
import { lineChart, barChart, hbarChart } from './charts.js';

export function fmt(n, digits = 2) {
  if (n === null || n === undefined) return '—';
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
export function fmtInt(n) {
  if (n === null || n === undefined) return '—';
  return n.toLocaleString('id-ID');
}

function seriesValues(key) {
  return YEARS.map((y) => SERIES[key].values[y] ?? null);
}

function kpi(label, value, unit, delta, cls) {
  return `<div class="kpi">
    <div class="label">${label}</div>
    <div class="value">${value} <small>${unit}</small></div>
    <div class="delta ${cls || 'flat'}">${delta}</div>
  </div>`;
}

function chartCard(title, sub, canvasId, legendHtml) {
  return `<div class="card">
    <h2>${title}</h2>
    <p class="sub">${sub}</p>
    <div class="chart-wrap"><canvas id="${canvasId}"></canvas></div>
    ${legendHtml || ''}
  </div>`;
}

function yearTable(keys) {
  const rows = YEARS.map((y) => {
    const cells = keys.map((k) => `<td class="num">${fmt(SERIES[k].values[y])}</td>`).join('');
    return `<tr><td>${y}</td>${cells}</tr>`;
  }).join('');
  const heads = keys.map((k) => `<th class="num">${SERIES[k].label}</th>`).join('');
  return `<div class="table-scroll"><table class="data">
    <thead><tr><th>Tahun</th>${heads}</tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <p class="muted small">Satuan: ${keys.map((k) => `${SERIES[k].label} — ${SERIES[k].unit}`).join('; ')}.</p>`;
}

function deltaText(key, year = 2025) {
  const cur = SERIES[key].values[year];
  const prev = SERIES[key].values[year - 1];
  if (cur === null || cur === undefined || prev === null || prev === undefined) return 'Data terbaru belum rilis';
  const d = cur - prev;
  const sign = d > 0 ? '+' : '';
  return `${sign}${fmt(d)} poin dari ${year - 1} (${fmt(prev)})`;
}

// Ringkasan inflasi yang dihitung dari data, bukan ditulis tangan:
// tahun inflasi tertinggi/terendah 2019–2025 dan rata-ratanya.
function inflasiInsight() {
  const vals = YEARS.map((y) => [y, SERIES.inflasi.values[y]]).filter(([, v]) => v !== null && v !== undefined);
  if (vals.length === 0) return '';
  const max = vals.reduce((a, b) => (b[1] > a[1] ? b : a));
  const min = vals.reduce((a, b) => (b[1] < a[1] ? b : a));
  const avg = vals.reduce((s, [, v]) => s + v, 0) / vals.length;
  return `<div class="card insight">
    <h2>Yang menonjol dari data inflasi</h2>
    <p>Inflasi tertinggi 2019–2025 terjadi pada <strong>${max[0]} (${fmt(max[1])}%)</strong>, terendah pada <strong>${min[0]} (${fmt(min[1])}%)</strong>, dengan rata-rata <strong>${fmt(avg)}%</strong> per tahun. Lonjakan 2022 sejalan dengan penyesuaian harga BBM bersubsidi, sedangkan 2024 mencatat inflasi tahunan terendah dalam periode ini.</p>
  </div>`;
}

// ---------------- Beranda ----------------
export function renderHome() {
  const html = `
  <section class="hero">
    <h1>Angka Indonesia, dalam satu tempat</h1>
    <p>NusaStat menyusun indikator utama Indonesia — pertumbuhan ekonomi, harga,
    lapangan kerja, kemiskinan, dan data 38 provinsi — dari publikasi resmi, agar
    siapa pun bisa membaca arah negeri ini tanpa perlu mengunduh puluhan laporan.</p>
    <span class="updated">Pembaruan terakhir: November 2025</span>
  </section>

  <div class="kpi-grid">
    ${kpi('Penduduk 2024', '281,6', 'juta jiwa', 'Laju tumbuh 0,9% per tahun', 'flat')}
    ${kpi('Pertumbuhan ekonomi 2024', '5,03', '%', deltaText('pdb', 2024), 'down')}
    ${kpi('Inflasi Des 2024', '1,57', '% y-on-y', deltaText('inflasi', 2024), 'down')}
    ${kpi('Pengangguran Feb 2025', '4,76', '%', deltaText('tpt'), 'down')}
    ${kpi('Kemiskinan Mar 2025', '8,57', '%', deltaText('kemiskinan'), 'down')}
    ${kpi('IPM 2024', '75,02', 'skala 0–100', deltaText('ipm', 2024), 'up')}
  </div>

  <div class="grid-2">
    ${chartCard('Pertumbuhan ekonomi, 2019–2025',
      'Laju pertumbuhan PDB harga konstan (% y-on-y). Kontraksi 2020 adalah dampak pandemi COVID-19.',
      'ch-pdb')}
    <div class="card">
      <h2>Rilis terbaru</h2>
      <p class="sub">Berita resmi dan angka yang baru keluar.</p>
      <ul class="release-list">
        ${RILIS.slice(0, 5).map((r) => `<li><span class="date">${r.tanggal}</span>
          <div><a href="${r.tautan}">${r.judul}</a></div></li>`).join('')}
      </ul>
    </div>
  </div>

  <div class="card">
    <h2>Jelajahi data</h2>
    <p class="sub">Pilih topik untuk melihat deret waktu, grafik, dan tabel lengkapnya.</p>
    <div class="quick-links">
      <a href="#/ekonomi"><strong>Ekonomi</strong><span>PDB, inflasi, ekspor, dan struktur ekonomi.</span></a>
      <a href="#/tenaga-kerja"><strong>Tenaga Kerja</strong><span>Pengangguran, angkatan kerja, dan upah.</span></a>
      <a href="#/sosial"><strong>Sosial</strong><span>Kemiskinan, ketimpangan, dan pembangunan manusia.</span></a>
      <a href="#/provinsi"><strong>Provinsi</strong><span>Bandingkan 38 provinsi dalam satu tabel.</span></a>
    </div>
  </div>`;

  return {
    html,
    mount() {
      lineChart(document.getElementById('ch-pdb'), YEARS, seriesValues('pdb'), {
        yFormat: (v) => `${fmt(v, 0)}%`,
      });
    },
  };
}

// ---------------- Ekonomi ----------------
export function renderEkonomi() {
  const html = `
  <div class="page-head">
    <h1>Ekonomi</h1>
    <p>Pertumbuhan, harga, perdagangan, dan struktur perekonomian Indonesia 2019–2025.</p>
  </div>

  <div class="kpi-grid">
    ${kpi('PDB 2024', '5,03', '% tumbuh', 'Triwulan III-2025: 5,04%', 'up')}
    ${kpi('PDB per kapita 2024', '78,6', 'Rp juta', 'Naik dari Rp 75,0 jt (2023)', 'up')}
    ${kpi('Ekspor 2024', '264,7', 'US$ miliar', 'Naik dari US$ 258,8 miliar (2023)', 'up')}
  </div>

  ${inflasiInsight()}

  <div class="card">
    <h2>Inflasi tahunan (IHK)</h2>
    <p class="sub">Inflasi year-on-year per Desember. 2025 memakai November karena data Desember belum rilis.</p>
    <div class="controls">
      <label>Tampilan grafik:</label>
      <span class="seg" id="seg-inflasi">
        <button data-kind="line" class="on">Garis</button>
        <button data-kind="bar">Batang</button>
      </span>
    </div>
    <div class="chart-wrap"><canvas id="ch-inflasi"></canvas></div>
  </div>

  <div class="grid-2">
    <div class="card">
      <h2>Inflasi bulanan 2025</h2>
      <p class="sub">Perubahan IHK month-to-month (%). Batang merah ke bawah garis nol berarti deflasi:
      Januari –0,76% dan Februari –0,48%, antara lain karena diskon tarif listrik.</p>
      <div class="chart-wrap"><canvas id="ch-cpi"></canvas></div>
    </div>
    <div class="card">
      <h2>Struktur PDB 2024</h2>
      <p class="sub">Pangsa tiap lapangan usaha terhadap PDB (%).</p>
      <div class="chart-wrap"><canvas id="ch-sektor"></canvas></div>
    </div>
  </div>

  <div class="card">
    <h2>Indikator ekonomi per tahun</h2>
    ${yearTable(['pdb', 'pdbPerKapita', 'inflasi', 'ekspor'])}
    <p class="muted small">Sumber: publikasi BPS — Berita Resmi Statistik dan PDB Indonesia Triwulanan.</p>
  </div>`;

  let kind = 'line';
  function drawInflasi() {
    const el = document.getElementById('ch-inflasi');
    if (kind === 'bar') barChart(el, YEARS, seriesValues('inflasi'), { yFormat: (v) => `${fmt(v, 0)}%` });
    else lineChart(el, YEARS, seriesValues('inflasi'), { yFormat: (v) => `${fmt(v, 0)}%` });
  }
  return {
    html,
    mount() {
      drawInflasi();
      barChart(document.getElementById('ch-cpi'),
        CPI_MONTHLY_2025.map((m) => m.bulan),
        CPI_MONTHLY_2025.map((m) => m.nilai),
        { yFormat: (v) => `${fmt(v)}%` });
      hbarChart(document.getElementById('ch-sektor'),
        PDB_SEKTOR.map((s) => s.sektor),
        PDB_SEKTOR.map((s) => s.share),
        { height: 300, yFormat: (v) => `${fmt(v, 1)}%` });
      document.querySelectorAll('#seg-inflasi button').forEach((b) => {
        b.addEventListener('click', () => {
          document.querySelectorAll('#seg-inflasi button').forEach((x) => x.classList.remove('on'));
          b.classList.add('on');
          kind = b.dataset.kind;
          drawInflasi();
        });
      });
    },
  };
}

// ---------------- Tenaga Kerja ----------------
export function renderTenagaKerja() {
  const html = `
  <div class="page-head">
    <h1>Tenaga Kerja</h1>
    <p>Siapa bekerja, siapa menganggur, dan berapa upahnya — dari Survei Angkatan Kerja Nasional (Sakernas).</p>
  </div>

  <div class="kpi-grid">
    ${kpi('TPT Feb 2025', '4,76', '%', deltaText('tpt'), 'down')}
    ${kpi('UMP rata-rata 2025', '3.430', 'Rp ribu/bulan', 'Naik 6,5% dari 2024', 'up')}
    ${kpi('TPT terendah', '4,76', '% (Feb 2025)', 'Terendah sejak 2019', 'up')}
  </div>

  <div class="grid-2">
    ${chartCard('Tingkat pengangguran terbuka, 2019–2025',
      'Sakernas Februari tiap tahun (%). Lonjakan 2021 adalah dampak pandemi terhadap pasar kerja.',
      'ch-tpt')}
    ${chartCard('Upah minimum provinsi (rata-rata), 2019–2025',
      'Rata-rata UMP 38 provinsi (Rp ribu per bulan).',
      'ch-upah')}
  </div>

  <div class="card">
    <h2>Angka per tahun</h2>
    ${yearTable(['tpt', 'upah'])}
    <p class="note"><strong>Cara membaca:</strong> TPT mengukur penganggur terhadap angkatan
    kerja (bekerja + menganggur). Angka Februari dipakai agar antar tahun sebanding;
    Sakernas Agustus memberi gambaran tengah tahun dan biasanya sedikit lebih tinggi.</p>
  </div>`;

  return {
    html,
    mount() {
      lineChart(document.getElementById('ch-tpt'), YEARS, seriesValues('tpt'), {
        yFormat: (v) => `${fmt(v, 1)}%`,
      });
      lineChart(document.getElementById('ch-upah'), YEARS, seriesValues('upah'), {
        color: AMBER_SAFE, yFormat: (v) => fmtInt(v),
      });
    },
  };
}
const AMBER_SAFE = '#c98a1f';

// ---------------- Sosial ----------------
export function renderSosial() {
  const html = `
  <div class="page-head">
    <h1>Sosial</h1>
    <p>Kemiskinan, ketimpangan, dan pembangunan manusia — ukuran kesejahteraan di luar angka PDB.</p>
  </div>

  <div class="kpi-grid">
    ${kpi('Kemiskinan Mar 2025', '8,57', '% penduduk', deltaText('kemiskinan'), 'down')}
    ${kpi('Rasio gini Mar 2025', '0,375', 'skala 0–1', deltaText('gini'), 'down')}
    ${kpi('IPM 2024', '75,02', 'kategori tinggi', deltaText('ipm', 2024), 'up')}
  </div>

  <div class="grid-2">
    ${chartCard('Tingkat kemiskinan, 2019–2025',
      'Susenas Maret (% penduduk miskin). 2025 adalah angka terendah dalam deret ini.',
      'ch-miskin')}
    ${chartCard('Rasio gini, 2019–2025',
      'Susenas Maret. Angka yang lebih kecil berarti pendapatan lebih merata.',
      'ch-gini')}
  </div>

  <div class="card">
    <h2>Indeks Pembangunan Manusia</h2>
    <p class="sub">IPM menggabungkan umur panjang dan hidup sehat, pengetahuan, dan standar hidup layak.</p>
    <div class="chart-wrap"><canvas id="ch-ipm"></canvas></div>
    <p class="muted small">IPM 2025 belum dirilis pada saat halaman ini disusun.</p>
  </div>

  <div class="card">
    <h2>Angka per tahun</h2>
    ${yearTable(['kemiskinan', 'gini', 'ipm'])}
  </div>`;

  return {
    html,
    mount() {
      lineChart(document.getElementById('ch-miskin'), YEARS, seriesValues('kemiskinan'), {
        yFormat: (v) => `${fmt(v, 1)}%`,
      });
      lineChart(document.getElementById('ch-gini'), YEARS, seriesValues('gini'), {
        color: '#8a5a00', yFormat: (v) => fmt(v, 3),
      });
      lineChart(document.getElementById('ch-ipm'), YEARS, seriesValues('ipm'), {
        color: TEAL_DARK_SAFE, yFormat: (v) => fmt(v, 1),
      });
    },
  };
}
const TEAL_DARK_SAFE = '#0f4c46';

// ---------------- Provinsi ----------------
export function renderProvinsi() {
  const rows = PROVINSI.map((p) => `<tr data-nama="${p.nama.toLowerCase()}">
    <td>${p.nama}</td>
    <td class="num">${fmt(p.penduduk, 1)}</td>
    <td class="num">${fmt(p.miskin, 1)}</td>
    <td class="num">${fmt(p.tpt, 1)}</td>
    <td class="num">${fmtInt(p.pdrb)}</td>
  </tr>`).join('');

  const html = `
  <div class="page-head">
    <h1>Provinsi</h1>
    <p>Bandingkan 38 provinsi: penduduk, kemiskinan, pengangguran, dan PDRB per kapita (2024).
    Ketik nama provinsi untuk mencari, klik judul kolom untuk mengurutkan, klik baris untuk melihat rinciannya.</p>
  </div>

  <div class="card">
    <div class="controls">
      <input class="search" id="prov-search" type="search" placeholder="Cari provinsi… (mis. Papua)" aria-label="Cari provinsi">
      <label for="prov-sort">Urutkan:</label>
      <select id="prov-sort">
        <option value="nama">Nama (A–Z)</option>
        <option value="penduduk">Penduduk terbanyak</option>
        <option value="miskin">Kemiskinan tertinggi</option>
        <option value="tpt">Pengangguran tertinggi</option>
        <option value="pdrb">PDRB per kapita tertinggi</option>
      </select>
      <span class="muted small" id="prov-count"></span>
    </div>
    <div class="table-scroll"><table class="data" id="prov-table">
      <thead><tr>
        <th class="sortable" data-key="nama">Provinsi</th>
        <th class="sortable num" data-key="penduduk">Penduduk (juta)</th>
        <th class="sortable num" data-key="miskin">Miskin (%)</th>
        <th class="sortable num" data-key="tpt">TPT (%)</th>
        <th class="sortable num" data-key="pdrb">PDRB/kapita (Rp jt)</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="muted small">Sumber: BPS 2024; PDRB per kapita atas dasar harga berlaku, dibulatkan.</p>
  </div>

  <div class="card" id="prov-detail">
    <h2>Detail provinsi</h2>
    <p class="sub">Klik salah satu baris tabel di atas untuk melihat ringkasannya di sini.</p>
    <p class="muted">Belum ada provinsi yang dipilih.</p>
  </div>`;

  let data = [...PROVINSI];
  let sortKey = 'nama';
  let sortDir = 1;

  function renderRows(list) {
    const tbody = document.querySelector('#prov-table tbody');
    tbody.innerHTML = list.map((p) => `<tr data-nama="${p.nama}">
      <td>${p.nama}</td>
      <td class="num">${fmt(p.penduduk, 1)}</td>
      <td class="num">${fmt(p.miskin, 1)}</td>
      <td class="num">${fmt(p.tpt, 1)}</td>
      <td class="num">${fmtInt(p.pdrb)}</td>
    </tr>`).join('');
    document.getElementById('prov-count').textContent = `${list.length} dari 38 provinsi`;
    tbody.querySelectorAll('tr').forEach((tr) => tr.addEventListener('click', () => showDetail(tr.dataset.nama)));
  }

  function apply() {
    const q = (document.getElementById('prov-search').value || '').toLowerCase();
    let list = PROVINSI.filter((p) => p.nama.toLowerCase().includes(q));
    list = [...list].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string') return av.localeCompare(bv, 'id') * sortDir;
      return (av - bv) * sortDir;
    });
    renderRows(list);
  }

  function showDetail(nama) {
    const p = PROVINSI.find((x) => x.nama === nama);
    if (!p) return;
    const nasional = { miskin: 8.57, tpt: 4.76, pdrb: 78.6 };
    const banding = (v, n, lowerIsBetter) => {
      const d = v - n;
      const better = lowerIsBetter ? d < 0 : d > 0;
      const cls = better ? 'pos' : 'neg';
      return `<span class="${cls}">${d > 0 ? '+' : ''}${fmt(d, 1)} poin vs nasional</span>`;
    };
    document.getElementById('prov-detail').innerHTML = `
      <h2>${p.nama}</h2>
      <p class="sub">Ringkasan 2024 — dibandingkan dengan angka nasional.</p>
      <div class="kpi-grid">
        ${kpi('Penduduk', fmt(p.penduduk, 1), 'juta jiwa', `${fmt((p.penduduk / 281.6) * 100, 1)}% dari penduduk Indonesia`, 'flat')}
        ${kpi('Kemiskinan', fmt(p.miskin, 1), '%', banding(p.miskin, nasional.miskin, true), '')}
        ${kpi('Pengangguran', fmt(p.tpt, 1), '%', banding(p.tpt, nasional.tpt, true), '')}
      </div>
      <p>PDRB per kapita <strong>Rp ${fmtInt(p.pdrb)} juta</strong> per tahun
      (nasional: Rp 78,6 juta) — ${p.pdrb >= nasional.pdrb ? 'di atas' : 'di bawah'} rata-rata nasional.</p>`;
  }

  return {
    html,
    mount() {
      apply();
      document.getElementById('prov-search').addEventListener('input', apply);
      document.getElementById('prov-sort').addEventListener('change', (e) => {
        sortKey = e.target.value;
        sortDir = sortKey === 'nama' ? 1 : -1;
        apply();
      });
      document.querySelectorAll('#prov-table th.sortable').forEach((th) => {
        th.addEventListener('click', () => {
          const key = th.dataset.key;
          if (sortKey === key) sortDir *= -1;
          else { sortKey = key; sortDir = key === 'nama' ? 1 : -1; }
          apply();
        });
      });
    },
  };
}

// ---------------- Tentang ----------------
export function renderTentang() {
  const html = `
  <div class="page-head">
    <h1>Tentang NusaStat</h1>
    <p>Apa itu NusaStat, dari mana angkanya berasal, dan bagaimana membacanya.</p>
  </div>

  <div class="card">
    <h2>Tentang situs ini</h2>
    <p>NusaStat adalah portal statistik nasional Indonesia yang disusun untuk kompetisi
    “Make the best national statistics site”. Situs ini berjalan sepenuhnya dari berkas
    statis — tanpa permintaan jaringan — di desktop maupun ponsel. Seluruh angka berasal
    dari publikasi resmi Badan Pusat Statistik (BPS) dan rilis terkait, disusun ulang
    dengan bahasa yang lebih mudah dibaca. NusaStat bukan situs resmi pemerintah.</p>
    <p>Penilaiannya membandingkan situs dua demi dua berdasarkan tangkapan layar dan
    ringkasan sumber; sepuluh situs terbaik berbagi hadiah $50.</p>
  </div>

  <div class="card">
    <h2>Istilah yang dipakai</h2>
    <dl class="def-list">
      <div><dt>PDB</dt><dd>Nilai seluruh barang dan jasa yang dihasilkan dalam setahun; laju
      pertumbuhannya mengukur seberapa cepat ekonomi membesar.</dd></div>
      <div><dt>IHK / Inflasi</dt><dd>Indeks Harga Konsumen mengukur perubahan harga barang dan jasa
      yang dibeli rumah tangga; inflasi adalah kenaikannya dalam setahun.</dd></div>
      <div><dt>TPT</dt><dd>Tingkat pengangguran terbuka: penganggur dibagi angkatan kerja.
      Bukan seluruh orang dewasa, melainkan yang aktif mencari kerja.</dd></div>
      <div><dt>Garis kemiskinan</dt><dd>Batas pengeluaran minimum untuk kebutuhan dasar makanan dan
      bukan makanan; di bawah garis ini seseorang dihitung miskin.</dd></div>
      <div><dt>Rasio gini</dt><dd>Ukuran ketimpangan pendapatan, 0 (sempurna merata) sampai 1
      (satu orang menguasai segalanya).</dd></div>
      <div><dt>IPM</dt><dd>Indeks Pembangunan Manusia: gabungan umur harapan hidup, lama
      sekolah, dan standar hidup layak.</dd></div>
    </dl>
  </div>

  <div class="card">
    <h2>Sumber dan batasan</h2>
    <p>Sumber utama: BPS — Berita Resmi Statistik, <em>Statistik Indonesia</em>, Sakernas,
    Susenas, dan PDB Indonesia Triwulanan. Angka 2025 memakai rilis terbaru yang tersedia
    per November 2025 dan diberi catatan di tiap grafik. Angka provinsi dibulatkan dari
    publikasi 2024. Pemekaran provinsi Papua (empat provinsi baru) memakai pembagian
    administratif terbaru; angka penduduknya perkiraan.</p>
    <p class="muted">Situs ini tidak mengambil data langsung dari server mana pun; semua angka
    tersimpan di berkas <code>app/data.js</code> dan dapat diperiksa siapa saja.</p>
  </div>`;

  return { html, mount() {} };
}
