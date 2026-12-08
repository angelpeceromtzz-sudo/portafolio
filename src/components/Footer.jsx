export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/50">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="ui-note text-zinc-600">
          &copy; {year} Ángel Antonio Pecero Martínez
        </p>
        <div className="flex items-center gap-6">
          <a
           href="https://www.linkedin.com/in/%C3%A1ngel-pecero-mart%C3%ADnez-197680385"
            target="_blank"
            rel="noopener noreferrer"
            className="ui-note text-zinc-600 hover:text-zinc-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
           href="https://github.com/angelpeceromtzz-sudo"
            target="_blank"
            rel="noopener noreferrer"
            className="ui-note text-zinc-600 hover:text-zinc-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://landing-clubsunid.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="ui-note text-zinc-600 hover:text-zinc-400 transition-colors"
          >
            Equipo
          </a>
          <a
            href="mailto:angel.pecero10@gmail.com"
            className="ui-note text-zinc-600 hover:text-zinc-400 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
