"use client";

import Link from "next/link";
import { useState } from "react";

export default function Contato() {
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEnviado(true);
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F3F0E8] text-[#292B27]">
      {/* CABEÇALHO */}
      <header className="border-b border-[#292B27]/15 px-5 py-6 sm:px-8 md:px-16">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="w-fit text-xl tracking-[0.2em]">
            ATELIER <span className="text-[#606B4C]">27</span>
          </Link>

          <span className="text-[10px] tracking-[0.2em] text-[#606B4C]">
            CONTATO
          </span>
        </div>

        <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-[9px] tracking-widest uppercase sm:gap-x-7 md:mt-5">
          <Link href="/" className="transition hover:text-[#606B4C]">Início</Link>
          <Link href="/escritorio" className="transition hover:text-[#606B4C]">O escritório</Link>
          <Link href="/servicos" className="transition hover:text-[#606B4C]">Serviços</Link>
          <Link href="/projetos" className="transition hover:text-[#606B4C]">Projetos</Link>
          <Link href="/diario" className="transition hover:text-[#606B4C]">Diário</Link>
        </nav>
      </header>

      {/* CONTEÚDO */}
      <section className="px-5 py-14 sm:px-8 sm:py-16 md:px-16 md:py-20 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

          {/* APRESENTAÇÃO */}
          <div>
            <p className="mb-7 text-[9px] tracking-[0.3em] text-[#606B4C] sm:mb-8 sm:text-[10px]">
              VAMOS CONVERSAR?
            </p>

            <h1 className="max-w-xl font-serif text-5xl leading-[1.08] sm:text-6xl md:text-7xl lg:text-8xl">
              Toda boa ideia começa com uma{" "}
              <span className="italic text-[#606B4C]">conversa.</span>
            </h1>

            <p className="mt-7 max-w-md text-sm leading-7 text-[#77766B] sm:mt-8">
              Tem um projeto em mente? Quer transformar um espaço ou começar
              algo novo? Conte um pouco sobre sua ideia. Estamos prontos para
              ouvir.
            </p>

            <div className="mt-12 border-t border-[#292B27]/20 pt-7 sm:mt-16 sm:pt-8">
              <p className="text-[9px] tracking-[0.25em] text-[#606B4C]">
                ATELIER 27
              </p>
              <p className="mt-3 font-serif text-2xl italic">
                Arquitetura com identidade.
              </p>
              <p className="mt-4 text-sm text-[#77766B]">
                Belo Horizonte — MG, Brasil
              </p>
            </div>
          </div>

          {/* FORMULÁRIO */}
          <div className="bg-white/60 p-5 sm:p-8 md:p-12">
            {enviado ? (
              <div className="flex min-h-[420px] flex-col justify-center sm:min-h-[550px]">
                <span className="text-4xl text-[#606B4C] sm:text-5xl">✓</span>

                <p className="mt-8 text-[9px] tracking-[0.25em] text-[#606B4C] sm:mt-10 sm:text-[10px]">
                  ATELIER 27 / MENSAGEM REGISTRADA
                </p>

                <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
                  Obrigado por compartilhar sua ideia.
                </h2>

                <p className="mt-6 max-w-md text-sm leading-8 text-[#77766B]">
                  Sua mensagem foi registrada nesta demonstração.
                  O primeiro passo para criar algo especial começa
                  com uma boa conversa.
                </p>

                <button
                  type="button"
                  onClick={() => setEnviado(false)}
                  className="mt-10 w-fit border-b border-[#606B4C] pb-2 text-[9px] tracking-[0.2em] transition hover:text-[#606B4C] sm:mt-12 sm:text-[10px]"
                >
                  ENVIAR OUTRA MENSAGEM
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8 sm:mb-10">
                  <p className="text-[9px] tracking-[0.25em] text-[#606B4C] sm:text-[10px]">
                    FORMULÁRIO DE CONTATO
                  </p>

                  <h2 className="mt-3 font-serif text-2xl sm:text-3xl">
                    Escreva para nós.
                  </h2>

                  <p className="mt-3 text-xs leading-6 text-[#77766B]">
                    Preencha os campos abaixo para iniciar nossa conversa.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-7 sm:space-y-8">
                  <div>
                    <label className="mb-3 block text-[9px] tracking-[0.2em] sm:text-[10px]">
                      NOME COMPLETO *
                    </label>
                    <input
                      type="text"
                      name="nome"
                      placeholder="Como podemos chamar você?"
                      required
                      className="w-full border-b border-[#B9B5A9] bg-transparent py-3 text-sm outline-none transition focus:border-[#606B4C]"
                    />
                  </div>

                  <div className="grid gap-7 sm:grid-cols-2 sm:gap-8">
                    <div>
                      <label className="mb-3 block text-[9px] tracking-[0.2em] sm:text-[10px]">
                        E-MAIL *
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="seu@email.com"
                        required
                        className="w-full border-b border-[#B9B5A9] bg-transparent py-3 text-sm outline-none transition focus:border-[#606B4C]"
                      />
                    </div>

                    <div>
                      <label className="mb-3 block text-[9px] tracking-[0.2em] sm:text-[10px]">
                        TELEFONE
                      </label>
                      <input
                        type="tel"
                        name="telefone"
                        placeholder="(00) 00000-0000"
                        className="w-full border-b border-[#B9B5A9] bg-transparent py-3 text-sm outline-none transition focus:border-[#606B4C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-3 block text-[9px] tracking-[0.2em] sm:text-[10px]">
                      ASSUNTO *
                    </label>
                    <select
                      name="assunto"
                      required
                      defaultValue=""
                      className="w-full border-b border-[#B9B5A9] bg-transparent py-3 text-sm text-[#77766B] outline-none focus:border-[#606B4C]"
                    >
                      <option value="" disabled>
                        Selecione o assunto
                      </option>
                      <option>Projeto residencial</option>
                      <option>Design de interiores</option>
                      <option>Projeto comercial</option>
                      <option>Parcerias</option>
                      <option>Outros assuntos</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-3 block text-[9px] tracking-[0.2em] sm:text-[10px]">
                      SUA MENSAGEM *
                    </label>
                    <textarea
                      name="mensagem"
                      rows={5}
                      placeholder="Conte um pouco sobre sua ideia, seu projeto ou o que gostaria de conversar..."
                      required
                      className="w-full resize-y border-b border-[#B9B5A9] bg-transparent py-3 text-sm leading-7 outline-none transition placeholder:text-[#AAA69B] focus:border-[#606B4C]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#606B4C] px-6 py-5 text-[9px] tracking-[0.2em] text-white transition hover:bg-[#4C573B] sm:px-7 sm:text-[10px]"
                  >
                    ENVIAR MENSAGEM
                  </button>

                  <p className="text-[9px] leading-5 text-[#999487] sm:text-[10px]">
                    * Campos obrigatórios. Esta é uma demonstração
                    interativa do formulário.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="border-t border-[#292B27]/15 px-5 py-7 sm:px-8 md:px-16">
        <div className="flex flex-col justify-between gap-6 text-[8px] tracking-[0.2em] text-[#827B6B] sm:text-[9px] md:flex-row md:gap-8">
          <span>© 2026 ATELIER 27</span>

          <div className="flex flex-wrap gap-x-5 gap-y-3 sm:gap-6">
            <Link href="/">Início</Link>
            <Link href="/escritorio">O escritório</Link>
            <Link href="/servicos">Serviços</Link>
            <Link href="/projetos">Projetos</Link>
            <Link href="/diario">Diário</Link>
          </div>

          <span>ARCHITECTURE WITH IDENTITY.</span>
        </div>
      </footer>
    </main>
  );
}