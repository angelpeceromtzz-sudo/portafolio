export function StackTecnologico({ tecnologias }) {
  return (
    <div className="pb-8">
      <h3 className="eyebrow font-mono text-zinc-500 mb-6">
        Stack tecnológico
      </h3>
      <div className="flex flex-wrap gap-2">
        {tecnologias.map((tech) => (
          <span
            key={tech}
            className="tag font-hanken px-3 py-1.5 text-zinc-300 bg-zinc-800/80 rounded-full border border-zinc-700/50"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
