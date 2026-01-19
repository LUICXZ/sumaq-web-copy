"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Ubicacion() {
  return (
    <section className="w-full pb-20">
      
      <div className="flex flex-col items-center mb-16 text-center">
         <h2 className="text-4xl font-extrabold text-sumaq-primary uppercase">
            Visítanos en <span className="text-sumaq-red">Sede</span>
         </h2>
         <div className="w-20 h-1.5 bg-sumaq-red mt-4 rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-sumaq-primary rounded-[3rem] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 min-h-[500px]"
      >
         {/* INFO IZQUIERDA */}
         <div className="p-10 md:p-16 flex flex-col justify-center text-white relative">
            {/* Decoración lateral roja */}
            <div className="absolute left-0 top-20 bottom-20 w-2 bg-sumaq-red rounded-r-lg"></div>

            <span className="tracking-[0.3em] uppercase text-xs text-white/60 mb-4 font-bold">Contacto</span>
            <h3 className="text-4xl md:text-5xl font-extrabold italic mb-8 leading-tight">
               Puedes encontrarnos <br/> <span className="text-sumaq-red">en</span>
            </h3>

            <div className="space-y-6 pl-6 border-l border-white/10">
               <div>
                  <p className="text-xs uppercase text-sumaq-red font-bold tracking-widest mb-1">Dirección</p>
                  <p className="text-xl font-light">Av. Alfonso Ugarte 301, <br/> San Vicente, Cañete, Perú</p>
               </div>
               <div>
                  <p className="text-xs uppercase text-sumaq-red font-bold tracking-widest mb-1">Horario</p>
                  <p className="text-xl font-light">Lunes - Sábado <br/> 9:00 AM - 6:00 PM</p>
               </div>
            </div>

            <a href="/contacto" className="mt-12 inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest hover:text-sumaq-red transition">
               Ir a Contacto <span>→</span>
            </a>
         </div>

         {/* MAPA DERECHA */}
         <div className="relative bg-gray-200 min-h-[400px]">
            <iframe
              title="Mapa Sede Sumaq"
              className="w-full h-full absolute inset-0 grayscale hover:grayscale-0 transition duration-700"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d292.5495283613482!2d-76.38748029767206!3d-13.07871591978482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x910ff99801167c1b%3A0x125bacb1d71bccbf!2sSUMAQ%20PROJECTS!5e1!3m2!1ses!2spe!4v1768720163739!5m2!1ses!2spe"
              allowFullScreen
              loading="lazy"
            />
         </div>
      </motion.div>
    </section>
  );
}