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
    <div className="rounded-2xl border border-[#E7E2D8] bg-white p-5 shadow-xl shadow-black/5 sm:p-6">
      {/* Cabecera del mes */}
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onChangeMes(Math.max(0, mesIdx - 1))}
          disabled={mesIdx === 0}
          aria-label="Mes anterior"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E2D8] bg-[#FAF8F3] text-[#3E4A40] transition hover:border-[#1F6E43] hover:text-[#1F6E43] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <h3 className="font-serif text-lg font-bold text-[#1C241E] sm:text-xl">
          {mes.label}
        </h3>

        <button
          type="button"
          onClick={() =>
            onChangeMes(Math.min(MESES_DISPONIBLES.length - 1, mesIdx + 1))
          }
          disabled={mesIdx === MESES_DISPONIBLES.length - 1}
          aria-label="Mes siguiente"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E2D8] bg-[#FAF8F3] text-[#3E4A40] transition hover:border-[#1F6E43] hover:text-[#1F6E43] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Días de la semana */}
      <div className="mb-2 grid grid-cols-7 text-center text-xs font-semibold uppercase tracking-wider text-[#7A827B]">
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
              className={`relative flex h-9 items-center justify-center rounded-lg text-sm font-semibold transition sm:h-10 ${
                estaReservado
                  ? "bg-[#FCE8E6] text-[#B9382C] line-through decoration-[#D9534F]/70 decoration-2"
                  : estaSeleccionado
                    ? "bg-[#1F6E43] text-white shadow-sm ring-2 ring-[#1F6E43]/30"
                    : "bg-[#E9F5EE] text-[#1D4E32] hover:bg-[#D4ECDE]"
              } ${!modoAdmin && estaReservado ? "cursor-not-allowed opacity-85" : "cursor-pointer"}`}
            >
              {dia}
            </button>
          );
        })}
      </div>

      {/* Leyenda */}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EFECE4] pt-4 text-xs font-medium text-[#5A635C]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#228B4E]" />
          Disponible
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D96B62]" />
          Reservado
        </span>
        {!modoAdmin && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1F6E43] ring-2 ring-[#1F6E43]/30" />
            Tu selección
          </span>
        )}
      </div>
    </div>
  );
}
