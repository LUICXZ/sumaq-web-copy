import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube, FaWhatsapp, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-sumaq-dark text-gray-300 pt-16 pb-8 border-t border-gray-800 font-light">
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* 1. IDENTIDAD DE MARCA */}
          <div className="space-y-4">
            <div className="flex flex-col leading-none mb-4">
                <span className="text-2xl font-extrabold text-white tracking-wide">SUMAQ</span>
                <span className="text-xs font-light tracking-[0.3em] text-sumaq-red">projects</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Expertos en desarrollo inmobiliario y venta de lotes. 
              Construimos el futuro que tu familia merece con seguridad legal y la mejor infraestructura.
            </p>
          </div>

          {/* 2. ENLACES RÁPIDOS */}
          <div>
            <h3 className="text-white font-bold mb-6 border-l-4 border-sumaq-red pl-3 uppercase text-sm tracking-wider">
              Navegación
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-sumaq-red hover:pl-2 transition-all">Inicio</Link></li>
              <li><Link href="/nosotros" className="hover:text-sumaq-red hover:pl-2 transition-all">Nosotros</Link></li>
              <li><Link href="/proyectos" className="hover:text-sumaq-red hover:pl-2 transition-all">Proyectos Disponibles</Link></li>
              <li><Link href="/contacto" className="hover:text-sumaq-red hover:pl-2 transition-all">Agendar Visita</Link></li>
            </ul>
          </div>

          {/* 3. CONTACTO DIRECTO */}
          <div>
            <h3 className="text-white font-bold mb-6 border-l-4 border-sumaq-red pl-3 uppercase text-sm tracking-wider">
              Contáctanos
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-sumaq-red mt-1 text-lg" />
                <span>Imperial - Cañete,<br/>Lima, Perú</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-sumaq-red" />
                <span>+51 956 771 321</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-sumaq-red" />
                <span>informes@sumaqprojects.com</span>
              </li>
            </ul>
          </div>

          {/* 4. REDES SOCIALES */}
          <div>
            <h3 className="text-white font-bold mb-6 border-l-4 border-sumaq-red pl-3 uppercase text-sm tracking-wider">
              Síguenos
            </h3>
            <div className="flex gap-3">
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" className="bg-gray-800 p-3 rounded-lg hover:bg-[#1877F2] hover:text-white transition-all transform hover:-translate-y-1">
                <FaFacebookF />
              </a>
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" className="bg-gray-800 p-3 rounded-lg hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 hover:text-white transition-all transform hover:-translate-y-1">
                <FaInstagram />
              </a>
              {/* TikTok */}
              <a href="https://tiktok.com" target="_blank" className="bg-gray-800 p-3 rounded-lg hover:bg-black hover:text-white hover:border hover:border-gray-600 transition-all transform hover:-translate-y-1">
                <FaTiktok />
              </a>
               {/* WhatsApp */}
               <a href="https://wa.me/51956771321" target="_blank" className="bg-gray-800 p-3 rounded-lg hover:bg-[#25D366] hover:text-white transition-all transform hover:-translate-y-1">
                <FaWhatsapp className="text-lg"/>
              </a>
            </div>
          </div>
        </div>

        {/* BARRA INFERIOR DE COPYRIGHT */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} SUMAQ PROJECTS E.I.R.L. - Todos los derechos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Política de Privacidad</a>
            <a href="#" className="hover:text-white transition">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;