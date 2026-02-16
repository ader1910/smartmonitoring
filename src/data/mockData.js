// Data awal untuk setiap jenis sampah
export const INITIAL_WASTE_DATA = [
  {
    id: "organic",
    name: "Organik",
    level: 65,
    weight: 12.5,
    color: "bg-waste-organic",
  },
  {
    id: "inorganic",
    name: "Anorganik",
    level: 40,
    weight: 8.2,
    color: "bg-waste-inorganic",
  },
  {
    id: "can",
    name: "Kaleng",
    level: 88,
    weight: 15.1,
    color: "bg-waste-can",
  },
];

// Data awal untuk monitor kelistrikan
export const INITIAL_POWER_DATA = [
  { id: "PZEM-01", voltage: 220.5, current: 0.5 },
  { id: "PZEM-02", voltage: 219.8, current: 0.48 },
  { id: "PZEM-03", voltage: 221.1, current: 0.52 },
];

// Data historis untuk grafik analytics (simulasi 12 jam terakhir)
export const INITIAL_ANALYTICS_DATA = Array.from({ length: 12 }, (_, i) => {
  const hour = new Date();
  hour.setHours(hour.getHours() - (11 - i));
  return {
    time: hour.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    organic: 10 + Math.random() * 2,
    inorganic: 5 + Math.random() * 3,
    can: 12 + Math.random() * 4,
  };
});