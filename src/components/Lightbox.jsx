import { useState, useEffect, useRef, useCallback } from "react";

export function Lightbox({ screenshots, isOpen, indiceActual, setIndiceActual, siguiente, anterior, cerrar }) {
  const [scale, setScale] = useState(1);
  const touchStartX = useRef(0);
  const touchDeltaX = useRef(0);
  const initialPinchDistance = useRef(0);
  const initialScale = useRef(1);

  const resetZoom = useCallback(() => {
    setScale(1);
  }, []);

  useEffect(() => {
    resetZoom();
  }, [indiceActual, resetZoom]);

  useEffect(() => {
    if (!isOpen) return;
    const manejarTecla = (e) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "ArrowRight") siguiente();
      if (e.key === "ArrowLeft") anterior();
    };
    window.addEventListener("keydown", manejarTecla);
    return () => window.removeEventListener("keydown", manejarTecla);
  }, [isOpen, cerrar, siguiente, anterior]);

  const getPinchDistance = (touches) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const onTouchStart = useCallback((e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      initialPinchDistance.current = getPinchDistance(e.touches);
      initialScale.current = scale;
    } else if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
      touchDeltaX.current = 0;
    }
  }, [scale]);

  const onTouchMove = useCallback((e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const currentDistance = getPinchDistance(e.touches);
      const ratio = currentDistance / initialPinchDistance.current;
      const newScale = Math.min(Math.max(initialScale.current * ratio, 1), 4);
      setScale(newScale);
    } else if (e.touches.length === 1 && scale <= 1) {
      touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
    }
  }, [scale]);

  const onTouchEnd = useCallback(() => {
    if (scale <= 1 && Math.abs(touchDeltaX.current) > 50) {
      if (touchDeltaX.current > 0) {
        anterior();
      } else {
        siguiente();
      }
    }
    touchDeltaX.current = 0;
    if (scale < 1) setScale(1);
  }, [scale, anterior, siguiente]);

  const onDoubleClick = useCallback(() => {
    setScale((prev) => (prev > 1 ? 1 : 2));
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      onClick={cerrar}
    >
      <button
        onClick={cerrar}
        className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition"
        aria-label="Cerrar"
      >
        ✕
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); anterior(); }}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition text-xl"
        aria-label="Anterior"
      >
        ‹
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); siguiente(); }}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition text-xl"
        aria-label="Siguiente"
      >
        ›
      </button>

      <div
        className="w-full h-full flex items-center justify-center p-4 sm:p-10"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <picture className="contents">
          <source media="(max-width: 600px)" srcSet={screenshots[indiceActual].mobile} />
          <img
            src={screenshots[indiceActual].src}
            alt={screenshots[indiceActual].alt}
            className="max-w-full max-h-full object-contain select-none cursor-[zoom-out]"
            draggable={false}
            onClick={cerrar}
            onDoubleClick={onDoubleClick}
            style={{ transform: `scale(${scale})`, transition: "transform 0.2s ease-out" }}
          />
        </picture>
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {screenshots.map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setIndiceActual(i); }}
            className={`w-2.5 h-2.5 rounded-full transition ${
              i === indiceActual ? "bg-white" : "bg-white/30"
            }`}
            aria-label={`Ir a imagen ${i + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 counter font-mono text-white/50">
        {indiceActual + 1} / {screenshots.length}
      </div>
    </div>
  );
}
