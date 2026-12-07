import { useState, useEffect } from 'react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-zinc-950/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#inicio" className="brand text-white">
          Ángel Pecero
        </a>

        <div className="hidden sm:flex items-center gap-8">
          <a href="#sobre-mi" className="font-hanken text-[13px] text-zinc-400 hover:text-white transition-colors duration-200">
            Sobre mí
          </a>
          <a href="#producto" className="font-hanken text-[13px] text-zinc-400 hover:text-white transition-colors duration-200">
            Producto
          </a>
          <a href="#otros-trabajos" className="font-hanken text-[13px] text-zinc-400 hover:text-white transition-colors duration-200">
            Otros trabajos
          </a>
          <a href="#contacto" className="font-hanken text-[13px] text-zinc-400 hover:text-white transition-colors duration-200">
            Contacto
          </a>
        </div>

        <a
          href="mailto:angel.pecero10@gmail.com"
          className="hidden sm:inline-flex font-hanken text-[13px] font-bold text-zinc-950 bg-white px-4 py-2 rounded-full hover:bg-zinc-200 transition-colors duration-200"
        >
          Hablemos
        </a>
      </nav>
    </header>
  )
}
