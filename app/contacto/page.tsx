"use client";
import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaSpinner,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    Nombre: "",
    Celular: "",
    Provincia: "",
    Distrito: "",
    Servicio: "",
    Presupuesto: "A evaluar",
    Mensaje: "",
  });

  // Estado para capturar mensajes de error
  const [errors, setErrors] = useState({
    Nombre: "",
    Celular: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbzlK4zhxaED1iHxPE8AZMJ6_tVj6zkGxJ4iB1-hlWbYSJjTYaXiUUs2lhy6DJbjQSFH/exec";

  // --- LÓGICA DE VALIDACIÓN EN TIEMPO REAL ---
  const validateField = (name: string, value: string) => {
    let errorMsg = "";

    if (name === "Nombre") {
      // Regla: Solo letras (incluye tildes y ñ)
      const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/;
      if (!nameRegex.test(value)) {
        errorMsg = "Dato no válido: Solo se permiten letras";
      }
    }

  if (name === "Celular") {
    if (value.length > 0) {
      if (value[0] !== "9") {
        errorMsg = "Número no válido: Debe comenzar con 9";
      } else if (!/^\d+$/.test(value)) {
        errorMsg = "Número no válido: Solo se permiten dígitos";
      } else if (value.length !== 9) {
        // Nueva regla: Longitud exacta
        errorMsg = "Número no válido: Debe tener exactamente 9 dígitos";
      }
    }
  }

    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;

    // Actualizar datos
    setFormData({ ...formData, [name]: value });

    // Ejecutar validación
    validateField(name, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Bloquear envío si hay errores activos
    if (errors.Nombre || errors.Celular) {
      alert("Por favor, corrija los errores en el formulario antes de enviar.");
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
      window.open(`https://wa.me/51956771321?text=${text}`, "_blank");

      setFormData({
        Nombre: "",
        Celular: "",
        Provincia: "",
        Distrito: "",
        Servicio: "",
        Presupuesto: "A evaluar",
        Mensaje: "",
      });
    } catch (error) {
      console.error("Error crítico", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      {/* Estilos CSS específicos para los errores */}
      <style jsx>{`
        .error-message {
          color: #e53e3e;
          font-size: 0.75rem;
          margin-top: 0.25rem;
          font-weight: 500;
          display: block;
          transition: all 0.2s ease;
        }
        .input-error {
          border-color: #e53e3e !important;
          focus-ring: none;
        }
      `}</style>

      {/* ENCABEZADO */}
      <section className="bg-sumaq-primary py-16 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Contáctanos
        </h1>
        <p className="text-xl font-light text-gray-300">
          Estamos listos para asesorarte en tu próximo proyecto
        </p>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* COLUMNA IZQUIERDA */}
          <div className="w-full lg:w-2/5 bg-sumaq-dark p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-sumaq-red opacity-20 rounded-full blur-3xl"></div>
            <div>
              <h3 className="text-2xl font-bold mb-8 text-sumaq-red uppercase tracking-widest">
                Información
              </h3>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <FaMapMarkerAlt className="text-2xl text-sumaq-red mt-1" />
                  <div>
                    <p className="font-bold uppercase text-sm text-gray-400">
                      Sede Central
                    </p>
                    <p className="text-lg leading-relaxed">
                      Av. Alfonso Ugarte 301, San Vicente
                      <br />
                      Cañete, Lima - Perú
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <FaPhoneAlt className="text-2xl text-sumaq-red mt-1" />
                  <div>
                    <p className="font-bold uppercase text-sm text-gray-400">
                      Central Telefónica
                    </p>
                    <p className="text-lg leading-relaxed">+51 956 771 321</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <FaClock className="text-2xl text-sumaq-red mt-1" />
                  <div>
                    <p className="font-bold uppercase text-sm text-gray-400">
                      Horario de Atención
                    </p>
                    <p className="text-lg">Lun - Sab: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 relative z-10">
              <p className="mb-4 text-gray-400 font-medium uppercase tracking-wider text-sm">
                Síguenos en redes:
              </p>
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/Sumaqprojects.pe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#1877F2] transition-all duration-300 hover:scale-110"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://www.instagram.com/sumaq_projects/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] transition-all duration-300 hover:scale-110"
                >
                  <FaInstagram />
                </a>
                <a
                  href={`https://wa.me/51956771321`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#25D366] transition-all duration-300 hover:scale-110"
                >
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: FORMULARIO */}
          <div className="w-full lg:w-3/5 p-10 md:p-14">
            <h3 className="text-3xl font-bold text-sumaq-primary mb-2">
              Envíanos una solicitud
            </h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Completa tus datos para contactarte vía WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* CAMPO NOMBRE */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    name="Nombre"
                    required
                    value={formData.Nombre}
                    onChange={handleChange}
                    placeholder="Ej: Juan Pérez"
                    className={`w-full px-4 py-3 rounded-lg bg-gray-50 border focus:bg-white focus:outline-none transition ${errors.Nombre ? "border-red-500" : "border-gray-200 focus:border-sumaq-red"}`}
                  />
                  {errors.Nombre && (
                    <span className="error-message">{errors.Nombre}</span>
                  )}
                </div>

                {/* CAMPO CELULAR */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Celular (con WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    name="Celular"
                    required
                    value={formData.Celular}
                    onChange={handleChange}
                    placeholder="Ej: 999 888 777"
                    className={`w-full px-4 py-3 rounded-lg bg-gray-50 border focus:bg-white focus:outline-none transition ${errors.Celular ? "border-red-500" : "border-gray-200 focus:border-sumaq-red"}`}
                  />
                  {errors.Celular && (
                    <span className="error-message">{errors.Celular}</span>
                  )}
                </div>
              </div>

              {/* RESTO DE CAMPOS (Provincia, Distrito, Servicio...) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Provincia *
                  </label>
                  <input
                    type="text"
                    name="Provincia"
                    required
                    value={formData.Provincia}
                    onChange={handleChange}
                    placeholder="Ej: Cañete"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-sumaq-red focus:outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Distrito *
                  </label>
                  <input
                    type="text"
                    name="Distrito"
                    required
                    value={formData.Distrito}
                    onChange={handleChange}
                    placeholder="Ej: Imperial"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-sumaq-red focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Servicio de Interés *
                  </label>
                  <select
                    name="Servicio"
                    required
                    value={formData.Servicio}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-sumaq-red focus:outline-none"
                  >
                    <option value="" disabled>
                      Selecciona una opción
                    </option>
                    <option value="Topografía y GPS">Topografía y GPS</option>
                    <option value="Saneamiento Físico Legal">
                      Saneamiento Físico Legal
                    </option>
                    <option value="Construcción">Construcción</option>
                    <option value="Otros">Otros</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    Presupuesto Aprox.
                  </label>
                  <select
                    name="Presupuesto"
                    value={formData.Presupuesto}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-sumaq-red focus:outline-none"
                  >
                    <option value="A evaluar">A evaluar</option>
                    <option value="Menos de S/ 5,000">Menos de S/ 5,000</option>
                    <option value="Más de S/ 20,000">Más de S/ 20,000</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">
                  Detalles Adicionales
                </label>
                <textarea
                  name="Mensaje"
                  rows={3}
                  value={formData.Mensaje}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-sumaq-red focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full text-white font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 text-lg ${isSubmitting ? "bg-gray-400" : "bg-sumaq-primary hover:bg-sumaq-dark"}`}
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin" /> Procesando...
                  </>
                ) : (
                  <>
                    <FaWhatsapp /> Enviar Solicitud
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
