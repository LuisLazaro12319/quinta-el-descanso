import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  Flame,
  Home,
  Images,
  MapPin,
  Settings,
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
      className="h-8 w-8 shrink-0 text-[#1F6E43]"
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
      return <Waves className="h-4 w-4 text-[#1F6E43]" />;
    case "quincho":
      return <Flame className="h-4 w-4 text-[#1F6E43]" />;
    case "parque":
      return <Trees className="h-4 w-4 text-[#1F6E43]" />;
    default:
      return <Wifi className="h-4 w-4 text-[#1F6E43]" />;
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
    <div className="min-h-screen bg-[#FAF8F3] pb-16 text-[#1C241E] md:pb-0">
      {/* HEADER (en móvil: logo y nombre centrados, sin botón Reservar; en PC: nav limpio) */}
      <header className="sticky top-0 z-40 border-b border-[#E7E2D8] bg-[#FAF8F3]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-3 sm:px-6 md:justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <LogoQuinta />
            <span className="font-serif text-lg font-bold tracking-tight text-[#1C241E] sm:text-xl">
              {QUINTA_CONFIG.nombre}
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#475249] md:flex">
            <a href="#fotos" className="transition hover:text-[#1F6E43]">
              Fotos
            </a>
            <a href="#comodidades" className="transition hover:text-[#1F6E43]">
              Comodidades
            </a>
            <a href="#calendario" className="transition hover:text-[#1F6E43]">
              Calendario
            </a>
            <a href="#precios" className="transition hover:text-[#1F6E43]">
              Precios
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setAdminAbierto(true)}
            className="hidden items-center gap-1.5 rounded-lg border border-[#E7E2D8] bg-white px-3 py-2 text-xs font-semibold text-[#3E4A40] transition hover:border-[#1F6E43] hover:text-[#1F6E43] md:inline-flex"
          >
            <Settings className="h-3.5 w-3.5" />
            Panel Dueño
          </button>
        </div>
      </header>

      {/* HERO CON FOTO DE FONDO */}
      <section className="relative overflow-hidden bg-[#1D2B20]">
        <img
          src={`${BASE}img/hero-quinta.jpg`}
          alt="Quinta El Descanso con pileta, quincho y parque"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />

        <div className="relative mx-auto max-w-6xl px-4 pb-28 pt-14 sm:px-6 sm:pb-36 sm:pt-20">
          <div className="max-w-xl">
            <h1 className="font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
              Alquiler de Quinta por Día o Fin de Semana
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
              Disfrutá del aire libre y el descanso en Buenos Aires. Quincho, pileta y parque exclusivo.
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

          {/* Tarjeta lateral de comodidades, tarifas y WhatsApp */}
          <div className="rounded-2xl border border-[#E7E2D8] bg-[#F3EFE6] p-5 shadow-xl shadow-black/5 sm:p-6 lg:col-span-5">
            <div className="grid grid-cols-1 gap-3 border-b border-[#E0DACD] pb-5 sm:grid-cols-2">
              {COMODIDADES_PRINCIPALES.map((item) => (
                <div key={item.id} className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-xs">
                    <IconoComodidad id={item.id} />
                  </span>
                  <span className="text-sm font-medium text-[#2A332B]">
                    {item.titulo}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 py-5 text-sm">
              <div className="flex items-baseline justify-between">
                <span className="text-[#4F5A51]">Tarifa por día:</span>
                <span className="text-base font-bold text-[#1C241E]">
                  {formatARS(tarifaDia)}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-[#4F5A51]">Fin de semana:</span>
                <span className="text-base font-bold text-[#1C241E]">
                  {formatARS(tarifaFinde)}
                </span>
              </div>
            </div>

            {fechasOrdenadas.length > 0 && (
              <div className="mb-4 rounded-xl border border-[#1F6E43]/25 bg-white px-3.5 py-2.5 text-xs">
                <div className="flex items-center justify-between font-semibold text-[#1F6E43]">
                  <span>
                    {fechasOrdenadas.length}{" "}
                    {fechasOrdenadas.length === 1 ? "fecha elegida" : "fechas elegidas"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSeleccionadas(new Set())}
                    className="text-[11px] underline hover:text-[#165332]"
                  >
                    Limpiar
                  </button>
                </div>
                <p className="mt-1 text-[#4F5A51]">
                  {fechasOrdenadas.map(formatearFechaCorta).join(" · ")}
                </p>
              </div>
            )}

            <a
              href={linkWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25A55A] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#1E8A4B]"
            >
              <LogoWhatsApp />
              Consultar y Reservar por WhatsApp
            </a>

            <p className="mt-3 text-center text-[11px] text-[#6B746C]">
              Tocá los días en verde del calendario para consultar fechas puntuales.
            </p>
          </div>
        </div>
      </section>

      {/* GALERÍA DE FOTOS (carrusel automático + swipe en móvil, grilla en PC) */}
      <section id="fotos" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1F6E43]">
              Recorré el lugar
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C241E] sm:text-3xl">
              Fotos de la Quinta
            </h2>
          </div>
          <p className="text-xs text-[#6B746C]">Tocá cualquier foto para ampliarla</p>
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
              className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white text-left shadow-sm"
            >
              <img
                src={foto.src}
                alt={foto.alt}
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-lg bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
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
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white text-left shadow-sm"
            >
              <img
                src={foto.src}
                alt={foto.alt}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-lg bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                {foto.etiqueta}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* COMODIDADES (carrusel automático + swipe en móvil, grilla en PC) */}
      <section
        id="comodidades"
        className="scroll-mt-20 border-y border-[#E7E2D8] bg-[#F3EFE6]/60 py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1F6E43]">
              Todo equipado
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C241E] sm:text-3xl">
              Comodidades Incluidas
            </h2>
          </div>

          {/* Móvil: carrusel deslizante automático */}
          <CarruselMovil
            items={COMODIDADES_EXTRA}
            label="Comodidades Incluidas"
            intervaloMs={3000}
            renderItem={(c) => (
              <div className="rounded-2xl border border-[#E7E2D8] bg-white p-5 shadow-xs">
                <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#E9F5EE] text-[#1F6E43]">
                  <Check className="h-4 w-4" />
                </div>
                <h3 className="font-semibold text-[#1C241E]">{c.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#5A635C]">{c.desc}</p>
              </div>
            )}
          />

          {/* PC: grilla */}
          <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
            {COMODIDADES_EXTRA.map((c) => (
              <div
                key={c.titulo}
                className="rounded-2xl border border-[#E7E2D8] bg-white p-5 shadow-xs"
              >
                <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#E9F5EE] text-[#1F6E43]">
                  <Check className="h-4 w-4" />
                </div>
                <h3 className="font-semibold text-[#1C241E]">{c.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#5A635C]">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRECIOS Y CONDICIONES */}
      <section id="precios" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1F6E43]">
            Valores claros
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C241E] sm:text-3xl">
            Tarifas y Horarios
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[#E7E2D8] bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1F6E43]">
              Día completo
            </p>
            <p className="mt-2 font-serif text-2xl font-bold text-[#1C241E]">
              {formatARS(tarifaDia)}
            </p>
            <p className="mt-2 text-sm text-[#5A635C]">
              Uso exclusivo de {QUINTA_CONFIG.horarioCheckIn} a {QUINTA_CONFIG.horarioCheckOut}.{" "}
              {QUINTA_CONFIG.capacidadDia}.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#1F6E43] bg-white p-6 shadow-md">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1F6E43]">
              Fin de semana (Sáb y Dom)
            </p>
            <p className="mt-2 font-serif text-2xl font-bold text-[#1C241E]">
              {formatARS(tarifaFinde)}
            </p>
            <p className="mt-2 text-sm text-[#5A635C]">
              Ingreso sábado 10:00 hs hasta domingo 19:00 hs. {QUINTA_CONFIG.capacidadPernocte}.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E7E2D8] bg-[#F3EFE6] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1F6E43]">
              Reserva con seña
            </p>
            <p className="mt-2 font-serif text-2xl font-bold text-[#1C241E]">
              50% para congelar fecha
            </p>
            <p className="mt-2 text-sm text-[#5A635C]">
              Saldo restante al ingresar. El calendario se actualiza en el momento de confirmar la seña.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER / CONTACTO (sin bloque "Consultas y Administración") */}
      <footer id="contacto" className="border-t border-[#E7E2D8] bg-[#1C241E] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoQuinta />
              <span className="font-serif text-lg font-bold">{QUINTA_CONFIG.nombre}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
              Alquiler por día o fin de semana con pileta, quincho equipado y parque exclusivo.
            </p>
          </div>

          <div className="text-sm">
            <h3 className="font-semibold text-white">Ubicación</h3>
            <p className="mt-2 flex items-center gap-2 text-white/80">
              <MapPin className="h-4 w-4 text-[#4ADE80]" />
              {QUINTA_CONFIG.ubicacion}
            </p>
            <p className="mt-2 text-white/65">
              Dirección exacta se comparte al confirmar visita o reserva.
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/55">
          Demo web para alquiler de quintas · {QUINTA_CONFIG.nombre}
        </div>
      </footer>

      {/* BARRA INFERIOR FIJA EN MÓVIL */}
      <nav
        aria-label="Navegación móvil"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#E7E2D8] bg-[#FAF8F3]/95 py-1.5 backdrop-blur-md md:hidden"
      >
        <a
          href="#"
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium text-[#475249] hover:text-[#1F6E43]"
        >
          <Home className="h-4 w-4" />
          Inicio
        </a>
        <a
          href="#fotos"
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium text-[#475249] hover:text-[#1F6E43]"
        >
          <Images className="h-4 w-4" />
          Fotos
        </a>
        <a
          href="#calendario"
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold text-[#1F6E43]"
        >
          <Calendar className="h-4 w-4" />
          Calendario
        </a>
        <button
          type="button"
          onClick={() => setAdminAbierto(true)}
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium text-[#475249] hover:text-[#1F6E43]"
        >
          <Settings className="h-4 w-4" />
          Panel
        </button>
      </nav>

      {/* LIGHTBOX DE FOTOS */}
      {fotoLightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setFotoLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setFotoLightbox(null)}
            aria-label="Cerrar foto"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={fotoLightbox}
            alt="Vista ampliada"
            className="max-h-[88vh] max-w-full rounded-xl object-contain"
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
