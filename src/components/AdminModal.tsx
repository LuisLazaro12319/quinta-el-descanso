import { X } from "lucide-react";
import { CalendarioDisponibilidad } from "./CalendarioDisponibilidad";

interface Props {
  abierto: boolean;
  onClose: () => void;
  mesIdx: number;
  onChangeMes: (idx: number) => void;
  reservadas: Set<string>;
  onToggleReservada: (key: string) => void;
  tarifaDia: number;
  onChangeTarifaDia: (v: number) => void;
  tarifaFinde: number;
  onChangeTarifaFinde: (v: number) => void;
}

export function AdminModal({
  abierto,
  onClose,
  mesIdx,
  onChangeMes,
  reservadas,
  onToggleReservada,
  tarifaDia,
  onChangeTarifaDia,
  tarifaFinde,
  onChangeTarifaFinde,
}: Props) {
  if (!abierto) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Panel del dueño"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E7E2D8] bg-[#FAF8F3] p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-[#E7E2D8] pb-3">
          <div>
            <span className="inline-block rounded-full bg-[#E9F5EE] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1F6E43]">
              Modo Dueño (Demo en vivo)
            </span>
            <h2 className="mt-1 font-serif text-xl font-bold text-[#1C241E]">
              Administrar Disponibilidad y Tarifas
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E2D8] bg-white text-[#3E4A40] hover:border-[#1F6E43]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-4 rounded-xl border border-[#E7E2D8] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#5A635C]">
          Tocá cualquier fecha para pasarla de{" "}
          <strong className="text-[#1F6E43]">Disponible</strong> a{" "}
          <strong className="text-[#B9382C]">Reservado</strong> (o viceversa). Los cambios se ven al instante en la web pública.
        </p>

        <div className="mb-5 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#3E4A40]">
              Tarifa por día (ARS)
            </label>
            <input
              type="number"
              value={tarifaDia}
              onChange={(e) => onChangeTarifaDia(parseInt(e.target.value, 10) || 0)}
              className="mt-1 w-full rounded-xl border border-[#E7E2D8] bg-white px-3 py-2 text-sm font-semibold text-[#1C241E] outline-none focus:border-[#1F6E43]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#3E4A40]">
              Fin de semana (ARS)
            </label>
            <input
              type="number"
              value={tarifaFinde}
              onChange={(e) => onChangeTarifaFinde(parseInt(e.target.value, 10) || 0)}
              className="mt-1 w-full rounded-xl border border-[#E7E2D8] bg-white px-3 py-2 text-sm font-semibold text-[#1C241E] outline-none focus:border-[#1F6E43]"
            />
          </div>
        </div>

        <CalendarioDisponibilidad
          mesIdx={mesIdx}
          onChangeMes={onChangeMes}
          reservadas={reservadas}
          seleccionadas={new Set()}
          onToggleDia={onToggleReservada}
          modoAdmin
        />

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#1F6E43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#165332]"
          >
            Listo, ver web pública
          </button>
        </div>
      </div>
    </div>
  );
}
