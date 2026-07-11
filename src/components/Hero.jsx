import fotoAngel from "../assets/fotoAngelPecero.png";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center bg-zinc-950 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-white/[0.015] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="max-w-xl">
            <h1 className="animate-fade-up text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.05] tracking-tight text-white mb-8">
              Construyo productos de{' '}
              <span className="text-zinc-400">software</span>{' '}
              que resuelven problemas{' '}
              <span className="text-zinc-400">reales</span>.
            </h1>

            <p className="animate-fade-up animate-delay-2 text-lg sm:text-xl text-zinc-500 leading-relaxed max-w-xl mb-12">
              Actualmente desarrollo Clubs UNID, una plataforma para digitalizar la gestión de clubes estudiantiles.
            </p>

            <div className="animate-fade-up animate-delay-3 flex flex-col sm:flex-row gap-4">
              <a
                href="#producto"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-white text-zinc-950 text-sm font-semibold rounded-full hover:bg-zinc-200 transition-colors duration-200"
              >
                Ver mi producto principal
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 border border-zinc-800 text-zinc-400 text-sm font-medium rounded-full hover:border-zinc-600 hover:text-white transition-colors duration-200"
              >
                Contactar
              </a>
            </div>
          </div>

          <div className="animate-fade-up animate-delay-2 flex flex-col items-center lg:items-end gap-4">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-1 bg-gradient-to-b from-white/10 via-white/[0.03] to-transparent rounded-3xl blur-sm" />
              <img
                src={fotoAngel}
                alt="Ángel Pecero"
                className="relative w-full h-auto aspect-[3/4] object-cover object-top rounded-2xl border border-zinc-800/80"
              />
            </div>
            <h2 className="font-sans text-xl sm:text-2xl font-semibold text-white tracking-tight text-center lg:text-right">
              Ángel Antonio Pecero Martínez
            </h2>
            <p className="font-sans text-sm text-zinc-500 font-medium tracking-wide uppercase text-center lg:text-right">
              Estudiante de Ingenieria en Software y Sist.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    </section>
  )
}
