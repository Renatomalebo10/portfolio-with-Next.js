import { Monitor, Triangle, Globe, Zap, Diamond } from "lucide-react";
import { certifications } from "@/data/portfolio";

const icons: Record<string, React.ComponentType<{ size?: number }>> = {
  Monitor,
  Triangle,
  Globe,
  Zap,
  Diamond,
};

export default function Certifications() {
  return (
    <section id="certs" className="relative py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="section-eyebrow text-accent-blue text-[13px] font-semibold mb-3">
          04 — CERTIFICAÇÕES
        </p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl mb-16">
          Certificações
        </h2>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

          <div className="flex flex-col gap-10">
            {certifications.map((cert, i) => {
              const Icon = icons[cert.icon];
              const isRight = cert.side === "right";
              return (
                <div
                  key={cert.title}
                  className="relative grid md:grid-cols-2 gap-6 md:gap-0 items-center"
                >
                  <span
                    className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 rounded-full border-4 border-background z-10"
                    style={{ backgroundColor: cert.dot }}
                  />

                  <div className={isRight ? "md:pr-14 md:order-1" : "md:pr-14 md:order-1 md:invisible"}>
                    {!isRight && (
                      <div className="card card-hover flex items-center gap-4 p-5 max-w-sm md:ml-auto">
                        <span className="grid place-items-center size-11 rounded-lg bg-white/5 shrink-0">
                          <Icon size={20} />
                        </span>
                        <div>
                          <p className="font-display font-semibold">{cert.title}</p>
                          <p className="text-muted text-[13.5px] mb-2">{cert.issuer}</p>
                          <span className="inline-block rounded-md bg-white/10 px-2 py-0.5 text-[12px] text-foreground">
                            {cert.year}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className={isRight ? "md:pl-14 md:order-2" : "md:pl-14 md:order-2 md:invisible"}>
                    {isRight && (
                      <div className="card card-hover flex items-center gap-4 p-5 max-w-sm">
                        <span className="grid place-items-center size-11 rounded-lg bg-white/5 shrink-0">
                          <Icon size={20} />
                        </span>
                        <div>
                          <p className="font-display font-semibold">{cert.title}</p>
                          <p className="text-muted text-[13.5px] mb-2">{cert.issuer}</p>
                          <span className="inline-block rounded-md bg-white/10 px-2 py-0.5 text-[12px] text-foreground">
                            {cert.year}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Mobile stacked card (always visible on small screens) */}
                  <div className="md:hidden col-span-2 -mt-6">
                    <div className="card card-hover flex items-center gap-4 p-5">
                      <span className="grid place-items-center size-11 rounded-lg bg-white/5 shrink-0">
                        <Icon size={20} />
                      </span>
                      <div>
                        <p className="font-display font-semibold">{cert.title}</p>
                        <p className="text-muted text-[13.5px] mb-2">{cert.issuer}</p>
                        <span className="inline-block rounded-md bg-white/10 px-2 py-0.5 text-[12px] text-foreground">
                          {cert.year}
                        </span>
                      </div>
                    </div>
                  </div>
                  <span className="sr-only">{i}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
