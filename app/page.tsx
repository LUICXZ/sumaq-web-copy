import Link from 'next/link';
import { FaMapMarkedAlt, FaFileContract, FaWater } from "react-icons/fa";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      
      {/* 1. HERO SECTION (PORTADA) */}
      <section className="relative h-[85vh] w-full flex items-center justify-center text-center px-4 bg-sumaq-primary overflow-hidden">
        {/* Fondo con degradado */}
        <div className="absolute inset-0 bg-gradient-to-b from-sumaq-primary via-[#001848] to-sumaq-dark opacity-90 z-0"></div>
        
        {/* === IMÁGENES LATERALES (DECORACIÓN) === */}
        <div className="absolute left-0 bottom-0 h-[85%] w-1/3 hidden xl:flex items-end justify-start z-10 pointer-events-none [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
            <img src="/decoracion-izq.png" alt="Decoración Izquierda" className="object-contain object-bottom w-full h-full opacity-80 hover:scale-105 transition duration-700" />
        </div>
        <div className="absolute right-0 bottom-0 h-[85%] w-1/3 hidden xl:flex items-end justify-end z-10 pointer-events-none [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
             <img src="/decoracion-der.png" alt="Decoración Derecha" className="object-contain object-bottom w-full h-full opacity-80 hover:scale-105 transition duration-700" />
        </div>
        {/* ======================================= */}

        {/* Contenido Principal */}
        <div className="relative z-20 max-w-4xl flex flex-col items-center">
          
          {/* === NUEVO: LOGO CENTRAL FLOTANTE === */}
          {/* Este es el logo que pediste en el círculo rojo */}
          <div className="mb-6 animate-fade-in-down">
            <img 
              src="/logo-sf.png" 
              alt="Logo Central Sumaq" 
              className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-2xl"
            />
          </div>
          {/* ==================================== */}

          <span className="inline-block py-2 px-6 rounded-full bg-white/10 text-gray-200 font-semibold tracking-wider uppercase text-sm border border-white/20 backdrop-blur-sm mb-6">
            Constructora e Inmobiliaria
          </span>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Sumaq Projects <br />
            <span className="text-sumaq-red drop-shadow-md">
              Construye el futuro
            </span>
          </h1>
          
          <p className="text-gray-300 text-lg md:text-2xl max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Soluciones en diseño de proyectos y edificaciones. <br/>
            Tu inversión segura con título de propiedad en Cañete.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center w-full">
            <Link href="/servicios" className="bg-sumaq-red text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-red-700 transition transform hover:-translate-y-1 shadow-lg shadow-sumaq-red/40">
              Consultar Servicios
            </Link>
            <Link href="/contacto" className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-sumaq-primary transition transform hover:-translate-y-1">
              Agendar Visita 
              <span className="inline-block transition-transform group-hover:translate-x-1 ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SECCIÓN DE GARANTÍAS (Sin cambios) */}
      <section className="bg-white py-20 px-4 relative z-10">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-extrabold text-sumaq-primary mb-4">¿Por qué elegir Sumaq?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Seguridad jurídica y la mejor infraestructura garantizada.</p>
            <div className="w-24 h-1 bg-sumaq-red mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-gray-50 p-10 rounded-3xl shadow-lg border-t-4 border-sumaq-red hover:shadow-2xl transition-all duration-300 text-center group hover:-translate-y-2">
              <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm group-hover:bg-sumaq-red transition-colors">
                <FaMapMarkedAlt className="text-4xl text-sumaq-red group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-sumaq-primary mb-4">Ubicación Estratégica</h3>
              <p className="text-gray-600">Proyectos cerca de avenidas principales y zonas de alto crecimiento comercial.</p>
            </div>
            <div className="bg-gray-50 p-10 rounded-3xl shadow-lg border-t-4 border-sumaq-primary hover:shadow-2xl transition-all duration-300 text-center group hover:-translate-y-2 relative z-10 md:scale-105">
              <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm group-hover:bg-sumaq-primary transition-colors">
                <FaFileContract className="text-4xl text-sumaq-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-sumaq-primary mb-4">Título de Propiedad</h3>
              <p className="text-gray-600">Documentación en regla inscrita en SUNARP. Trato directo y seguro.</p>
            </div>
            <div className="bg-gray-50 p-10 rounded-3xl shadow-lg border-t-4 border-sumaq-red hover:shadow-2xl transition-all duration-300 text-center group hover:-translate-y-2">
              <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm group-hover:bg-sumaq-red transition-colors">
                <FaWater className="text-4xl text-sumaq-red group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-sumaq-primary mb-4">Servicios Completos</h3>
              <p className="text-gray-600">Luz, agua y desagüe garantizados para que empieces a construir de inmediato.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CTA FINAL (Sin cambios) */}
      <section className="bg-sumaq-dark py-20 px-4">
        <div className="container mx-auto max-w-4xl bg-gradient-to-r from-sumaq-primary to-sumaq-dark rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-sumaq-red opacity-20 rounded-full blur-3xl"></div>
            <div className="relative z-10 space-y-8">
                <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">¿Listo para tu terreno propio?</h2>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">Contáctanos hoy mismo y recibe asesoría personalizada.</p>
                <div className="pt-4">
                    <a href="https://wa.me/51956771321" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-[#20bd5a] transition transform hover:scale-105 shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="w-6 h-6 fill-current"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
                        Contactar al 956-771-321
                    </a>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
}