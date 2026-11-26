// NusaStat — grafik canvas tanpa pustaka luar. Menggambar grafik garis dan batang
// dari data deret waktu, lengkap dengan sumbu, grid, label nilai, dan garis nol
// (nilai negatif, misalnya deflasi, digambar ke bawah dari garis nol dengan warna merah).

const TEAL = '#17756a';
const TEAL_DARK = '#0f4c46';
const AMBER = '#e8a33d';
const RED = '#b3372f';
const GRID = '#e3e8e3';
const AXIS = '#8a9793';

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 640;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const stepRaw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(stepRaw)));
  const norm = stepRaw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step * 0.001; v += step) ticks.push(v);
  return { lo, hi, ticks };
}

function drawAxes(ctx, box, yTicks, xLabels, yFormat) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = AXIS;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of yTicks) {
    const y = box.top + ((box.max - t) / (box.max - box.min)) * box.height;
    ctx.beginPath();
    ctx.moveTo(box.left, y);
    ctx.lineTo(box.left + box.width, y);
    ctx.stroke();
    ctx.fillText(yFormat(t), box.left - 6, y);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  xLabels.forEach((label, i) => {
    const x = box.left + (i / Math.max(1, xLabels.length - 1)) * box.width;
    ctx.fillText(String(label), x, box.top + box.height + 8);
  });
}

export function lineChart(canvas, labels, values, options = {}) {
  const { height = 260, color = TEAL, yFormat = (v) => String(v), showPoints = true } = options;
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const nums = values.filter((v) => v !== null && v !== undefined);
  let min = Math.min(...nums);
  let max = Math.max(...nums);
  if (min > 0) min = Math.min(0, min - (max - min) * 0.15);
  if (max < 0) max = 0;
  const pad = (max - min) * 0.12 || 1;
  min -= pad;
  max += pad;
  const { lo, hi, ticks } = niceTicks(min, max);
  const box = { left: 52, top: 12, width: width - 64, height: h - 48, min: lo, max: hi };
  const yOf = (v) => box.top + ((box.max - v) / (box.max - box.min)) * box.height;
  const xOf = (i) => box.left + (i / Math.max(1, labels.length - 1)) * box.width;

  drawAxes(ctx, box, ticks, labels, yFormat);

  // garis nol
  if (lo < 0 && hi > 0) {
    ctx.strokeStyle = '#9aa5a1';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(box.left, yOf(0));
    ctx.lineTo(box.left + box.width, yOf(0));
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  let started = false;
  values.forEach((v, i) => {
    if (v === null || v === undefined) { started = false; return; }
    if (!started) { ctx.moveTo(xOf(i), yOf(v)); started = true; }
    else ctx.lineTo(xOf(i), yOf(v));
  });
  ctx.stroke();

  if (showPoints) {
    values.forEach((v, i) => {
      if (v === null || v === undefined) return;
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(xOf(i), yOf(v), 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1c2423';
      ctx.font = '11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(yFormat(v), xOf(i), yOf(v) - 8);
    });
  }
}

export function barChart(canvas, labels, values, options = {}) {
  const { height = 260, color = TEAL, negativeColor = RED, yFormat = (v) => String(v) } = options;
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const nums = values.filter((v) => v !== null && v !== undefined);
  let min = Math.min(0, ...nums);
  let max = Math.max(0, ...nums);
  const pad = (max - min) * 0.1 || 1;
  min -= pad;
  max += pad;
  const { lo, hi, ticks } = niceTicks(min, max);
  const box = { left: 52, top: 12, width: width - 64, height: h - 48, min: lo, max: hi };
  const yOf = (v) => box.top + ((box.max - v) / (box.max - box.min)) * box.height;

  drawAxes(ctx, box, ticks, labels, yFormat);

  const slot = box.width / labels.length;
  const barW = Math.min(46, slot * 0.6);
  values.forEach((v, i) => {
    if (v === null || v === undefined) return;
    const x = box.left + slot * i + (slot - barW) / 2;
    const yZero = yOf(0);
    const yVal = yOf(v);
    ctx.fillStyle = v < 0 ? negativeColor : color;
    const top = Math.min(yZero, yVal);
    const bh = Math.abs(yZero - yVal);
    ctx.fillRect(x, top, barW, Math.max(1, bh));
    ctx.fillStyle = '#1c2423';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    if (v < 0) {
      ctx.textBaseline = 'top';
      ctx.fillText(yFormat(v), x + barW / 2, top + bh + 4);
    } else {
      ctx.textBaseline = 'bottom';
      ctx.fillText(yFormat(v), x + barW / 2, top - 4);
    }
  });
}

export function hbarChart(canvas, labels, values, options = {}) {
  const { height = 260, color = TEAL, yFormat = (v) => String(v) } = options;
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const max = Math.max(...values, 1);
  const rowH = (h - 24) / labels.length;
  const barH = Math.min(18, rowH * 0.55);
  ctx.font = '12px system-ui, sans-serif';
  labels.forEach((label, i) => {
    const y = 12 + rowH * i + rowH / 2;
    const w = ((width - 220) * values[i]) / max;
    ctx.fillStyle = '#1c2423';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 170, y);
    ctx.fillStyle = color;
    ctx.fillRect(178, y - barH / 2, Math.max(2, w), barH);
    ctx.fillStyle = '#1c2423';
    ctx.textAlign = 'left';
    ctx.fillText(yFormat(values[i]), 182 + Math.max(2, w), y);
  });
}
