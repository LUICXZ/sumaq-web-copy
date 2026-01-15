import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white p-4 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* LOGO */}
        <Link href="/" className="text-2xl font-bold text-yellow-500 tracking-wide">
          SUMAQ
        </Link>
        
        {/* ENLACES */}
        <div className="flex gap-6 font-medium">
          <Link href="/" className="hover:text-yellow-400 transition">Inicio</Link>
          <Link href="/nosotros" className="hover:text-yellow-400 transition">Nosotros</Link>
          <Link href="/proyectos" className="hover:text-yellow-400 transition">Proyectos</Link>
          <Link href="/contacto" className="hover:text-yellow-400 transition">Contacto</Link>
        </div>
      </div>
    </nav>
  );
}