"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import imgProyecto1 from "@/app/nosotros/img/mision.png"; 
import imgProyecto2 from "@/app/nosotros/img/vision.png"; 

export default function Trayectoria() {
  const hitos = [
    {
      year: "2020",
      title: "EL INICIO: EL OLIVAR",
      desc: "Nace Sumaq con nuestro primer condominio campestre en Cañete, priorizando áreas verdes y sostenibilidad.",
      img: imgProyecto1,
    },
    {
      year: "2023",
      title: "EXPANSIÓN: SUMAQ LUXURY",
      desc: "Elevamos el estándar con acabados de alta gama y gestión de proyectos integrales en Lima.",
      img: imgProyecto2,
    },
  ];

  return (
    <section className="w-full relative">
       {/* LÍNEA CENTRAL CONECTORA (NUEVO) */}
       <div className="absolute left-1/2 transform -translate-x-1/2 top-20 bottom-0 w-1 bg-gray-200 hidden md:block"></div>

       <div className="flex flex-col items-center mb-24 relative z-10">
          <h2 className="text-4xl font-extrabold text-sumaq-primary uppercase tracking-tight bg-white px-6">
            Nuestra <span className="text-sumaq-red">Historia</span>
          </h2>
       </div>

       <div className="flex flex-col gap-0 md:gap-24">
          {hitos.map((item, i) => (
            <div key={i} className={`flex flex-col md:flex-row items-center gap-10 md:gap-0 w-full relative mb-16 md:mb-0`}>
              
              {/* PUNTO CENTRAL (BOLITA) */}
              <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-sumaq-red rounded-full border-4 border-white shadow-lg z-20 items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>

              {/* LADO IZQUIERDO */}
              <div className={`w-full md:w-1/2 px-4 md:px-16 ${i % 2 === 0 ? "text-left md:text-right order-1" : "text-left order-1 md:order-3"}`}>
                 <div className="space-y-4">
                     <span className="text-6xl font-black text-gray-100 absolute -top-10 z-0 select-none opacity-50 transform scale-150">
                        {item.year}
                     </span>
                     <div className="relative z-10">
                        <span className="text-sumaq-red font-bold tracking-widest block mb-1">{item.year}</span>
                        <h3 className="text-2xl md:text-3xl font-extrabold text-sumaq-primary uppercase italic mb-4">{item.title}</h3>
                        <p className="text-lg text-gray-600 font-light leading-relaxed">
                          {item.desc}
                        </p>
                     </div>
                 </div>
              </div>

              {/* LADO DERECHO (IMAGEN) */}
              <div className={`w-full md:w-1/2 px-4 md:px-16 ${i % 2 === 0 ? "order-2 md:order-3" : "order-2 md:order-1"}`}>
                 <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-105 transition duration-500"
                 >
                    <Image src={item.img} alt={item.title} fill className="object-cover" />
                 </motion.div>
              </div>

            </div>
          ))}
       </div>
    </section>
  );
}