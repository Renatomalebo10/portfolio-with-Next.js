import {
  Zap,
  Settings,
  Palette,
  Rocket,
  Search,
  Smartphone,
  Link2,
  Lightbulb,
} from "lucide-react";
import { aboutBadges, aboutStats } from "@/data/portfolio";

const icons: Record<string, React.ComponentType<{ size?: number }>> = {
  Zap,
  Settings,
  Palette,
  Rocket,
  Search,
  Smartphone,
  Link2,
};

export default function About() {
  return (
    <section id="sobre" className="relative py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="section-eyebrow text-accent-blue text-[13px] font-semibold mb-3">
          01 — SOBRE
        </p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl mb-12">
          Sobre Mim
        </h2>

        <div className="grid lg:grid-cols-2 gap-14">
          <div>
            <p className="text-lg leading-relaxed mb-5">
              Sou um{" "}
              <span className="font-display font-semibold text-accent-blue">
                Desenvolvedor Full Stack
              </span>{" "}
              apaixonado por criar aplicações web modernas, rápidas e
              escaláveis.
            </p>
            <p className="text-muted leading-relaxed mb-5">
              Procuro sempre desenvolver interfaces elegantes e experiências
              digitais intuitivas, aplicando boas práticas de
              desenvolvimento, performance e design.
            </p>
            <p className="text-muted leading-relaxed mb-12">
              Baseado em{" "}
              <span className="text-foreground font-medium">
                Luanda, Angola
              </span>
              , actuo tanto no lado do cliente como do servidor — do frontend
              ao backend.
            </p>

            <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
              {aboutStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-extrabold text-3xl sm:text-4xl mb-1">
                    {stat.value}
                  </p>
                  <p className="text-muted text-[12px] tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {aboutBadges.map((badge) => {
                const Icon = icons[badge.icon];
                return (
                  <div
                    key={badge.label}
                    className="card card-hover flex items-center gap-2.5 px-4 py-3.5"
                  >
                    <Icon size={16} />
                    <span className="text-[14.5px] font-medium">
                      {badge.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="card p-6">
              <div className="flex items-start gap-3">
                <span className="grid place-items-center size-9 rounded-lg bg-amber-400/10 shrink-0">
                  <Lightbulb size={17} className="text-amber-300" />
                </span>
                <div>
                  <p className="font-display font-semibold mb-1.5">
                    Filosofia
                  </p>
                  <p className="text-muted text-[14.5px] leading-relaxed">
                    Código limpo, design preciso e soluções escaláveis são os
                    pilares de cada projecto.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
