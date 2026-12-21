import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  MESES_DISPONIBLES,
  dateKey,
  mondayFirstWeekday,
} from "../data/quintaData";

const DIAS_SEMANA = ["L", "M", "M", "J", "V", "S", "D"];

interface Props {
  mesIdx: number;
  onChangeMes: (idx: number) => void;
  reservadas: Set<string>;
  seleccionadas: Set<string>;
  onToggleDia: (key: string) => void;
  modoAdmin?: boolean;
}

export function CalendarioDisponibilidad({
  mesIdx,
  onChangeMes,
  reservadas,
  seleccionadas,
  onToggleDia,
  modoAdmin = false,
}: Props) {
  const mes = MESES_DISPONIBLES[mesIdx];
  const offset = mondayFirstWeekday(mes.year, mes.month, 1);
  const celdasVacias = Array.from({ length: offset });
  const dias = Array.from({ length: mes.days }, (_, i) => i + 1);

  return (
    <div className="rounded-2xl border border-[#342056] bg-[#110C1E]/95 p-5 shadow-[0_0_40px_rgba(157,78,221,0.18)] backdrop-blur-md sm:p-6">
      {/* Cabecera del mes */}
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onChangeMes(Math.max(0, mesIdx - 1))}
          disabled={mesIdx === 0}
          aria-label="Mes anterior"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3A245E] bg-[#1A122B] text-[#E9D5FF] transition hover:border-[#FF2E93] hover:text-[#FF2E93] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <h3 className="font-serif text-lg font-bold tracking-tight text-white sm:text-xl">
          {mes.label}
        </h3>

        <button
          type="button"
          onClick={() =>
            onChangeMes(Math.min(MESES_DISPONIBLES.length - 1, mesIdx + 1))
          }
          disabled={mesIdx === MESES_DISPONIBLES.length - 1}
          aria-label="Mes siguiente"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3A245E] bg-[#1A122B] text-[#E9D5FF] transition hover:border-[#FF2E93] hover:text-[#FF2E93] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Días de la semana */}
      <div className="mb-2 grid grid-cols-7 text-center text-xs font-bold uppercase tracking-wider text-[#A78BFA]">
        {DIAS_SEMANA.map((d, idx) => (
          <div key={idx} className="py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Grilla de días */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {celdasVacias.map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {dias.map((dia) => {
          const key = dateKey(mes.year, mes.month, dia);
          const estaReservado = reservadas.has(key);
          const estaSeleccionado = !modoAdmin && seleccionadas.has(key);

          return (
            <button
              key={key}
              type="button"
              disabled={!modoAdmin && estaReservado}
              onClick={() => onToggleDia(key)}
              title={
                modoAdmin
                  ? estaReservado
                    ? "Clic para liberar fecha"
                    : "Clic para marcar como reservado"
                  : estaReservado
                    ? "Fecha reservada"
                    : "Clic para seleccionar fecha"
              }
              className={`relative flex h-9 items-center justify-center rounded-lg text-sm font-bold transition sm:h-10 ${
                estaReservado
                  ? "border border-[#FF2E93]/25 bg-[#FF2E93]/10 text-[#FF7AB8]/70 line-through decoration-[#FF2E93]/80 decoration-2"
                  : estaSeleccionado
                    ? "bg-gradient-to-r from-[#FF2E93] to-[#9D4EDD] text-white shadow-[0_0_16px_rgba(255,46,147,0.65)] ring-2 ring-[#FF7AB8]/50"
                    : "border border-[#22C55E]/25 bg-[#10B981]/12 text-[#34D399] hover:border-[#34D399]/60 hover:bg-[#10B981]/25"
              } ${!modoAdmin && estaReservado ? "cursor-not-allowed opacity-75" : "cursor-pointer"}`}
            >
              {dia}
            </button>
          );
        })}
      </div>

      {/* Leyenda */}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#2A1B47] pt-4 text-xs font-medium text-[#C4B5FD]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399] shadow-[0_0_8px_#34D399]" />
          Disponible
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF2E93] shadow-[0_0_8px_#FF2E93]" />
          Reservado
        </span>
        {!modoAdmin && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#FF2E93] to-[#A855F7] shadow-[0_0_8px_#A855F7]" />
            Tu selección
          </span>
        )}
      </div>
    </div>
  );
}
