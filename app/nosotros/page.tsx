import Hero from "./components/4/Hero";
import MisionVision from "./components/4/MisionVision";
import Trayectoria from "./components/4/Trayectoria";
import Ubicacion from "./components/4/Ubicacion";

// Importación del CSS que acabamos de actualizar con el fondo blanco global
import "./css/style.css";

export default function NosotrosPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col antialiased">
      {/* 1. HERO SECTION 
        Esta sección ignora los márgenes laterales para impactar visualmente
        de orilla a orilla (Full Width).
      */}

      <div className="my-6">
    
        <Hero />
      </div>

      {/* 2. CONTENEDOR MAESTRO (Layout de Contenedor Centrado)
        - max-w-5xl: El "ancho de oro" para inmobiliarias (aprox 1024px).
        - mx-auto: Empuja el contenido al centro exacto.
        - px-8 md:px-12: El margen de seguridad para que el texto NO toque las esquinas.
        - space-y-32 md:space-y-48: Aire vertical para separar conceptos.
      */}
      <div className="w-full bg-white">
        <div className="max-w-5xl mx-auto px-8 md:px-12 py-20 md:py-32 space-y-32 md:space-y-48">
          {/* Fila Espejo: Misión y Visión */}
          <div className="my-6">
            <MisionVision />
          </div>

          {/* Fila Cuadrícula: Trayectoria con tarjetas */}
          <div className="my-6">
            <Trayectoria />
          </div>

          {/* Fila Mapa: Información de Sede */}
          <div className="my-6">
            <Ubicacion />
          </div>
        </div>
      </div>

      {/* 3. FOOTER OPCIONAL (Sugerido para cerrar el diseño) */}
      <footer className="bg-neutral-900 py-12 text-center text-white/40 text-[10px] uppercase tracking-[0.5em]">
        © {new Date().getFullYear()} Sumaq Projects · Todos los derechos
        reservados
      </footer>
    </main>
  );
}
