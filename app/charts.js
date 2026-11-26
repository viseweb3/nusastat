// charts.js — small SVG chart builders. No library, no network: every chart is drawn
// from the numbers passed in, so the site works fully offline.
const NAVY = '#0b2a4a';
const TEAL = '#0e7c7b';
const GOLD = '#c98a1b';
const GRID = '#d9e2ea';
const MUTED = '#5a6b7a';

function fmt(n) {
  return Number(n).toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Line chart with labelled axes, gridlines and value labels on every point.
export function lineChart({ labels, values, color = TEAL, height = 260, width = 640, yLabel = '' }) {
  const padL = 52, padR = 14, padT = 18, padB = 30;
  const w = width, h = height;
  const iw = w - padL - padR, ih = h - padT - padB;
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = (max - min) || 1;
  // A single point has no interval: centre it instead of dividing by zero.
  const x = (i) => labels.length === 1 ? padL + iw / 2 : padL + (iw * i) / (labels.length - 1);
  const y = (v) => padT + ih - ((v - min) / span) * ih;
  const ticks = 4;
  let g = '';
  for (let t = 0; t <= ticks; t++) {
    const v = min + (span * t) / ticks;
    const yy = y(v);
    g += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v)}</text>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${padL},${y(min)} ${pts} ${x(labels.length - 1).toFixed(1)},${y(min)}`;
  let dots = '';
  values.forEach((v, i) => {
    dots += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${color}" stroke="#fff" stroke-width="1.5"/>` +
      `<text x="${x(i)}" y="${y(v) - 9}" text-anchor="middle" font-size="11" font-weight="700" fill="${NAVY}">${fmt(v)}</text>`;
  });
  let xs = '';
  labels.forEach((lab, i) => {
    xs += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(lab)}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Grafik garis ${esc(yLabel)}">${g}` +
    `<polygon points="${area}" fill="${color}" opacity="0.10"/>` +
    `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    dots + xs + `</svg>`;
}

// Horizontal bar chart with value labels; bars sorted as given.
// Values below zero (deflation) are drawn in red to the left of a zero line,
// so a negative bar can never be mistaken for a small positive one.
export function barChart({ items, color = TEAL, height = null, width = 640, valueSuffix = '' }) {
  const NEG = '#b3261e';
  const rowH = 34, padL = 8, padT = 8, padB = 8;
  const labelW = 210, valueW = 64;
  const h = height ?? (padT + padB + items.length * rowH);
  const minV = Math.min(0, ...items.map((it) => it.value));
  const maxV = Math.max(0, ...items.map((it) => it.value));
  const span = (maxV - minV) || 1;
  const barMax = width - padL - labelW - valueW - 10;
  // Zero line: at the left edge when every value is positive, so positive-only
  // charts render exactly as before.
  const zeroX = padL + labelW + ((-minV) / span) * barMax;
  let rows = '';
  if (minV < 0) {
    rows += `<line x1="${zeroX}" y1="${padT}" x2="${zeroX}" y2="${h - padB}" stroke="${MUTED}" stroke-width="1"/>`;
  }
  items.forEach((it, i) => {
    const y = padT + i * rowH;
    const bw = Math.max(2, (Math.abs(it.value) / span) * barMax);
    const neg = it.value < 0;
    const bx = neg ? zeroX - bw : zeroX;
    const lx = neg ? zeroX + 8 : bx + bw + 8;
    rows += `<text x="${padL}" y="${y + 19}" font-size="12" fill="${NAVY}">${esc(it.label)}</text>` +
      `<rect x="${bx}" y="${y + 8}" width="${bw}" height="16" rx="3" fill="${neg ? (it.color || NEG) : (it.color || color)}"/>` +
      `<text x="${lx}" y="${y + 21}" font-size="12" font-weight="700" fill="${NAVY}">${fmt(it.value)}${valueSuffix}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${width} ${h}" width="${width}" height="${h}" role="img" aria-label="Grafik batang">${rows}</svg>`;
}

// Vertical bar chart (for quarterly figures).
export function columnChart({ labels, values, color = GOLD, width = 640, height = 240 }) {
  const padL = 52, padR = 14, padT = 22, padB = 30;
  const iw = width - padL - padR, ih = height - padT - padB;
  const min = 0, max = Math.max(...values) * 1.12;
  const slot = iw / labels.length;
  const bw = Math.min(64, slot * 0.55);
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let g = '';
  for (let t = 0; t <= 4; t++) {
    const v = min + ((max - min) * t) / 4;
    g += `<line x1="${padL}" y1="${y(v)}" x2="${width - padR}" y2="${y(v)}" stroke="${GRID}"/>` +
      `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v)}</text>`;
  }
  let bars = '';
  values.forEach((v, i) => {
    const cx = padL + slot * i + slot / 2;
    bars += `<rect x="${cx - bw / 2}" y="${y(v)}" width="${bw}" height="${padT + ih - y(v)}" rx="3" fill="${color}"/>` +
      `<text x="${cx}" y="${y(v) - 7}" text-anchor="middle" font-size="12" font-weight="700" fill="${NAVY}">${fmt(v)}%</text>` +
      `<text x="${cx}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(labels[i])}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Grafik kolom">${g}${bars}</svg>`;
}

// Donut-style share display built from stacked bars (simple, legible, no canvas).
export function shareBars(items, totalLabel) {
  const max = Math.max(...items.map((it) => it.value));
  return items.map((it) => {
    const pct = ((it.value / max) * 100).toFixed(0);
    return `<div style="display:grid;grid-template-columns:150px 1fr 64px;gap:10px;align-items:center;padding:5px 0;font-size:.92rem">` +
      `<span>${esc(it.label)}</span>` +
      `<span class="bar-track"><span class="bar-fill${it.gold ? ' gold' : ''}" style="display:block;width:${pct}%"></span></span>` +
      `<strong style="text-align:right">${fmt(it.value)}${it.suffix || '%'}</strong></div>`;
  }).join('') + (totalLabel ? `<p class="stat-note">${esc(totalLabel)}</p>` : '');
}
