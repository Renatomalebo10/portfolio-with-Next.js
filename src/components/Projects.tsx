import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { projects } from "@/data/portfolio";

function ProjectCover({ type }: { type: string }) {
  if (type === "forest") {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950">
        <svg viewBox="0 0 400 220" className="w-full h-full opacity-70">
          <defs>
            <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f2e1f" />
              <stop offset="100%" stopColor="#06140d" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#skyG)" />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect
              key={i}
              x={i * 29 + 4}
              y={70 + (i % 3) * 8}
              width="10"
              height={150 - (i % 3) * 8}
              fill="#0b2416"
              opacity={0.6 + (i % 4) * 0.08}
            />
          ))}
        </svg>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      <svg viewBox="0 0 400 220" className="w-full h-full opacity-60">
        {Array.from({ length: 8 }).map((_, i) => (
          <text
            key={i}
            x={10}
            y={20 + i * 26}
            fontSize="11"
            fontFamily="monospace"
            fill={i % 3 === 0 ? "#4f7bff" : i % 3 === 1 ? "#38bdf8" : "#8b5cf6"}
          >
            {"</> const app = () => { return build(); }"}
          </text>
        ))}
      </svg>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projectos" className="relative py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="section-eyebrow text-accent-blue text-[13px] font-semibold mb-3">
          03 — PROJECTOS
        </p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4">
          Projectos Destacados
        </h2>
        <p className="text-muted max-w-xl mb-12">
          Uma selecção dos projectos que demonstram as minhas competências.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <article key={project.title} className="card card-hover overflow-hidden">
              <div className="relative h-52 overflow-hidden">
                <ProjectCover type={project.image} />
                <span
                  className="absolute top-4 left-4 rounded-md bg-black/50 backdrop-blur px-3 py-1 text-[12.5px] font-medium border border-white/10"
                  style={{ color: project.accent }}
                >
                  {project.tags[0]}
                </span>
                <span
                  className="absolute top-4 right-4 size-2.5 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
              </div>

              <div className="p-6">
                <h3 className="font-display font-semibold text-lg mb-2">
                  {project.title}
                </h3>
                <p className="text-muted text-[14.5px] leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[12px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-[13.5px] font-medium hover:bg-white/5 transition-colors"
                  >
                    <GithubIcon size={15} />
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-[13.5px] font-medium transition-colors hover:bg-white/5"
                    style={{ borderColor: `${project.accent}55`, color: project.accent }}
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
