"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/portfolio";
import { useCVModal } from "@/context/CVModalContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openCV } = useCVModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-white/5"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 h-[76px]">
        <a href="#" className="flex items-center gap-3 shrink-0">
          <span className="grid place-items-center size-9 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple font-display font-bold text-sm text-white">
            RM
          </span>
          <span className="font-display font-semibold text-[15px] text-foreground">
            Renato Malebo
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[14.5px] text-muted hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <button
            onClick={openCV}
            className="inline-flex items-center rounded-lg border border-accent-blue/70 px-5 py-2 text-[14px] font-medium text-accent-blue hover:bg-accent-blue/10 transition-colors"
          >
            Ver CV
          </button>
        </div>

        <button
          aria-label="Abrir menu"
          className="lg:hidden text-foreground"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-background/95 backdrop-blur-md border-b border-white/5 px-6 pb-6">
          <ul className="flex flex-col gap-4 pt-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-[15px] text-muted hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  setOpen(false);
                  openCV();
                }}
                className="inline-flex mt-2 items-center rounded-lg border border-accent-blue/70 px-5 py-2 text-[14px] font-medium text-accent-blue"
              >
                Ver CV
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
