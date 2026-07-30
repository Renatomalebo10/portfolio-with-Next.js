import { Github, Linkedin, Mail, Download, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 relative bg-grid-pattern min-h-screen flex flex-col justify-between">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Lado Esquerdo - Texto */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Disponível para oportunidades
          </div>

          <div className="space-y-2">
            <p className="text-gray-400">Olá, eu sou</p>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              RENATO<br />MALEBO
            </h1>
            <h2 className="text-2xl text-blue-400 font-medium">Full Stack Developer</h2>
          </div>

          <p className="text-gray-400 max-w-xl text-base leading-relaxed">
            Apaixonado por criar aplicações web modernas, rápidas e escaláveis. Interfaces elegantes e experiências digitais que impressionam.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="#projetos" className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:opacity-90 transition-all glow-purple">
              Ver Projetos
            </a>
            <a href="/cv.pdf" className="px-6 py-3 rounded-xl border border-[#1f293d] bg-[#0d1117] text-white hover:bg-[#1f293d] transition-all">
              Ver CV
            </a>
            <a href="/cv.pdf" download className="px-6 py-3 rounded-xl border border-[#1f293d] bg-[#0d1117] text-blue-400 hover:bg-[#1f293d] transition-all flex items-center gap-2">
              <Download size={18} /> Download CV
            </a>
          </div>

          <div className="flex items-center gap-4 pt-4 text-gray-400">
            <span className="text-sm flex items-center gap-1.5">📍 Luanda, Angola</span>
            <div className="flex items-center gap-2">
              <a href="https://github.com/renatoalebo" target="_blank" className="p-2.5 rounded-xl border border-[#1f293d] bg-[#0d1117] hover:text-white transition-colors">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com/in/renatoalebo" target="_blank" className="p-2.5 rounded-xl border border-[#1f293d] bg-[#0d1117] hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="mailto:renato@email.com" className="p-2.5 rounded-xl border border-[#1f293d] bg-[#0d1117] hover:text-white transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Lado Direito - Card Foto / Avatar */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md aspect-square rounded-3xl bg-[#0d1117] border border-[#1f293d] p-6 flex flex-col items-center justify-center glow-blue">
            <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Open to work
            </div>

            <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl">
              RM
            </div>
            <p className="mt-4 text-xs tracking-widest text-gray-500 font-semibold uppercase">Foto Profissional</p>

            <div className="absolute bottom-4 left-4 bg-[#080a0f] border border-[#1f293d] px-3 py-1.5 rounded-xl text-xs text-gray-400 flex items-center gap-1">
              📍 Luanda, Angola
            </div>
          </div>
        </div>

      </div>

      <div className="flex flex-col items-center justify-center pt-10 text-gray-500 text-xs gap-2">
        <span>SCROLL</span>
        <ArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  );
}