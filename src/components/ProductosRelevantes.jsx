const trabajos = [
  {
    nombre: 'Cafeteria Hot Pot',
    descripcion: 'Aplicación CRUD con filtros por estados y manejo de componentes reutilizables en React.',
    tecnologias: ['React', 'CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
    enlace: null,
  },

  {
    nombre: 'Huella de Carbono',
    descripcion: 'Interfaz funcional con lógica matematica.',
    tecnologias: ['Html5', 'CSS', 'JavaScript'],
    enlace: null,
  },
]

export function ProductosRelevantes() {
  return (
    <section id="otros-trabajos" className="bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <p className="text-sm text-zinc-500 font-medium tracking-wide uppercase mb-4">
          Otros trabajos
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
          Proyectos que he construido
        </h2>
        <p className="text-zinc-500 max-w-xl mb-16">
          Ejercicios y aplicaciones que refuerzan las bases técnicas detrás de productos como Clubs UNID.
        </p>

        <div className="space-y-px">
          {trabajos.map((trabajo, i) => (
            <div
              key={trabajo.nombre}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 bg-zinc-900/50 hover:bg-zinc-900 transition-colors duration-300 first:rounded-t-2xl last:rounded-b-2xl border border-zinc-800/50 first:border-b-0 last:border-b-0"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs text-zinc-600 font-mono">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-white font-semibold">{trabajo.nombre}</h3>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed sm:ml-8">
                  {trabajo.descripcion}
                </p>
              </div>

              <div className="flex items-center gap-2 sm:ml-8 flex-shrink-0">
                {trabajo.tecnologias.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-[11px] font-medium text-zinc-400 bg-zinc-800 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    </section>
  )
}
