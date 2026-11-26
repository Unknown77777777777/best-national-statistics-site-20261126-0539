// NusaData — semua angka terverifikasi (lihat halaman Sumber untuk asal tiap seri).
// Satuan: penduduk dalam juta jiwa, PDB dalam miliar US$, PDB per kapita dalam US$, persen dalam %.
export const DATA = {
  pendudukBPS: {
    label: "Penduduk pertengahan tahun (BPS)",
    sumber: "BPS — Statistik Indonesia 2024",
    tahun: "2022–2024",
    nilai: { 2022: 275.8, 2023: 278.7, 2024: 281.6 },
  },
  lajuPenduduk2024: { nilai: 1.04, sumber: "BPS, 2024" },
  peringkatDunia: 4,
  pendudukWDI: {
    label: "Penduduk (World Bank WDI)",
    sumber: "World Bank — World Development Indicators",
    tahun: "2015–2024",
    satuan: "juta jiwa",
    nilai: {
      2015: 261.8, 2016: 264.6, 2017: 267.3, 2018: 270.0, 2019: 272.5,
      2020: 274.8, 2021: 276.8, 2022: 278.8, 2023: 281.2, 2024: 283.5,
    },
  },
  lajuPendudukWDI: {
    label: "Laju pertumbuhan penduduk (World Bank WDI)",
    sumber: "World Bank — World Development Indicators",
    tahun: "2015–2024",
    satuan: "% per tahun",
    nilai: {
      2015: 1.1, 2016: 1.1, 2017: 1.0, 2018: 1.0, 2019: 0.9,
      2020: 0.8, 2021: 0.7, 2022: 0.7, 2023: 0.8, 2024: 0.8,
    },
  },
  pdb: {
    label: "PDB harga berlaku (World Bank)",
    sumber: "World Bank — World Development Indicators / MFMOD",
    tahun: "2015–2024",
    satuan: "miliar US$",
    nilai: {
      2015: 860.9, 2016: 931.9, 2017: 1015.6, 2018: 1042.3, 2019: 1119.1,
      2020: 1059.1, 2021: 1186.5, 2022: 1319.1, 2023: 1371.2, 2024: 1396.3,
    },
  },
  pertumbuhanPDB: {
    label: "Pertumbuhan PDB riil (tahunan)",
    sumber: "World Bank — World Development Indicators; 2024: BPS",
    tahun: "2015–2024",
    satuan: "%",
    nilai: {
      2015: 4.9, 2016: 5.0, 2017: 5.1, 2018: 5.2, 2019: 5.0,
      2020: -2.1, 2021: 3.7, 2022: 5.3, 2023: 5.0, 2024: 5.03,
    },
  },
  pdbPerKapita: {
    label: "PDB per kapita nominal (World Bank)",
    sumber: "World Bank — World Development Indicators / MFMOD",
    tahun: "2015–2024",
    satuan: "US$",
    nilai: {
      2015: 3288.2, 2016: 3521.5, 2017: 3798.9, 2018: 3861.0, 2019: 4106.9,
      2020: 3853.7, 2021: 4287.2, 2022: 4730.8, 2023: 4876.3, 2024: 4925.4,
    },
  },
  inflasi: {
    label: "Inflasi IHK yoy Desember (BPS)",
    sumber: "BPS",
    tahun: "2015–2024",
    satuan: "%",
    nilai: {
      2015: 3.35, 2016: 3.02, 2017: 3.61, 2018: 3.13, 2019: 2.72,
      2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57,
    },
  },
  tptFeb: {
    label: "Tingkat Pengangguran Terbuka Februari (BPS Sakernas)",
    sumber: "BPS — Keadaan Ketenagakerjaan Indonesia Februari 2025",
    tahun: "2020–2025",
    satuan: "%",
    nilai: { 2020: 4.99, 2021: 6.26, 2022: 5.83, 2023: 5.45, 2024: 4.82, 2025: 4.76 },
  },
  tptAgustus: { 2024: 4.91, 2025: 4.85 },
  angkatanKerjaFeb: {
    label: "Angkatan kerja Februari (BPS)",
    sumber: "BPS — Keadaan Ketenagakerjaan Indonesia Februari 2025",
    tahun: "2022–2025",
    satuan: "juta orang",
    nilai: { 2022: 144.01, 2023: 146.62, 2024: 149.38, 2025: 153.05 },
  },
  bekerjaFeb: {
    label: "Penduduk bekerja Februari (BPS)",
    sumber: "BPS — Keadaan Ketenagakerjaan Indonesia Februari 2025",
    tahun: "2022–2025",
    satuan: "juta orang",
    nilai: { 2022: 135.61, 2023: 138.63, 2024: 142.18, 2025: 145.77 },
  },
  feb2025: {
    pendudukUsiaKerja: 216.79,
    tpak: 70.63,
    penganggur: 7.28,
    upahRataRata: 3.09,
    sumber: "BPS — Keadaan Ketenagakerjaan Indonesia Februari 2025",
  },
  ipm: {
    label: "Indeks Pembangunan Manusia (BPS)",
    sumber: "BPS — Indeks Pembangunan Manusia 2024",
    tahun: "2020–2024",
    nilai: { 2020: 72.81, 2023: 74.39, 2024: 75.02 },
  },
  uhh: {
    label: "Umur Harapan Hidup (BPS)",
    sumber: "BPS — Indeks Pembangunan Manusia 2024",
    tahun: "2020–2024",
    satuan: "tahun",
    nilai: { 2020: 73.37, 2023: 73.93, 2024: 74.15 },
  },
  hls: {
    label: "Harapan Lama Sekolah (BPS)",
    sumber: "BPS — Indeks Pembangunan Manusia 2024",
    tahun: "2020–2024",
    satuan: "tahun",
    nilai: { 2020: 12.98, 2023: 13.15, 2024: 13.21 },
  },
  rls: {
    label: "Rata-rata Lama Sekolah (BPS)",
    sumber: "BPS — Indeks Pembangunan Manusia 2024",
    tahun: "2020–2024",
    satuan: "tahun",
    nilai: { 2020: 8.48, 2023: 8.77, 2024: 8.85 },
  },
  pengeluaranRiil2024: { nilai: 12.34, satuan: "juta rupiah per tahun", sumber: "BPS — Indeks Pembangunan Manusia 2024" },
  aki: { nilai: 173, satuan: "per 100.000 kelahiran hidup", sumber: "UN MMEIG, 2020" },
  akb: { nilai: 14.1, satuan: "per 1.000 kelahiran hidup", sumber: "BPS — SUPAS 2025" },
};

export function fmtID(n, desimal = 1) {
  return Number(n).toLocaleString("id-ID", {
    minimumFractionDigits: desimal,
    maximumFractionDigits: desimal,
  });
}
