'use client';

export default function GithubSection() {
  return (
    <section id="github" className="py-20 px-6 border-t border-[#1f293d]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase">06 — GITHUB</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-1">Actividade GitHub</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 p-6 rounded-2xl bg-[#0d1117] border border-[#1f293d] flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-xl font-bold text-white">
              RM
            </div>
            <div>
              <h3 className="font-bold text-white">renatoalebo</h3>
              <p className="text-xs text-gray-400">Full Stack Developer</p>
            </div>
            <a href="https://github.com/renatoalebo" target="_blank" rel="noreferrer" className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors">
              Visitar GitHub
            </a>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#0d1117] border border-[#1f293d]">
              <div className="text-2xl font-bold text-white">12+</div>
              <div className="text-xs text-gray-400 mt-1">Repositórios</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#0d1117] border border-[#1f293d]">
              <div className="text-2xl font-bold text-white">200+</div>
              <div className="text-xs text-gray-400 mt-1">Contribuições</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#0d1117] border border-[#1f293d]">
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-xs text-gray-400 mt-1">Commits</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#0d1117] border border-[#1f293d]">
              <div className="text-2xl font-bold text-white">10+</div>
              <div className="text-xs text-gray-400 mt-1">Stars</div>
            </div>
          </div>
        </div>

        {/* Linguagens */}
        <div className="p-6 rounded-2xl bg-[#0d1117] border border-[#1f293d] space-y-4">
          <h4 className="text-xs font-semibold text-gray-300">Linguagens mais utilizadas</h4>
          <div className="h-3 rounded-full bg-[#080a0f] overflow-hidden flex">
            <div className="w-[42%] bg-blue-500"></div>
            <div className="w-[28%] bg-amber-400"></div>
            <div className="w-[16%] bg-cyan-500"></div>
            <div className="w-[14%] bg-orange-500"></div>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500"></span> TypeScript 42%</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400"></span> JavaScript 28%</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-cyan-500"></span> CSS 16%</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-orange-500"></span> HTML 14%</span>
          </div>
        </div>
      </div>
    </section>
  );
}