"use client";

import { useState } from "react";
import { Mail, Phone, Briefcase, MapPin, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import { contactMethods } from "@/data/portfolio";

const icons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Mail,
  Phone,
  Briefcase,
  Github: GithubIcon,
  MapPin,
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contacto" className="relative py-28 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="section-eyebrow text-accent-blue text-[13px] font-semibold mb-3">
          06 — CONTACTO
        </p>
        <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4">
          Vamos Conversar
        </h2>
        <p className="text-muted max-w-xl mb-12">
          Aberto a oportunidades, colaborações e projectos interessantes.
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            {contactMethods.map((method) => {
              const Icon = icons[method.icon];
              return (
                <a
                  key={method.label}
                  href={method.href}
                  className="card card-hover flex items-center justify-between p-5"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid place-items-center size-11 rounded-lg bg-white/5">
                      <Icon size={18} className={method.color} />
                    </span>
                    <div>
                      <p className="text-muted text-[13px]">{method.label}</p>
                      <p className="font-medium text-[15px]">{method.value}</p>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-muted" />
                </a>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="card p-8 flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="block text-[13.5px] text-muted mb-2">
                Nome
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="O seu nome completo"
                className="w-full rounded-lg bg-surface-2 border border-white/10 px-4 py-3 text-[14.5px] placeholder:text-muted/60 outline-none focus:border-accent-blue/60 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-[13.5px] text-muted mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="email@exemplo.com"
                className="w-full rounded-lg bg-surface-2 border border-white/10 px-4 py-3 text-[14.5px] placeholder:text-muted/60 outline-none focus:border-accent-blue/60 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-[13.5px] text-muted mb-2">
                Mensagem
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Escreva a sua mensagem..."
                className="w-full resize-none rounded-lg bg-surface-2 border border-white/10 px-4 py-3 text-[14.5px] placeholder:text-muted/60 outline-none focus:border-accent-blue/60 transition-colors"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent-blue to-accent-purple px-6 py-3.5 text-[14.5px] font-semibold text-white hover:opacity-90 transition-opacity"
            >
              {sent ? "Mensagem Enviada!" : "Enviar Mensagem"}
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
