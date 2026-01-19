"use client";
import React from "react";
import Image from "next/image";

// IMPORTANTE: Asegúrate de tener estas imágenes en tu carpeta public o ajusta la ruta
// Si están en app/nosotros/img, usa el import directo como lo tenían ellos, 
// pero IDEALMENTE mueve las imágenes a /public/nosotros/ para evitar problemas.
import fotoMision from "@/app/nosotros/img/mision.png";
import fotoVision from "@/app/nosotros/img/vision.png";

export default function MisionVision() {
  return (
    <section className="w-full">
      {/* TÍTULO DE LA SECCIÓN */}
      <div className="text-center mb-16">
        <span className="text-sumaq-red font-bold tracking-widest uppercase text-sm">Nuestra Esencia</span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-sumaq-primary mt-2">Propósito y Futuro</h2>
        <div className="w-24 h-1 bg-sumaq-red mx-auto rounded-full mt-6"></div>
      </div>

      <div className="flex flex-col gap-20">
        
        {/* === TARJETA MISIÓN (Azul) === */}
        <div className="relative bg-sumaq-primary rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[500px]">
          {/* Texto */}
          <div className="flex-1 p-10 md:p-16 flex flex-col justify-center text-white relative z-10">
            <span className="opacity-50 tracking-[0.4em] uppercase text-sm font-bold mb-2">Propósito</span>
            <h3 className="text-4xl md:text-5xl font-extrabold italic mb-6">Misión</h3>
            <p className="text-xl font-light leading-relaxed text-gray-200">
              "Brindar soluciones integrales en construcción e inmobiliaria, superando las expectativas de nuestros clientes con profesionalismo y ética."
            </p>
            <div className="w-16 h-1 bg-sumaq-red mt-8 rounded-full"></div>
          </div>
          
          {/* Imagen con Marco */}
          <div className="flex-1 relative min-h-[300px] md:min-h-full bg-white/5 p-4 md:p-8">
             <div className="relative w-full h-full rounded-[2rem] overflow-hidden border-[8px] border-white shadow-lg">
                <Image 
                  src={fotoMision} 
                  alt="Misión Sumaq" 
                  fill 
                  className="object-cover hover:scale-110 transition duration-700" 
                />
             </div>
          </div>
        </div>

        {/* === TARJETA VISIÓN (Oscura - Inversa) === */}
        <div className="relative bg-sumaq-dark rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row-reverse min-h-[500px]">
          {/* Texto */}
          <div className="flex-1 p-10 md:p-16 flex flex-col justify-center text-white relative z-10 md:text-right">
             <div className="flex flex-col md:items-end">
                <span className="opacity-50 tracking-[0.4em] uppercase text-sm font-bold mb-2">Futuro</span>
                <h3 className="text-4xl md:text-5xl font-extrabold italic mb-6">Visión</h3>
                <p className="text-xl font-light leading-relaxed text-gray-200">
                "Ser la referencia líder en el mercado inmobiliario peruano, destacando por un servicio excelente y relaciones confiables."
                </p>
                <div className="w-16 h-1 bg-sumaq-red mt-8 rounded-full"></div>
             </div>
          </div>
          
          {/* Imagen con Marco */}
          <div className="flex-1 relative min-h-[300px] md:min-h-full bg-white/5 p-4 md:p-8">
             <div className="relative w-full h-full rounded-[2rem] overflow-hidden border-[8px] border-white shadow-lg">
                <Image 
                  src={fotoVision} 
                  alt="Visión Sumaq" 
                  fill 
                  className="object-cover hover:scale-110 transition duration-700" 
                />
             </div>
          </div>
        </div>

      </div>
    </section>
  );
}