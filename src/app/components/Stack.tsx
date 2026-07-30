'use client';

const techs = [
  { name: 'HTML5', icon: '⚡' },
  { name: 'CSS3', icon: '🎨' },
  { name: 'JavaScript', icon: 'JS' },
  { name: 'TypeScript', icon: 'TS' },
  { name: 'React', icon: '⚛️' },
  { name: 'Next.js', icon: 'N' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'Express.js', icon: 'ex' },
  { name: 'MySQL', icon: '🐬' },
  { name: 'Git', icon: '🌱' },
  { name: 'GitHub', icon: '🐙' },
  { name: 'Tailwind CSS', icon: '🌊' },
  { name: 'Figma', icon: '🎨' },
];

export default function Stack() {
  return (
    <section id="stack" className="py-20 px-6 border-t border-[#1f293d]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase">02 — STACK</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-1">Stack & Ferramentas</h2>
          <p className="text-gray-400 text-sm mt-2">Tecnologias com que crio aplicações modernas e de alta performance.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {techs.map((tech) => (
            <div key={tech.name} className="p-4 rounded-xl bg-[#0d1117] border border-[#1f293d] flex items-center gap-3 hover:border-blue-500/50 transition-all group">
              <span className="text-xl group-hover:scale-110 transition-transform">{tech.icon}</span>
              <span className="text-sm font-medium text-gray-300 group-hover:text-white">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}