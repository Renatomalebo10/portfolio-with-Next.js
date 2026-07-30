'use client';

const certs = [
  { title: 'Desenvolvimento Front-End', org: 'Online', year: '2023' },
  { title: 'Next.js', org: 'Vercel / Udemy', year: '2023' },
  { title: 'HTML5 & CSS3', org: 'freeCodeCamp', year: '2022' },
  { title: 'JavaScript', org: 'freeCodeCamp', year: '2022' },
  { title: 'TypeScript', org: 'Udemy', year: '2023' }
];

export default function Certifications() {
  return (
    <section id="certs" className="py-20 px-6 border-t border-[#1f293d]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase">04 — CERTIFICAÇÕES</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-1">Certificações</h2>
        </div>

        <div className="relative max-w-3xl mx-auto py-8">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#1f293d] -translate-x-1/2"></div>
          <div className="space-y-12">
            {certs.map((c, i) => (
              <div key={c.title} className={`flex items-center gap-8 ${i % 2 === 0 ? 'flex-row-reverse text-left' : 'text-right'}`}>
                <div className="w-1/2">
                  <div className="p-5 rounded-2xl bg-[#0d1117] border border-[#1f293d] inline-block max-w-sm">
                    <h4 className="font-bold text-white text-base">{c.title}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{c.org}</p>
                    <span className="inline-block mt-3 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-semibold">{c.year}</span>
                  </div>
                </div>
                <div className="w-4 h-4 rounded-full bg-blue-500 border-4 border-[#080a0f] z-10 relative shadow-lg"></div>
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}