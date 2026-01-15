import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-gray-300 py-12 mt-10 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* COLUMNA 1: IDENTIDAD */}
          <div>
            <h2 className="text-2xl font-bold text-yellow-500 mb-4">SUMAQ PROJECTS</h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Expertos en desarrollo inmobiliario y venta de lotes. 
              Construimos el futuro que tu familia merece con seguridad y confianza.
            </p>
          </div>

          {/* COLUMNA 2: ENLACES RÁPIDOS */}
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-bold text-white mb-4">Navegación</h3>
            <Link href="/" className="hover:text-yellow-400 transition w-fit">Inicio</Link>
            <Link href="/nosotros" className="hover:text-yellow-400 transition w-fit">Nosotros</Link>
            <Link href="/proyectos" className="hover:text-yellow-400 transition w-fit">Proyectos</Link>
            <Link href="/contacto" className="hover:text-yellow-400 transition w-fit">Contacto</Link>
          </div>

          {/* COLUMNA 3: REDES SOCIALES */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Síguenos</h3>
            <div className="flex gap-4">
              {/* Facebook */}
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 hover:text-white transition group"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-xl group-hover:scale-110 transition" />
              </a>

              {/* Instagram */}
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-800 p-3 rounded-full hover:bg-pink-600 hover:text-white transition group"
                aria-label="Instagram"
              >
                <FaInstagram className="text-xl group-hover:scale-110 transition" />
              </a>

              {/* TikTok */}
              <a 
                href="https://tiktok.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-800 p-3 rounded-full hover:bg-black hover:text-white hover:border hover:border-white transition group"
                aria-label="TikTok"
              >
                <FaTiktok className="text-xl group-hover:scale-110 transition" />
              </a>

              {/* YouTube */}
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-800 p-3 rounded-full hover:bg-red-600 hover:text-white transition group"
                aria-label="YouTube"
              >
                <FaYoutube className="text-xl group-hover:scale-110 transition" />
              </a>

               {/* WhatsApp */}
               <a 
                href="https://wa.me/51918944885?text=Hola,%20estoy%20interesado%20en%20información%20sobre%20los%20lotes." 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-800 p-3 rounded-full hover:bg-green-500 hover:text-white transition group"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-xl group-hover:scale-110 transition" />
              </a>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} SUMAQ PROJECTS E.I.R.L. - Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;