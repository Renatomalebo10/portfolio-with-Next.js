import { Trophy, SatelliteDish, Briefcase, Mail, Phone, MapPin } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { experience } from "@/data/portfolio";

const icons: Record<string, React.ComponentType<{ size?: number }>> = {
  Trophy,
  SatelliteDish,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Github: GithubIcon,
};

export default function Experience() {
  return (
    <section id="experiencia" className="relative py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="section-eyebrow text-accent-blue text-[13px] font-semibold mb-3">
          05 — EXPERIÊNCIA
        </p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl mb-12">
          Experiência
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {experience.map((exp) => {
            const Icon = icons[exp.icon];
            return (
              <div key={exp.company} className="card card-hover p-7">
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-start gap-4">
                    <span className="grid place-items-center size-11 rounded-lg bg-white/5 shrink-0">
                      <Icon size={20} />
                    </span>
                    <div>
                      <p className="font-display font-semibold">{exp.company}</p>
                      <p className={`text-[13.5px] font-medium ${exp.roleColor}`}>
                        {exp.role}
                      </p>
                    </div>
                  </div>
                  <span className="text-muted text-[13px] whitespace-nowrap">
                    {exp.year}
                  </span>
                </div>

                <p className="text-muted text-[14.5px] leading-relaxed mb-5">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[12px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
