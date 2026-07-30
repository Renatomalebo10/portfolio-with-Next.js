'use client';

export default function Experience() {
  return (
    <section id="experiencia" className="py-20 px-6 border-t border-[#1f293d]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase">05 — EXPERIÊNCIA</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-1">Experiência</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#0d1117] border border-[#1f293d] space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-white text-lg">Nossa Seguros</h3>
                <p className="text-xs text-amber-400 font-medium">Participante — Hackathon</p>
              </div>
              <span className="text-xs text-gray-500">2023</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Desenvolveu uma solução inovadora no Hackathon promovido pela Nossa Seguros, focado em tecnologia e inovação para o sector de seguros angolano.
            </p>
            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded bg-[#080a0f] border border-[#1f293d] text-[10px] text-gray-400">Inovação</span>
              <span className="px-2.5 py-1 rounded bg-[#080a0f] border border-[#1f293d] text-[10px] text-gray-400">Hackathon</span>
              <span className="px-2.5 py-1 rounded bg-[#080a0f] border border-[#1f293d] text-[10px] text-gray-400">Trabalho em equipa</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#0d1117] border border-[#1f293d] space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-white text-lg">Instituto de Telecomunicações (ITEL)</h3>
                <p className="text-xs text-blue-400 font-medium">Formação Técnica</p>
              </div>
              <span className="text-xs text-gray-500">2022 — 2023</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Formação técnica intensiva em tecnologias de informação e telecomunicações, aprofundando conhecimentos em redes, sistemas e desenvolvimento.
            </p>
            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded bg-[#080a0f] border border-[#1f293d] text-[10px] text-gray-400">TI</span>
              <span className="px-2.5 py-1 rounded bg-[#080a0f] border border-[#1f293d] text-[10px] text-gray-400">Telecomunicações</span>
              <span className="px-2.5 py-1 rounded bg-[#080a0f] border border-[#1f293d] text-[10px] text-gray-400">Redes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}