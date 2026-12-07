export function EstadisticasGrid({ estadisticas }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800/50 rounded-2xl overflow-hidden mb-16">
      {estadisticas.map((stat) => (
        <div key={stat.etiqueta} className="bg-zinc-900 p-6 sm:p-8 text-center">
          <div className="stat-value font-fraunces text-white">
            {stat.valor}
          </div>
          <div className="stat-label font-mono text-zinc-500 mt-1">
            {stat.etiqueta}
          </div>
        </div>
      ))}
    </div>
  );
}
