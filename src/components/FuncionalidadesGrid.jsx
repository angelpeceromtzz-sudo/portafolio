export function FuncionalidadesGrid({ funcionalidades }) {
  return (
    <div className="pb-20">
      <h3 className="eyebrow font-mono text-zinc-500 mb-8">
        Funcionalidades
      </h3>
      <div className="grid sm:grid-cols-2 gap-px bg-zinc-800/50 rounded-2xl overflow-hidden">
        {funcionalidades.map((f) => (
          <div key={f.titulo} className="bg-zinc-900 p-6 sm:p-8">
            <h4 className="card-title font-fraunces text-white mb-2">{f.titulo}</h4>
            <p className="card-copy text-zinc-500">{f.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
