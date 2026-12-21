import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  Flame,
  Home,
  Images,
  MapPin,
  Settings,
  Sparkles,
  Trees,
  Waves,
  Wifi,
  X,
} from "lucide-react";
import {
  COMODIDADES_EXTRA,
  COMODIDADES_PRINCIPALES,
  QUINTA_CONFIG,
  RESERVADAS_INICIALES,
  formatARS,
} from "./data/quintaData";
import { CalendarioDisponibilidad } from "./components/CalendarioDisponibilidad";
import { AdminModal } from "./components/AdminModal";
import { CarruselMovil } from "./components/CarruselMovil";

const BASE = import.meta.env.BASE_URL;

const FOTOS_GALERIA = [
  {
    src: `${BASE}img/hero-quinta.jpg`,
    alt: "Parque, pileta y quincho exterior",
    etiqueta: "Pileta y parque de 3000 m²",
  },
  {
    src: `${BASE}img/galeria-quincho.jpg`,
    alt: "Quincho cubierto con parrilla y mesa",
    etiqueta: "Quincho cubierto y parrilla",
  },
] as const;

function LogoWhatsApp() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.96L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.25-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.83 2.41a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Z" />
    </svg>
  );
}

function LogoQuinta() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-8 w-8 shrink-0 text-[#FF2E93] drop-shadow-[0_0_8px_rgba(255,46,147,0.65)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 17.5 18 6l13 11.5" />
      <path d="M8.5 15v14h19V15" />
      <path d="M18 29v-7.5" />
      <path d="M18 22.5c0-3.5 3-5.5 5.5-5.5 0 3-2 5.5-5.5 5.5Z" />
      <path d="M18 24c0-3-2.5-4.8-4.8-4.8 0 2.6 1.8 4.8 4.8 4.8Z" />
    </svg>
  );
}

function IconoComodidad({ id }: { id: string }) {
  switch (id) {
    case "pileta":
      return <Waves className="h-4 w-4 text-[#FF4DA6]" />;
    case "quincho":
      return <Flame className="h-4 w-4 text-[#C084FC]" />;
    case "parque":
      return <Trees className="h-4 w-4 text-[#FF4DA6]" />;
    default:
      return <Wifi className="h-4 w-4 text-[#C084FC]" />;
  }
}

function formatearFechaCorta(iso: string): string {
  const [y, m, d] = iso.split("-");
  const meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${parseInt(d, 10)} ${meses[parseInt(m, 10) - 1]} ${y}`;
}

export default function App() {
  const [mesIdx, setMesIdx] = useState(1); // Enero 2027 por defecto
  const [reservadas, setReservadas] = useState<Set<string>>(
    () => new Set(RESERVADAS_INICIALES),
  );
  const [seleccionadas, setSeleccionadas] = useState<Set<string>>(() => new Set());
  const [tarifaDia, setTarifaDia] = useState(QUINTA_CONFIG.tarifaDiaInicial);
  const [tarifaFinde, setTarifaFinde] = useState(QUINTA_CONFIG.tarifaFindeInicial);
  const [adminAbierto, setAdminAbierto] = useState(false);
  const [fotoLightbox, setFotoLightbox] = useState<string | null>(null);

  const toggleSeleccion = (key: string) => {
    if (reservadas.has(key)) return;
    setSeleccionadas((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleReservadaAdmin = (key: string) => {
    setReservadas((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
    setSeleccionadas((prev) => {
      if (!prev.has(key)) return prev;
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
  };

  const fechasOrdenadas = useMemo(
    () => Array.from(seleccionadas).sort(),
    [seleccionadas],
  );

  const linkWhatsApp = useMemo(() => {
    const baseMsg =
      fechasOrdenadas.length > 0
        ? `¡Hola! Quería consultar disponibilidad para reservar *${QUINTA_CONFIG.nombre}* en las siguientes fechas:\n` +
          fechasOrdenadas.map((f) => `• ${formatearFechaCorta(f)}`).join("\n") +
          `\n\n¿Me confirmás valor y seña?`
        : `¡Hola! Quería consultar disponibilidad y tarifas para alquilar *${QUINTA_CONFIG.nombre}*.`;
    return `https://wa.me/${QUINTA_CONFIG.whatsapp}?text=${encodeURIComponent(baseMsg)}`;
  }, [fechasOrdenadas]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07050D] pb-16 text-white md:pb-0">
      {/* Resplandores neón de fondo */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#FF2E93]/15 blur-[120px]" />
        <div className="absolute -right-32 top-72 h-96 w-96 rounded-full bg-[#9D4EDD]/20 blur-[130px]" />
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#2D1E47] bg-[#07050D]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-3 sm:px-6 md:justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <LogoQuinta />
            <span className="font-serif text-lg font-bold tracking-tight text-white sm:text-xl">
              Quinta{" "}
              <span className="bg-gradient-to-r from-[#FF2E93] to-[#C084FC] bg-clip-text text-transparent">
                El Descanso
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#C4B5FD] md:flex">
            <a href="#fotos" className="transition hover:text-[#FF4DA6]">
              Fotos
            </a>
            <a href="#comodidades" className="transition hover:text-[#FF4DA6]">
              Comodidades
            </a>
            <a href="#calendario" className="transition hover:text-[#FF4DA6]">
              Calendario
            </a>
            <a href="#precios" className="transition hover:text-[#FF4DA6]">
              Precios
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setAdminAbierto(true)}
            className="hidden items-center gap-1.5 rounded-lg border border-[#43296F] bg-[#160F26] px-3 py-2 text-xs font-semibold text-[#E9D5FF] transition hover:border-[#FF2E93] hover:text-[#FF4DA6] md:inline-flex"
          >
            <Settings className="h-3.5 w-3.5" />
            Panel Dueño
          </button>
        </div>
      </header>

      {/* HERO CON FOTO DE FONDO */}
      <section className="relative overflow-hidden bg-[#0D0717]">
        <img
          src={`${BASE}img/hero-quinta.jpg`}
          alt="Quinta El Descanso con pileta, quincho y parque"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07050D]/95 via-[#160A2B]/75 to-[#07050D]/40" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07050D] to-transparent" />

        <div className="relative mx-auto max-w-6xl px-4 pb-28 pt-14 sm:px-6 sm:pb-36 sm:pt-20">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF2E93]/40 bg-[#FF2E93]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FF7AB8] shadow-[0_0_20px_rgba(255,46,147,0.3)]">
              <Sparkles className="h-3.5 w-3.5" />
              Eventos · Pool Party · Fines de semana
            </span>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
              Alquiler de Quinta por{" "}
              <span className="bg-gradient-to-r from-[#FF2E93] via-[#F472B6] to-[#A855F7] bg-clip-text text-transparent">
                Día o Fin de Semana
              </span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E9D5FF]/90 sm:text-base">
              Viví tu fiesta, cumple o descanso en Buenos Aires. Quincho equipado, pileta y parque exclusivo.
            </p>
          </div>
        </div>
      </section>

      {/* SECCIÓN SUPERPUESTA: CALENDARIO + TARIFAS */}
      <section
        id="calendario"
        className="relative z-20 mx-auto -mt-16 max-w-6xl scroll-mt-20 px-4 sm:-mt-24 sm:px-6"
      >
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Calendario interactivo */}
          <div className="lg:col-span-7">
            <CalendarioDisponibilidad
              mesIdx={mesIdx}
              onChangeMes={setMesIdx}
              reservadas={reservadas}
              seleccionadas={seleccionadas}
              onToggleDia={toggleSeleccion}
            />
          </div>

          {/* Tarjeta lateral futurista neón */}
          <div className="rounded-2xl border border-[#3B2362] bg-[#130D22]/95 p-5 shadow-[0_0_40px_rgba(255,46,147,0.16)] backdrop-blur-md sm:p-6 lg:col-span-5">
            <div className="grid grid-cols-1 gap-3 border-b border-[#2A1B47] pb-5 sm:grid-cols-2">
              {COMODIDADES_PRINCIPALES.map((item) => (
                <div key={item.id} className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#3D2566] bg-[#1D1333] shadow-[0_0_12px_rgba(168,85,247,0.2)]">
                    <IconoComodidad id={item.id} />
                  </span>
                  <span className="text-sm font-medium text-[#F3E8FF]">
                    {item.titulo}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 py-5 text-sm">
              <div className="flex items-baseline justify-between">
                <span className="text-[#C4B5FD]">Tarifa por día:</span>
                <span className="text-base font-bold text-white">
                  {formatARS(tarifaDia)}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-[#C4B5FD]">Fin de semana:</span>
                <span className="bg-gradient-to-r from-[#FF4DA6] to-[#C084FC] bg-clip-text text-base font-extrabold text-transparent">
                  {formatARS(tarifaFinde)}
                </span>
              </div>
            </div>

            {fechasOrdenadas.length > 0 && (
              <div className="mb-4 rounded-xl border border-[#FF2E93]/40 bg-[#FF2E93]/10 px-3.5 py-2.5 text-xs">
                <div className="flex items-center justify-between font-semibold text-[#FF7AB8]">
                  <span>
                    {fechasOrdenadas.length}{" "}
                    {fechasOrdenadas.length === 1 ? "fecha elegida" : "fechas elegidas"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSeleccionadas(new Set())}
                    className="text-[11px] underline hover:text-white"
                  >
                    Limpiar
                  </button>
                </div>
                <p className="mt-1 text-[#F3E8FF]">
                  {fechasOrdenadas.map(formatearFechaCorta).join(" · ")}
                </p>
              </div>
            )}

            <a
              href={linkWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#9D4EDD] px-5 py-3.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(255,46,147,0.5)] transition hover:opacity-90"
            >
              <LogoWhatsApp />
              Consultar y Reservar por WhatsApp
            </a>

            <p className="mt-3 text-center text-[11px] text-[#A78BFA]">
              Tocá los días en verde del calendario para consultar fechas puntuales.
            </p>
          </div>
        </div>
      </section>

      {/* GALERÍA DE FOTOS */}
      <section id="fotos" className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF4DA6]">
              Recorré el lugar
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
              Fotos de la{" "}
              <span className="bg-gradient-to-r from-[#FF2E93] to-[#C084FC] bg-clip-text text-transparent">
                Quinta
              </span>
            </h2>
          </div>
          <p className="text-xs text-[#A78BFA]">Tocá cualquier foto para ampliarla</p>
        </div>

        {/* Móvil: carrusel deslizante automático */}
        <CarruselMovil
          items={FOTOS_GALERIA}
          label="Fotos de la Quinta"
          intervaloMs={3500}
          renderItem={(foto) => (
            <button
              type="button"
              onClick={() => setFotoLightbox(foto.src)}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#3B2362] bg-[#110C1E] text-left shadow-lg"
            >
              <img
                src={foto.src}
                alt={foto.alt}
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-lg border border-[#FF2E93]/40 bg-black/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                {foto.etiqueta}
              </span>
            </button>
          )}
        />

        {/* PC: grilla */}
        <div className="hidden gap-4 md:grid md:grid-cols-2">
          {FOTOS_GALERIA.map((foto) => (
            <button
              key={foto.src}
              type="button"
              onClick={() => setFotoLightbox(foto.src)}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#3B2362] bg-[#110C1E] text-left shadow-[0_0_25px_rgba(157,78,221,0.15)] transition hover:border-[#FF2E93]"
            >
              <img
                src={foto.src}
                alt={foto.alt}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-lg border border-[#FF2E93]/40 bg-black/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                {foto.etiqueta}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* COMODIDADES */}
      <section
        id="comodidades"
        className="relative z-10 scroll-mt-20 border-y border-[#2A1B47] bg-[#0D0818] py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF4DA6]">
              Todo equipado
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
              Comodidades{" "}
              <span className="bg-gradient-to-r from-[#FF2E93] to-[#C084FC] bg-clip-text text-transparent">
                Incluidas
              </span>
            </h2>
          </div>

          {/* Móvil: carrusel deslizante automático */}
          <CarruselMovil
            items={COMODIDADES_EXTRA}
            label="Comodidades Incluidas"
            intervaloMs={3000}
            renderItem={(c) => (
              <div className="rounded-2xl border border-[#342056] bg-[#140E24] p-5">
                <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FF2E93]/20 text-[#FF4DA6] ring-1 ring-[#FF2E93]/40">
                  <Check className="h-4 w-4" />
                </div>
                <h3 className="font-semibold text-white">{c.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#C4B5FD]">{c.desc}</p>
              </div>
            )}
          />

          {/* PC: grilla */}
          <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
            {COMODIDADES_EXTRA.map((c) => (
              <div
                key={c.titulo}
                className="rounded-2xl border border-[#342056] bg-[#140E24] p-5 transition hover:border-[#FF2E93]/60"
              >
                <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FF2E93]/20 text-[#FF4DA6] ring-1 ring-[#FF2E93]/40">
                  <Check className="h-4 w-4" />
                </div>
                <h3 className="font-semibold text-white">{c.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#C4B5FD]">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRECIOS Y CONDICIONES */}
      <section id="precios" className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF4DA6]">
            Valores claros
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-white sm:text-3xl">
            Tarifas y{" "}
            <span className="bg-gradient-to-r from-[#FF2E93] to-[#C084FC] bg-clip-text text-transparent">
              Horarios
            </span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[#342056] bg-[#120C20] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C084FC]">
              Día completo
            </p>
            <p className="mt-2 font-serif text-2xl font-bold text-white">
              {formatARS(tarifaDia)}
            </p>
            <p className="mt-2 text-sm text-[#C4B5FD]">
              Uso exclusivo de {QUINTA_CONFIG.horarioCheckIn} a {QUINTA_CONFIG.horarioCheckOut}.{" "}
              {QUINTA_CONFIG.capacidadDia}.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#FF2E93] bg-[#170E29] p-6 shadow-[0_0_30px_rgba(255,46,147,0.22)]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF4DA6]">
              Fin de semana (Sáb y Dom)
            </p>
            <p className="mt-2 font-serif text-2xl font-bold text-white">
              {formatARS(tarifaFinde)}
            </p>
            <p className="mt-2 text-sm text-[#E9D5FF]">
              Ingreso sábado 10:00 hs hasta domingo 19:00 hs. {QUINTA_CONFIG.capacidadPernocte}.
            </p>
          </div>

          <div className="rounded-2xl border border-[#342056] bg-[#120C20] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C084FC]">
              Reserva con seña
            </p>
            <p className="mt-2 font-serif text-2xl font-bold text-white">
              50% para congelar fecha
            </p>
            <p className="mt-2 text-sm text-[#C4B5FD]">
              Saldo restante al ingresar. El calendario se actualiza en el momento de confirmar la seña.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contacto" className="relative z-10 border-t border-[#2A1B47] bg-[#050309] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoQuinta />
              <span className="font-serif text-lg font-bold">{QUINTA_CONFIG.nombre}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C4B5FD]/80">
              Alquiler por día, fiesta o fin de semana con pileta, quincho equipado y parque exclusivo.
            </p>
          </div>

          <div className="text-sm">
            <h3 className="font-semibold text-white">Ubicación</h3>
            <p className="mt-2 flex items-center gap-2 text-[#E9D5FF]">
              <MapPin className="h-4 w-4 text-[#FF4DA6]" />
              {QUINTA_CONFIG.ubicacion}
            </p>
            <p className="mt-2 text-[#A78BFA]/80">
              Dirección exacta se comparte al confirmar visita o reserva.
            </p>
          </div>
        </div>
        <div className="border-t border-[#1F1436] px-4 py-4 text-center text-xs text-[#A78BFA]/60">
          Demo web para alquiler de quintas · {QUINTA_CONFIG.nombre}
        </div>
      </footer>

      {/* BARRA INFERIOR FIJA EN MÓVIL */}
      <nav
        aria-label="Navegación móvil"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#2D1E47] bg-[#0B0714]/95 py-1.5 backdrop-blur-md md:hidden"
      >
        <a
          href="#"
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium text-[#C4B5FD] hover:text-[#FF4DA6]"
        >
          <Home className="h-4 w-4" />
          Inicio
        </a>
        <a
          href="#fotos"
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium text-[#C4B5FD] hover:text-[#FF4DA6]"
        >
          <Images className="h-4 w-4" />
          Fotos
        </a>
        <a
          href="#calendario"
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-bold text-[#FF4DA6]"
        >
          <Calendar className="h-4 w-4" />
          Calendario
        </a>
        <button
          type="button"
          onClick={() => setAdminAbierto(true)}
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium text-[#C4B5FD] hover:text-[#FF4DA6]"
        >
          <Settings className="h-4 w-4" />
          Panel
        </button>
      </nav>

      {/* LIGHTBOX DE FOTOS */}
      {fotoLightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setFotoLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setFotoLightbox(null)}
            aria-label="Cerrar foto"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#FF2E93]/40 bg-[#160F26] text-white hover:border-[#FF2E93]"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={fotoLightbox}
            alt="Vista ampliada"
            className="max-h-[88vh] max-w-full rounded-xl border border-[#3B2362] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* PANEL ADMIN DEL DUEÑO */}
      <AdminModal
        abierto={adminAbierto}
        onClose={() => setAdminAbierto(false)}
        mesIdx={mesIdx}
        onChangeMes={setMesIdx}
        reservadas={reservadas}
        onToggleReservada={toggleReservadaAdmin}
        tarifaDia={tarifaDia}
        onChangeTarifaDia={setTarifaDia}
        tarifaFinde={tarifaFinde}
        onChangeTarifaFinde={setTarifaFinde}
      />
    </div>
  );
}
