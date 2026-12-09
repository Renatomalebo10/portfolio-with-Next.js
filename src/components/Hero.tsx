"use client";

import dynamic from "next/dynamic";
import { Mail, MapPin, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";
import { cvFile } from "@/data/portfolio";
import { useCVModal } from "@/context/CVModalContext";

const Lanyard = dynamic(() => import("@/components/ui/Lanyard"), { ssr: false });

export default function Hero() {
  const { openCV } = useCVModal();

  return (
    <section
      id="hero"
      className="relative overflow-visible pt-[76px] min-h-screen flex flex-col justify-center"
    >
      <div className="absolute inset-0 grid-backdrop" aria-hidden />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 size-[560px] rounded-full bg-accent-purple/20 blur-[140px]"
        aria-hidden
      />

      <div className="relative max-w-7xl w-full mx-auto px-6 lg:px-10 py-16 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/5 px-4 py-1.5 text-[13px] text-emerald-300 mb-8">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Disponível para oportunidades
          </div>

          <p className="text-muted text-lg mb-2">Olá, eu sou</p>

          <h1 className="font-display font-extrabold tracking-tight text-[3.1rem] sm:text-6xl lg:text-[4rem] leading-[1.02] text-gradient mb-6">
            RENATO
            <br />
            MALEBO
          </h1>

          <p className="font-display font-semibold text-2xl text-sky-400 mb-6">
            Full Stack Developer (Júnior)
          </p>

          <p className="text-muted text-[16.5px] leading-relaxed max-w-lg mb-9">
            Apaixonado por criar aplicações web modernas, rápidas e escaláveis.
            Interfaces elegantes e experiências digitais que impressionam.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <a
              href="#projectos"
              className="rounded-lg bg-gradient-to-r from-accent-blue to-accent-purple px-6 py-3 text-[14.5px] font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Ver Projectos
            </a>
            <button
              onClick={openCV}
              className="rounded-lg border border-white/15 px-6 py-3 text-[14.5px] font-semibold text-foreground hover:bg-white/5 transition-colors"
            >
              Ver CV
            </button>
            <a
              href={cvFile.pdf}
              download="CV_Renato_Malebo.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-accent-blue/50 px-6 py-3 text-[14.5px] font-semibold text-accent-blue hover:bg-accent-blue/10 transition-colors"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[14px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-red-400" />
              Luanda, Angola
            </span>
            <a
              href="https://github.com/renatoalebo"
              className="grid place-items-center size-9 rounded-lg border border-white/10 hover:border-accent-blue/50 hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href="https://linkedin.com/in/renatoalebo"
              className="grid place-items-center size-9 rounded-lg border border-white/10 hover:border-accent-blue/50 hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href="mailto:renato@email.com"
              className="grid place-items-center size-9 rounded-lg border border-white/10 hover:border-accent-blue/50 hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="absolute -top-3 -left-3 size-6 border-t-2 border-l-2 border-accent-blue/40 rounded-tl-lg" aria-hidden />
          <div className="absolute -bottom-3 -right-3 size-6 border-b-2 border-r-2 border-accent-purple/40 rounded-br-lg" aria-hidden />

          <div className="relative h-[520px] sm:h-[600px] lg:h-[700px]">
            <span className="absolute top-5 right-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 px-3 py-1 text-[11px] text-emerald-300 pointer-events-none">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Open to work
            </span>

            <div className="absolute -inset-x-[18vw] -top-24 -bottom-16 lg:-inset-x-[12vw]">
              <Lanyard
                frontImage="/WhatsApp Image 2026-07-30 at 09.04.11.jpeg"
                backImage="/WhatsApp Image 2026-07-30 at 09.04.11.jpeg"
                imageFit="cover"
                cardColor="#0d1220"
                strapColor="#4f7bff"
                metal="silver"
                finish="glossy"
                size={0.42}
                strapLength={0.45}
                anchor="center"
                interactive
                intro
                className="h-full w-full"
              />
            </div>

            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 rounded-full bg-surface-2 border border-white/10 px-4 py-2 text-[13px] text-foreground whitespace-nowrap pointer-events-none">
              <MapPin size={13} className="text-red-400" />
              Luanda, Angola
            </span>
          </div>
        </div>
      </div>

      <div className="relative hidden sm:flex flex-col items-center gap-2 pb-10 text-muted">
        <span className="text-[11px] tracking-[0.2em]">SCROLL</span>
        <span className="w-px h-8 bg-gradient-to-b from-muted to-transparent" />
      </div>
    </section>
  );
}
