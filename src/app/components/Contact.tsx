'use client';

import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contacto" className="py-20 px-6 border-t border-[#1f293d]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase">07 — CONTACTO</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-1">Vamos Conversar</h2>
          <p className="text-gray-400 text-sm mt-2">Aberto a oportunidades, colaborações e projectos interessantes.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-[#0d1117] border border-[#1f293d] flex items-center gap-4">
              <Mail className="text-blue-400" size={20} />
              <div>
                <p className="text-[10px] text-gray-500 font-semibold uppercase">Email</p>
                <p className="text-sm text-white">renato@email.com</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0d1117] border border-[#1f293d] flex items-center gap-4">
              <Phone className="text-blue-400" size={20} />
              <div>
                <p className="text-[10px] text-gray-500 font-semibold uppercase">Telefone</p>
                <p className="text-sm text-white">+244 9XX XXX XXX</p>
              </div>
            </div>

            {/* Ícone do LinkedIn com SVG direto para evitar erros */}
            <div className="p-4 rounded-xl bg-[#0d1117] border border-[#1f293d] flex items-center gap-4">
              <svg className="w-[20px] h-[20px] fill-blue-400" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <div>
                <p className="text-[10px] text-gray-500 font-semibold uppercase">LinkedIn</p>
                <a href="https://linkedin.com/in/renatoalebo" target="_blank" rel="noreferrer" className="text-sm text-white hover:text-blue-400 transition-colors">
                  linkedin.com/in/renatoalebo
                </a>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0d1117] border border-[#1f293d] flex items-center gap-4">
              <MapPin className="text-blue-400" size={20} />
              <div>
                <p className="text-[10px] text-gray-500 font-semibold uppercase">Localização</p>
                <p className="text-sm text-white">Luanda, Angola</p>
              </div>
            </div>
          </div>

          <form className="lg:col-span-7 p-6 rounded-2xl bg-[#0d1117] border border-[#1f293d] space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1">
              <label className="text-xs text-gray-400">Nome</label>
              <input type="text" placeholder="O seu nome completo" className="w-full px-4 py-2.5 rounded-xl bg-[#080a0f] border border-[#1f293d] text-sm text-white focus:outline-none focus:border-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-gray-400">Email</label>
              <input type="email" placeholder="email@exemplo.com" className="w-full px-4 py-2.5 rounded-xl bg-[#080a0f] border border-[#1f293d] text-sm text-white focus:outline-none focus:border-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-gray-400">Mensagem</label>
              <textarea rows={4} placeholder="Escreva a sua mensagem..." className="w-full px-4 py-2.5 rounded-xl bg-[#080a0f] border border-[#1f293d] text-sm text-white focus:outline-none focus:border-blue-500"></textarea>
            </div>
            <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:opacity-90 transition-all glow-purple">
              Enviar Mensagem →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}