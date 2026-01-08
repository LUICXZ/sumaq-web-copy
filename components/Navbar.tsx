import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-yellow-500">SUMAQ</Link>
        <div className="flex gap-4">
          <Link href="/" className="hover:text-yellow-400">Inicio</Link>
          <Link href="/nosotros" className="hover:text-yellow-400">Nosotros</Link>
          <Link href="/proyectos" className="hover:text-yellow-400">Proyectos</Link>
          <Link href="/contacto" className="hover:text-yellow-400">Contacto</Link>
        </div>
      </div>
    </nav>
  );
}