'use client';

import { Mail, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Coluna Principal / Texto */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
            Disponível para novos projetos
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Desenvolvedor <br />
            <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
              Full-Stack & Redes
            </span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed">
            Especializado em criar aplicações web modernas com Next.js, React, Node.js e soluções eficientes de infraestrutura de rede.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#contacto"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium text-sm hover:opacity-90 transition-all glow-purple"
            >
              Entrar em Contacto
            </a>

            <div className="flex items-center gap-2">
              {/* Ícone do GitHub via SVG */}
              <a
                href="https://github.com/renato-malebo"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl border border-[#1f293d] bg-[#0d1117] text-gray-400 hover:text-white hover:border-blue-500/40 transition-all flex items-center justify-center"
                aria-label="GitHub"
              >
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>

              {/* Ícone do LinkedIn via SVG */}
              <a
                href="https://linkedin.com/in/renatoalebo"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl border border-[#1f293d] bg-[#0d1117] text-gray-400 hover:text-blue-400 hover:border-blue-500/40 transition-all flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* Ícone de Mail do lucide-react */}
              <a
                href="mailto:renato@email.com"
                className="p-2.5 rounded-xl border border-[#1f293d] bg-[#0d1117] text-gray-400 hover:text-white hover:border-blue-500/40 transition-all flex items-center justify-center"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Indicador de Rolar para Baixo */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs">
          <span>Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}