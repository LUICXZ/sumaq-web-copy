"use client";
import React, { useState } from "react";
import Link from "next/link";
// CORRECCIÓN: Agregué 'FaLeaf' a los imports para evitar el error de pantalla blanca
import { 
  FaHardHat, FaDraftingCompass, FaLandmark, FaRulerCombined, 
  FaFileSignature, FaHome, FaChartLine, FaTruckLoading, FaSearchLocation, FaLeaf 
} from "react-icons/fa";

const serviciosData = [
  {
    categoria: "Ingeniería y Construcción",
    descripcion: "Ejecución técnica con precisión y estándares de seguridad.",
    items: [
      { title: "Topografía con Estación Total y GPS", icon: <FaSearchLocation />, desc: "Levantamientos topográficos precisos utilizando tecnología de vanguardia." },
      { title: "Estudio Mecánico de Suelos", icon: <FaLandmark />, desc: "Análisis detallado para garantizar la estabilidad de tu cimentación." },
      { title: "Construcción en Concreto y Drywall", icon: <FaHardHat />, desc: "Edificaciones sólidas y acabados modernos con sistema drywall." },
      { title: "Ejecución y Supervisión de Obras", icon: <FaRulerCombined />, desc: "Control de calidad y seguimiento técnico durante todo el proceso constructivo." },
      { title: "Servicios de Ploteo", icon: <FaDraftingCompass />, desc: "Impresión de planos en alta resolución para ingeniería y arquitectura." },
    ]
  },
  {
    categoria: "Arquitectura y Diseño",
    descripcion: "Transformamos ideas en espacios funcionales y estéticos.",
    items: [
      { title: "Anteproyectos y Proyectos", icon: <FaDraftingCompass />, desc: "Diseño integral de ingeniería y arquitectura desde la concepción." },
      { title: "Planos Arquitectónicos (2D y 3D)", icon: <FaHome />, desc: "Visualización detallada de tu futuro proyecto antes de construir." },
      { title: "Diseño Paisajista", icon: <FaLeaf />, desc: "Creación de áreas verdes y entornos naturales armónicos." },
      { title: "Costos y Presupuestos", icon: <FaChartLine />, desc: "Análisis financiero detallado para optimizar tu inversión." },
    ]
  },
  {
    categoria: "Gestión Inmobiliaria y Legal",
    descripcion: "Seguridad jurídica para proteger tu patrimonio.",
    items: [
      { title: "Saneamiento Físico Legal", icon: <FaFileSignature />, desc: "Regularización y titulación de predios urbanos y rurales." },
      { title: "Habilitación Urbana", icon: <FaTruckLoading />, desc: "Desarrollo de proyectos que transforman terrenos en zonas urbanas." },
      { title: "Independización y Subdivisión", icon: <FaRulerCombined />, desc: "Gestión registral para dividir o independizar unidades inmobiliarias." },
      { title: "Inscripción de Títulos", icon: <FaLandmark />, desc: "Trámites directos en SUNARP para asegurar tu propiedad." },
      { title: "Asesoría para Inversionistas", icon: <FaChartLine />, desc: "Consultoría estratégica para maximizar el retorno de inversión en bienes raíces." },
      { title: "Compra, Venta y Alquiler", icon: <FaHome />, desc: "Gestión comercial de propiedades con respaldo legal garantizado." },
    ]
  }
];

export default function ServiciosPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-sumaq-primary py-24 px-4 text-center overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
            <span className="text-sumaq-red font-bold tracking-[0.3em] uppercase text-sm animate-fade-in-down">
                Portafolio de Soluciones
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight animate-fade-in-up">
                Servicios Integrales de <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                    Ingeniería e Inmobiliaria
                </span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl font-light max-w-2xl mx-auto mt-4 animate-fade-in-up delay-100">
                Cubrimos todo el ciclo de vida de tu proyecto: desde el diseño y los trámites legales, hasta la construcción y venta.
            </p>
        </div>
      </section>

      {/* 2. TABS DE NAVEGACIÓN */}
      <section className="sticky top-20 z-40 bg-white shadow-md border-b border-gray-100">
        <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-2 md:gap-8 py-4">
                {serviciosData.map((cat, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveTab(index)}
                        className={`px-6 py-3 rounded-full text-sm md:text-base font-bold transition-all duration-300 border-2 ${
                            activeTab === index 
                            ? "bg-sumaq-primary border-sumaq-primary text-white shadow-lg scale-105" 
                            : "bg-transparent border-gray-200 text-gray-500 hover:border-sumaq-primary hover:text-sumaq-primary"
                        }`}
                    >
                        {cat.categoria}
                    </button>
                ))}
            </div>
        </div>
      </section>

      {/* 3. GRID DE SERVICIOS */}
      <section className="flex-grow py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
            
            {/* Encabezado Dinámico */}
            <div className="text-center mb-12 animate-fade-in">
                <h2 className="text-3xl font-extrabold text-sumaq-primary mb-2">
                    {serviciosData[activeTab].categoria}
                </h2>
                <p className="text-xl text-gray-600 font-light">
                    {serviciosData[activeTab].descripcion}
                </p>
                <div className="w-20 h-1 bg-sumaq-red mx-auto rounded-full mt-4"></div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {serviciosData[activeTab].items.map((item, i) => (
                    <div 
                        key={i} 
                        className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group cursor-default"
                    >
                        <div className="w-14 h-14 bg-sumaq-primary/5 rounded-2xl flex items-center justify-center text-2xl text-sumaq-primary mb-6 group-hover:bg-sumaq-red group-hover:text-white transition-colors duration-300">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-sumaq-primary transition-colors">
                            {item.title}
                        </h3>
                        <p className="text-gray-500 font-light leading-relaxed text-sm">
                            {item.desc}
                        </p>
                    </div>
                ))}
            </div>

        </div>
      </section>

      {/* 4. CTA FINAL */}
      <section className="bg-sumaq-dark py-16 px-4 border-t border-white/10">
        <div className="container mx-auto text-center max-w-3xl space-y-8">
            <h2 className="text-3xl font-bold text-white">¿Necesitas una cotización personalizada?</h2>
            <p className="text-gray-400">Nuestro equipo técnico está listo para evaluar tu requerimiento sin compromiso.</p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
                
                {/* BOTÓN 1: Cotizar (Lleva al Formulario Web) */}
                <Link 
                    href="/contacto" 
                    className="bg-sumaq-red text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition shadow-lg shadow-sumaq-red/30 flex items-center justify-center gap-2"
                >
                    Cotizar servicio
                </Link>

                {/* BOTÓN 2: Enviar Correo (Actualizado) */}
                <a 
                    href="mailto:Sumaqprojectseirl@gmail.com?subject=Consulta%20desde%20Web%20-%20Solicitud%20de%20Cotización"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-sumaq-dark transition flex items-center justify-center gap-2"
                >
                    <span className="text-xl">✉️</span> Enviar Correo
                </a>
                
            </div>
        </div>
      </section>

    </main>
  );
}