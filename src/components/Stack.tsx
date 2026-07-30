import { stack } from "@/data/portfolio";
import TechIcon from "@/components/icons/TechIcons";

export default function Stack() {
  return (
    <section id="stack" className="relative py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="section-eyebrow text-accent-blue text-[13px] font-semibold mb-3">
          02 — STACK
        </p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4">
          Stack &amp; Ferramentas
        </h2>
        <p className="text-muted max-w-xl mb-12">
          Tecnologias com que crio aplicações modernas e de alta performance.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {stack.map((tech) => (
            <div
              key={tech.name}
              className="card card-hover flex flex-col items-center justify-center gap-3 py-8"
            >
              <TechIcon name={tech.icon} color={tech.color} />
              <span className="text-[14px] font-medium">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
