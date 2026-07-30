"use client";

import { useEffect, useRef } from "react";
import { X, Download, ExternalLink } from "lucide-react";
import { useCVModal } from "@/context/CVModalContext";
import { cvFile } from "@/data/portfolio";

export default function CVModal() {
  const { isOpen, closeCV } = useCVModal();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCV();
    };
    document.addEventListener("keydown", onKeyDown);

    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = original;
    };
  }, [isOpen, closeCV]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Pré-visualização do currículo"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={closeCV}
        aria-hidden
      />

      <div
        ref={panelRef}
        className="relative w-full max-w-3xl h-[85vh] card flex flex-col overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 shrink-0">
          <div>
            <p className="font-display font-semibold text-[15px]">Currículo</p>
            <p className="text-muted text-[12.5px]">Renato Malebo — Full Stack Developer</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={cvFile.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-[13px] font-medium hover:bg-white/5 transition-colors"
              title="Abrir numa nova aba"
            >
              <ExternalLink size={14} />
              Nova aba
            </a>
            <a
              href={cvFile.pdf}
              download="CV_Renato_Malebo.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-blue to-accent-purple px-3.5 py-2 text-[13px] font-semibold text-white hover:opacity-90 transition-opacity"
              title="Descarregar CV"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Descarregar</span>
            </a>
            <button
              onClick={closeCV}
              aria-label="Fechar"
              className="grid place-items-center size-9 rounded-lg border border-white/15 hover:bg-white/5 transition-colors shrink-0"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 bg-surface-2">
          <object
            data={`${cvFile.pdf}#toolbar=0`}
            type="application/pdf"
            className="w-full h-full"
            aria-label="Pré-visualização do CV em PDF"
          >
            <div className="flex flex-col items-center justify-center h-full gap-4 px-6 text-center">
              <p className="text-muted text-[14.5px]">
                Não foi possível pré-visualizar o PDF neste navegador.
              </p>
              <a
                href={cvFile.pdf}
                download="CV_Renato_Malebo.pdf"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-blue to-accent-purple px-5 py-2.5 text-[13.5px] font-semibold text-white"
              >
                <Download size={15} />
                Descarregar CV
              </a>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}
