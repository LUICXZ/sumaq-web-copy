"use client";
import Image from "next/image";
import imgHeroPrincipal from "@/app/nosotros/img/tu-hero.png";

export default function Hero() {
  return (
    <section className="relative h-[60vh] w-full flex flex-col items-center justify-center overflow-hidden bg-sumaq-dark mb-8">
      
      {/* 1. IMAGEN DE FONDO */}
      <Image
        src={imgHeroPrincipal}
        alt="Equipo Sumaq"
        fill

        priority
        className="object-cover opacity-40" // Más oscuro para que el texto blanco resalte
      />

      {/* 2. CONTENIDO DE TEXTO (NUEVO) */}
      <div className="relative z-20 text-center px-4 max-w-4xl space-y-4 animate-fade-in-up">
        <span className="text-sumaq-red font-bold tracking-[0.3em] uppercase text-sm md:text-base">
          Sobre Nosotros
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
          Más que construcciones, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
            creamos legado.
          </span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl font-light max-w-2xl mx-auto mt-4">
          Un equipo multidisciplinario comprometido con la seguridad jurídica y el desarrollo urbano ordenado en Cañete.
        </p>
      </div>

    </section>
  );
}