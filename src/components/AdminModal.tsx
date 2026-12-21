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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#3B2362] bg-[#0B0714] p-5 text-white shadow-[0_0_50px_rgba(255,46,147,0.25)] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-[#2A1B47] pb-3">
          <div>
            <span className="inline-block rounded-full bg-gradient-to-r from-[#FF2E93]/20 to-[#9D4EDD]/25 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#FF7AB8] ring-1 ring-[#FF2E93]/40">
              Modo Dueño (Demo en vivo)
            </span>
            <h2 className="mt-1.5 font-serif text-xl font-bold text-white">
              Administrar Disponibilidad y Tarifas
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3A245E] bg-[#160F26] text-[#E9D5FF] hover:border-[#FF2E93] hover:text-[#FF2E93]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-4 rounded-xl border border-[#2A1B47] bg-[#130D22] px-3.5 py-2.5 text-xs leading-relaxed text-[#C4B5FD]">
          Tocá cualquier fecha para pasarla de{" "}
          <strong className="text-[#34D399]">Disponible</strong> a{" "}
          <strong className="text-[#FF4DA6]">Reservado</strong> (o viceversa). Los cambios se ven al instante en la web pública.
        </p>

        <div className="mb-5 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#C4B5FD]">
              Tarifa por día (ARS)
            </label>
            <input
              type="number"
              value={tarifaDia}
              onChange={(e) => onChangeTarifaDia(parseInt(e.target.value, 10) || 0)}
              className="mt-1 w-full rounded-xl border border-[#3A245E] bg-[#160F26] px-3 py-2 text-sm font-semibold text-white outline-none focus:border-[#FF2E93]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#C4B5FD]">
              Fin de semana (ARS)
            </label>
            <input
              type="number"
              value={tarifaFinde}
              onChange={(e) => onChangeTarifaFinde(parseInt(e.target.value, 10) || 0)}
              className="mt-1 w-full rounded-xl border border-[#3A245E] bg-[#160F26] px-3 py-2 text-sm font-semibold text-white outline-none focus:border-[#FF2E93]"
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
            className="rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#9D4EDD] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(255,46,147,0.4)] transition hover:opacity-90"
          >
            Listo, ver web pública
          </button>
        </div>
      </div>
    </div>
  );
}
