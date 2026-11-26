// NusaData — router hash + rendering section + pengendali kontrol.
// Hanya logika aplikasi; grafik ada di charts.js, data di data.js.
import { DATA, fmtID } from "./data.js";
import { lineChart, barChart, groupedBarChart } from "./charts.js";

const SECTIONS = ["beranda", "populasi", "ekonomi", "ketenagakerjaan", "kesehatan", "sumber"];
const TITLES = {
  beranda: "Beranda",
  populasi: "Populasi",
  ekonomi: "Ekonomi",
  ketenagakerjaan: "Ketenagakerjaan",
  kesehatan: "Kesehatan & Pendidikan",
  sumber: "Sumber",
};

let current = "beranda";
let indikatorKerja = "tpt";

function seriesOf(obj) {
  const years = Object.keys(obj.nilai).sort();
  return { labels: years, values: years.map((y) => obj.nilai[y]) };
}

function renderBeranda() {
  const s = seriesOf(DATA.pdb);
  lineChart(document.getElementById("chart-pdb-mini"), s.labels, s.values, { desimal: 0, satuan: "miliar US$" });
}

function renderPopulasi() {
  const p = seriesOf(DATA.pendudukWDI);
  lineChart(document.getElementById("chart-penduduk"), p.labels, p.values, { desimal: 1, satuan: "juta jiwa" });
  const l = seriesOf(DATA.lajuPendudukWDI);
  barChart(document.getElementById("chart-laju"), l.labels, l.values, { desimal: 1, satuan: "%" });
}

function renderEkonomi() {
  const p = seriesOf(DATA.pdb);
  lineChart(document.getElementById("chart-pdb"), p.labels, p.values, { desimal: 0, satuan: "miliar US$" });
  const t = seriesOf(DATA.pertumbuhanPDB);
  barChart(document.getElementById("chart-tumbuh"), t.labels, t.values, { desimal: 2, satuan: "%" });
  updateDetailTahun();
  const tbody = document.getElementById("tabel-kapita");
  if (tbody && tbody.children.length === 0) {
    const years = Object.keys(DATA.pdbPerKapita.nilai).sort();
    for (const y of years) {
      const tr = document.createElement("tr");
      const tdY = document.createElement("td");
      tdY.textContent = y;
      const tdV = document.createElement("td");
      tdV.textContent = fmtID(DATA.pdbPerKapita.nilai[y], 1);
      tr.append(tdY, tdV);
      tbody.appendChild(tr);
    }
  }
}

function updateDetailTahun() {
  const sel = document.getElementById("tahun");
  if (!sel) return;
  const y = sel.value;
  document.getElementById("d-pdb").textContent = "US$" + fmtID(DATA.pdb.nilai[y], 1) + " miliar";
  document.getElementById("d-kapita").textContent = "US$" + fmtID(DATA.pdbPerKapita.nilai[y], 1);
  document.getElementById("d-tumbuh").textContent = fmtID(DATA.pertumbuhanPDB.nilai[y], 2) + "%";
}

const KERJA = {
  tpt: {
    judul: "Tingkat Pengangguran Terbuka Februari 2020–2025 (%)",
    jenis: "line",
    data: () => seriesOf(DATA.tptFeb),
    desimal: 2,
    satuan: "%",
  },
  angkatan: {
    judul: "Angkatan kerja Februari 2022–2025 (juta orang)",
    jenis: "bar",
    data: () => seriesOf(DATA.angkatanKerjaFeb),
    desimal: 2,
    satuan: "juta orang",
  },
  bekerja: {
    judul: "Penduduk bekerja Februari 2022–2025 (juta orang)",
    jenis: "bar",
    data: () => seriesOf(DATA.bekerjaFeb),
    desimal: 2,
    satuan: "juta orang",
  },
};

function renderKerja() {
  const cfg = KERJA[indikatorKerja];
  document.getElementById("judul-grafik-kerja").textContent = cfg.judul;
  const s = cfg.data();
  const canvas = document.getElementById("chart-kerja");
  if (cfg.jenis === "line") {
    lineChart(canvas, s.labels, s.values, { desimal: cfg.desimal, satuan: cfg.satuan });
  } else {
    barChart(canvas, s.labels, s.values, { desimal: cfg.desimal, satuan: cfg.satuan });
  }
  const b = seriesOf(DATA.bekerjaFeb);
  barChart(document.getElementById("chart-bekerja"), b.labels, b.values, { desimal: 2, satuan: "juta orang" });
}

function renderKesehatan() {
  groupedBarChart(
    document.getElementById("chart-ipm"),
    ["IPM", "UHH (thn)", "HLS (thn)", "RLS (thn)"],
    [
      { nama: "2020", warna: "#94A3B8", values: [72.81, 73.37, 12.98, 8.48] },
      { nama: "2024", warna: "#0F766E", values: [75.02, 74.15, 13.21, 8.85] },
    ],
    { desimal: 2 }
  );
}

const RENDER = {
  beranda: renderBeranda,
  populasi: renderPopulasi,
  ekonomi: renderEkonomi,
  ketenagakerjaan: renderKerja,
  kesehatan: renderKesehatan,
  sumber: () => {},
};

function route() {
  const hash = (window.location.hash || "").replace(/^#/, "");
  const target = SECTIONS.includes(hash) ? hash : "beranda";
  current = target;
  for (const s of SECTIONS) {
    document.getElementById(s).classList.toggle("visible", s === target);
  }
  for (const a of document.querySelectorAll("nav a")) {
    a.classList.toggle("active", a.dataset.nav === target);
  }
  document.title = TITLES[target] + " — NusaData";
  RENDER[target]();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
window.addEventListener("resize", () => { RENDER[current](); });

document.getElementById("tahun").addEventListener("change", updateDetailTahun);

for (const btn of document.querySelectorAll(".switcher button")) {
  btn.addEventListener("click", () => {
    indikatorKerja = btn.dataset.indikator;
    for (const b of document.querySelectorAll(".switcher button")) {
      b.classList.toggle("active", b === btn);
    }
    renderKerja();
  });
}

route();
