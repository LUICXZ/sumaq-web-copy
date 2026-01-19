import Link from 'next/link';
import Image from 'next/image'; // Importamos el componente de imagen optimizada

export default function Navbar() {
  return (
    <nav className="bg-sumaq-primary text-white shadow-lg sticky top-0 z-50 border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* LOGO + TEXTO */}
        <Link href="/" className="flex items-center gap-3 group">
            {/* IMAGEN DEL LOGO EN EL NAVBAR */}
            <div className="relative w-12 h-12">
               {/* Asegúrate de que logo-sf.png esté en la carpeta public */}
               <img 
                 src="/logo-sf.png" 
                 alt="Logo Sumaq" 
                 className="w-full h-full object-contain drop-shadow-md group-hover:scale-110 transition duration-300"
               />
            </div>

            {/* TEXTO DEL LOGO */}
            <div className="flex flex-col leading-none">
                <span className="text-3xl font-extrabold tracking-wide text-white">
                    SUMAQ
                </span>
                <span className="text-sm font-light tracking-[0.2em] text-gray-300 text-right -mt-1">
                    projects
                </span>
            </div>
        </Link>
        
        {/* ENLACES */}
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium tracking-wide">
          <Link href="/" className="bg-sumaq-red hover:bg-red-700 text-white px-5 py-2 rounded-full transition shadow-lg">INICIO</Link>
          <Link href="/nosotros" className="bg-sumaq-red hover:bg-red-700 text-white px-5 py-2 rounded-full transition shadow-lg">NOSOTROS</Link>
          <Link href="/servicios" className="bg-sumaq-red hover:bg-red-700 text-white px-5 py-2 rounded-full transition shadow-lg">SERVICIOS</Link>
          <Link href="/contacto" className="bg-sumaq-red hover:bg-red-700 text-white px-5 py-2 rounded-full transition shadow-lg">CONTACTO</Link>
        </div>

      </div>
    </nav>
  );
}