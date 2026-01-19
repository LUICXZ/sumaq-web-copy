"use client";
import React from "react";
import { FaShieldAlt, FaBalanceScale, FaHandshake } from "react-icons/fa";

export default function Valores() {
  const valores = [
    {
      icon: <FaShieldAlt className="text-4xl text-white" />,
      title: "Seguridad",
      desc: "Garantizamos operaciones transparentes y construcciones sismorresistentes."
    },
    {
      icon: <FaBalanceScale className="text-4xl text-white" />,
      title: "Legalidad",
      desc: "Todos nuestros proyectos cuentan con habilitación urbana y documentación en regla."
    },
    {
      icon: <FaHandshake className="text-4xl text-white" />,
      title: "Compromiso",
      desc: "Acompañamos al cliente desde la primera visita hasta la entrega del título."
    }
  ];

  return (
    <section className="w-full bg-sumaq-primary py-20 rounded-[3rem] my-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-16">
          Pilares que <span className="text-sumaq-red">Nos Definen</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {valores.map((val, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mb-6 border border-white/20 group-hover:bg-sumaq-red group-hover:scale-110 transition duration-300 shadow-lg">
                {val.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wider">{val.title}</h3>
              <p className="text-gray-300 font-light max-w-xs leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}