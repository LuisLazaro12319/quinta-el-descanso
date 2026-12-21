import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  Flame,
  MapPin,
  Menu,
  MessageCircle,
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

const BASE = import.meta.env.BASE_URL;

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
  const [mesIdx, setMesIdx] = useState(1); // Enero 2027 por defecto como en la referencia
  const [reservadas, setReservadas] = useState<Set<string>>(
    () => new Set(RESERVADAS_INICIALES),
  );
  const [seleccionadas, setSeleccionadas] = useState<Set<string>>(() => new Set());
  const [tarifaDia, setTarifaDia] = useState(QUINTA_CONFIG.tarifaDiaInicial);
  const [tarifaFinde, setTarifaFinde] = useState(QUINTA_CONFIG.tarifaFindeInicial);
  const [menuAbierto, setMenuAbierto] = useState(false);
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
    <div className="min-h-screen bg-[#FAF8F3] text-[#1C241E]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#E7E2D8] bg-[#FAF8F3]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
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
            <a href="#contacto" className="transition hover:text-[#1F6E43]">
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAdminAbierto(true)}
              className="hidden items-center gap-1.5 rounded-lg border border-[#E7E2D8] bg-white px-3 py-2 text-xs font-semibold text-[#3E4A40] transition hover:border-[#1F6E43] hover:text-[#1F6E43] sm:inline-flex"
            >
              <Settings className="h-3.5 w-3.5" />
              Panel Dueño
            </button>

            <a
              href={linkWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-[#1F6E43] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#165332] sm:text-sm"
            >
              Reservar
            </a>

            <button
              type="button"
              onClick={() => setMenuAbierto((v) => !v)}
              aria-label="Abrir menú"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E2D8] bg-white text-[#1C241E] md:hidden"
            >
              {menuAbierto ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        {menuAbierto && (
          <div className="border-t border-[#E7E2D8] bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-2 text-sm font-medium text-[#3E4A40]">
              <a href="#fotos" onClick={() => setMenuAbierto(false)} className="py-1.5">
                Fotos
              </a>
              <a href="#comodidades" onClick={() => setMenuAbierto(false)} className="py-1.5">
                Comodidades
              </a>
              <a href="#calendario" onClick={() => setMenuAbierto(false)} className="py-1.5">
                Calendario
              </a>
              <a href="#precios" onClick={() => setMenuAbierto(false)} className="py-1.5">
                Precios
              </a>
              <a href="#contacto" onClick={() => setMenuAbierto(false)} className="py-1.5">
                Contacto
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuAbierto(false);
                  setAdminAbierto(true);
                }}
                className="mt-1 flex items-center gap-2 rounded-lg border border-[#E7E2D8] bg-[#FAF8F3] px-3 py-2 text-left text-xs font-semibold text-[#1F6E43]"
              >
                <Settings className="h-3.5 w-3.5" />
                Abrir Panel Dueño (Demo)
              </button>
            </div>
          </div>
        )}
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
            <div className="mt-6">
              <a
                href="#calendario"
                className="inline-flex items-center gap-2 rounded-lg bg-[#228B4E] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#1A6E3D]"
              >
                <Calendar className="h-4 w-4" />
                Ver Disponibilidad
              </a>
            </div>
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
              <MessageCircle className="h-4 w-4" />
              Consultar y Reservar por WhatsApp
            </a>

            <p className="mt-3 text-center text-[11px] text-[#6B746C]">
              Tocá los días en verde del calendario para consultar fechas puntuales.
            </p>
          </div>
        </div>
      </section>

      {/* GALERÍA DE FOTOS */}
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

        <div className="grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setFotoLightbox(`${BASE}img/hero-quinta.jpg`)}
            className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white text-left shadow-sm"
          >
            <img
              src={`${BASE}img/hero-quinta.jpg`}
              alt="Parque, pileta y quincho exterior"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-3 rounded-lg bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
              Pileta y parque de 3000 m²
            </span>
          </button>

          <button
            type="button"
            onClick={() => setFotoLightbox(`${BASE}img/galeria-quincho.jpg`)}
            className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white text-left shadow-sm"
          >
            <img
              src={`${BASE}img/galeria-quincho.jpg`}
              alt="Quincho cubierto con parrilla y mesa"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 left-3 rounded-lg bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
              Quincho cubierto y parrilla
            </span>
          </button>
        </div>
      </section>

      {/* COMODIDADES */}
      <section
        id="comodidades"
        className="border-y border-[#E7E2D8] bg-[#F3EFE6]/60 py-16"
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

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

      {/* FOOTER / CONTACTO */}
      <footer id="contacto" className="border-t border-[#E7E2D8] bg-[#1C241E] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoQuinta />
              <span className="font-serif text-lg font-bold">{QUINTA_CONFIG.nombre}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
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

          <div className="text-sm">
            <h3 className="font-semibold text-white">Consultas y Administración</h3>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href={linkWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25A55A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E8A4B]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setAdminAbierto(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white/90 hover:border-white/50"
              >
                <Settings className="h-3.5 w-3.5" />
                Panel Dueño (Demo)
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/55">
          Demo web para alquiler de quintas · {QUINTA_CONFIG.nombre}
        </div>
      </footer>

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
