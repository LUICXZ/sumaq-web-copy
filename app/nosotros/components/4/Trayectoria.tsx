"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

// Importa tus imágenes reales
import imgProyecto1 from "@/app/nosotros/img/mision.png";
import imgProyecto2 from "@/app/nosotros/img/vision.png";

export default function Trayectoria() {
  const hitos = [
    {
      year: "2020",
      title: "EL OLIVAR",
      desc: "Condominio campestre y ecológico en Cañete, marcando nuestro inicio en proyectos sostenibles.",
      img: imgProyecto1,
    },
    {
      year: "2022",
      title: "SUMAQ LUXURY",
      desc: "Lanzamiento de nuestra línea premium de departamentos con acabados de alta gama en Lima.",
      img: imgProyecto2,
    },
  ];

  return (
    <section className="w-full bg-white py-16 flex justify-center antialiased">
      <div className="w-full max-w-[1100px] px-6 md:px-12 flex flex-col gap-24">
        {/* TÍTULO SECCIÓN */}
        <div className="flex flex-col items-center mb-4">
          <h2 className="text-center text-3xl md:text-4xl font-black uppercase italic tracking-tighter">
            Nuestra <span className="text-red-600">Trayectoria</span>
          </h2>
          <div className="w-16 h-1 bg-red-600 mt-4 rounded-full" />
        </div>

        {/* LISTA DE HITOS */}
        {hitos.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex flex-col ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            } items-start justify-between gap-10 md:gap-16`}
          >
            {/* LADO TEXTO: Ajustado al estilo editorial */}
            <div className="w-full md:w-1/2 pt-4">
              <span className="text-neutral-400 font-bold text-sm block mb-1 tracking-widest">
                {item.year}
              </span>
              <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-neutral-900 mb-6">
                {item.title}
              </h3>

              <div className="relative border-l-2 border-red-600 pl-6">
                <p className="nosotros-text-p text-lg font-light italic text-neutral-600 leading-snug">
                  &quot;{item.desc}&quot;
                </p>
              </div>
            </div>

            {/* LADO IMAGEN: Aumentada para mantener consistencia con Misión */}
            <div className="w-full md:w-[350px] flex justify-center">
              <div className="relative w-full aspect-[5/2] bg-neutral-50 rounded-[2.5rem] p-3 border border-neutral-100 shadow-sm overflow-hidden group">
                <div className="relative w-full h-full overflow-hidden rounded-[2rem]">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="350px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
