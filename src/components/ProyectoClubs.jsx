import { useState } from "react";
import { useCarousel } from "../hooks/useCarousel";
import { ScreenshotCarousel } from "./ScreenshotCarousel";
import { Lightbox } from "./Lightbox";
import { EstadisticasGrid } from "./EstadisticasGrid";
import { FuncionalidadesGrid } from "./FuncionalidadesGrid";
import { ProblemaSolucion } from "./ProblemaSolucion";
import { StackTecnologico } from "./StackTecnologico";
import { EstadoProyecto } from "./EstadoProyecto";
import capturaHero from "../assets/capturaHero.png";
import capturaCatalogo from "../assets/capturaCatalogo.png";
import capturaConvocatorias from "../assets/capturaConvocatorias.png";
import capturaAdmin from "../assets/capturaAdmin.png";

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
    descripcion: 'Acceso mediante Microsoft Entra ID con el correo universitario. Sin registros manuales ni contraseñas adicionales.',
  },
]

const screenshots = [
  { src: capturaHero, alt: "Landing de bienvenida a Clubs UNID" },
  { src: capturaCatalogo, alt: "Catálogo de clubes disponibles" },
  { src: capturaConvocatorias, alt: "Panel de convocatorias del presidente" },
  { src: capturaAdmin, alt: "Panel de administración de clubes" },
];

const stack = ['React', 'Tailwind CSS', 'Vite', 'MSAL', 'Node.js', 'Express.js', 'PostgreSQL'];

export function ProyectoClubs() {
  const carousel = useCarousel(screenshots.length, 5000);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const cerrarLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };

  const lightboxCarousel = useCarousel(screenshots.length);

  const abrirLightboxConIndice = (index) => {
    setLightboxIndex(index);
    lightboxCarousel.setIndiceActual(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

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

        <EstadisticasGrid estadisticas={estadisticas} />

        <ScreenshotCarousel
          screenshots={screenshots}
          indiceActual={carousel.indiceActual}
          setIndiceActual={carousel.setIndiceActual}
          siguiente={carousel.siguiente}
          anterior={carousel.anterior}
          onImageClick={abrirLightboxConIndice}
        />

        <div className="flex justify-center mb-16">
          <a
            href="https://clubes-unid.vercel.app/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition"
          >
            Ver proyecto en vivo
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        <ProblemaSolucion />
        <FuncionalidadesGrid funcionalidades={funcionalidades} />
        <EstadoProyecto />
        <StackTecnologico tecnologias={stack} />
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      <Lightbox
        screenshots={screenshots}
        isOpen={lightboxOpen}
        indiceActual={lightboxIndex}
        setIndiceActual={setLightboxIndex}
        siguiente={() => setLightboxIndex((prev) => (prev + 1) % screenshots.length)}
        anterior={() => setLightboxIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length)}
        cerrar={cerrarLightbox}
      />
    </section>
  )
}
