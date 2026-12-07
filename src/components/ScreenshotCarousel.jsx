export function ScreenshotCarousel({ screenshots, indiceActual, setIndiceActual, siguiente, anterior, onImageClick }) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 overflow-hidden shadow-2xl mb-4">
      <div className="relative overflow-hidden aspect-[16/9] max-[600px]:aspect-[370/724] group">
        <div
          className="flex h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${indiceActual * 100}%)` }}
        >
          {screenshots.map((shot, i) => (
            <picture key={i} className="block w-full h-full flex-shrink-0">
              <source media="(max-width: 600px)" srcSet={shot.mobile} />
              <img
                src={shot.src}
                alt={shot.alt}
                className="w-full h-full object-contain cursor-[zoom-in] opacity-75 hover:opacity-100 hover:scale-[1.03] transition-all duration-300"
                onClick={() => onImageClick(i)}
              />
            </picture>
          ))}
        </div>

        <button
          onClick={anterior}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/70 transition"
          aria-label="Screenshot anterior"
        >
          ‹
        </button>

        <button
          onClick={siguiente}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/70 transition"
          aria-label="Siguiente screenshot"
        >
          ›
        </button>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
          {screenshots.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndiceActual(i)}
              className={`w-2 h-2 rounded-full transition ${
                i === indiceActual ? "bg-white" : "bg-white/30"
              }`}
              aria-label={`Ir a screenshot ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => onImageClick(indiceActual)}
          className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white/70 group-hover:bg-white group-hover:text-zinc-900 transition-all duration-300 ease-in-out"
          aria-label="Ampliar imagen"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
