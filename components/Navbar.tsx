import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-sumaq-primary text-white shadow-lg sticky top-0 z-50 border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-1 group">
            <div className="flex flex-col leading-none">
                <span className="text-3xl font-extrabold tracking-wide text-white">
                    SUMAQ
                </span>
                <span className="text-sm font-light tracking-[0.2em] text-gray-300 text-right -mt-1">
                    projects
                </span>
            </div>
        </Link>
        
        {/* ENLACES (Ahora visibles siempre) */}
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium tracking-wide">
          <Link href="/" className="hover:text-sumaq-red transition">INICIO</Link>
          <Link href="/nosotros" className="hover:text-sumaq-red transition">NOSOTROS</Link>
          <Link href="/proyectos" className="hover:text-sumaq-red transition">PROYECTOS</Link>
          <Link href="/contacto" className="bg-sumaq-red hover:bg-red-700 text-white px-5 py-2 rounded-full transition shadow-lg">
            CONTACTO
          </Link>
        </div>

      </div>
    </nav>
  );
}