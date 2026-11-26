// NusaData — fungsi grafik Canvas vanilla (tanpa library).
// Tiap grafik: sumbu + label tick, grid horizontal, label nilai, tooltip hover.
// Warna: teal #0F766E (utama), abu #94A3B8 (pembanding), amber #F59E0B (sorotan),
// merah lembut #DC2626 untuk batang negatif.

const TEAL = "#0F766E";
const GREY = "#94A3B8";
const AMBER = "#F59E0B";
const RED = "#DC2626";
const INK = "#0F172A";
const MUTED = "#64748B";
const GRID = "#E5E7EB";

function fmt(n, desimal = 1) {
  return Number(n).toLocaleString("id-ID", {
    minimumFractionDigits: desimal,
    maximumFractionDigits: desimal,
  });
}

// Siapkan kanvas tajam (DPR) dan kembalikan konteks + ukuran CSS.
export function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (w === 0 || h === 0) return null;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const stepRaw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(stepRaw)));
  const norm = stepRaw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step * 0.001; v += step) ticks.push(v);
  return { ticks, lo, hi };
}

function drawAxes(ctx, pad, w, h, ticks, lo, hi, xLabels, desimal) {
  const plotW = w - pad.l - pad.r;
  const plotH = h - pad.t - pad.b;
  const yOf = (v) => pad.t + plotH - ((v - lo) / (hi - lo)) * plotH;
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (const t of ticks) {
    const y = yOf(t);
    ctx.strokeStyle = GRID;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.fillText(fmt(t, desimal), pad.l - 6, y);
  }
  ctx.strokeStyle = "#CBD5E1";
  ctx.beginPath();
  ctx.moveTo(pad.l, pad.t);
  ctx.lineTo(pad.l, h - pad.b);
  ctx.lineTo(w - pad.r, h - pad.b);
  ctx.stroke();
  ctx.fillStyle = MUTED;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const n = xLabels.length;
  xLabels.forEach((lab, i) => {
    const x = pad.l + (n === 1 ? plotW / 2 : (i / (n - 1)) * plotW);
    // Jaga label sumbu-x pertama/terakhir tidak terpotong tepi kanvas.
    const halfW = ctx.measureText(String(lab)).width / 2;
    const cx = Math.max(halfW + 2, Math.min(w - halfW - 2, x));
    ctx.fillText(String(lab), cx, h - pad.b + 6);
  });
  return { plotW, plotH, yOf };
}

// Tooltip: satu elemen div per kanvas, diposisikan dekat kursor.
function ensureTip(canvas) {
  let tip = canvas.parentElement.querySelector(".tip");
  if (!tip) {
    tip = document.createElement("div");
    tip.className = "tip";
    tip.style.display = "none";
    canvas.parentElement.appendChild(tip);
  }
  return tip;
}

function bindHover(canvas, hitTest) {
  const tip = ensureTip(canvas);
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const hit = hitTest(x, y);
    if (!hit) { tip.style.display = "none"; return; }
    tip.textContent = hit.text;
    tip.style.display = "block";
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    let lx = x + 12;
    let ly = y - th - 8;
    if (lx + tw > rect.width) lx = x - tw - 12;
    if (ly < 0) ly = y + 14;
    tip.style.left = lx + "px";
    tip.style.top = ly + "px";
    hit.draw();
  });
  canvas.addEventListener("mouseleave", () => { tip.style.display = "none"; });
}

// Line chart. labels: array sumbu-x; values: array angka; opts: {desimal, warna, satuan}.
export function lineChart(canvas, labels, values, opts = {}) {
  const desimal = opts.desimal ?? 1;
  const warna = opts.warna ?? TEAL;
  const satuan = opts.satuan ?? "";
  const setup = setupCanvas(canvas);
  if (!setup) return;
  const { ctx, w, h } = setup;
  const pad = { l: 56, r: 14, t: 12, b: 26 };
  let min = Math.min(...values);
  let max = Math.max(...values);
  const padV = (max - min) * 0.15 || 1;
  min -= padV; max += padV;
  const { ticks, lo, hi } = niceTicks(min, max);
  const { plotW, plotH, yOf } = drawAxes(ctx, pad, w, h, ticks, lo, hi, labels, desimal);
  const n = labels.length;
  const xOf = (i) => pad.l + (n === 1 ? plotW / 2 : (i / (n - 1)) * plotW);
  const pts = values.map((v, i) => ({ x: xOf(i), y: yOf(v), v, lab: labels[i] }));

  function draw(hoverIdx = -1) {
    const s2 = setupCanvas(canvas);
    if (!s2) return;
    const c2 = s2.ctx;
    const ax = drawAxes(c2, pad, w, h, ticks, lo, hi, labels, desimal);
    c2.strokeStyle = warna;
    c2.lineWidth = 2.5;
    c2.lineJoin = "round";
    c2.beginPath();
    pts.forEach((p, i) => { if (i === 0) c2.moveTo(p.x, p.y); else c2.lineTo(p.x, p.y); });
    c2.stroke();
    c2.font = "11px system-ui, sans-serif";
    c2.textAlign = "center";
    c2.textBaseline = "bottom";
    pts.forEach((p, i) => {
      c2.fillStyle = i === hoverIdx ? AMBER : warna;
      c2.beginPath();
      c2.arc(p.x, p.y, i === hoverIdx ? 6 : 3.5, 0, Math.PI * 2);
      c2.fill();
      // Bila label menabrak garis tick sumbu-y, gambar di bawah titik.
      const nearTick = ticks.some((t) => Math.abs(yOf(t) - p.y) < 11);
      if (i % 2 === 0 || i === pts.length - 1 || i === hoverIdx) {
        c2.fillStyle = INK;
        if (nearTick) {
          c2.textBaseline = "top";
          c2.fillText(fmt(p.v, desimal), p.x, p.y + 8);
          c2.textBaseline = "bottom";
        } else {
          c2.fillText(fmt(p.v, desimal), p.x, p.y - 8);
        }
      }
    });
    void ax; void plotW; void plotH;
  }
  draw();
  bindHover(canvas, (x, y) => {
    let best = -1; let bestD = Infinity;
    pts.forEach((p, i) => {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bestD) { bestD = d; best = i; }
    });
    if (best < 0 || bestD > 34) return null;
    return {
      text: labels[best] + ": " + fmt(values[best], desimal) + (satuan ? " " + satuan : ""),
      draw: () => draw(best),
    };
  });
}

// Bar chart. opts: {desimal, warna, satuan, warnaNegatif}.
export function barChart(canvas, labels, values, opts = {}) {
  const desimal = opts.desimal ?? 1;
  const warna = opts.warna ?? TEAL;
  const satuan = opts.satuan ?? "";
  const warnaNegatif = opts.warnaNegatif ?? RED;
  const setup = setupCanvas(canvas);
  if (!setup) return;
  const { ctx, w, h } = setup;
  const pad = { l: 56, r: 14, t: 12, b: 26 };
  let min = Math.min(0, ...values);
  let max = Math.max(0, ...values);
  const padV = (max - min) * 0.12 || 1;
  min -= padV; max += padV;
  const { ticks, lo, hi } = niceTicks(min, max);
  const { plotW, yOf } = drawAxes(ctx, pad, w, h, ticks, lo, hi, labels, desimal);
  const n = labels.length;
  const slot = plotW / n;
  const bw = Math.min(44, slot * 0.62);
  const zeroY = yOf(0);
  const bars = values.map((v, i) => {
    const x = pad.l + i * slot + (slot - bw) / 2;
    const y = yOf(v);
    return { x, y: Math.min(y, zeroY), h: Math.abs(zeroY - y), v, lab: labels[i], cx: x + bw / 2 };
  });

  function draw(hoverIdx = -1) {
    const s2 = setupCanvas(canvas);
    if (!s2) return;
    const c2 = s2.ctx;
    drawAxes(c2, pad, w, h, ticks, lo, hi, labels, desimal);
    c2.font = "11px system-ui, sans-serif";
    c2.textAlign = "center";
    bars.forEach((b, i) => {
      c2.fillStyle = i === hoverIdx ? AMBER : (b.v < 0 ? warnaNegatif : warna);
      c2.fillRect(b.x, b.y, bw, Math.max(b.h, 1));
      c2.fillStyle = INK;
      c2.textBaseline = b.v < 0 ? "top" : "bottom";
      c2.fillText(fmt(b.v, desimal), b.cx, b.v < 0 ? b.y + b.h + 4 : b.y - 4);
    });
  }
  draw();
  bindHover(canvas, (x, y) => {
    const hit = bars.findIndex((b) => x >= b.x - 4 && x <= b.x + bw + 4 && y >= b.y - 6 && y <= b.y + b.h + 6);
    if (hit < 0) return null;
    return {
      text: labels[hit] + ": " + fmt(values[hit], desimal) + (satuan ? " " + satuan : ""),
      draw: () => draw(hit),
    };
  });
}

// Grouped bar chart: dua seri berdampingan per kategori.
// series: [{nama, warna, values}], labels: kategori.
export function groupedBarChart(canvas, labels, series, opts = {}) {
  const desimal = opts.desimal ?? 1;
  const satuan = opts.satuan ?? "";
  const setup = setupCanvas(canvas);
  if (!setup) return;
  const { ctx, w, h } = setup;
  const pad = { l: 56, r: 14, t: 12, b: 26 };
  const all = series.flatMap((s) => s.values);
  let min = Math.min(0, ...all);
  let max = Math.max(...all);
  const padV = (max - min) * 0.12 || 1;
  min -= padV; max += padV;
  const { ticks, lo, hi } = niceTicks(min, max);
  const { plotW, yOf } = drawAxes(ctx, pad, w, h, ticks, lo, hi, labels, desimal);
  const n = labels.length;
  const slot = plotW / n;
  const bw = Math.min(30, (slot * 0.6) / series.length);
  const zeroY = yOf(0);
  const bars = [];
  labels.forEach((lab, i) => {
    const groupW = bw * series.length;
    const gx = pad.l + i * slot + (slot - groupW) / 2;
    series.forEach((s, j) => {
      const v = s.values[i];
      const y = yOf(v);
      bars.push({
        x: gx + j * bw, y: Math.min(y, zeroY), h: Math.abs(zeroY - y),
        v, lab, seri: s.nama, cx: gx + j * bw + bw / 2, warna: s.warna,
      });
    });
  });

  function draw(hoverIdx = -1) {
    const s2 = setupCanvas(canvas);
    if (!s2) return;
    const c2 = s2.ctx;
    drawAxes(c2, pad, w, h, ticks, lo, hi, labels, desimal);
    c2.font = "11px system-ui, sans-serif";
    c2.textAlign = "center";
    c2.textBaseline = "bottom";
    bars.forEach((b, i) => {
      c2.fillStyle = i === hoverIdx ? AMBER : b.warna;
      c2.fillRect(b.x, b.y, bw, Math.max(b.h, 1));
      c2.fillStyle = INK;
      c2.fillText(fmt(b.v, desimal), b.cx, b.y - 4);
    });
  }
  draw();
  bindHover(canvas, (x, y) => {
    const hit = bars.findIndex((b) => x >= b.x - 3 && x <= b.x + bw + 3 && y >= b.y - 6 && y <= b.y + b.h + 6);
    if (hit < 0) return null;
    const b = bars[hit];
    return {
      text: b.lab + " " + b.seri + ": " + fmt(b.v, desimal) + (satuan ? " " + satuan : ""),
      draw: () => draw(hit),
    };
  });
}
