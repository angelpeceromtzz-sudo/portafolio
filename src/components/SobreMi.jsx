const hardSkills = [
  'Desarrollo Web Full Stack',
  'Diseño de APIs REST',
  'Modelado de Bases de Datos Relacionales',
  'Diseño de Interfaces Responsivas',
  'Dirección técnica y arquitectura',
  'Autenticación y Autorización (JWT / Entra ID)',
  'Liderazgo de producto (Product Owner)',
  'Scrum: backlog, sprints y revisiones',
  'Trabajo con agentes de IA',
  'Documentación de requisitos (SRS)',
]

const softSkills = [
  'Resolución de problemas',
  'Trabajo en equipo',
  'Comunicación',
  'Pensamiento crítico',
  'Pensamiento orientado al producto',
  'Aprendizaje autónomo',
  'Liderazgo de equipo',
  'Comunicación con beneficiarios y universidad',
  'Toma de decisiones técnicas',
]

const tecnologias = [
  'React',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'JavaScript',
  'HTML5',
  'CSS',
  'Tailwind CSS',
]

const herramientas = [
  'VS Code',
  'Git / GitHub',
  'Postman',
]

const areasInteres = [
  'Arquitectura de software',
  'Sistemas escalables',
  'Experiencia de usuario',
  'Código limpio',
  'Modelos de lenguaje (LLM)',
  'Ciberseguridad',
]

const aprendiendo = [
  'Rust',
  'Testing (Jest / JUnit)',
  'TypeScript',
  'React avanzado',
  'Bases NoSQL',
  'Arquitectura de software',
]

export function SobreMi() {
  return (
    <section id="sobre-mi" className="relative bg-zinc-950">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-20">
        {/* Encabezado */}
        <p className="eyebrow font-mono text-zinc-500 mb-4">
          Sobre mí
        </p>
        <h2 className="section-title font-fraunces text-white mb-12">
          Construyo con intención.
        </h2>

        {/* Introducción */}
        <div className="space-y-6 text-zinc-400 mb-20">
          <p className="body-copy">
            Soy Ángel Antonio Pecero Martínez, estudiante de Ingeniería en Software y Sistemas
            Computacionales. Me apasiona desarrollar software que resuelva problemas reales y 
            entender cómo funcionan los sistemas más allá de escribir código.
          </p>

          <p className="body-copy">
            Actualmente lidero{' '}
            <span className="text-white font-semibold">Clubs UNID</span> como fundador y tech lead.
            Defino la visión del producto, priorizo requisitos y guío la arquitectura mientras
            desarrollo funcionalidades clave junto a un equipo de tres personas.
          </p>
        </div>

        {/* Tarjetas de habilidades */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Hard Skills */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <svg className="w-4.5 h-4.5 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                </svg>
              </div>
              <h3 className="card-title font-fraunces text-white">Hard Skills</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {hardSkills.map((skill) => (
                <span
                  key={skill}
                  className="tag font-hanken px-2.5 py-1 text-zinc-300 bg-zinc-800/80 rounded-md border border-zinc-700/50"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <svg className="w-4.5 h-4.5 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              </div>
              <h3 className="card-title font-fraunces text-white">Soft Skills</h3>
            </div>
            <ul className="space-y-2">
              {softSkills.map((skill) => (
                <li key={skill} className="card-copy flex items-start gap-2.5 text-zinc-400">
                  <svg className="w-4 h-4 text-zinc-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Tecnologías */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <svg className="w-4.5 h-4.5 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <h3 className="card-title font-fraunces text-white">Tecnologías</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tecnologias.map((tech) => (
                <span
                  key={tech}
                  className="tag font-hanken px-2.5 py-1 text-zinc-300 bg-zinc-800/80 rounded-md border border-zinc-700/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Herramientas */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <svg className="w-4.5 h-4.5 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-5.1m0 0L11.42 4.97m-5.1 5.1H21M3 3v18" />
                </svg>
              </div>
              <h3 className="card-title font-fraunces text-white">Herramientas</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {herramientas.map((herr) => (
                <span
                  key={herr}
                  className="tag font-hanken px-2.5 py-1 text-zinc-300 bg-zinc-800/80 rounded-md border border-zinc-700/50"
                >
                  {herr}
                </span>
              ))}
            </div>
          </div>

          {/* Áreas de interés */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <svg className="w-4.5 h-4.5 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="card-title font-fraunces text-white">Áreas de interés</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {areasInteres.map((area) => (
                <span
                  key={area}
                  className="tag font-hanken px-2.5 py-1 text-zinc-300 bg-zinc-800/80 rounded-md border border-zinc-700/50"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Actualmente aprendiendo */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <svg className="w-4.5 h-4.5 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
              </div>
              <h3 className="card-title font-fraunces text-white">Actualmente aprendiendo</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {aprendiendo.map((item) => (
                <span
                  key={item}
                  className="tag font-hanken px-2.5 py-1 text-zinc-300 border border-dashed border-zinc-700 rounded-md"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Objetivos profesionales — tarjeta completa */}
          <div className="sm:col-span-2 lg:col-span-3 bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <svg className="w-4.5 h-4.5 text-zinc-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <h3 className="card-title font-fraunces text-white">Objetivos profesionales</h3>
            </div>
            <p className="body-copy text-zinc-400">
              Me interesa participar en proyectos donde pueda comprender el problema antes de escribir
              una sola línea de código. Disfruto diseñar soluciones, cuestionar decisiones técnicas y
              construir software que realmente aporte valor a quienes lo utilizan. Aspiro a seguir
              liderando productos con impacto real y a profundizar en Rust para construir sistemas
              más robustos y eficientes.
            </p>
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    </section>
  )
}
