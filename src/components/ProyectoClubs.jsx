import { useState } from "react";
import { useCarousel } from "../hooks/useCarousel";
import { ScreenshotCarousel } from "./ScreenshotCarousel";
import { Lightbox } from "./Lightbox";
import { EstadisticasGrid } from "./EstadisticasGrid";
import { FuncionalidadesGrid } from "./FuncionalidadesGrid";
import { RolMetodo } from "./RolMetodo";
import { ProblemaSolucion } from "./ProblemaSolucion";
import { StackTecnologico } from "./StackTecnologico";
import { EstadoProyecto } from "./EstadoProyecto";
import capturaHero from "../assets/capturaHero.jpg";
import capturaCatalogo from "../assets/capturaCatalogo.jpg";
import capturaConvocatorias from "../assets/capturaConvocatorias.jpg";
import capturaAdmin from "../assets/capturaAdmin.jpg";
import capturaHeroMovil from "../assets/capturaHero-mobile.png";
import capturaCatalogoMovil from "../assets/capturaCatalogo-mobile.png";
import capturaConvocatoriasMovil from "../assets/capturaConvocatorias-mobile.png";
import capturaAdminMovil from "../assets/capturaAdmin-mobile.png";

const estadisticas = [
  { valor: '4', etiqueta: 'Roles de usuario' },
  { valor: '7+', etiqueta: 'Funcionalidades principales' },
  { valor: '3', etiqueta: 'Postulaciones por alumno' },
  { valor: '1', etiqueta: 'Plataforma unificada' },
]

const funcionalidades = [
  {
    titulo: 'Descubrir y postularse',
    descripcion: 'Los alumnos exploran clubes y actividades por campus y envían su interés desde un solo lugar.',
  },
  {
    titulo: 'Seguimiento del proceso',
    descripcion: 'Cada estudiante sigue convocatorias y oportunidades de ingreso hasta la decisión final.',
  },
  {
    titulo: 'Gestión de clubes',
    descripcion: 'Los presidentes administran convocatorias, evaluaciones y asistencia sin depender de soporte técnico.',
  },
  {
    titulo: 'Consulta institucional',
    descripcion: 'Rectoría consulta estadísticas de participación y rendimiento de cada club.',
  },
  {
    titulo: 'Acceso con código OTP',
    descripcion: 'Ingreso con un código OTP enviado al correo universitario, sin contraseñas ni registros manuales.',
  },
]

const screenshots = [
  {
    src: capturaHero,
    mobile: capturaHeroMovil,
    alt: "Inicio real de Clubs UNID",
  },
  {
    src: capturaCatalogo,
    mobile: capturaCatalogoMovil,
    alt: "Oferta universitaria InterUNID",
  },
  {
    src: capturaConvocatorias,
    mobile: capturaConvocatoriasMovil,
    alt: "Página del Campus Campeche",
  },
  {
    src: capturaAdmin,
    mobile: capturaAdminMovil,
    alt: "Portal estudiantil del Campus Campeche",
  },
];

const stack = ['React', 'Tailwind CSS', 'Vite', 'OTP', 'Node.js', 'Express.js', 'PostgreSQL'];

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
          <p className="eyebrow font-mono text-zinc-500 mb-4">
            Producto principal
          </p>
          <h2 className="journey-title font-fraunces text-white">
            Clubs UNID
          </h2>
          <p className="body-copy--sm text-zinc-400 mt-4">
            Plataforma web multi-campus para explorar clubes y actividades, recibir postulaciones y
            acompañar el proceso de selección. Incluye herramientas de gestión para clubes y consulta institucional.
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
            href="https://clubsunid.com.mx/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-hanken text-sm font-bold text-zinc-950 hover:bg-zinc-200 transition"
          >
            Ver proyecto en vivo
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        <ProblemaSolucion />
        <FuncionalidadesGrid funcionalidades={funcionalidades} />
        <RolMetodo />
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
