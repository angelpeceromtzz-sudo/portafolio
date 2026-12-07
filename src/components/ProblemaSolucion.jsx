export function ProblemaSolucion() {
  return (
    <div className="pb-16">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <h3 className="eyebrow font-mono text-zinc-500 mb-6">
            Problema
          </h3>
          <div className="space-y-4 text-zinc-400">
            <p className="body-copy">
              Las instituciones educativas carecen de una herramienta especializada para gestionar clubes
              estudiantiles. Los procesos se manejan con hojas de cálculo, correos y listas en papel.
            </p>
            <p className="body-copy">
              El resultado: información perdida, seguimiento inexistente y comunidades estudiantiles
              sin identidad. Los alumnos pasan por las aulas sin construir sentido de pertenencia.
            </p>
          </div>
        </div>

        <div>
          <h3 className="eyebrow font-mono text-zinc-500 mb-6">
            Solución
          </h3>
          <div className="space-y-4 text-zinc-400">
            <p className="body-copy">
              Clubs UNID centraliza todo el ciclo de vida de un club: desde la convocatoria y
              postulación del alumno hasta la gestión administrativa y los reportes para rectoría.
            </p>
            <p className="body-copy">
              No es un formulario disfrazado. Es una plataforma diseñada para el flujo real de
              una universidad, con roles predefinidos y autenticación institucional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
