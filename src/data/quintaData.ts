export const QUINTA_CONFIG = {
  nombre: "Quinta El Descanso",
  ubicacion: "Moreno · Zona Oeste, Buenos Aires",
  whatsapp: "5491156199449",
  horarioCheckIn: "10:00 hs",
  horarioCheckOut: "19:00 hs",
  capacidadDia: "Hasta 35 personas",
  capacidadPernocte: "Hasta 8 huéspedes",
  tarifaDiaInicial: 120000,
  tarifaFindeInicial: 250000,
};

export const COMODIDADES_PRINCIPALES = [
  { id: "pileta", titulo: "Piscina / Pileta", detalle: "10 x 5 m con solárium y cerco" },
  { id: "quincho", titulo: "Quincho y Parrilla", detalle: "Cubierto para 30 personas + horno" },
  { id: "parque", titulo: "Parque de 3000 m²", detalle: "Arboleda añosa y sector de juegos" },
  { id: "wifi", titulo: "Wi-Fi libre", detalle: "Fibra óptica en toda la quinta" },
] as const;

export const COMODIDADES_EXTRA = [
  { titulo: "Pileta cercada", desc: "Apta para chicos, con reposeras y sombrillas." },
  { titulo: "Quincho equipado", desc: "Parrilla grande, asador, mesas, sillas y vajilla." },
  { titulo: "Cocina completa", desc: "Heladera, freezer horizontal, cocina y microondas." },
  { titulo: "Estacionamiento", desc: "Cochera interna cerrada para hasta 8 autos." },
  { titulo: "Aire y calefacción", desc: "Climatización en estar principal y habitaciones." },
  { titulo: "Cancha y juegos", desc: "Arcos de fútbol, metegol y espacio verde amplio." },
];

export const MESES_DISPONIBLES = [
  { year: 2026, month: 11, label: "Diciembre 2026", days: 31 },
  { year: 2027, month: 0, label: "Enero 2027", days: 31 },
  { year: 2027, month: 1, label: "Febrero 2027", days: 28 },
  { year: 2027, month: 2, label: "Marzo 2027", days: 31 },
];

export const RESERVADAS_INICIALES: string[] = [
  "2026-12-24",
  "2026-12-25",
  "2026-12-31",
  "2027-01-15",
  "2027-01-16",
  "2027-01-17",
  "2027-01-23",
  "2027-01-24",
  "2027-01-30",
  "2027-01-31",
  "2027-02-06",
  "2027-02-07",
  "2027-02-14",
];

export function formatARS(valor: number): string {
  return `$${valor.toLocaleString("es-AR")} ARS`;
}

export function dateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** Devuelve 0 = Lunes ... 6 = Domingo */
export function mondayFirstWeekday(year: number, month: number, day: number): number {
  const d = new Date(year, month, day).getDay();
  return d === 0 ? 6 : d - 1;
}
