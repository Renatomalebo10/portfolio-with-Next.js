"use client";

import { FolderOpen, BarChart3, Save, Star } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { githubStats, githubLanguages } from "@/data/portfolio";

const icons: Record<string, React.ComponentType<{ size?: number }>> = {
  FolderOpen,
  BarChart3,
  Save,
  Star,
};

function ContributionGrid() {
  const weeks = 26;
  const days = 7;
  // deterministic pseudo-random pattern so it's stable between renders
  const seedGrid = Array.from({ length: weeks }).map((_, w) =>
    Array.from({ length: days }).map((_, d) => (w * 7 + d) % 5)
  );

  const levelClass = [
    "bg-white/[0.04]",
    "bg-accent-blue/25",
    "bg-accent-blue/45",
    "bg-accent-blue/70",
    "bg-accent-blue",
  ];

  return (
    <div className="grid grid-flow-col grid-rows-7 gap-[6px] overflow-x-auto pb-1">
      {seedGrid.flatMap((week, w) =>
        week.map((level, d) => (
          <span
            key={`${w}-${d}`}
            className={`size-3.5 rounded-[3px] ${levelClass[level]}`}
          />
        ))
      )}
    </div>
  );
}

export default function GithubSection() {
  return (
    <section id="github" className="relative py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="section-eyebrow text-accent-blue text-[13px] font-semibold mb-3">
          06 — GITHUB
        </p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl mb-12">
          Actividade GitHub
        </h2>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <div className="card flex flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="size-20 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple grid place-items-center text-white font-display font-bold text-2xl shadow-[0_0_40px_-8px_rgba(139,92,246,0.6)]">
              RM
            </div>
            <div>
              <p className="font-display font-semibold">renatoalebo</p>
              <p className="text-muted text-[13.5px]">Full Stack Developer</p>
            </div>
            <a
              href="https://github.com/renatoalebo"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-blue to-accent-purple px-5 py-2.5 text-[13.5px] font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <GithubIcon size={15} />
              Visitar GitHub
            </a>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:col-span-2">
            {githubStats.map((stat) => {
              const Icon = icons[stat.icon];
              return (
                <div
                  key={stat.label}
                  className="card card-hover flex flex-col items-center justify-center gap-2 py-8"
                >
                  <Icon size={20} />
                  <p className="font-display font-extrabold text-2xl">
                    {stat.value}
                  </p>
                  <p className="text-muted text-[13px]">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card p-6 mb-6">
          <p className="text-[14px] font-medium mb-5">Linguagens mais utilizadas</p>
          <div className="h-2.5 w-full rounded-full overflow-hidden flex mb-4">
            {githubLanguages.map((lang) => (
              <span
                key={lang.label}
                style={{ width: `${lang.value}%`, backgroundColor: lang.color }}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {githubLanguages.map((lang) => (
              <span key={lang.label} className="inline-flex items-center gap-2 text-[13.5px] text-muted">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                {lang.label} <span className="text-foreground">{lang.value}%</span>
              </span>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <p className="text-[14px] font-medium mb-5">Gráfico de Contribuições</p>
          <ContributionGrid />
        </div>
      </div>
    </section>
  );
}
