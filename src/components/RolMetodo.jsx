const bloques = [
  {
    numero: '01',
    titulo: 'Mi rol',
    items: [
      'Fundador y líder de Clubs UNID',
      'Project Lead · Product Owner · Tech Lead',
      'Defino la visión, priorizo requisitos y guío las decisiones técnicas.',
    ],
  },
  {
    numero: '02',
    titulo: 'Cómo trabajamos',
    items: [
      'Ciclos cortos inspirados en Scrum',
      'Backlog, sprints, revisión y mejora continua',
      'Equipo de tres personas: dirección, desarrollo y calidad.',
    ],
  },
  {
    numero: '03',
    titulo: 'IA como apoyo',
    items: [
      'Agentes para investigar, proponer y desarrollar tareas',
      'Las personas verifican, prueban y deciden qué se incorpora',
      'La dirección y la revisión final siempre están en el equipo.',
    ],
  },
]

export function RolMetodo() {
  return (
    <div className="pb-20">
      <p className="eyebrow font-mono text-zinc-500 mb-4">Mi rol en el proyecto</p>
      <h2 className="section-title font-fraunces text-white mb-4">Dirección, método y revisión.</h2>
      <p className="body-copy--sm text-zinc-400 mb-12">
        Lideré Clubs UNID de la idea a la plataforma pública: recogí necesidades, definí la
        arquitectura y desarrollé funcionalidades clave junto al equipo.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-800/50 rounded-2xl overflow-hidden">
        {bloques.map((bloque) => (
          <div key={bloque.numero} className="bg-zinc-900 p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="counter font-mono text-zinc-500">{bloque.numero} / 03</span>
              <span className="text-zinc-600 text-lg" aria-hidden="true">✳</span>
            </div>
            <h3 className="card-title font-fraunces text-white mb-4">{bloque.titulo}</h3>
            <ul className="space-y-2">
              {bloque.items.map((item) => (
                <li key={item} className="card-copy flex items-start gap-2 text-zinc-400">
                  <span className="text-zinc-600 mt-0.5" aria-hidden="true">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
