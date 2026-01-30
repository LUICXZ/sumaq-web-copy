import Link from "next/link";
import { FaBuilding, FaHardHat, FaFileContract, FaArrowRight, FaWhatsapp } from "react-icons/fa";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      
      {/* === HERO SECTION (Portada Principal) === */}
      <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden bg-sumaq-dark">
        {/* Fondo decorativo sutil */}
        <div className="absolute inset-0 opacity-90 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-sumaq-dark/50 to-sumaq-dark z-0"></div>

        <div className="relative z-10 container mx-auto px-4 animate-fade-in-up">
          <h2 className="text-sumaq-red font-bold tracking-widest uppercase mb-4 text-sm md:text-base">
            Sumaq Projects S.A.C.
          </h2>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Construimos tus Sueños, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              Aseguramos tu Inversión
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
            Líderes en gestión inmobiliaria, saneamiento físico-legal y ejecución de obras civiles en Cañete.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Link 
              href="/servicios" 
              className="bg-sumaq-red hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 flex items-center gap-2"
            >
              Ver Servicios <FaArrowRight />
            </Link>
            <Link 
              href="/contacto" 
              className="border-2 border-white hover:bg-white hover:text-sumaq-dark text-white px-8 py-4 rounded-full font-bold text-lg transition-all"
            >
              Cotizar Ahora
            </Link>
          </div>
        </div>
      </section>

      {/* === SECCIÓN DE SERVICIOS (Los 3 Pilares de Sumaq) === */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-sumaq-primary mb-4">Nuestros Servicios</h2>
            <div className="w-24 h-1 bg-sumaq-red mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Brindamos soluciones integrales para propietarios e inversionistas, abarcando desde la compra del terreno hasta la construcción.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* CARD 1: INMOBILIARIA */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group border-b-4 border-transparent hover:border-sumaq-red">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sumaq-red transition-colors">
                <FaBuilding className="text-3xl text-sumaq-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Gestión Inmobiliaria</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Compra y venta de lotes, asesoría para inversionistas y alquiler de propiedades. Encontramos la ubicación ideal para tu proyecto.
              </p>
              <Link href="/servicios" className="text-sumaq-red font-bold hover:underline flex items-center gap-1">
                Ver Propiedades <FaArrowRight className="text-sm"/>
              </Link>
            </div>

            {/* CARD 2: INGENIERÍA Y CONSTRUCCIÓN */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group border-b-4 border-transparent hover:border-sumaq-red">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sumaq-red transition-colors">
                <FaHardHat className="text-3xl text-sumaq-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Ingeniería y Obras</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Topografía, diseño de planos (2D/3D), licencias de construcción y ejecución de obras civiles con supervisión profesional.
              </p>
              <Link href="/servicios" className="text-sumaq-red font-bold hover:underline flex items-center gap-1">
                Ver Proyectos <FaArrowRight className="text-sm"/>
              </Link>
            </div>

            {/* CARD 3: SANEAMIENTO LEGAL (Reemplaza a TCN) */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group border-b-4 border-transparent hover:border-sumaq-red">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sumaq-red transition-colors">
                <FaFileContract className="text-3xl text-sumaq-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Saneamiento Legal</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Habilitaciones urbanas, independizaciones, subdivisiones y trámites municipales. Regularizamos tu propiedad con seguridad jurídica.
              </p>
              <Link href="/servicios" className="text-sumaq-red font-bold hover:underline flex items-center gap-1">
                Asesoría Legal <FaArrowRight className="text-sm"/>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* === CTA WHATSAPP === */}
      <section className="bg-sumaq-primary py-16 relative overflow-hidden">
        {/* Decoración de fondo */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -mr-20 -mt-20"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Conversa directamente con nuestros ingenieros y asesores. Atención inmediata vía WhatsApp.
          </p>
          <a 
            href="https://wa.me/51956771321?text=Hola%20Sumaq,%20visité%20su%20web%20y%20deseo%20más%20información."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg"
          >
            <FaWhatsapp className="text-2xl" />
            Contactar por WhatsApp
          </a>
        </div>
      </section>

    </main>
  );
}