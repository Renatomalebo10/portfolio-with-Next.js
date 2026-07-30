'use client';

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-[#1f293d] bg-[#080a0f]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">
            RM
          </div>
          <div>
            <span className="font-semibold text-gray-300">Renato Malebo</span>
            <p className="text-[10px]">Full Stack Developer</p>
          </div>
        </div>

        <p>© 2026 Renato Malebo · Todos os direitos reservados.</p>

        <div className="flex items-center gap-2">
          <a href="https://github.com/renatoalebo" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-[#1f293d] hover:text-white transition-colors">GH</a>
          <a href="https://linkedin.com/in/renatoalebo" target="_blank" rel="noreferrer" className="px-2 py-1 rounded border border-[#1f293d] hover:text-white transition-colors">LI</a>
        </div>
      </div>
    </footer>
  );
}