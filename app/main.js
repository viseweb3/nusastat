// main.js — router and interactions for NusaStat. Hash routes only, no server needed:
// #/ home, #/ekonomi, #/penduduk, #/tenaga-kerja, #/harga, #/wilayah, #/indikator,
// #/tentang, and #/cari?q=... from the top search box.
import { YEARS, SERIES, PROVINCES, SECTORS, INDICATORS, HEADLINES } from './data.js';
import { lineChart, barChart } from './charts.js';
import { homeView, ekonomiView, pendudukView, tenagaKerjaView, hargaView, wilayahView, indikatorView, tentangView, searchView } from './views.js';

const view = document.getElementById('view');
const fmt = (n, d = 2) => Number(n).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });

const ROUTES = {
  '': homeView,
  'ekonomi': ekonomiView,
  'penduduk': pendudukView,
  'tenaga-kerja': tenagaKerjaView,
  'harga': hargaView,
  'wilayah': wilayahView,
  'indikator': indikatorView,
  'tentang': tentangView,
};

// Ticker: the six headline figures, always visible under the header.
document.getElementById('ticker').innerHTML = HEADLINES.map((h) =>
  `<span><b>${h.label}</b> ${h.value} ${h.unit}</span>`).join('');

// Top search goes to the search page.
document.getElementById('topsearch').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('q').value.trim();
  location.hash = '#/cari?q=' + encodeURIComponent(q);
});

function setActiveNav(route) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === (route === '' ? 'home' : route));
  });
}

// ---- Wilayah page: searchable, sortable province table ----
let provSort = { key: 'pop', dir: -1 };
function renderProvinces() {
  const q = (document.getElementById('prov-q').value || '').toLowerCase();
  let rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
  const { key, dir } = provSort;
  rows = [...rows].sort((a, b) => {
    if (key === 'name') return dir * a.name.localeCompare(b.name, 'id');
    return dir * (a[key] - b[key]);
  });
  document.getElementById('prov-body').innerHTML = rows.map((p) => `
    <tr><td>${p.name}</td><td>${fmt(p.pop)}</td><td>${fmt(p.grdp)}</td><td>${fmt(p.unemp)}</td><td>${fmt(p.poor)}</td></tr>`).join('');
  document.getElementById('prov-count').textContent = `${rows.length} dari 38 provinsi`;
}
function wireWilayah() {
  document.getElementById('prov-q').addEventListener('input', renderProvinces);
  document.getElementById('prov-sort').addEventListener('change', (e) => {
    const [key, dir] = e.target.value.split('-');
    provSort = { key, dir: dir === 'desc' ? -1 : 1 };
    renderProvinces();
  });
  document.querySelectorAll('#prov-table th button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (provSort.key === key) provSort.dir *= -1;
      else provSort = { key, dir: key === 'name' ? 1 : -1 };
      renderProvinces();
    });
  });
  renderProvinces();
}

// ---- Ekonomi page: filter the sector table ----
function wireEkonomi() {
  const input = document.getElementById('sector-q');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    document.querySelectorAll('#sector-table tbody tr').forEach((tr) => {
      tr.style.display = tr.dataset.name.includes(q) ? '' : 'none';
    });
  });
}

// ---- Indikator page: chart + table for any indicator and year range, CSV download ----
function renderIndicator() {
  const id = document.getElementById('ind-select').value;
  const from = Number(document.getElementById('ind-from').value);
  const to = Number(document.getElementById('ind-to').value);
  const type = document.getElementById('ind-type').value;
  const series = SERIES[id];
  const meta = INDICATORS.find((i) => i.id === id);
  const lo = Math.min(from, to), hi = Math.max(from, to);
  const idx = YEARS.map((y, i) => ({ y, v: series.values[i] })).filter((p) => p.y >= lo && p.y <= hi);
  const labels = idx.map((p) => String(p.y));
  const values = idx.map((p) => p.v);
  const chart = type === 'bar'
    ? barChart({ items: idx.map((p) => ({ label: String(p.y), value: p.v })), valueSuffix: '' })
    : lineChart({ labels, values, yLabel: `${meta.name} (${meta.unit})` });
  const change = values[values.length - 1] - values[0];
  document.getElementById('ind-result').innerHTML = `
    <h2>${meta.name} <span class="unit">· ${lo}–${hi} · ${meta.unit}</span></h2>
    <p>${meta.source}. Nilai ${lo}: <strong>${fmt(values[0])}</strong>; ${hi}: <strong>${fmt(values[values.length - 1])}</strong>;
    perubahan <strong class="${change >= 0 ? 'up' : 'down'}">${change >= 0 ? '+' : ''}${fmt(change)}</strong>.</p>
    <div class="chart-wrap">${chart}</div>
    <table class="data"><thead><tr><th>Tahun</th><th>${meta.name} (${meta.unit})</th></tr></thead>
    <tbody>${idx.map((p) => `<tr><td>${p.y}</td><td>${fmt(p.v)}</td></tr>`).join('')}</tbody></table>`;
}
function downloadCsv() {
  const id = document.getElementById('ind-select').value;
  const from = Number(document.getElementById('ind-from').value);
  const to = Number(document.getElementById('ind-to').value);
  const meta = INDICATORS.find((i) => i.id === id);
  const lo = Math.min(from, to), hi = Math.max(from, to);
  const lines = ['tahun,indikator,nilai,satuan'];
  YEARS.forEach((y, i) => {
    if (y >= lo && y <= hi) lines.push(`${y},"${meta.name}",${SERIES[id].values[i]},"${meta.unit}"`);
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `nusastat-${id}-${lo}-${hi}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}
function wireIndikator() {
  ['ind-select', 'ind-from', 'ind-to', 'ind-type'].forEach((id) =>
    document.getElementById(id).addEventListener('change', renderIndicator));
  document.getElementById('ind-csv').addEventListener('click', downloadCsv);
  document.querySelectorAll('[data-ind]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('ind-select').value = btn.dataset.ind;
      renderIndicator();
      document.getElementById('ind-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  renderIndicator();
}

// ---- Router ----
function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [path, query] = hash.split('?');
  const params = new URLSearchParams(query || '');
  if (path === 'cari') {
    view.innerHTML = searchView(params.get('q') || '');
    setActiveNav('');
    window.scrollTo(0, 0);
    return;
  }
  const render = ROUTES[path] || homeView;
  view.innerHTML = render();
  setActiveNav(ROUTES[path] ? path : '');
  if (path === 'wilayah') wireWilayah();
  if (path === 'ekonomi') wireEkonomi();
  if (path === 'indikator') wireIndikator();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
