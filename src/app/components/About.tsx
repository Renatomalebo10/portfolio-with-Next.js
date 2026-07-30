'use client';

import { Zap, Cpu, Palette, Rocket, Search, Smartphone, Link as LinkIcon, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="py-20 px-6 border-t border-[#1f293d]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase">01 — SOBRE</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-1">Sobre Mim</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6 text-gray-400 leading-relaxed text-lg">
            <p>
              Sou um <strong className="text-blue-400 font-semibold">Desenvolvedor Full Stack</strong> apaixonado por criar aplicações web modernas, rápidas e escaláveis.
            </p>
            <p>
              Procuro sempre desenvolver interfaces elegantes e experiências digitais intuitivas, aplicando boas práticas de desenvolvimento, performance e design.
            </p>
            <p>
              Baseado em <strong className="text-blue-400 font-semibold">Luanda, Angola</strong>, actuo tanto no lado do cliente como do servidor — do frontend ao backend.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 rounded-lg bg-[#0d1117] border border-[#1f293d] text-blue-400 text-xs flex items-center gap-1.5"><Zap size={14}/> Frontend</span>
              <span className="px-3 py-1.5 rounded-lg bg-[#0d1117] border border-[#1f293d] text-purple-400 text-xs flex items-center gap-1.5"><Cpu size={14}/> Backend</span>
              <span className="px-3 py-1.5 rounded-lg bg-[#0d1117] border border-[#1f293d] text-emerald-400 text-xs flex items-center gap-1.5"><Palette size={14}/> UI/UX</span>
              <span className="px-3 py-1.5 rounded-lg bg-[#0d1117] border border-[#1f293d] text-green-400 text-xs flex items-center gap-1.5"><Rocket size={14}/> Performance</span>
              <span className="px-3 py-1.5 rounded-lg bg-[#0d1117] border border-[#1f293d] text-amber-400 text-xs flex items-center gap-1.5"><Search size={14}/> SEO</span>
              <span className="px-3 py-1.5 rounded-lg bg-[#0d1117] border border-[#1f293d] text-pink-400 text-xs flex items-center gap-1.5"><Smartphone size={14}/> Responsividade</span>
              <span className="px-3 py-1.5 rounded-lg bg-[#0d1117] border border-[#1f293d] text-cyan-400 text-xs flex items-center gap-1.5"><LinkIcon size={14}/> APIs REST</span>
            </div>

            <div className="p-6 rounded-2xl bg-[#0d1117] border border-[#1f293d] space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
                <Lightbulb size={18} />
                <span>Filosofia</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Código limpo, design preciso e soluções escaláveis são os pilares de cada projecto.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#1f293d]/50 max-w-2xl">
          <div>
            <div className="text-3xl font-bold text-white">2+</div>
            <div className="text-xs text-gray-500 font-medium tracking-wider uppercase mt-1">Anos de Exp.</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">10+</div>
            <div className="text-xs text-gray-500 font-medium tracking-wider uppercase mt-1">Projectos</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">5+</div>
            <div className="text-xs text-gray-500 font-medium tracking-wider uppercase mt-1">Certificações</div>
          </div>
        </div>
      </div>
    </section>
  );
}