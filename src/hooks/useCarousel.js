import { useState, useEffect } from "react";

export function useCarousel(totalItems, autoplayMs = null) {
  const [indiceActual, setIndiceActual] = useState(0);

  const siguiente = () => {
    setIndiceActual((prev) => (prev + 1) % totalItems);
  };

  const anterior = () => {
    setIndiceActual((prev) => (prev - 1 + totalItems) % totalItems);
  };

  useEffect(() => {
    if (!autoplayMs) return;
    const intervalo = setInterval(() => {
      setIndiceActual((prev) => (prev + 1) % totalItems);
    }, autoplayMs);
    return () => clearInterval(intervalo);
  }, [autoplayMs, totalItems]);

  return { indiceActual, setIndiceActual, siguiente, anterior };
}
