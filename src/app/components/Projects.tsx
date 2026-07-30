'use client';

import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Painel-de-Login-com-Next.js',
    desc: 'Sistema moderno de autenticação desenvolvido utilizando Next.js, com interface elegante e responsiva.',
    tags: ['Next.js', 'TypeScript', 'CSS'],
    badge: 'Next.js',
    github: 'https://github.com/renatoalebo',
    demo: '#'
  },
  {
    title: 'Eco-Tec',
    desc: 'Aplicaçao web voltada para soluções sustentáveis, desenvolvida com foco em performance, usabilidade e design moderno.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    badge: 'HTML',
    github: 'https://github.com/renatoalebo',
    demo: '#'
  }
];

export default function Projects() {
  return (
    <section id="projetos" className="py-20 px-6 border-t border-[#1f293d]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase">03 — PROJETOS</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-1">Projectos Destacados</h2>
          <p className="text-gray-400 text-sm mt-2">Uma selecção dos projectos que demonstram as minhas competências.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p) => (
            <div key={p.title} className="rounded-2xl bg-[#0d1117] border border-[#1f293d] overflow-hidden flex flex-col justify-between hover:border-blue-500/40 transition-all">
              <div className="h-48 bg-[#080a0f] relative p-4 flex items-start justify-between border-b border-[#1f293d]">
                <span className="px-2.5 py-1 rounded-md bg-[#1f293d] text-xs text-gray-300 font-medium">{p.badge}</span>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-white">{p.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md bg-[#080a0f] border border-[#1f293d] text-xs text-blue-400">{t}</span>
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <a href={p.github} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl border border-[#1f293d] bg-[#080a0f] text-xs text-gray-300 hover:text-white flex items-center gap-2">
                    GitHub
                  </a>
                  <a href={p.demo} className="px-4 py-2 rounded-xl bg-blue-600/20 border border-blue-500/30 text-xs text-blue-400 hover:bg-blue-600/30 flex items-center gap-1.5">
                    <ExternalLink size={14} /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}