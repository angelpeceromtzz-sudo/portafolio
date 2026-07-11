import capturaClubsUNID from "../assets/capturaClubsUNID.png";

const estadisticas = [
  { valor: '4', etiqueta: 'Roles de usuario' },
  { valor: '7+', etiqueta: 'Funcionalidades principales' },
  { valor: '3', etiqueta: 'Postulaciones por alumno' },
  { valor: '1', etiqueta: 'Plataforma unificada' },
]

const funcionalidades = [
  {
    titulo: 'Postulación inteligente',
    descripcion: 'Los alumnos postulan hasta a 3 clubes y dan seguimiento a su proceso de selección.',
  },
  {
    titulo: 'Gestión autónoma',
    descripcion: 'Presidentes de clubes administran convocatorias, evaluaciones y asistencia sin depender de soporte técnico.',
  },
  {
    titulo: 'Visibilidad institucional',
    descripcion: 'Rectoría obtiene dashboards con estadísticas de ocupación, participación y rendimiento de cada club.',
  },
  {
    titulo: 'Autenticación segura',
    descripcion: 'Acceso mediante Azure AD con el correo universitario. Sin registros manuales ni contraseñas adicionales.',
  },
]

export function ProyectoClubs() {
  return (
    <section id="producto" className="relative bg-zinc-950">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="pt-24 pb-12">
          <p className="text-sm text-zinc-500 font-medium tracking-wide uppercase mb-4">
            Producto principal
          </p>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tight text-white leading-tight">
            Clubs UNID
          </h2>
          <p className="mt-4 text-lg text-zinc-400 max-w-2xl leading-relaxed">
            Plataforma web para gestionar el ecosistema de clubes estudiantiles de una institución educativa.
            Automatiza postulaciones, administración y seguimiento, todo en un solo lugar.
          </p>
        </div>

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

        <a
          href="https://clubes-unid.vercel.app/"
          className="group block rounded-3xl border border-zinc-800 bg-zinc-900/60 overflow-hidden shadow-2xl transition-transform duration-300 hover:-translate-y-1 hover:border-zinc-700 mb-16"
        >
          <div className="relative overflow-hidden">
            <img
              src={capturaClubsUNID}
              alt="Vista previa de Clubs UNID"
              className="w-full h-auto object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-5 left-5">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                Ver proyecto
              </span>
            </div>
          </div>
        </a>

        <div className="pb-16">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-sm text-zinc-500 font-medium tracking-wide uppercase mb-6">
                Problema
              </h3>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  Las instituciones educativas carecen de una herramienta especializada para gestionar clubes
                  estudiantiles. Los procesos se manejan con hojas de cálculo, correos y listas en papel.
                </p>
                <p>
                  El resultado: información perdida, seguimiento inexistente y comunidades estudiantiles
                  sin identidad. Los alumnos pasan por las aulas sin construir sentido de pertenencia.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm text-zinc-500 font-medium tracking-wide uppercase mb-6">
                Solución
              </h3>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  Clubs UNID centraliza todo el ciclo de vida de un club: desde la convocatoria y
                  postulación del alumno hasta la gestión administrativa y los reportes para rectoría.
                </p>
                <p>
                  No es un formulario disfrazado. Es una plataforma diseñada para el flujo real de
                  una universidad, con roles predefinidos y autenticación institucional.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pb-20">
          <h3 className="text-sm text-zinc-500 font-medium tracking-wide uppercase mb-8">
            Funcionalidades
          </h3>
          <div className="grid sm:grid-cols-2 gap-px bg-zinc-800/50 rounded-2xl overflow-hidden">
            {funcionalidades.map((f) => (
              <div key={f.titulo} className="bg-zinc-900 p-6 sm:p-8">
                <h4 className="text-white font-semibold mb-2">{f.titulo}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">{f.descripcion}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pb-16">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">Estado del proyecto</h3>
                <p className="text-zinc-400 leading-relaxed">
                  En fase de desarrollo activo. Arquitectura definida, diseño de interfaz y flujos principales
                  establecidos. El equipo continúa iterando sobre las funcionalidades core de la plataforma.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pb-8">
          <h3 className="text-sm text-zinc-500 font-medium tracking-wide uppercase mb-6">
            Stack tecnológico
          </h3>
          <div className="flex flex-wrap gap-2">
            {['React', 'Tailwind CSS', 'Vite', 'Azure AD', 'Node.js', 'Express.js', 'REST API', 'PostgreSQL'].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-800/80 rounded-full border border-zinc-700/50"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    </section>
  )
}
