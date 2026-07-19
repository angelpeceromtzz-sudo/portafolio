export function EstadisticasGrid({ estadisticas }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800/50 rounded-2xl overflow-hidden mb-16">
      {estadisticas.map((stat) => (
        <div key={stat.etiqueta} className="bg-zinc-900 p-6 sm:p-8 text-center">
          <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {stat.valor}
          </div>
          <div className="mt-1 text-xs sm:text-sm text-zinc-500 font-medium">
            {stat.etiqueta}
          </div>
        </div>
      ))}
    </div>
  );
}
