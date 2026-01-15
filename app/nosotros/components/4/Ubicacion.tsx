"use client";
import React from "react";
import { motion } from "framer-motion";
import "@/app/nosotros/css/style.css";

export default function Ubicacion() {
  return (
    <section className="w-full bg-white py-16 flex justify-center">
      <div className="w-[70%] px-6 md:px-8">
        {/* TÍTULO DE SECCIÓN (Estilo Misión/Visión) */}
        <div className="flex flex-col items-center mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase">
            Visítanos en <span className="text-red-600">Sede</span>
          </h2>
          <div className="w-24 h-1.5 bg-red-600 mt-6 rounded-full" />
        </div>

        {/* TARJETA MAESTRA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="ubicacion-card-master"
        >
          {/* LADO IZQUIERDO: INFORMACIÓN */}
          <div className="info-panel">
            <span className="ubicacion-label">Contacto</span>
            <h3 className="ubicacion-title italic uppercase">
              Puedes Encontrarnos <br />
              <span className="text-white/60">en</span>
            </h3>

            <div className="space-y-8 mt-4">
              <div className="border-l-2 border-white/20 pl-6">
                <span className="block text-[10px] uppercase tracking-widest text-red-500 mb-2 font-bold">
                  Dirección
                </span>
                <p className="text-xl md:text-2xl font-light opacity-90 leading-relaxed">
                  Av. Principal 123, <br />
                  San Isidro, Lima, Perú
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs tracking-widest uppercase font-bold text-white/40">
                <span>Lunes — Sábado</span>
                <div className="w-2 h-2 bg-red-600 rounded-full" />
                <span>9AM — 6PM</span>
              </div>
            </div>

            {/* BOTÓN ESTILO CONTACTO DE LA IMAGEN */}
            <button className="mt-12 flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] hover:text-red-500 transition-colors">
              Contacto <span className="text-red-600 text-lg">▸</span>
            </button>
          </div>

          {/* LADO DERECHO: MAPA */}
          <div className="map-panel">
            <iframe
              title="Mapa Sede Sumaq"
              className="map-iframe-clean"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15605.151740925725!2d-77.0365256!3d-12.09327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c869df9168b5%3A0x6a0c0e70417b189a!2sSan%20Isidro!5e0!3m2!1ses-419!2spe!4v1700000000000!5m2!1ses-419!2spe"
              allowFullScreen
              loading="lazy"
            />
            {/* Gradiente sutil para integrar el mapa */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_rgba(0,0,0,0.1)]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
