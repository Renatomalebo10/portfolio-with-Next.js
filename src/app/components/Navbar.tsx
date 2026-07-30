'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#080a0f]/80 backdrop-blur-md border-b border-[#1f293d]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-xs font-bold text-white">
            RM
          </div>
          <span className="font-semibold text-white">Renato Malebo</span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-400">
          <Link href="#sobre" className="hover:text-white transition-colors">Sobre</Link>
          <Link href="#stack" className="hover:text-white transition-colors">Stack</Link>
          <Link href="#projetos" className="hover:text-white transition-colors">Projetos</Link>
          <Link href="#certs" className="hover:text-white transition-colors">Certs</Link>
          <Link href="#experiencia" className="hover:text-white transition-colors">Experiência</Link>
          <Link href="#github" className="hover:text-white transition-colors">GitHub</Link>
          <Link href="#contacto" className="hover:text-white transition-colors">Contacto</Link>
        </nav>

        <a 
          href="/cv.pdf" 
          target="_blank" 
          className="border border-[#1f293d] hover:border-indigo-500 text-sm px-4 py-1.5 rounded-lg text-white transition-all"
        >
          Ver CV
        </a>
      </div>
    </header>
  );
}