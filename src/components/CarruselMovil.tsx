import { useEffect, useRef, useState, type ReactNode } from "react";

interface Props<T> {
  items: readonly T[];
  renderItem: (item: T, idx: number) => ReactNode;
  intervaloMs?: number;
  label: string;
}

/**
 * Carrusel táctil para móvil: se desliza con el dedo (swipe izquierda/derecha)
 * y avanza solo hacia la izquierda de forma automática.
 */
export function CarruselMovil<T>({
  items,
  renderItem,
  intervaloMs = 3500,
  label,
}: Props<T>) {
  const [activo, setActivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = items.length;

  useEffect(() => {
    if (pausado || total <= 1) return;
    const id = window.setInterval(() => {
      setActivo((prev) => (prev + 1) % total);
    }, intervaloMs);
    return () => window.clearInterval(id);
  }, [pausado, total, intervaloMs]);

  const onTouchStart = (e: React.TouchEvent) => {
    setPausado(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    if (startX === null || endX === null) return;
    const diff = startX - endX;
    if (Math.abs(diff) > 36) {
      if (diff > 0) {
        setActivo((prev) => (prev + 1) % total);
      } else {
        setActivo((prev) => (prev - 1 + total) % total);
      }
    }
    window.setTimeout(() => setPausado(false), 4500);
  };

  return (
    <div
      aria-roledescription="carousel"
      aria-label={label}
      className="md:hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activo * 100}%)` }}
        >
          {items.map((item, idx) => (
            <div key={idx} className="w-full shrink-0 px-0.5">
              {renderItem(item, idx)}
            </div>
          ))}
        </div>
      </div>

      {total > 1 && (
        <div className="mt-3 flex justify-center gap-1.5">
          {items.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setPausado(true);
                setActivo(idx);
              }}
              aria-label={`Ir a elemento ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === activo
                  ? "w-5 bg-gradient-to-r from-[#FF2E93] to-[#A855F7]"
                  : "w-2 bg-[#3A245E]"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
