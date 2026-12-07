export function EstadoProyecto() {
  return (
    <div className="pb-16">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 sm:p-10">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h3 className="card-title font-fraunces text-white mb-2">Estado del proyecto</h3>
            <p className="body-copy text-zinc-400">
              Publicada en clubsunid.com.mx, con oferta universitaria, páginas por campus y portal
              estudiantil. El equipo continúa iterando sobre las funcionalidades clave de la plataforma.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
