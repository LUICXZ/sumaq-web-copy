import Hero from "./components/4/Hero";
import MisionVision from "./components/4/MisionVision";
import Trayectoria from "./components/4/Trayectoria";
import Ubicacion from "./components/4/Ubicacion";
import Valores from "./components/4/Valores";

export default function NosotrosPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col antialiased">
      
      {/* 1. HERO SECTION (Ancho completo) */}
      <div className="w-full">
        <Hero />
      </div>

      {/* 2. CONTENEDOR PRINCIPAL */}
      <div className="w-full bg-white">
        <div className="container mx-auto px-4 md:px-8 py-20 space-y-32">
          
          {/* Fila Espejo: Misión y Visión */}
          <MisionVision />
          
          <Valores />
          {/* Fila Trayectoria */}
          <Trayectoria />
          
          {/* Fila Mapa y Contacto */}
          <Ubicacion />
          
        </div>
      </div>
      
      {/* ¡OJO! Aquí borramos el <footer> manual de los practicantes */}
      {/* Tu Layout global ya pone el Footer correcto automáticamente */}
    </main>
  );
}
