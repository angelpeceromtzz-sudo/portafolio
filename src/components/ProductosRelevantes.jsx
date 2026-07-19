import hotPot from "../assets/hotPot.png";
import huellaCarbono from "../assets/huellaCarbono.png";

const trabajos = [
  {
    nombre: 'Cafeteria Hot Pot',
    descripcion: 'Aplicación CRUD con filtros por estados y manejo de componentes reutilizables en React.',
    tecnologias: ['React', 'CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
    enlace: 'https://hotpot-cafe.vercel.app/',
    imagen: hotPot,
  },

  {
    nombre: 'Huella de Carbono',
    descripcion: 'Interfaz funcional con lógica matematica.',
    tecnologias: ['Html5', 'CSS', 'JavaScript'],
    enlace: 'https://huella-carbono-rho.vercel.app/',
    imagen: huellaCarbono,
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
              className="group p-6 sm:p-8 bg-zinc-900/50 hover:bg-zinc-900 transition-colors duration-300 first:rounded-t-2xl last:rounded-b-2xl border border-zinc-800/50 first:border-b-0 last:border-b-0"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-600 font-mono">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-white font-semibold">{trabajo.nombre}</h3>
                </div>
                {trabajo.enlace && (
                  <a
                    href={trabajo.enlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-zinc-950 hover:bg-zinc-200 transition"
                    aria-label={`Ver ${trabajo.nombre}`}
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                )}
              </div>

              {trabajo.imagen && (
                <a
                  href={trabajo.enlace}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mb-6 -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 overflow-hidden border-b border-zinc-800"
                >
                  <img
                    src={trabajo.imagen}
                    alt={`Captura de ${trabajo.nombre}`}
                    className="w-full h-44 sm:h-52 object-cover opacity-60 hover:opacity-100 transition-opacity duration-300"
                  />
                </a>
              )}

              <p className="text-sm text-zinc-500 leading-relaxed sm:ml-8 mb-4">
                {trabajo.descripcion}
              </p>
              <div className="flex flex-wrap gap-2 sm:ml-8">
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
