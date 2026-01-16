"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import "@/app/nosotros/css/mision.css"; // Asegúrate de importar el CSS anterior

import fotoMision from "@/app/nosotros/img/mision.png";
import fotoVision from "@/app/nosotros/img/vision.png";

export default function MisionVision() {
  return (
    <section className="w-full bg-white py-20 antialiased">
      <div className="max-w-xs mx-auto px-12 md:px-16 space-y-24 mt-18">
        {/* ================= MISIÓN ================= */}
        <div className="card-sumaq-container mision-bg w-[70%] mx-auto px-4 my-8">
          {/* TEXTO */}
          <div className="info-sumaq-panel">
            <div className="space-y-6">
              <span className="text-white/50 text-xs tracking-[0.5em] uppercase font-bold">
                Propósito
              </span>

              <div className="space-y-4 px-6">
                <div className="w-3 h-1 bg-red-600 rounded-full mx-auto" />
                <h2 className="text-5xl md:text-6xl font-black italic text-white tracking-tighter">
                  Misión
                </h2>
              </div>

              <p className="text-white/80 italic font-light text-xl leading-relaxed max-w-md">
                “Brindar soluciones integrales en construcción e inmobiliaria,
                superando las expectativas de nuestros clientes con
                profesionalismo y ética.”
              </p>

              <div className="pt-6"></div>
            </div>
          </div>

          {/* IMAGEN CON MARCO BLANCO */}
          <div className="image-sumaq-frame">
            <div className="image-inner-wrapper">
              <Image
                src={fotoMision}
                alt="Misión Sumaq"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-110"
              />
            </div>
          </div>
        </div>

        {/* ================= VISIÓN (Inverso) ================= */}
        <div className="card-sumaq-container vision-bg md:flex-row-reverse w-[70%] mx-auto px-4 my-8">
          {/* TEXTO */}
          <div className="info-sumaq-panel text-left md:text-right md:items-end">
            <div className="space-y-6 flex flex-col md:items-end">
              <span className="text-white/50 text-xs tracking-[0.5em] uppercase font-bold">
                Futuro
              </span>

              <div className="space-y-4 flex flex-col md:items-end px-6">
                <div className="w-8 h-1 bg-red-600 rounded-full mx-auto md:mx-0" />
                <h2 className="text-5xl md:text-6xl font-black italic text-white tracking-tighter">
                  Visión
                </h2>
              </div>

              <p className="text-white/80 italic font-light text-xl leading-relaxed max-w-md">
                “Ser la referencia líder en el mercado inmobiliario peruano,
                destacando por un servicio excelente y relaciones confiables.”
              </p>

              <div className="pt-6"></div>
            </div>
          </div>

          {/* IMAGEN CON MARCO BLANCO */}
          <div className="image-sumaq-frame">
            <div className="image-inner-wrapper">
              <Image
                src={fotoVision}
                alt="Visión Sumaq"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-110"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
