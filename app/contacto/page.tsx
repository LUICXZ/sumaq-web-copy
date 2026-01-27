"use client";
import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp, FaSpinner, FaFacebookF, FaInstagram } from "react-icons/fa";

export default function ContactoPage() {
  // 1. ESTADO DEL FORMULARIO
  const [formData, setFormData] = useState({
    Nombre: "",
    Celular: "9", // <--- CAMBIO 1: El celular ya nace empezando con 9
    Provincia: "", 
    Distrito: "",  
    Servicio: "",  
    Presupuesto: "A evaluar",
    Mensaje: ""
  });

  // 2. ESTADO PARA ERRORES
  const [errors, setErrors] = useState({
    Nombre: "",
    Celular: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // URL DE GOOGLE SCRIPT
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzlK4zhxaED1iHxPE8AZMJ6_tVj6zkGxJ4iB1-hlWbYSJjTYaXiUUs2lhy6DJbjQSFH/exec"; 

  // 3. MANEJADOR DE CAMBIOS CON VALIDACIÓN ESTRICTA
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    let { name, value } = e.target;

    // --- VALIDACIÓN PARA EL NOMBRE ---
    if (name === "Nombre") {
      const soloLetras = /^[a-zA-Z\u00C0-\u00FF\s]*$/;
      
      if (!soloLetras.test(value)) {
        setErrors((prev) => ({ ...prev, Nombre: "Solo se permiten letras en el nombre" }));
        return; 
      } else {
        setErrors((prev) => ({ ...prev, Nombre: "" }));
      }
    }

    // --- VALIDACIÓN PARA EL CELULAR (LÓGICA MEJORADA) ---
    if (name === "Celular") {
      const soloNumeros = /^\d*$/;

      // 1. Si intenta escribir algo que NO es número, lo ignoramos
      if (!soloNumeros.test(value)) return;

      // 2. REGLA DE ORO: Siempre debe empezar con 9
      // Si el usuario borra todo o intenta cambiar el primer dígito, lo forzamos a "9"
      if (value === "" || value.charAt(0) !== '9') {
          value = "9"; // Restauramos el 9 inmediatamente
      }

      // 3. Longitud máxima 9
      if (value.length > 9) return;

      // 4. Advertencias
      if (value.length < 9) {
         setErrors((prev) => ({ ...prev, Celular: "Faltan dígitos (El número debe tener 9)" }));
      } else {
         setErrors((prev) => ({ ...prev, Celular: "" }));
      }
    }

    // Actualizamos el estado
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 4. VALIDACIÓN FINAL ANTES DE ENVIAR
    if (formData.Celular.length !== 9) {
        setErrors((prev) => ({ ...prev, Celular: "¡El celular está incompleto!" }));
        return; 
    }

    setIsSubmitting(true);

    const form = new FormData();
    form.append("Fecha", new Date().toLocaleString());
    form.append("Nombre", formData.Nombre);
    form.append("Celular", formData.Celular);
    form.append("Provincia", formData.Provincia);
    form.append("Distrito", formData.Distrito);
    form.append("Servicio", formData.Servicio);
    form.append("Presupuesto", formData.Presupuesto);
    form.append("Mensaje", formData.Mensaje);

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", 
        body: form,
      });

      const text = `Hola Sumaq, nuevo contacto desde la web.%0A%0A👤 *Nombre:* ${formData.Nombre}%0A📱 *Celular:* ${formData.Celular}%0A📍 *Ubicación:* ${formData.Distrito}, ${formData.Provincia}%0A%0A🛠 *Interés:* ${formData.Servicio}%0A💰 *Presupuesto:* ${formData.Presupuesto}%0A💬 *Mensaje:* ${formData.Mensaje || "Sin mensaje adicional"}`;
      
      window.open(`https://wa.me/51956771321?text=${text}`, '_blank');
      
      // Limpiar formulario (Reiniciamos Celular a "9")
      setFormData({
        Nombre: "", Celular: "9", Provincia: "", Distrito: "", Servicio: "", Presupuesto: "A evaluar", Mensaje: ""
      });
      setErrors({ Nombre: "", Celular: "" });

    } catch (error) {
      console.error("Error crítico", error);
      alert("Error de conexión. Te redirigimos al WhatsApp.");
      const text = `Hola Sumaq. Mi nombre es *${formData.Nombre}* y estoy interesado en *${formData.Servicio}*.`;
      window.open(`https://wa.me/51956771321?text=${text}`, '_blank');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* ENCABEZADO */}
      <section className="bg-sumaq-primary py-16 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 animate-fade-in-up">Contáctanos</h1>
        <p className="text-xl font-light text-gray-300">Estamos listos para asesorarte en tu próximo proyecto</p>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
            
            {/* === COLUMNA IZQUIERDA: DATOS === */}
            <div className="w-full lg:w-2/5 bg-sumaq-dark p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-sumaq-red opacity-20 rounded-full blur-3xl"></div>
                
                <div>
                    <h3 className="text-2xl font-bold mb-8 text-sumaq-red uppercase tracking-widest">Información</h3>
                    
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <FaMapMarkerAlt className="text-2xl text-sumaq-red mt-1" />
                            <div>
                                <p className="font-bold uppercase text-sm text-gray-400">Sede Central</p>
                                <p className="text-lg leading-relaxed">Av. Alfonso Ugarte 301, San Vicente<br/>Cañete, Lima - Perú</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <FaPhoneAlt className="text-2xl text-sumaq-red mt-1" />
                            <div>
                                <p className="font-bold uppercase text-sm text-gray-400">Central Telefónica</p>
                                <p className="text-lg leading-relaxed">+51 956 771 321</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <FaClock className="text-2xl text-sumaq-red mt-1" />
                            <div>
                                <p className="font-bold uppercase text-sm text-gray-400">Horario de Atención</p>
                                <p className="text-lg">Lun - Sab: 8:00 AM - 6:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* REDES SOCIALES */}
                <div className="mt-12 relative z-10">
                    <p className="mb-4 text-gray-400 font-medium uppercase tracking-wider text-sm">Síguenos en redes:</p>
                    <div className="flex gap-4">
                        <a href="https://www.facebook.com/Sumaqprojects.pe" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#1877F2] transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-pointer group">
                            <FaFacebookF className="text-xl group-hover:text-white transition-colors" />
                        </a>
                        <a href="https://www.instagram.com/sumaq_projects/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-pointer group">
                            <FaInstagram className="text-2xl group-hover:text-white transition-colors" />
                        </a>
                         <a href="https://wa.me/51956771321" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#25D366] transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-pointer group">
                            <FaWhatsapp className="text-2xl group-hover:text-white transition-colors" />
                        </a>
                    </div>
                </div>
            </div>

            {/* === COLUMNA DERECHA: FORMULARIO === */}
            <div className="w-full lg:w-3/5 p-10 md:p-14">
                <h3 className="text-3xl font-bold text-sumaq-primary mb-2">Envíanos una solicitud</h3>
                <p className="text-gray-500 mb-8 leading-relaxed">Completa tus datos y el detalle de tu requerimiento. Nuestro equipo técnico analizará la información y te contactará vía WhatsApp.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Fila 1: Nombre y Celular */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Nombre Completo *</label>
                            <input 
                                type="text" name="Nombre" required value={formData.Nombre} onChange={handleChange} placeholder="Ej: Juan Pérez"
                                className={`w-full px-4 py-3 rounded-lg bg-gray-50 border focus:bg-white focus:outline-none transition ${errors.Nombre ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-sumaq-red'}`}
                            />
                            {errors.Nombre && <p className="text-red-500 text-xs font-bold animate-pulse">{errors.Nombre}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Celular (con WhatsApp) *</label>
                            <input 
                                type="tel" name="Celular" required value={formData.Celular} onChange={handleChange} 
                                // Placeholder eliminado visualmente porque el valor '9' ya estará escrito
                                className={`w-full px-4 py-3 rounded-lg bg-gray-50 border focus:bg-white focus:outline-none transition font-medium ${errors.Celular ? 'border-red-500 focus:border-red-500 text-red-600' : 'border-gray-200 focus:border-sumaq-red text-gray-800'}`}
                            />
                            {errors.Celular && <p className="text-red-500 text-xs font-bold animate-pulse">{errors.Celular}</p>}
                        </div>
                    </div>

                     {/* Fila 2: Provincia y Distrito */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Provincia *</label>
                            <input 
                                type="text" name="Provincia" required value={formData.Provincia} onChange={handleChange} placeholder="Ej: Cañete"
                                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-sumaq-red focus:bg-white focus:outline-none transition"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Distrito *</label>
                            <input 
                                type="text" name="Distrito" required value={formData.Distrito} onChange={handleChange} placeholder="Ej: Imperial"
                                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-sumaq-red focus:bg-white focus:outline-none transition"
                            />
                        </div>
                    </div>

                    {/* Fila 3: Servicio y Presupuesto */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Servicio de Interés *</label>
                            <select 
                                name="Servicio" required value={formData.Servicio} onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-sumaq-red focus:bg-white focus:outline-none transition text-gray-700"
                            >
                                <option value="" disabled>Selecciona una opción</option>
                                <optgroup label="🏡 Venta y Alquiler">
                                    <option value="Compra de Lotes">Compra de Lotes</option>
                                    <option value="Alquiler/Venta de Propiedades">Alquiler/Venta de Propiedades</option>
                                    <option value="Asesoría para Inversionistas">Asesoría para Inversionistas</option>
                                </optgroup>
                                <optgroup label="👷 Ingeniería y Construcción">
                                    <option value="Topografía y GPS">Topografía y GPS</option>
                                    <option value="Mecánica de Suelos">Mecánica de Suelos</option>
                                    <option value="Construcción (Obra Civil/Drywall)">Construcción (Obra Civil/Drywall)</option>
                                    <option value="Supervisión de Obras">Supervisión de Obras</option>
                                </optgroup>
                                <optgroup label="📐 Arquitectura y Diseño">
                                    <option value="Diseño de Planos (2D/3D)">Diseño de Planos (2D/3D)</option>
                                    <option value="Anteproyectos">Anteproyectos</option>
                                    <option value="Costos y Presupuestos">Costos y Presupuestos</option>
                                </optgroup>
                                <optgroup label="⚖️ Gestión Legal">
                                    <option value="Saneamiento Físico Legal">Saneamiento Físico Legal</option>
                                    <option value="Habilitación Urbana">Habilitación Urbana</option>
                                    <option value="Independización y Subdivisión">Independización y Subdivisión</option>
                                </optgroup>
                                <option value="Otros">Otros / Consulta General</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Presupuesto Aprox.</label>
                            <select 
                                name="Presupuesto" value={formData.Presupuesto} onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-sumaq-red focus:bg-white focus:outline-none transition text-gray-700"
                            >
                                <option value="A evaluar">A evaluar</option>
                                <option value="Menos de S/ 5,000">Menos de S/ 5,000</option>
                                <option value="S/ 5,000 - S/ 20,000">S/ 5,000 - S/ 20,000</option>
                                <option value="Más de S/ 20,000">Más de S/ 20,000</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Detalles Adicionales (Opcional)</label>
                        <textarea 
                            name="Mensaje" rows={3} value={formData.Mensaje} onChange={handleChange} placeholder="Cuéntanos más sobre tu requerimiento..."
                            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-sumaq-red focus:bg-white focus:outline-none transition"
                        ></textarea>
                    </div>

                    {/* BOTÓN DE ENVIAR */}
                    <button 
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full text-white font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-xl active:scale-95 flex items-center justify-center gap-3 text-lg ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-sumaq-primary hover:bg-sumaq-dark'}`}
                    >
                        {isSubmitting ? (
                            <>
                                <FaSpinner className="animate-spin text-xl" />
                                Procesando...
                            </>
                        ) : (
                            <>
                                <FaWhatsapp className="text-2xl" />
                                Enviar Solicitud
                            </>
                        )}
                    </button>
                    <p className="text-center text-gray-400 text-sm">Al enviar, serás redirigido a WhatsApp para continuar la atención.</p>
                </form>
            </div>

        </div>
      </section>

      {/* MAPA */}
      <section className="h-[450px] w-full bg-gray-200 relative grayscale hover:grayscale-0 transition duration-700 border-t border-white/20">
        <iframe 
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d292.54948922354924!2d-76.38746072271918!3d-13.078748914203015!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x910ff99801167c1b%3A0x125bacb1d71bccbf!2sSUMAQ%20PROJECTS!5e1!3m2!1ses-419!2spe!4v1768801357225!5m2!1ses-419!2spe" 
            width="100%"
            height="100%" 
            style={{border:0}} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa de Ubicación Sumaq Projects"
        ></iframe>
      </section>

    </main>
  );
}